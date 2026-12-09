#!/usr/bin/env node
// Pulls structured facts from Wikidata (CC0) for every entry that cites an
// English Wikipedia article, and writes them to data/wikidata.json. The site
// reads that file at boot; nothing is fetched at request time.
//
//   node scripts/sync-wikidata.js            full refresh
//   node scripts/sync-wikidata.js --no-archive   skip the archive.org checks
//
// Matching is never by title: each entry's cited Wikipedia article is resolved
// (following redirects) to the Wikidata item that article belongs to, and the
// item's type is checked — a game must be a video game, a person a human — so a
// game that cites a series article gets no data rather than the series' data.
// Entries whose citation points at a section (#fragment) are skipped for the
// same reason.

'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'data', 'wikidata.json');
const UA = 'bosnan-wikidata-sync/1.0 (retro games archive; node fetch)';
const CHECK_ARCHIVE = !process.argv.includes('--no-archive');

// Sections whose entries can be credited on games or referenced by them.
// kind: what the Wikidata item must be for the match to count.
const SECTIONS = [
  ['designers', 'person'], ['composers', 'person'], ['producers', 'person'],
  ['pixel-artists', 'person'], ['voice-actors', 'person'],
  ['developers', 'org'], ['publishers', 'org'], ['franchises', 'any'],
  ['magazines', 'any'],
];

const sleep = ms => new Promise(r => setTimeout(r, ms));
async function getJson(url, tries = 5, wait = 5000) {
  for (let i = 0; i < tries; i++) {
    const res = await fetch(url, { headers: { 'User-Agent': UA, 'Accept': 'application/json' } });
    if (res.ok) return res.json();
    if (res.status === 429 || res.status >= 500) { await sleep(wait * (i + 1)); continue; }
    throw new Error(`${res.status} ${url}`);
  }
  throw new Error(`gave up: ${url}`);
}
const chunks = (arr, n) => Array.from({ length: Math.ceil(arr.length / n) }, (_, i) => arr.slice(i * n, i * n + n));

function loadSection(file) {
  const mod = require(path.join(ROOT, 'data', file));
  return Array.isArray(mod) ? mod : Object.values(mod).find(Array.isArray) || [];
}

// The first cited English Wikipedia article, or null when it is a section link.
function wikiTitle(entry) {
  for (const s of entry.sources || []) {
    const url = s && (s.url || (typeof s === 'string' ? s : ''));
    const m = /^https?:\/\/en\.wikipedia\.org\/wiki\/([^?#]+)(#.*)?$/.exec(url || '');
    if (!m) continue;
    if (m[2]) return null;
    return decodeURIComponent(m[1]).replace(/_/g, ' ');
  }
  return null;
}

// Wikipedia titles -> QIDs. Wikidata's own sitelink lookup answers most titles;
// only the ones it cannot (citations that use a redirect title) go to
// Wikipedia, whose API rate-limits anonymous clients far more tightly.
async function resolveTitles(titles) {
  const out = new Map();
  const uniq = [...new Set(titles)];
  for (const batch of chunks(uniq, 50)) {
    const u = 'https://www.wikidata.org/w/api.php?action=wbgetentities&format=json&sites=enwiki&props=sitelinks&sitefilter=enwiki&titles='
      + encodeURIComponent(batch.join('|'));
    const j = await getJson(u);
    const byTitle = new Map();
    for (const [q, e] of Object.entries(j.entities || {})) {
      const t = e.sitelinks && e.sitelinks.enwiki && e.sitelinks.enwiki.title;
      if (t && /^Q\d+$/.test(q)) byTitle.set(t, q);
    }
    const norm = t => t.charAt(0).toUpperCase() + t.slice(1);
    for (const t of batch) if (byTitle.has(norm(t))) out.set(t, byTitle.get(norm(t)));
    await sleep(700);
  }
  const rest = uniq.filter(t => !out.has(t));
  console.log(`  ${out.size} via Wikidata sitelinks, ${rest.length} left for Wikipedia redirects`);
  try { for (const [t, q] of await resolveViaWikipedia(rest)) out.set(t, q); }
  catch (err) { console.warn(`  Wikipedia redirect lookup failed (${err.message}); those entries stay unmatched this run`); }
  return out;
}

// Following redirects. A redirect that lands on a section of another article
// is rejected, like a #fragment citation.
async function resolveViaWikipedia(titles) {
  const out = new Map();
  for (const batch of chunks(titles, 50)) {
    const u = 'https://en.wikipedia.org/w/api.php?action=query&format=json&formatversion=2&redirects=1'
      + '&prop=pageprops&ppprop=wikibase_item&titles=' + encodeURIComponent(batch.join('|'));
    const j = await getJson(u, 5, 30000);
    const q = j.query || {};
    const hop = new Map();
    for (const n of q.normalized || []) hop.set(n.from, n.to);
    const sectionRedirect = new Set();
    for (const r of q.redirects || []) { hop.set(r.from, r.to); if (r.tofragment) sectionRedirect.add(r.to + '#' + r.from); }
    const qidByTitle = new Map((q.pages || []).filter(p => p.pageprops).map(p => [p.title, p.pageprops.wikibase_item]));
    for (const t of batch) {
      let cur = t, frag = false;
      for (let i = 0; i < 3 && hop.has(cur); i++) {
        const next = hop.get(cur);
        if (sectionRedirect.has(next + '#' + cur)) frag = true;
        cur = next;
      }
      if (!frag && qidByTitle.has(cur)) out.set(t, qidByTitle.get(cur));
    }
    await sleep(3000);
  }
  return out;
}

// Cited article wikitext, keyed by the cited title. Used to corroborate
// Wikidata's credits, scores and awards: Wikidata is community-edited and
// sometimes wrong, the cited article is what the page already stands on.
async function fetchWikitext(titles) {
  const out = new Map();
  for (const batch of chunks([...new Set(titles)], 50)) {
    try {
      let cont = {};
      const hop = new Map(), text = new Map();
      do {
        const u = 'https://en.wikipedia.org/w/api.php?action=query&format=json&formatversion=2&redirects=1'
          + '&prop=revisions&rvprop=content&rvslots=main&titles=' + encodeURIComponent(batch.join('|'))
          + Object.entries(cont).map(([k, v]) => `&${k}=${encodeURIComponent(v)}`).join('');
        const j = await getJson(u, 5, 30000);
        const q = j.query || {};
        // A redirect into a section of another article (SD Snatcher -> Snatcher)
        // would check the claims against the wrong game, so it yields no text.
        for (const n of [...(q.normalized || []), ...(q.redirects || [])]) hop.set(n.from, n.tofragment ? null : n.to);
        for (const p of q.pages || []) if (p.revisions) text.set(p.title, p.revisions[0].slots.main.content);
        cont = j.continue || null;
        await sleep(3000);
      } while (cont);
      for (const t of batch) {
        let cur = t;
        for (let i = 0; i < 3 && hop.has(cur); i++) cur = hop.get(cur);
        if (text.has(cur)) out.set(t, text.get(cur));
      }
    } catch (err) { console.warn(`  wikitext batch failed (${err.message})`); }
  }
  return out;
}

function infobox(text) {
  const i = text.search(/\{\{\s*Infobox/i);
  if (i < 0) return '';
  let depth = 0;
  for (let k = i; k < text.length - 1; k++) {
    if (text[k] === '{' && text[k + 1] === '{') { depth++; k++; }
    else if (text[k] === '}' && text[k + 1] === '}') { depth--; k++; if (!depth) return text.slice(i, k + 1); }
  }
  return text.slice(i);
}
// Split on the infobox's own top-level pipes only: field values often hold
// nested templates ({{collapsible list | ...}}) and links ([[a|b]]).
function infoboxFields(ib) {
  const parts = [];
  let depth = 0, start = 0;
  for (let k = 0; k < ib.length; k++) {
    const two = ib.substr(k, 2);
    if (two === '{{' || two === '[[') { depth++; k++; }
    else if (two === '}}' || two === ']]') { depth--; k++; }
    else if (ib[k] === '|' && depth === 1) { parts.push(ib.slice(start, k)); start = k + 1; }
  }
  parts.push(ib.slice(start).replace(/\}\}\s*$/, ''));
  const f = {};
  for (const part of parts.slice(1)) {
    const m = /^\s*([a-z0-9_ ]+?)\s*=([\s\S]*)$/i.exec(part);
    if (m) f[m[1].toLowerCase()] = m[2];
  }
  return f;
}
// Folds romanisation variants the same way on both sides: Hülsbeck/Huelsbeck,
// Tōru/Tooru/Touru.
const norm = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
  .replace(/[^a-z0-9]+/g, ' ').replace(/ue/g, 'u').replace(/oe/g, 'o').replace(/ae/g, 'a')
  .replace(/ou/g, 'o').replace(/oo/g, 'o').replace(/uu/g, 'u').trim();
// Every token of the name appears in the text (order-free: Japanese names are
// written either way round).
function nameIn(name, text) {
  const words = new Set(norm(text).split(' '));
  const toks = norm(name).split(' ').filter(t => t.length > 1);
  return toks.length > 0 && toks.every(t => words.has(t));
}

async function fetchEntities(ids, props) {
  const out = {};
  for (const batch of chunks([...new Set(ids)], 50)) {
    const u = `https://www.wikidata.org/w/api.php?action=wbgetentities&format=json&languages=en&props=${props}&ids=${batch.join('|')}`;
    const j = await getJson(u);
    Object.assign(out, j.entities || {});
    await sleep(700);
  }
  return out;
}

// --- claim helpers -----------------------------------------------------------
function statements(e, p) {
  const all = ((e.claims || {})[p] || []).filter(s => s.rank !== 'deprecated' && s.mainsnak.snaktype === 'value');
  return all;
}
const val = s => s.mainsnak.datavalue.value;
const itemId = v => v && v['entity-type'] === 'item' ? 'Q' + v['numeric-id'] : null;
const qualItems = (s, p) => ((s.qualifiers || {})[p] || []).filter(q => q.snaktype === 'value').map(q => itemId(q.datavalue.value)).filter(Boolean);
const qualTime = (s, p) => ((s.qualifiers || {})[p] || []).filter(q => q.snaktype === 'value').map(q => q.datavalue.value)[0];
const items = (e, p) => statements(e, p).map(s => itemId(val(s))).filter(Boolean);
const strings = (e, p) => statements(e, p).map(val).filter(v => typeof v === 'string');

// Wikidata time -> ISO-ish string at the stated precision (day, month, year).
function time(t) {
  if (!t || !t.time) return null;
  const m = /^\+(\d{4})-(\d\d)-(\d\d)/.exec(t.time);
  if (!m) return null;
  if (t.precision >= 11) return `${m[1]}-${m[2]}-${m[3]}`;
  if (t.precision === 10) return `${m[1]}-${m[2]}`;
  if (t.precision === 9) return m[1];
  return null;
}

const ROLES = [['director', 'P57'], ['designer', 'P287'], ['producer', 'P162'], ['composer', 'P86'], ['writer', 'P58']];
const LINKS = [
  ['mobygames', 'P11688', id => `https://www.mobygames.com/game/${id}/`],
  ['igdb', 'P5794', id => `https://www.igdb.com/games/${id}`],
  ['gamefaqs', 'P4769', id => `https://gamefaqs.gamespot.com/-/${id}-`],
  ['vgmdb', 'P5659', id => `https://vgmdb.net/product/${id}`],
  ['archive', 'P724', id => `https://archive.org/details/${id}`],
];
const PERSON_LINKS = [ // people and companies
  ['vgmdb', 'P3435', id => `https://vgmdb.net/artist/${id}`],
  ['mobygames', 'P3913', id => `https://www.mobygames.com/person/${id}/`],
  ['mobygames', 'P11689', id => `https://www.mobygames.com/company/${id}/`],
  ['musicbrainz', 'P434', id => `https://musicbrainz.org/artist/${id}`],
];

// Wikidata's Internet Archive ID can name any version of a game: the arcade
// Mario Bros. points at a ZX Spectrum port, Populous (Amiga) at the Mega Drive
// one. A play link is kept only when the archive item's emulator matches one of
// the platforms the site lists for the game.
const EMULATOR_PLATFORMS = [
  [/^dosbox/, /^(pc|dos|ms-dos|pc\/dos)$/],
  [/^a2600$/, /^atari 2600$/], [/^a7800$/, /^atari 7800$/], [/^a5200$/, /^atari 5200$/],
  [/^a800/, /^atari 8-bit$/], [/^(spectrum|spec128)$/, /^zx spectrum$/],
  [/^apple2/, /^apple ii$/], [/^c64$/, /^commodore 64$/],
  [/^sms$/, /^(sega )?master system$/], [/^genesis$/, /^(genesis|mega drive|sega genesis)$/],
  [/^snes$/, /^(snes|super famicom|super nintendo)$/], [/^nes$/, /^(nes|famicom)$/],
  [/^gamegear$/, /^(sega )?game gear$/], [/^psx$/, /^playstation$/],
  [/^coleco$/, /^colecovision$/], [/^lynx$/, /^atari lynx$/],
];
function emulatorFits(meta, platform) {
  const parts = String(platform).toLowerCase().split('/').map(s => s.trim());
  if (String(platform).toLowerCase() === 'pc/dos') parts.push('pc/dos');
  const emus = [].concat(meta.emulator).join(',').toLowerCase().split(',');
  const collections = [].concat(meta.collection || []);
  // MAME drivers have per-game emulator names; the Internet Arcade is the tell.
  if (parts.includes('arcade') && collections.includes('internetarcade')) return true;
  return emus.some(emu => EMULATOR_PLATFORMS.some(([e, p]) => e.test(emu) && parts.some(x => p.test(x))));
}

// Classes accepted as "a video game". Anything whose label says series or
// franchise is rejected even if it also claims to be a game.
const isGameClass = label => /video game|computer game|arcade game|game remake|expansion pack|paired versions/i.test(label) && !/series|franchise/i.test(label);

async function main() {
  let mismatched = null;
  const games = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'games.json'), 'utf8'));
  const sections = SECTIONS.map(([slug, kind]) => ({ slug, kind, entries: loadSection(slug) }));

  // 1. Resolve every cited article to its item.
  const wanted = [];
  for (const g of games) { const t = wikiTitle(g); if (t) wanted.push(t); }
  for (const s of sections) for (const e of s.entries) { const t = wikiTitle(e); if (t) wanted.push(t); }
  console.log(`resolving ${new Set(wanted).size} Wikipedia titles…`);
  const qidOf = await resolveTitles(wanted);
  // A title the lookup could not answer this run (usually a Wikipedia rate
  // limit) keeps the item the previous run matched, if the entry still cites
  // the same article.
  let prev = { games: {}, entries: {} };
  try { prev = JSON.parse(fs.readFileSync(OUT, 'utf8')); } catch {}
  let reused = 0;
  const qidFor = (entry, key) => {
    const t = wikiTitle(entry);
    if (!t) return null;
    if (qidOf.has(t)) return qidOf.get(t);
    const p = key.startsWith('games/') ? prev.games[key.slice(6)] : prev.entries[key];
    if (p && p.wiki === t) { reused++; return p.qid; }
    return null;
  };

  // 2. Fetch the items themselves.
  const gameQ = new Map(), entryQ = [];
  for (const g of games) { const q = qidFor(g, `games/${g.id}`); if (q) gameQ.set(g.id, q); }
  for (const s of sections) for (const e of s.entries) { const q = qidFor(e, `${s.slug}/${e.id}`); if (q) entryQ.push([s, e, q]); }
  if (reused) console.log(`  ${reused} titles unresolved this run kept their previous match`);
  console.log(`fetching ${gameQ.size + entryQ.length} items…`);
  const ents = await fetchEntities([...gameQ.values(), ...entryQ.map(x => x[2])], 'claims');

  // 3. Labels for every item referenced from a claim we keep.
  const ref = new Set();
  const gameProps = ['P31', 'P179', 'P408', 'P404', 'P400', 'P166', 'P291', 'P447', ...ROLES.map(r => r[1])];
  for (const q of gameQ.values()) {
    const e = ents[q]; if (!e) continue;
    for (const p of gameProps) items(e, p).forEach(x => ref.add(x));
    for (const s of [...statements(e, 'P577'), ...statements(e, 'P444'), ...statements(e, 'P166')])
      for (const p of ['P291', 'P400', 'P447']) qualItems(s, p).forEach(x => ref.add(x));
  }
  for (const [, , q] of entryQ) { const e = ents[q]; if (e) { items(e, 'P31').forEach(x => ref.add(x)); items(e, 'P19').forEach(x => ref.add(x)); } }
  console.log(`fetching ${ref.size} labels…`);
  const labelEnts = await fetchEntities([...ref], 'labels');
  const label = q => { const e = labelEnts[q]; return e && e.labels && e.labels.en ? e.labels.en.value : null; };
  console.log('fetching cited game articles…');
  const wikitext = await fetchWikitext([...games.filter(g => gameQ.has(g.id)).map(wikiTitle), ...entryQ.map(([, e]) => wikiTitle(e))]);
  console.log(`  ${wikitext.size} articles`);
  const dropped = [], yearReport = [];

  // 4. Site entries keyed by QID, so credits can link to the site's own pages.
  const siteByQid = {};
  const rejected = [];
  for (const [s, e, q] of entryQ) {
    const it = ents[q]; if (!it) continue;
    const types = items(it, 'P31');
    if (s.kind === 'person' && !types.includes('Q5')) { rejected.push(`${s.slug}/${e.id}: ${q} is not a human`); continue; }
    if (s.kind === 'org' && types.includes('Q5')) { rejected.push(`${s.slug}/${e.id}: ${q} is a human`); continue; }
    (siteByQid[q] = siteByQid[q] || []).push(`${s.slug}/${e.id}`);
  }
  for (const [id, q] of gameQ) (siteByQid[q] = siteByQid[q] || []).push(`games/${id}`);

  const ref2 = q => ({ qid: q, name: label(q) });
  const out = { source: 'Wikidata', license: 'CC0 1.0', retrieved: new Date().toISOString().slice(0, 10), games: {}, entries: {}, siteByQid };

  for (const g of games) {
    const q = gameQ.get(g.id), e = q && ents[q];
    if (!e) continue;
    const types = items(e, 'P31');
    if (!types.some(t => isGameClass(label(t) || ''))) { rejected.push(`games/${g.id}: ${q} is ${types.map(label).join(', ') || 'untyped'}`); continue; }
    // Every known release a decade after the site's year: almost certainly a
    // citation of the wrong article (a remake or a later game of the same name).
    const years = statements(e, 'P577').map(s => time(val(s))).filter(Boolean).map(d => +d.slice(0, 4));
    const wt = wikitext.get(wikiTitle(g));
    const ibf = wt ? infoboxFields(infobox(wt)) : null;
    // Only when the article doesn't give the site's year either: Wikidata often
    // lists just a re-release, but then the article still has the original.
    const articleHasYear = ibf && String(ibf.released || infobox(wt)).includes(String(g.year));
    if (ibf && !articleHasYear) yearReport.push(`${g.id}: site ${g.year}; article "${wikiTitle(g)}" released: ${String(ibf.released || '(none)').replace(/<ref[\s\S]*?(<\/ref>|\/>)/g, '').replace(/\s+/g, ' ').slice(0, 220)}`);
    if (years.length && Math.min(...years) > +g.year + 10 && !articleHasYear) { rejected.push(`games/${g.id}: ${q} first released ${Math.min(...years)}, site says ${g.year}`); continue; }
    const d = { qid: q, wiki: wikiTitle(g) };
    // Release dates, with region and platform when the statement says so.
    const rel = statements(e, 'P577').map(s => ({
      date: time(val(s)),
      region: qualItems(s, 'P291').map(label).filter(Boolean).join(', ') || null,
      platform: qualItems(s, 'P400').map(label).filter(Boolean).join(', ') || null,
    })).filter(r => r.date);
    const seen = new Set();
    d.released = rel.filter(r => { const k = `${r.date}|${r.region}|${r.platform}`; return !seen.has(k) && seen.add(k); })
      .sort((a, b) => a.date.localeCompare(b.date)).slice(0, 16);
    const credits = {};
    for (const [role, p] of ROLES) { const v = items(e, p).map(ref2).filter(x => x.name); if (v.length) credits[role] = v.slice(0, 8); }
    // Credits, scores and awards stay only when the cited article backs them.
    // Without the article this run, reuse the last run's checked values.
    const pr = prev.games[g.id];
    const reuse = !wt && pr && pr.wiki === d.wiki && pr.verified;
    if (wt) {
      for (const role of Object.keys(credits)) {
        const ok = credits[role].filter(x => nameIn(x.name, ibf[role] || ''));
        credits[role].filter(x => !ok.includes(x)).forEach(x => dropped.push(`${g.id}: ${role} ${x.name}`));
        if (ok.length) credits[role] = ok; else delete credits[role];
      }
    }
    if (reuse ? pr.credits : wt && Object.keys(credits).length) d.credits = reuse ? pr.credits : credits;
    d.verified = !!wt || !!reuse;
    for (const [key, p] of [['series', 'P179'], ['engine', 'P408']]) { const v = items(e, p).map(ref2).filter(x => x.name); if (v.length) d[key] = v; }
    const modes = items(e, 'P404').map(label).filter(Boolean);
    if (modes.length) d.modes = modes;
    const awards = statements(e, 'P166').map(s => {
      const a = ref2(itemId(val(s)));
      const when = time(qualTime(s, 'P585'));
      return a.name ? { ...a, year: when ? when.slice(0, 4) : null } : null;
    }).filter(Boolean);
    const flat = wt ? wt.replace(/\s+/g, '') : '';
    const okAwards = wt ? awards.filter(a => nameIn(a.name, wt)) : [];
    if (wt) awards.filter(a => !okAwards.includes(a)).forEach(a => dropped.push(`${g.id}: award ${a.name}`));
    if (reuse ? pr.awards : okAwards.length) d.awards = reuse ? pr.awards : okAwards;
    const reviews = statements(e, 'P444').map(s => {
      const by = qualItems(s, 'P447')[0];
      return by && label(by) ? { score: String(val(s)), by: ref2(by), platform: qualItems(s, 'P400').map(label).filter(Boolean).join(', ') || null } : null;
    }).filter(Boolean);
    const okReviews = wt ? reviews.filter(r => /\d/.test(r.score) && flat.includes(r.score.replace(/\s+/g, ''))) : [];
    if (wt) reviews.filter(r => !okReviews.includes(r)).forEach(r => dropped.push(`${g.id}: review ${r.by.name} ${r.score}`));
    if (reuse ? pr.reviews : okReviews.length) d.reviews = reuse ? pr.reviews : okReviews.slice(0, 10);
    const links = {};
    for (const [k, p, f] of LINKS) { const v = strings(e, p)[0]; if (v) links[k] = f(v); }
    if (Object.keys(links).length) d.links = links;
    d._archiveIds = strings(e, 'P724');
    out.games[g.id] = d;
  }

  for (const [s, e, q] of entryQ) {
    if (!(siteByQid[q] || []).includes(`${s.slug}/${e.id}`)) continue;
    const it = ents[q];
    const d = { qid: q, wiki: wikiTitle(e) };
    if (s.kind === 'person') {
      const born = time(statements(it, 'P569').map(val)[0]);
      const died = time(statements(it, 'P570').map(val)[0]);
      const place = items(it, 'P19').map(label).filter(Boolean)[0];
      // A date stays only when the cited article gives the same year, so the
      // block never contradicts the page (Wikidata has David Crane born 1953,
      // his article and page say 1954). Without the article, reuse last run's.
      const wt = wikitext.get(d.wiki), pr = prev.entries[`${s.slug}/${e.id}`];
      const lead = wt ? (infobox(wt) + wt.replace(/\{\{[\s\S]*?\}\}/g, '').slice(0, 3000)) : '';
      const backed = dt => dt && lead.includes(dt.slice(0, 4));
      const same = pr && pr.wiki === d.wiki;
      if (wt ? backed(born) : same && pr.born) d.born = wt ? born : pr.born;
      if (wt ? backed(died) : same && pr.died) d.died = wt ? died : pr.died;
      if (d.born && place) d.birthplace = place;
    }
    const links = {};
    for (const [k, p, f] of PERSON_LINKS) { const v = strings(it, p)[0]; if (v && !links[k]) links[k] = f(v); }
    if (Object.keys(links).length) d.links = links;
    out.entries[`${s.slug}/${e.id}`] = d;
  }

  // 5. Internet Archive items that actually run in the browser. Only checked
  //    for games the site has no play link for yet.
  if (CHECK_ARCHIVE) {
    mismatched = [];
    const todo = games.filter(g => !g.playUrl && out.games[g.id] && out.games[g.id]._archiveIds.length);
    console.log(`checking ${todo.length} archive.org items…`);
    for (const g of todo) {
      for (const id of out.games[g.id]._archiveIds) {
        try {
          const j = await getJson(`https://archive.org/metadata/${encodeURIComponent(id)}/metadata`, 3);
          const m = j.result || {};
          if (m.mediatype === 'software' && m.emulator && emulatorFits(m, g.platform)) { out.games[g.id].play = `https://archive.org/details/${id}`; break; }
          if (m.emulator) mismatched.push(`${g.id} (${g.platform}): ${id} runs on ${m.emulator}`);
        } catch (err) { console.warn(`  archive ${id}: ${err.message}`); }
        await sleep(400);
      }
    }
  }
  for (const d of Object.values(out.games)) delete d._archiveIds;

  fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + '\n');
  const playable = Object.values(out.games).filter(d => d.play).length;
  console.log(`wrote ${path.relative(ROOT, OUT)}: ${Object.keys(out.games).length}/${games.length} games, ${Object.keys(out.entries).length} other entries, ${playable} new playable`);
  if (rejected.length) console.log(`not matched (${rejected.length}):\n  ` + rejected.join('\n  '));
  const unresolved = games.filter(g => !gameQ.has(g.id)).map(g => g.id);
  if (unresolved.length) console.log(`no Wikidata item for ${unresolved.length} games: ${unresolved.join(', ')}`);
  console.log(`dropped ${dropped.length} Wikidata claims the cited article does not back:\n  ` + dropped.join('\n  '));
  if (yearReport.length) console.log(`site year not in the cited article's release field (${yearReport.length}):\n  ` + yearReport.join('\n  '));
  const unverified = Object.values(out.games).filter(d => !d.verified).length;
  if (unverified) console.log(`${unverified} games had no article text this run: credits, scores and awards omitted`);
  if (mismatched && mismatched.length) console.log(`archive items skipped, wrong platform (${mismatched.length}):\n  ` + mismatched.join('\n  '));
}

if (require.main === module) main().catch(err => { console.error(err); process.exit(1); });
module.exports = { infobox, infoboxFields, nameIn, norm, emulatorFits };
