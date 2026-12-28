// In-text links. The archive's articles name games, people, companies and
// machines that have pages of their own, but the sentences were plain text.
// This turns the first mention of each into a link when the page is rendered;
// the data files stay untouched.
//
// A wrong link is worse than a missing one, so the matching is strict: exact
// spelling and capitals, no match inside a longer name ("Metal Gear Solid 4"
// is not Metal Gear Solid), and a year in brackets has to agree with the game.

// Single-word names are linked only from this list: most others ("Edge",
// "Williams", "Doom") are also surnames or ordinary words.
const SINGLE_WORD_COMPANIES = new Set(['Nintendo', 'Sega', 'Capcom', 'Konami', 'Namco', 'Taito', 'Activision',
  'Psygnosis', 'Infocom', 'Accolade', 'Bungie', 'Rare', 'Irem', 'Enix', 'Ubisoft', 'Codemasters', 'Epyx',
  'Sunsoft', 'Tecmo', 'SNK', 'Bullfrog', 'LucasArts', 'MicroProse', 'Toaplan', 'Bandai', 'Infogrames', 'Interplay']);

// Game titles that are also films, books, comics, people or everyday phrases.
// "Star Wars" in a sentence is usually the film, so these need the game's year.
const NEEDS_YEAR = new Set(['Star Wars', 'Star Trek', 'Raiders of the Lost Ark', 'Bruce Lee', 'Jurassic Park', 'Blade Runner',
  'Mad Max', 'Arabian Nights', 'Red Baron', 'Teenage Mutant Ninja Turtles', 'Alien vs. Predator', 'E.T. the Extra-Terrestrial',
  'The Simpsons', 'The Hobbit', "The Hitchhiker's Guide to the Galaxy", 'Terminator 2: Judgment Day', 'Silver Surfer', 'The Lion King',
  'Mission: Impossible', 'Indiana Jones and the Temple of Doom', 'The Lost World: Jurassic Park', 'Road Runner', 'Felix the Cat',
  'The Untouchables', 'Rambo III', 'Bermuda Triangle', 'Space Race', 'Top Gear', 'Ice Hockey', 'Sweet Home', 'The Castle',
  'Haunted House', 'Haunted Castle', 'Boot Hill', 'Harvest Moon', 'Dark Ages', 'Secret Agent', 'Death Race', 'Black Belt',
  'The Wheel of Time', 'The Dark Eye', 'Captain Blood', 'Mean Streets', 'Shadow Man', 'Time Zone', 'Vampire Killer', 'Life Force',
  'Blood Money', 'Last Resort', 'Front Line', 'Demolition Derby', 'Fade to Black', 'Total Eclipse', 'Target Earth', 'Top Speed',
  'Street Smart', 'Red Earth', 'The Main Event', "JoJo's Bizarre Adventure", 'Magic Knight Rayearth', 'Pokémon Trading Card Game',
  'Marvel Super Heroes', 'Die Hard Arcade', 'Fighting Force', 'Time Soldiers', 'Head On', 'Strike Force', 'Dark Side', 'Marvel Land']);

// Capitalised words that may stand directly before a name without being part of it.
const LEAD_WORDS = new Set(('The A An In On At By For From With Without And But Or Nor So Yet As If When While Where Although Though ' +
  'Because Since After Before Until Unlike Like Both Either Neither Not Only Even Also Then Than That This These Those Its His Her ' +
  'Their Our Every Each Some Many Most Few Several Other Another To Of Into Over Under Between Against During Through Beyond Despite ' +
  'Later Earlier Early Meanwhile However Playing Designer Composer Director Producer Programmer Artist President Founder Writer Editor Critic').split(' '));

// The words around a name that show it is not the game with that title: another
// name for the game being discussed ("Top Speed (1987), Full Throttle in Japan"),
// a film or a novel, or an ordinary noun ("a Magic Carpet that steers the ball").
const NOT_THE_GAME_BEFORE = /(?:\b(?:known as|sold as|codenamed|the novel|the film|live-action|Disney(?:'|’|&#39;)s original)) $/;
const ARTICLE_BEFORE = /\b(?:a|an) $/, IN_THE_MANNER_OF = /^(?:-(?:style|inspired|like|themed)\b| (?:clone|sequel|poster)\b)/;
const NOT_THE_GAME_AFTER = /^ (?:film|movie|novel)\b/;
const ALSO_TITLED = /\((?:19|20)\d\d\), $/;
const REGION_AFTER = /^,? in (?:Japan|Europe|North America|the US|the West)\b/;

// Single sentences that no rule catches: "page>target".
const NEVER = new Set([
  '/essays/moral-panics>/games/grand-theft-auto-1997', // the 2005 controversy was over San Andreas
  '/controversies/congressional-hearings-2006>/games/grand-theft-auto-1997', // Vice City
  '/bootlegs/super-mario-world-famicom>/games/super-mario-world', // the bootleg itself
]);

const PLAIN_PARAGRAPH = /^<p(?: class="(?:platform-detail-desc|genre-article-subtitle)")?>$/;
const SKIP_INSIDE = new Set(['a', 'button', 'script', 'style', 'nav', 'footer', 'aside', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'blockquote', 'table', 'form', 'noscript']);

const stripNote = t => String(t || '').replace(/\s*\([^)]*\)\s*$/, '').replace(/\s+/g, ' ').trim();
const spellings = name => {
  const amp = name.replace(/&/g, '&amp;');
  return [...new Set([name, amp, amp.replace(/'/g, '&#39;'), amp.replace(/'/g, '’'), amp.replace(/’/g, "'"), amp.replace(/’/g, '&#39;')])]
    .filter(v => !/&(?!amp;|#39;)/.test(v));
};

// `entities` is [{ slug, id, name }] in order of preference for a shared name.
function createProseLinker({ games, entities }) {
  const names = new Map(); // name -> { games: [], pages: [], franchise }
  const node = name => {
    if (!names.has(name)) names.set(name, { games: [], pages: [], franchise: null });
    return names.get(name);
  };
  for (const g of games) {
    const name = stripNote(g.title);
    if (name.length > 2) node(name).games.push({ path: `/games/${g.id}`, year: Number(g.year) });
  }
  for (const e of entities) {
    const name = stripNote(e.name);
    if (!name.includes(' ') && !SINGLE_WORD_COMPANIES.has(name)) continue;
    if (/^The \S+$/.test(name)) continue; // "The One", "The Edge"
    const path = `/${e.slug}/${e.id}`;
    if (e.slug === 'franchises') node(name).franchise = path;
    else node(name).pages.push(path);
  }
  const byFirstWord = new Map();
  for (const [name, n] of names) {
    for (const text of spellings(name)) {
      const first = text.split(' ')[0];
      if (!byFirstWord.has(first)) byFirstWord.set(first, []);
      byFirstWord.get(first).push({ text, name, n });
    }
  }
  for (const list of byFirstWord.values()) list.sort((a, b) => b.text.length - a.text.length);

  function target({ name, n }, before, after, self) {
    const single = !name.includes(' ');
    const year = Number((after.match(/^\s*\(((?:19|20)\d\d)\b/) || [])[1]);
    if (year) {
      const hit = n.games.find(g => g.year === year) || (!single && n.games.find(g => Math.abs(g.year - year) === 1));
      if (hit) return hit.path === self ? null : hit.path;
      if (n.games.length || n.franchise) return null; // another game of that name
    }
    if (single) {
      // A company at the start of a sentence may be an ordinary word ("Rare").
      if (!n.pages.length || !/[a-z0-9,;)]\s$/.test(before)) return null;
      return n.pages.find(p => p !== self) || null;
    }
    if (/^\s+(?:series|franchise|games)\b/.test(after)) return n.franchise !== self ? n.franchise : null;
    if (n.franchise) return n.franchise !== self ? n.franchise : null;
    if (n.games.length) {
      if (n.games.some(g => g.path === self)) return null;
      if (NEEDS_YEAR.has(name)) return null;
      const ys = n.games.map(g => g.year);
      if (Math.max(...ys) - Math.min(...ys) > 3) return null; // several games share the title
      return n.games.reduce((a, b) => (b.year < a.year ? b : a)).path;
    }
    return n.pages.includes(self) && n.pages.length === 1 ? null : n.pages.find(p => p !== self) || null;
  }

  function linkText(text, state, budget) {
    let out = '', from = 0;
    const starts = /(^|[\s("“‘—–/])(?=[A-Za-z0-9])/g;
    let m;
    while (budget.left > 0 && state.left > 0 && (m = starts.exec(text))) {
      const at = m.index + m[1].length;
      if (starts.lastIndex === m.index) starts.lastIndex++;
      if (at < from) continue;
      const word = text.slice(at).match(/^\S+/)[0];
      const bare = word.replace(/(?:(?:'|’|&#39;)s)?[.,;:!?)"”]*$/, '');
      const list = [...(byFirstWord.get(word) || []), ...(bare !== word ? byFirstWord.get(bare) || [] : [])];
      const hit = list.find(c => text.startsWith(c.text, at) && !/^[A-Za-z0-9]/.test(text.slice(at + c.text.length)));
      if (!hit) continue;
      const end = at + hit.text.length;
      const before = text.slice(Math.max(0, at - 40), at), after = text.slice(end, end + 40);
      starts.lastIndex = end; // whatever happens, do not match inside this name
      // Part of a longer name on either side.
      if (/^(?::\s*[A-Z0-9]|\s+(?:\d|[IVX]+\b|[A-Z][A-Za-z]|&amp;\s+[A-Z])|[-–][A-Z0-9])/.test(after)) continue;
      const lead = (before.match(/(?:^|[\s("“‘—–/])([A-Z0-9][^\s]*)\s$/) || [])[1];
      if (lead && !LEAD_WORDS.has(lead) && !/(?:(?:'|’|&#39;)s?|[,;:.)])$/.test(lead)) continue;
      const path = target(hit, before, after, state.self);
      if (path && path.startsWith('/games/') && (NOT_THE_GAME_BEFORE.test(before) || NOT_THE_GAME_AFTER.test(after) ||
        (ARTICLE_BEFORE.test(before) && !IN_THE_MANNER_OF.test(after)) ||
        (ALSO_TITLED.test(before) && REGION_AFTER.test(after)) || NEVER.has(`${state.self}>${path}`))) continue;
      if (!path || state.used.has(path) || state.names.has(hit.name)) continue;
      state.used.add(path); state.names.add(hit.name); state.left--; budget.left--;
      out += `${text.slice(from, at)}<a href="${path}" class="prose-link">${hit.text}</a>`;
      from = end;
    }
    return out + text.slice(from);
  }

  return function linkProse(html, self) {
    const start = html.indexOf('<body');
    if (start === -1) return html;
    const body = html.slice(start);
    const words = body.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ').split(/\s+/).length;
    const state = { self, used: new Set(), names: new Set(), left: Math.min(18, Math.ceil(words / 60)) };
    // A company the page already links (the info box) needs no second link.
    for (const x of body.matchAll(/href="(\/(?:developers|publishers|studios)\/[^"]+)"/g)) state.used.add(x[1]);
    let skip = 0, note = false, budget = null;
    const re = /<!--[\s\S]*?-->|<(\/?)([a-z0-9]+)[^>]*>|[^<]+/gi;
    let out = '', m;
    while ((m = re.exec(body))) {
      const raw = m[0], tag = m[2] && m[2].toLowerCase();
      if (tag) {
        const close = m[1] === '/';
        if (SKIP_INSIDE.has(tag)) skip = Math.max(0, skip + (close ? -1 : 1));
        if ((tag === 'script' || tag === 'style') && !close) {
          const e = body.indexOf(`</${tag}>`, re.lastIndex);
          if (e !== -1) { out += body.slice(m.index, e); re.lastIndex = e; continue; }
        }
        if (tag === 'section') note = !close && raw.includes('owner-note');
        if (tag === 'p' || tag === 'li') {
          budget = null;
          if (!close && !skip && !note && (tag === 'p' ? PLAIN_PARAGRAPH.test(raw) : raw === '<li>')) {
            const e = body.indexOf(`</${tag}>`, re.lastIndex);
            const inner = body.slice(re.lastIndex, e);
            if (e !== -1 && inner.split(/\s+/).length >= 10 && !(tag === 'li' && inner.includes('<a '))) budget = { left: tag === 'p' ? 3 : 1 };
          }
        }
        out += raw;
      } else out += budget && !skip && !raw.startsWith('<') ? linkText(raw, state, budget) : raw;
    }
    return html.slice(0, start) + out;
  };
}

module.exports = { createProseLinker };
