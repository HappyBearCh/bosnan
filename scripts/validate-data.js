'use strict';

/*
 * Structural validator for every data/*.js module.
 * Checks: array export, id present + unique (within and across files),
 * plausible year, well-formed sources. Reports problems; exits non-zero
 * if any hard error is found.
 *
 * Usage: node scripts/validate-data.js
 */

const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', 'data');
const files = fs.readdirSync(DATA_DIR).filter((f) => f.endsWith('.js')).sort();

const errors = [];
const warnings = [];
const globalIds = new Map(); // id -> [files]

let totalEntries = 0;

for (const file of files) {
  let arr;
  try {
    arr = require(path.join(DATA_DIR, file));
  } catch (e) {
    errors.push(`${file}: failed to load — ${e.message}`);
    continue;
  }
  if (!Array.isArray(arr)) {
    warnings.push(`${file}: export is not an array (skipped)`);
    continue;
  }

  // Field shape census for this file. Detail pages call .map() on list-valued
  // fields (e.g. `(item.notableWork || []).map(...)`), so a field that is an
  // array in most entries but a scalar in one will throw at render time and
  // 500 that page. Nothing else here catches that, so census the types and
  // treat any array/scalar split within a file as a hard error.
  const shapes = new Map(); // field -> Map(kind -> [ids])
  const kindOf = (v) => (Array.isArray(v) ? 'array' : v === null ? 'null' : typeof v);

  const localIds = new Set();
  arr.forEach((e, i) => {
    totalEntries++;
    const where = `${file}[${i}]`;
    if (!e || typeof e !== 'object') {
      errors.push(`${where}: entry is not an object`);
      return;
    }
    // id
    if (!e.id) {
      errors.push(`${where}: missing id`);
    } else {
      if (localIds.has(e.id)) errors.push(`${where}: duplicate id within file — '${e.id}'`);
      localIds.add(e.id);
      if (!globalIds.has(e.id)) globalIds.set(e.id, []);
      globalIds.get(e.id).push(file);
    }
    // record the shape of every field on this entry
    for (const [k, v] of Object.entries(e)) {
      if (v === undefined) continue;
      if (!shapes.has(k)) shapes.set(k, new Map());
      const byKind = shapes.get(k);
      const kind = kindOf(v);
      if (!byKind.has(kind)) byKind.set(kind, []);
      byKind.get(kind).push(e.id || `[${i}]`);
    }
    // year sanity (only when present)
    if (e.year != null) {
      const y = Number(e.year);
      if (!Number.isFinite(y) || y < 1950 || y > 2030) {
        warnings.push(`${where} (${e.id}): implausible year '${e.year}'`);
      }
    }
    // sources well-formed (only when present)
    if (e.sources != null) {
      if (!Array.isArray(e.sources)) {
        errors.push(`${where} (${e.id}): sources is not an array`);
      } else {
        e.sources.forEach((s, j) => {
          const sw = `${where} (${e.id}).sources[${j}]`;
          if (typeof s === 'string') return; // bare URL/string allowed
          if (!s || typeof s !== 'object') {
            errors.push(`${sw}: not a string or object`);
            return;
          }
          if (!s.url || !/^https?:\/\//.test(s.url)) {
            errors.push(`${sw}: missing or malformed url`);
          }
          if (!s.title) warnings.push(`${sw}: missing title`);
        });
      }
    }
  });

  // an array/scalar split on the same field means one of these entries will
  // blow up whichever page renders it as a list
  for (const [field, byKind] of shapes) {
    if (!byKind.has('array') || byKind.size < 2) continue;
    const odd = [...byKind]
      .filter(([kind]) => kind !== 'array')
      .map(([kind, ids]) => `${kind}: ${ids.slice(0, 3).join(', ')}${ids.length > 3 ? `, +${ids.length - 3} more` : ''}`);
    errors.push(
      `${file}: field '${field}' is an array in ${byKind.get('array').length} entr${byKind.get('array').length === 1 ? 'y' : 'ies'} ` +
        `but not in others (${odd.join('; ')}) — a detail page calling .map() on it will throw`
    );
  }
}

// cross-file duplicate ids are NOT a routing collision — detail routes are
// category-scoped (e.g. /box-art/:id looks up only within BOX_ART). They just
// mean the same subject is covered in two categories. Report as info.
for (const [id, fileList] of globalIds) {
  if (fileList.length > 1) {
    warnings.push(`id '${id}' appears in multiple categories: ${fileList.join(', ')} (benign; cross-link self-exclusion is by id)`);
  }
}

// The sitemap's per-URL <lastmod> comes from data/lastmod.json; a data edit
// committed without refreshing it leaves the sitemap claiming the old date.
try {
  require('child_process').execFileSync(process.execPath, [path.join(__dirname, 'update-lastmod.js'), '--check'], { stdio: 'pipe' });
} catch (e) {
  warnings.push(String(e.stdout || 'data/lastmod.json is out of date').trim());
}

// games.json is not a data/*.js module, so the loop above never saw it. The
// server indexes every game by developer and genre at boot, so one entry
// missing either field crashes the whole site, not just that page.
try {
  const games = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'games.json'), 'utf8'));
  const required = ['id', 'title', 'platform', 'developer', 'publisher', 'genre', 'description'];
  const ids = new Set();
  games.forEach((g, i) => {
    const where = `games.json[${i}]${g && g.id ? ` (${g.id})` : ''}`;
    for (const k of required) {
      if (typeof g[k] !== 'string' || !g[k].trim()) errors.push(`${where}: missing or empty '${k}'`);
    }
    if (!Number.isInteger(g.year)) errors.push(`${where}: year is not an integer`);
    if (g.id) {
      if ('ownerNote' in g && (typeof g.ownerNote !== 'string' || !g.ownerNote.trim())) errors.push(`${where}: ownerNote is empty`);
      if (g.comparison) {
        const { with: other, text } = g.comparison;
        if (other === g.id || !games.some(x => x.id === other)) errors.push(`${where}: comparison.with '${other}' is not another game`);
        if (typeof text !== 'string' || text.split(/\s+/).length < 40) errors.push(`${where}: comparison.text is missing or under 40 words`);
      }
      if (ids.has(g.id)) errors.push(`${where}: duplicate id`);
      ids.add(g.id);
    }
  });
  totalEntries += games.length;
} catch (e) {
  errors.push(`games.json: ${e.message}`);
}

// Boot check: load server.js with listen() stubbed out, so a crash while
// building indexes at startup (which takes down every page) is a hard error.
try {
  require('child_process').execFileSync(process.execPath, ['-e',
    "require('express').application.listen=function(){return{close(){}}};require(process.argv[1]);process.exit(0)",
    path.join(__dirname, '..', 'server.js')], { stdio: 'pipe', timeout: 120000 });
} catch (e) {
  const msg = String(e.stderr || e.message).split('\n').filter((l) => /Error|server\.js:\d+/.test(l)).slice(0, 3).join(' | ');
  errors.push(`server.js fails to boot: ${msg}`);
}

// Hand-written search snippets: each must fit the 160 characters Google shows
// and must not repeat another page's snippet.
try {
  const metas = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'meta-descriptions.json'), 'utf8'));
  const seen = new Map();
  for (const [p, d] of Object.entries(metas)) {
    if (typeof d !== 'string' || !d.trim()) errors.push(`meta-descriptions.json: ${p} is empty`);
    else if (d.length > 160) errors.push(`meta-descriptions.json: ${p} is ${d.length} characters (max 160)`);
    if (seen.has(d)) warnings.push(`meta-descriptions.json: ${p} repeats ${seen.get(d)}`);
    seen.set(d, p);
  }
} catch (e) {
  if (e.code !== 'ENOENT') errors.push(`meta-descriptions.json: ${e.message}`);
}

console.log(`Validated ${files.length} files, ${totalEntries} entries.`);
if (warnings.length) {
  console.log(`\n${warnings.length} warning(s):`);
  warnings.forEach((w) => console.log('  ! ' + w));
}
if (errors.length) {
  console.log(`\n${errors.length} ERROR(s):`);
  errors.forEach((e) => console.log('  x ' + e));
  process.exit(1);
}
console.log('\nNo hard errors.');
