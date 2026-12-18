// Command-palette data and ranking. Pure functions (no DOM) so they can be unit-tested.
// Static entries cover every page plus the homepage sections; chapters, calculators and
// references are added lazily by palette.mjs from search-index.json, calculators.mjs and
// reference-library.json. tests/palette.test.mjs fails if a page is missing from here.
export const pageItems = [
  {type: 'Page', title: 'Home · Field atlas', href: './', keys: 'home overview petroleum field atlas start', rank: 2},
  {type: 'Page', title: 'OpenDrill Academy', href: './learn.html', keys: 'learn chapters lessons course study foundations professional', rank: 2},
  {type: 'Page', title: 'Engineering calculators', href: './#calculator-section', keys: 'formulas units hydraulics pressure torque drag reports', rank: 2},
  {type: 'Page', title: 'BHA geometry builder', href: './bha.html', keys: 'bottomhole assembly drill collar component sequence length', rank: 2},
  {type: 'Page', title: 'DDR & NPT dashboard', href: './ddr.html', keys: 'daily drilling report rop non-productive time csv downtime', rank: 2},
  {type: 'Page', title: 'Directional survey explorer', href: './survey.html', keys: 'minimum curvature dogleg trajectory azimuth inclination', rank: 2},
  {type: 'Page', title: 'Interview centre', href: './interview.html', keys: 'interview questions practice career technical hr', rank: 2},
  {type: 'Page', title: 'Manuals & references', href: './references.html', keys: 'library books pdf standards textbooks offshore', rank: 2},
  {type: 'Page', title: '3D virtual rig', href: './rig3d.html', keys: 'rig drilling equipment three dimensional explorer', rank: 2},
  {type: 'Page', title: '3D wellbore explorer', href: './wellbore3d.html', keys: 'wellbore casing survey trajectory three dimensional', rank: 2}
];

export const sectionItems = [
  {type: 'Section', title: '3D petroleum field', href: './#field-lab', keys: 'onshore offshore orbit lifecycle atlas stages', rank: 1},
  {type: 'Section', title: 'Field telemetry demo', href: './#field-telemetry', keys: 'synthetic rop torque density scenario', rank: 1},
  {type: 'Section', title: 'Discipline roadmap', href: './#disciplines', keys: 'geoscience reservoir production completions economics hse digital', rank: 1},
  {type: 'Section', title: 'Drilling engineering workspace', href: './#platform', keys: 'labs rig wellbore bha survey ddr', rank: 1}
];

export function normalize(value) {
  return String(value ?? '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ').replace(/\s+/g, ' ').trim();
}

/** Adds cached normalized fields. Returns new objects; inputs are not mutated. */
export function prepare(items) {
  return items.map((item) => ({
    ...item,
    _title: normalize(item.title),
    _hay: normalize([item.title, item.keys, item.type, item.meta].filter(Boolean).join(' '))
  }));
}

/** Every query token must match somewhere; earlier/word-start/title matches rank higher. */
export function rankItems(prepared, query, limit = 40) {
  const q = normalize(query);
  if (!q) return prepared.slice(0, limit);
  const tokens = q.split(' ');
  const scored = [];
  prepared.forEach((item, order) => {
    let score = item.rank || 0;
    for (const token of tokens) {
      if (!item._hay.includes(token)) return;
      if (item._title.startsWith(token)) score += 8;
      else if (item._title.split(' ').some((word) => word.startsWith(token))) score += 5;
      else if (item._title.includes(token)) score += 3;
      else score += 1;
    }
    if (item._title.startsWith(q)) score += 10;
    scored.push({item, score, order});
  });
  scored.sort((a, b) => b.score - a.score || a.order - b.order);
  return scored.slice(0, limit).map((s) => s.item);
}

export const chapterItems = (index) => (index?.chapters || []).map((c) => ({
  type: 'Chapter', title: 'Ch. ' + String(c.n).padStart(2, '0') + ' · ' + c.title, href: c.href,
  keys: 'academy chapter ' + c.n + ' ' + c.level, meta: c.level, rank: 0
}));

export const calculatorItems = (calculators) => (calculators || []).map((c, i) => ({
  type: 'Calculator', title: c.name, href: './#calc-' + (i + 1),
  keys: 'calculator ' + (c.formula || '') + ' ' + (c.note || ''), meta: c.unit || '', rank: 0
}));

const safeExternal = (url) => /^https?:\/\//i.test(String(url || ''));
export const referenceItems = (references) => (Array.isArray(references) ? references : [])
  .filter((r) => r && r.title && safeExternal(r.url))
  .map((r) => ({
    type: 'Reference', title: r.title, href: r.url, external: true,
    keys: [r.publisher, r.category, r.type, r.access, r.description].filter(Boolean).join(' '),
    meta: [r.publisher, r.access].filter(Boolean).join(' · '), rank: 0
  }));
