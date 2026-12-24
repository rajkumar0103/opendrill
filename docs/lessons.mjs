import { adjacent,order } from './sequence.mjs';
import { lessons } from './lessons-data.mjs';
import { createDrillingVisual } from './drilling-visual.mjs';

const byId = new Map(lessons.map((lesson) => [lesson.id, lesson]));
const list = document.querySelector('#lesson-list');
const count = document.querySelector('#lesson-count');
const search = document.querySelector('#lesson-search');
const moduleFilter = document.querySelector('#lesson-module-filter');
document.querySelector('#lesson-total').textContent=lessons.length;
const progressText = document.querySelector('#course-progress');
const position = document.querySelector('#lesson-position');
const kicker = document.querySelector('#lesson-kicker');
const title = document.querySelector('#lesson-title');
const summary = document.querySelector('#lesson-summary');
const time = document.querySelector('#lesson-time');
const source = document.querySelector('#lesson-source');
const complete = document.querySelector('#lesson-complete');
const content = document.querySelector('#lesson-content');
const previous = document.querySelector('#prev-lesson');
const next = document.querySelector('#next-lesson');
const reset = document.querySelector('#reset-progress');
const storageKey = 'opendrill-lessons-progress-v1';
function displayTitle(lesson) {
  return lesson.title.replace(/^\d+[A-Z]?\s*·\s*/, '');
}

function lessonLabel(lesson) {
  const match = lesson.file.match(/^(\d+[a-z]?)/i);
  return match ? match[1].toUpperCase() : 'LC';
}

const groups = [
  ['foundations', 'Foundations'],
  ['drilling', 'Drilling engineering'],
  ['reservoir', 'Reservoir, testing and economics'],
  ['integrated', 'Integrated view'],
];

let activeId = null;
let completed = readProgress();

function readProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) ?? '[]');
    return new Set(Array.isArray(saved) ? saved.filter((id) => byId.has(id)) : []);
  } catch {
    return new Set();
  }
}

function saveProgress() {
  try {
    localStorage.setItem(storageKey, JSON.stringify([...completed]));
  } catch {
    // Progress remains available for this page view if storage is blocked.
  }
}

function idFromHash() {
  const value = decodeURIComponent(location.hash.replace(/^#/, ''));
  return value.startsWith('lesson-') ? value.slice(7) : '';
}

function enhanceFieldTerms(root) {
  for (const paragraph of root.querySelectorAll('p')) {
    const label = paragraph.textContent.trim().replace(/\s+/g, ' ').toLowerCase();
    if (label !== 'where:') continue;
    const terms = paragraph.nextElementSibling;
    if (!terms || terms.tagName !== 'UL') continue;
    paragraph.textContent = 'Oilfield terms and units';
    paragraph.classList.add('field-terms-label');
    terms.classList.add('field-terms');
  }
}

function calculationContext(block) {
  let node = block.previousElementSibling;
  for (let step = 0; node && step < 6; step += 1) {
    if (/^H[1-6]$/.test(node.tagName)) {
      return /\b(example|worked|exercise|scenario|case|calculation)/i.test(node.textContent);
    }
    node = node.previousElementSibling;
  }
  return false;
}

function enhanceCalculations(root) {
  const blocks = [...root.querySelectorAll('.lesson-math')];
  for (const first of blocks) {
    if (first.closest('.calc-walkthrough') || !calculationContext(first)) continue;
    const group = [first];
    let sibling = first.nextElementSibling;
    while (sibling?.classList.contains('lesson-math')) {
      group.push(sibling);
      sibling = sibling.nextElementSibling;
    }
    if (group.length < 2) continue;

    const parent = first.parentElement;
    const walkthrough = document.createElement('div');
    const head = document.createElement('div');
    const heading = document.createElement('span');
    const toggle = document.createElement('button');
    const steps = document.createElement('div');
    const controls = document.createElement('div');
    walkthrough.className = 'calc-walkthrough';
    walkthrough.dataset.current = '1';
    head.className = 'calc-walkthrough-head';
    heading.className = 'calc-walkthrough-title';
    heading.textContent = `Worked calculation · ${group.length} steps`;
    toggle.type = 'button';
    toggle.className = 'calc-toggle';
    toggle.textContent = 'Step through';
    steps.className = 'calc-steps';

    head.append(heading, toggle);
    walkthrough.append(head, steps);
    parent.insertBefore(walkthrough, first);

    group.forEach((block, index) => {
      const step = document.createElement('div');
      const stepHead = document.createElement('div');
      const number = document.createElement('span');
      const name = document.createElement('span');
      step.className = 'calc-step';
      step.dataset.step = String(index + 1);
      stepHead.className = 'calc-step-head';
      number.className = 'calc-step-number';
      number.textContent = `Step ${index + 1}`;
      name.className = 'calc-step-name';
      name.textContent = index === 0
        ? 'Set up the oilfield calculation'
        : index === group.length - 1
          ? 'Read the result and field units'
          : 'Carry through the units';
      stepHead.append(number, name);
      step.append(stepHead, block);
      steps.append(step);
    });

    controls.className = 'calc-stepper-controls';
    controls.innerHTML = '<button type="button" class="calc-prev">Back</button><span class="calc-progress" aria-live="polite">Step 1 of 3</span><button type="button" class="calc-next">Next step</button><button type="button" class="calc-show-all">Show all</button>';
    controls.querySelector('.calc-progress').textContent = `Step 1 of ${group.length}`;
    walkthrough.append(controls);
  }
}

function createEarthExplorer() {
  const layers = {
    crust: {
      name: 'Crust',
      meta: 'Continental and oceanic crust',
      text: 'The thin rocky outer layer. Sedimentary basins in the crust contain the source, reservoir and seal rocks that hold most oil and gas targets.',
    },
    mantle: {
      name: 'Mantle',
      meta: 'Hot rock below the crust',
      text: 'Hot, slowly flowing rock beneath the crust. The mantle influences heat flow and basin evolution, but it is not a petroleum reservoir.',
    },
    'outer-core': {
      name: 'Outer core',
      meta: 'Liquid metal layer',
      text: 'A liquid iron-rich layer deep inside the Earth. It is far below the depth and temperature range of petroleum systems.',
    },
    'inner-core': {
      name: 'Inner core',
      meta: 'Solid metal centre',
      text: 'The solid metal centre of the Earth under extreme pressure. It has no role in oil and gas accumulation.',
    },
  };
  const wrap = document.createElement('div');
  wrap.className = 'diagram-card earth-explorer';
  wrap.innerHTML = `<div class="diagram-head"><div><span class="diagram-kicker">Interactive cross-section</span><strong>Earth structure</strong><small>Select a layer to see its role in the petroleum system.</small></div></div><div class="earth-layout"><svg class="earth-visual" viewBox="0 0 320 260" role="group" aria-label="Cross-section of Earth layers"><defs><radialGradient id="earth-crust" cx="38%" cy="32%"><stop offset="0" stop-color="#81c784"/><stop offset="1" stop-color="#3d7d59"/></radialGradient><radialGradient id="earth-mantle" cx="40%" cy="30%"><stop offset="0" stop-color="#e59a54"/><stop offset="1" stop-color="#9c4f2b"/></radialGradient><radialGradient id="earth-outer-core" cx="38%" cy="34%"><stop offset="0" stop-color="#f4c25d"/><stop offset="1" stop-color="#c17b28"/></radialGradient><radialGradient id="earth-inner-core" cx="36%" cy="34%"><stop offset="0" stop-color="#fff1a8"/><stop offset="1" stop-color="#e0a636"/></radialGradient></defs><circle class="earth-layer" data-earth-layer="crust" cx="160" cy="130" r="116" fill="url(#earth-crust)" role="button" tabindex="0" aria-label="Crust"/><circle class="earth-layer" data-earth-layer="mantle" cx="160" cy="130" r="98" fill="url(#earth-mantle)" role="button" tabindex="0" aria-label="Mantle"/><circle class="earth-layer" data-earth-layer="outer-core" cx="160" cy="130" r="62" fill="url(#earth-outer-core)" role="button" tabindex="0" aria-label="Outer core"/><circle class="earth-layer" data-earth-layer="inner-core" cx="160" cy="130" r="32" fill="url(#earth-inner-core)" role="button" tabindex="0" aria-label="Inner core"/><circle cx="160" cy="130" r="116" fill="none" stroke="#c7e8e7" stroke-opacity=".45" stroke-width="1.5"/></svg><div class="earth-controls"><div class="earth-legend" role="group" aria-label="Earth layers"></div><div class="earth-detail" aria-live="polite"><span class="earth-detail-name"></span><strong class="earth-detail-meta"></strong><p></p></div></div></div>`;
  const legend = wrap.querySelector('.earth-legend');
  const detailName = wrap.querySelector('.earth-detail-name');
  const detailMeta = wrap.querySelector('.earth-detail-meta');
  const detailText = wrap.querySelector('.earth-detail p');
  const buttons = new Map();
  for (const [key, layer] of Object.entries(layers)) {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.earthLayer = key;
    button.setAttribute('aria-pressed', 'false');
    button.innerHTML = `<span class="earth-swatch ${key}"></span><span>${layer.name}<small>${layer.meta}</small></span>`;
    legend.append(button);
    buttons.set(key, button);
  }
  function selectLayer(key) {
    const layer = layers[key];
    if (!layer) return;
    for (const [name, button] of buttons) button.setAttribute('aria-pressed', name === key ? 'true' : 'false');
    for (const circle of wrap.querySelectorAll('.earth-layer')) circle.classList.toggle('is-active', circle.dataset.earthLayer === key);
    detailName.textContent = layer.meta;
    detailMeta.textContent = layer.name;
    detailText.textContent = layer.text;
  }
  wrap.addEventListener('click', (event) => {
    const target = event.target.closest('[data-earth-layer]');
    if (target) selectLayer(target.dataset.earthLayer);
  });
  wrap.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const target = event.target.closest('[data-earth-layer]');
    if (!target) return;
    event.preventDefault();
    selectLayer(target.dataset.earthLayer);
  });
  selectLayer('crust');
  return wrap;
}

function parseTreeText(text) {
  const root = { label: 'Structure', depth: -1, children: [] };
  const stack = [root];
  for (const raw of text.split('\n')) {
    const line = raw.trimEnd();
    if (!line.trim() || /^[│\s]+$/.test(line)) continue;
    let label = line.trim();
    let depth = 0;
    const branch = line.match(/^(.*?)(?:├──|└──)\s*(.+)$/);
    if (branch) {
      label = branch[2].replace(/^[─\-]+\s*/, '').trim();
      depth = Math.max(1, Math.floor(branch[1].replace(/[^│ ]/g, '').length / 4) + 1);
    }
    if (!label) continue;
    const node = { label, depth, children: [] };
    while (stack.length > 1 && stack[stack.length - 1].depth >= depth) stack.pop();
    stack[stack.length - 1].children.push(node);
    stack.push(node);
  }
  return root.children.length === 1 ? root.children[0] : root;
}

function treeNodeElement(node) {
  const holder = document.createElement('div');
  holder.className = 'tree-node';
  if (!node.children.length) {
    const leaf = document.createElement('div');
    leaf.className = 'tree-leaf';
    leaf.textContent = node.label;
    holder.append(leaf);
    return holder;
  }
  const branch = document.createElement('details');
  const summary = document.createElement('summary');
  const children = document.createElement('div');
  branch.open = true;
  branch.className = 'tree-branch';
  summary.textContent = node.label;
  children.className = 'tree-children';
  for (const child of node.children) children.append(treeNodeElement(child));
  branch.append(summary, children);
  holder.append(branch);
  return holder;
}

function createTreeDiagram(tree) {
  const wrap = document.createElement('div');
  wrap.className = 'diagram-card tree-diagram';
  const head = document.createElement('div');
  const copy = document.createElement('div');
  const kicker = document.createElement('span');
  const title = document.createElement('strong');
  const note = document.createElement('small');
  head.className = 'diagram-head';
  kicker.className = 'diagram-kicker';
  kicker.textContent = 'Interactive structure';
  title.textContent = 'Branch explorer';
  note.textContent = 'Select a branch to expand or collapse it.';
  copy.append(kicker, title, note);
  head.append(copy);
  wrap.append(head, treeNodeElement(tree));
  return wrap;
}

function parseFlowLabels(text) {
  const labels = [];
  for (const raw of text.split('\n')) {
    let line = raw.trim();
    if (!line || /^[↓↑→←\s]+$/.test(line) || /^[─=_\-]+$/.test(line)) continue;
    line = line.replace(/^[↓↑→←]\s*/, '').replace(/\s*[↓↑→←]$/, '').trim();
    if (line) labels.push(line);
  }
  return labels;
}

function parsePathLabels(text) {
  const labels = [];
  for (const raw of text.split('\n')) {
    let line = raw.trim();
    if (!line) continue;
    line = line.replace(/[│↓↑→←]/g, ' ').trim();
    if (!line || /^[─=_\-]+$/.test(line)) continue;
    labels.push(line);
  }
  return labels;
}

function labelsFromArrowLine(text) {
  const line = text.split('\n').find((item) => item.includes('→'));
  return line ? line.split('→').map((item) => item.trim()).filter(Boolean) : [];
}

function createFlowDiagram(labels, options = {}) {
  const wrap = document.createElement('div');
  const head = document.createElement('div');
  const copy = document.createElement('div');
  const kicker = document.createElement('span');
  const title = document.createElement('strong');
  const next = document.createElement('button');
  const list = document.createElement('ol');
  const status = document.createElement('p');
  const buttons = [];
  let current = -1;
  wrap.className = 'diagram-card flow-diagram';
  head.className = 'diagram-head';
  kicker.className = 'diagram-kicker';
  kicker.textContent = options.kicker || 'Interactive process';
  title.textContent = options.title || 'Step through the sequence';
  copy.append(kicker, title);
  if (options.note) {
    const note = document.createElement('small');
    note.textContent = options.note;
    copy.append(note);
  }
  next.type = 'button';
  next.className = 'flow-next';
  next.textContent = 'Next step';
  head.append(copy, next);
  list.className = 'flow-list';
  status.className = 'flow-status';
  status.setAttribute('aria-live', 'polite');
  status.textContent = 'Select a step or use Next step.';
  labels.forEach((label, index) => {
    const item = document.createElement('li');
    const button = document.createElement('button');
    const number = document.createElement('span');
    const text = document.createElement('span');
    button.type = 'button';
    button.className = 'flow-step';
    button.setAttribute('aria-pressed', 'false');
    number.className = 'flow-number';
    number.textContent = String(index + 1).padStart(2, '0');
    text.textContent = label;
    button.append(number, text);
    buttons.push(button);
    item.append(button);
    list.append(item);
  });
  function setCurrent(index) {
    current = index;
    buttons.forEach((button, buttonIndex) => {
      const active = buttonIndex === index;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    if (index >= 0) status.textContent = `Step ${index + 1} of ${labels.length}: ${labels[index]}`;
    next.textContent = index === labels.length - 1 ? 'Restart' : 'Next step';
  }
  next.addEventListener('click', () => setCurrent(current >= labels.length - 1 ? 0 : current + 1));
  buttons.forEach((button, index) => button.addEventListener('click', () => setCurrent(index)));
  wrap.append(head, list, status);
  return wrap;
}

function createStaticDiagram({ className = '', kicker = 'Visual diagram', title, note = '', body }) {
  const wrap = document.createElement('div');
  wrap.className = `diagram-card visual-card ${className}`.trim();
  wrap.innerHTML = `<div class="diagram-head"><div><span class="diagram-kicker">${kicker}</span><strong>${title}</strong>${note ? `<small>${note}</small>` : ''}</div></div><div class="static-diagram-body">${body}</div>`;
  return wrap;
}

function createFactComparison({ title, note, items, kicker = 'Field interpretation' }) {
  const rows = items.map(({ label, result }) => `<div class="visual-fact"><span class="visual-fact-label">${label}</span><span class="visual-fact-arrow" aria-hidden="true">→</span><span class="visual-fact-result">${result}</span></div>`).join('');
  return createStaticDiagram({
    title,
    note,
    kicker,
    body: `<div class="visual-facts">${rows}</div>`,
  });
}

function createFluidStack({ title, note, layers, kicker = 'Geology sketch' }) {
  const stack = layers.map(({ label, tone }) => `<div class="fluid-layer ${tone}">${label}</div>`).join('');
  return createStaticDiagram({
    title,
    note,
    kicker,
    body: `<div class="fluid-stack" role="img" aria-label="${title}">${stack}</div>`,
  });
}

function createPoreDiagram() {
  return createStaticDiagram({
    title: 'Pore-scale view of reservoir rock',
    note: 'Oil and water share the connected pore space. The narrow pore throat controls capillary entry and adds resistance to flow.',
    kicker: 'Pore-scale diagram',
    body: `<svg class="diagram-svg" viewBox="0 0 520 300" role="img" aria-label="Rock grains, pore throat, oil and water in a reservoir rock">
      <defs><linearGradient id="pore-oil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6aa85e"/><stop offset="1" stop-color="#3e7e59"/></linearGradient><linearGradient id="pore-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f92c9"/><stop offset="1" stop-color="#286589"/></linearGradient></defs>
      <rect x="18" y="18" width="484" height="264" rx="16" fill="#081c28" stroke="#31586a"/>
      <circle cx="108" cy="112" r="70" fill="#526873"/><circle cx="130" cy="232" r="56" fill="#5d737c"/><circle cx="412" cy="112" r="70" fill="#526873"/><circle cx="390" cy="232" r="56" fill="#5d737c"/>
      <path d="M190 62 Q258 118 232 148 Q218 164 232 180 Q258 210 190 248 H330 Q262 210 288 180 Q302 164 288 148 Q262 118 330 62 Z" fill="#0b2a38" stroke="#78afa9" stroke-width="2"/>
      <path d="M196 70 Q254 120 235 146 L285 146 Q266 120 324 70 Z" fill="url(#pore-oil)"/>
      <path d="M235 172 Q218 194 252 220 Q266 232 280 220 Q314 194 285 172 Z" fill="url(#pore-water)"/>
      <circle cx="220" cy="158" r="13" fill="#6d838b"/><circle cx="300" cy="158" r="13" fill="#6d838b"/>
      <path d="M220 158 H300" stroke="#f0c96b" stroke-width="2" stroke-dasharray="4 4"/>
      <text x="260" y="36" text-anchor="middle" fill="#e2f6f2" font-size="13" font-weight="700">Pore throat is the narrow connection</text>
      <path d="M260 42 V132" stroke="#f0c96b" stroke-width="2" marker-end="url(#arrow-pore)"/><defs><marker id="arrow-pore" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" fill="#f0c96b"/></marker></defs>
      <text x="108" y="96" text-anchor="middle" fill="#e4f5f2" font-size="12" font-weight="700">Rock grain</text>
      <text x="412" y="96" text-anchor="middle" fill="#e4f5f2" font-size="12" font-weight="700">Rock grain</text>
      <text x="260" y="126" text-anchor="middle" fill="#dff7df" font-size="13" font-weight="700">oil</text>
      <text x="260" y="238" text-anchor="middle" fill="#dff3ff" font-size="13" font-weight="700">water</text>
      <text x="260" y="278" text-anchor="middle" fill="#9fc1cb" font-size="11">Connected pore space between grains</text>
    </svg>`,
  });
}

function createPressureMap() {
  return createStaticDiagram({
    title: 'Pressure drive from reservoir to well',
    note: 'Fluid moves from higher pressure in the reservoir toward the lower-pressure wellbore. The pressure difference is the drawdown that drives inflow.',
    kicker: 'Reservoir pressure sketch',
    body: `<svg class="diagram-svg" viewBox="0 0 520 220" role="img" aria-label="High pressure at the reservoir boundary and low pressure at the well">
      <defs><linearGradient id="pressure-band" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c8883d"/><stop offset="1" stop-color="#2e7992"/></linearGradient><marker id="arrow-pressure" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#f0c96b"/></marker></defs>
      <text x="50" y="36" fill="#f0c96b" font-size="13" font-weight="700">High pressure</text><text x="390" y="36" fill="#8dd6e6" font-size="13" font-weight="700">Low pressure</text>
      <rect x="50" y="88" width="420" height="58" rx="12" fill="url(#pressure-band)" opacity=".82"/>
      <line x1="50" y1="168" x2="470" y2="168" stroke="#6f939d" stroke-width="2"/><line x1="470" y1="60" x2="470" y2="180" stroke="#9bcdd5" stroke-width="8" stroke-linecap="round"/>
      <path d="M86 117 H400" stroke="#fff3bd" stroke-width="3" stroke-dasharray="8 7" marker-end="url(#arrow-pressure)"/>
      <text x="82" y="177" fill="#d9ebef" font-size="12">Reservoir boundary</text><text x="454" y="198" fill="#d9ebef" font-size="12">Well</text>
      <text x="108" y="120" fill="#fff8de" font-size="12" font-weight="700">P₁</text><text x="424" y="120" fill="#e6fbff" font-size="12" font-weight="700">P₂</text>
      <text x="260" y="186" text-anchor="middle" fill="#a9c4cc" font-size="11">Flow toward the lower-pressure wellbore</text>
    </svg>`,
  });
}

function createRadialFlow() {
  return createStaticDiagram({
    title: 'Near-wellbore radial flow',
    note: 'In a top view, reservoir fluid converges from all directions toward the well. Most pressure loss occurs near the wellbore, where flow area is smallest.',
    kicker: 'Top-view reservoir sketch',
    body: `<svg class="diagram-svg" viewBox="0 0 460 310" role="img" aria-label="Top view of radial flow converging toward a well">
      <defs><marker id="arrow-radial" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#83d4ce"/></marker></defs>
      <circle cx="230" cy="155" r="128" fill="#0d2b39" stroke="#3e6876" stroke-width="2"/><circle cx="230" cy="155" r="34" fill="#1b4f5d" stroke="#9edbd4" stroke-width="4"/><text x="230" y="159" text-anchor="middle" fill="#effffb" font-size="12" font-weight="700">WELL</text>
      <g stroke="#83d4ce" stroke-width="3" marker-end="url(#arrow-radial)"><path d="M230 38 V112"/><path d="M230 272 V198"/><path d="M113 155 H184"/><path d="M347 155 H276"/><path d="M147 72 L194 119"/><path d="M313 72 L266 119"/><path d="M147 238 L194 191"/><path d="M313 238 L266 191"/></g>
      <text x="230" y="22" text-anchor="middle" fill="#dff7f3" font-size="12" font-weight="700">Reservoir flow</text>
      <text x="230" y="300" text-anchor="middle" fill="#9fc1cb" font-size="11">Flow converges radially toward the wellbore</text>
    </svg>`,
  });
}

function createCuttingsBedDiagram() {
  return createStaticDiagram({
    title: 'Cuttings bed in a high-angle well',
    note: 'At high angle, cuttings can settle on the lower side of the hole. The bed reduces flow area, raises equivalent circulating density and increases torque and drag.',
    kicker: 'Wellbore sketch',
    body: `<svg class="diagram-svg" viewBox="0 0 560 230" role="img" aria-label="Cuttings bed on the lower side of a high-angle wellbore">
      <defs><marker id="arrow-cuttings" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#80d4cf"/></marker></defs>
      <rect x="35" y="54" width="490" height="128" rx="64" fill="#0a2230" stroke="#557783" stroke-width="3"/>
      <path d="M86 158 Q280 140 474 158 V182 H86 Z" fill="#8d6b47" stroke="#c49b66" stroke-width="2"/>
      <g fill="#d5b17c"><circle cx="132" cy="163" r="7"/><circle cx="174" cy="158" r="8"/><circle cx="218" cy="160" r="6"/><circle cx="263" cy="156" r="8"/><circle cx="309" cy="158" r="7"/><circle cx="356" cy="158" r="8"/><circle cx="402" cy="160" r="6"/><circle cx="447" cy="163" r="7"/></g>
      <path d="M88 104 H430" stroke="#80d4cf" stroke-width="4" stroke-dasharray="8 7" marker-end="url(#arrow-cuttings)"/>
      <text x="254" y="92" text-anchor="middle" fill="#dff7f3" font-size="13" font-weight="700">Mud flow</text>
      <text x="68" y="42" fill="#d9ebef" font-size="12">Upper side of hole</text><text x="68" y="212" fill="#e9cba2" font-size="12">Cuttings bed on lower side</text>
      <text x="478" y="42" fill="#9fc1cb" font-size="11">High-angle wellbore</text>
    </svg>`,
  });
}

function createPlateShearDiagram() {
  return createStaticDiagram({
    title: 'Shear between moving plates',
    note: 'The top plate drags fluid to the right while the bottom plate stays still. Fluid velocity changes across the gap, creating shear stress.',
    kicker: 'Fluid mechanics sketch',
    body: `<svg class="diagram-svg" viewBox="0 0 520 240" role="img" aria-label="Fluid between a moving top plate and a stationary bottom plate">
      <defs><marker id="arrow-plate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#f0c96b"/></marker></defs>
      <rect x="58" y="48" width="404" height="14" rx="7" fill="#718890"/><text x="58" y="32" fill="#f4d78f" font-size="13" font-weight="700">Top plate moves right</text><path d="M382 55 H472" stroke="#f0c96b" stroke-width="3" marker-end="url(#arrow-plate)"/>
      <rect x="58" y="188" width="404" height="14" rx="7" fill="#3b5663"/><text x="58" y="224" fill="#b7ced6" font-size="12">Bottom plate remains still</text>
      <text x="260" y="121" text-anchor="middle" fill="#e5f8f4" font-size="15" font-weight="700">Fluid</text>
      <g stroke="#82d3cb" stroke-width="2.5" marker-end="url(#arrow-plate)"><path d="M94 166 H170"/><path d="M112 140 H212"/><path d="M132 114 H250"/><path d="M152 88 H286"/></g>
      <text x="380" y="166" fill="#9fc1cb" font-size="10">slow</text><text x="380" y="88" fill="#9fc1cb" font-size="10">fast</text>
    </svg>`,
  });
}

function createFlowRegimeDiagram(kind) {
  const turbulent = kind === 'turbulent';
  const title = turbulent ? 'Turbulent flow' : 'Laminar flow';
  const note = turbulent
    ? 'Turbulent flow has chaotic eddies and mixing across the flow path. It costs more pressure than laminar flow at the same rate.'
    : 'Laminar flow moves in orderly layers. The streamlines stay parallel and slide past one another.';
  const lines = turbulent
    ? `<path d="M74 104 C112 78 154 130 192 104 S272 78 310 104 S392 130 446 104" fill="none"/>
       <path d="M74 132 C118 108 150 158 194 132 S274 106 314 132 S394 158 446 132" fill="none"/>
       <path d="M74 160 C112 134 156 186 194 160 S274 134 312 160 S394 186 446 160" fill="none"/>`
    : `<path d="M74 104 H446"/><path d="M74 132 H446"/><path d="M74 160 H446"/>`;
  return createStaticDiagram({
    title,
    note,
    kicker: 'Flow-regime sketch',
    body: `<svg class="diagram-svg" viewBox="0 0 520 230" role="img" aria-label="${title} between two boundaries">
      <defs><marker id="arrow-regime" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#86d5ce"/></marker></defs>
      <text x="56" y="38" fill="#e0f7f3" font-size="13" font-weight="700">Flow direction</text><path d="M210 34 H442" stroke="#86d5ce" stroke-width="3" marker-end="url(#arrow-regime)"/>
      <line x1="56" y1="76" x2="464" y2="76" stroke="#607d89" stroke-width="6" stroke-linecap="round"/><line x1="56" y1="188" x2="464" y2="188" stroke="#607d89" stroke-width="6" stroke-linecap="round"/>
      <g stroke="#86d5ce" stroke-width="3" marker-end="url(#arrow-regime)">${lines}</g>
      <text x="260" y="214" text-anchor="middle" fill="#9fc1cb" font-size="11">${turbulent ? 'Eddies and mixing across the flow path' : 'Orderly layers with parallel streamlines'}</text>
    </svg>`,
  });
}

function createRheologyDiagram(withYieldPoint) {
  const title = withYieldPoint ? 'Yield-point rheology' : 'Shear stress vs shear rate';
  const note = withYieldPoint
    ? 'A yield-point fluid does not flow until the stress exceeds the yield point. After that, the shear-stress line rises with shear rate.'
    : 'The slope of the shear-stress line represents viscosity. A steeper line means a more viscous fluid.';
  const startX = withYieldPoint ? 128 : 86;
  return createStaticDiagram({
    title,
    note,
    kicker: 'Rheology sketch',
    body: `<svg class="diagram-svg" viewBox="0 0 500 250" role="img" aria-label="${title}">
      <defs><marker id="arrow-rheology" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#f0c96b"/></marker></defs>
      <line x1="76" y1="196" x2="440" y2="196" stroke="#8daab4" stroke-width="2"/><line x1="76" y1="196" x2="76" y2="42" stroke="#8daab4" stroke-width="2"/>
      <text x="426" y="220" text-anchor="end" fill="#b9d2da" font-size="11">shear rate</text><text x="34" y="52" fill="#b9d2da" font-size="11">shear stress</text>
      <path d="M${startX} 172 L400 62" stroke="#86d5ce" stroke-width="4" stroke-linecap="round"/>
      ${withYieldPoint ? '<circle cx="128" cy="172" r="6" fill="#f0c96b"/><text x="128" y="154" text-anchor="middle" fill="#f0c96b" font-size="11" font-weight="700">yield point</text>' : ''}
      <path d="M86 196 H420" stroke="#617f8b" stroke-width="1.5" stroke-dasharray="4 5"/>
      <text x="260" y="228" text-anchor="middle" fill="#9fc1cb" font-size="11">${withYieldPoint ? 'Flow begins after the yield stress is exceeded' : 'Line slope indicates viscosity'}</text>
    </svg>`,
  });
}

function createAnticlineTrapDiagram() {
  return createStaticDiagram({
    title: 'Anticline trap',
    note: 'The arched seal traps buoyant gas and oil at the top of the fold. Water occupies the lower part of the reservoir.',
    kicker: 'Geology sketch',
    body: `<svg class="diagram-svg" viewBox="0 0 540 280" role="img" aria-label="Anticline trap with seal, gas, oil and water">
      <path d="M62 186 Q270 24 478 186" fill="none" stroke="#71818c" stroke-width="16" stroke-linecap="round"/>
      <path d="M92 205 Q270 62 448 205 L422 236 Q270 110 118 236 Z" fill="#244651" stroke="#5b8b93" stroke-width="2"/>
      <path d="M118 236 Q270 111 422 236 Q270 188 118 236 Z" fill="#3c88b4" opacity=".85"/>
      <path d="M206 190 Q270 150 334 190 Q292 222 248 222 Q218 212 206 190 Z" fill="#5e9b64" opacity=".9"/>
      <path d="M220 166 Q270 126 320 166 Q288 194 252 194 Q230 186 220 166 Z" fill="#d08b46" opacity=".9"/>
      <text x="270" y="42" text-anchor="middle" fill="#dceef2" font-size="13" font-weight="700">Seal rock</text>
      <text x="270" y="160" text-anchor="middle" fill="#fff0d5" font-size="12" font-weight="700">Gas</text><text x="270" y="207" text-anchor="middle" fill="#e8ffdf" font-size="12" font-weight="700">Oil</text><text x="270" y="231" text-anchor="middle" fill="#dff4ff" font-size="12" font-weight="700">Water</text>
      <text x="70" y="262" fill="#9fc1cb" font-size="11">Reservoir</text>
    </svg>`,
  });
}

function createFaultTrapDiagram() {
  return createStaticDiagram({
    title: 'Fault trap',
    note: 'A sealing fault can place reservoir rock against impermeable shale. Hydrocarbons accumulate where the fault and seal block upward migration.',
    kicker: 'Geology sketch',
    body: `<svg class="diagram-svg" viewBox="0 0 540 280" role="img" aria-label="Fault trap with reservoir sand, fault and shale seal">
      <rect x="50" y="96" width="208" height="116" rx="8" fill="#2b5360" stroke="#63919a" stroke-width="2"/>
      <rect x="294" y="72" width="196" height="140" rx="8" fill="#46566a" stroke="#8491a0" stroke-width="2"/>
      <path d="M258 56 L292 226" stroke="#f0c96b" stroke-width="6" stroke-dasharray="10 7"/><path d="M274 56 L308 226" stroke="#f0c96b" stroke-width="1.5"/>
      <path d="M72 132 Q150 108 238 132 L238 178 Q150 150 72 176 Z" fill="#d08b46" opacity=".86"/><path d="M72 176 Q150 150 238 176 V204 H72 Z" fill="#4f91ba" opacity=".82"/>
      <text x="154" y="158" text-anchor="middle" fill="#fff0d5" font-size="12" font-weight="700">Oil and gas</text><text x="154" y="194" text-anchor="middle" fill="#dff4ff" font-size="12" font-weight="700">Water</text>
      <text x="154" y="84" text-anchor="middle" fill="#dceef2" font-size="12" font-weight="700">Reservoir sand</text><text x="392" y="60" text-anchor="middle" fill="#dceef2" font-size="12" font-weight="700">Shale seal</text><text x="281" y="248" text-anchor="middle" fill="#f0c96b" font-size="11" font-weight="700">Sealing fault</text>
      <text x="392" y="150" text-anchor="middle" fill="#c9d7df" font-size="11">impermeable barrier</text>
    </svg>`,
  });
}

function enhanceDiagrams(root) {
  for (const pre of [...root.querySelectorAll('pre')]) {
    const code = pre.querySelector('code');
    if (!code) continue;
    const text = code.textContent.trim();
    if (!text) continue;
    if (text.startsWith('Well planning') && text.includes('Spud well and drill conductor hole')) {
      pre.replaceWith(createDrillingVisual());
      continue;
    }
    if (/^Surface\s*\n[\s\S]*├── Crust[\s\S]*└── Core/.test(text)) {
      pre.replaceWith(createEarthExplorer());
      continue;
    }
    if (text.startsWith('Top plate moves right')) {
      pre.replaceWith(createPlateShearDiagram());
      continue;
    }
    if (text.startsWith('Flow direction')) {
      pre.replaceWith(createFlowRegimeDiagram(text.includes('~') ? 'turbulent' : 'laminar'));
      continue;
    }
    if (text.startsWith('Shear stress')) {
      pre.replaceWith(createRheologyDiagram(text.includes('Yield point')));
      continue;
    }
    if (text.startsWith('Increasing water saturation')) {
      pre.replaceWith(createFactComparison({
        title: 'Water saturation effect',
        note: 'As water saturation rises, the relative flow capacity for oil falls while the relative flow capacity for water rises.',
        items: [
          { label: 'Water saturation rises', result: 'Oil relative flow capacity decreases' },
          { label: 'Water saturation rises', result: 'Water relative flow capacity increases' },
        ],
      }));
      continue;
    }
    if (text.startsWith('High gamma ray')) {
      pre.replaceWith(createFactComparison({
        title: 'Gamma-ray interpretation',
        note: 'Gamma ray responds mainly to naturally radioactive clay and shale. It is a lithology and shale-volume indicator, not a direct hydrocarbon measurement.',
        items: [
          { label: 'High gamma ray', result: 'Commonly shale or clay-rich rock' },
          { label: 'Low gamma ray', result: 'Commonly cleaner sandstone, limestone or dolomite' },
        ],
      }));
      continue;
    }
    if (text.startsWith('Low resistivity')) {
      pre.replaceWith(createFactComparison({
        title: 'Resistivity interpretation',
        note: 'Resistivity must be interpreted with porosity, water salinity and rock texture. High resistivity can mean hydrocarbons, but it can also mean a tight rock.',
        items: [
          { label: 'Low resistivity', result: 'Often saline formation water' },
          { label: 'High resistivity', result: 'Often hydrocarbons or tight rock' },
        ],
      }));
      continue;
    }
    if (text.startsWith('Seal rock') && text.includes('/\\')) {
      pre.replaceWith(createAnticlineTrapDiagram());
      continue;
    }
    if (text.startsWith('Seal rock') && text.includes('Gas') && text.includes('Oil') && text.includes('Water')) {
      pre.replaceWith(createFluidStack({
        title: 'Fluid contacts in a trap',
        note: 'Gas, oil and water segregate by density when the trap is filled. The seal prevents upward escape.',
        layers: [
          { label: 'Seal rock', tone: 'seal' },
          { label: 'Gas', tone: 'gas' },
          { label: 'Oil', tone: 'oil' },
          { label: 'Water', tone: 'water' },
          { label: 'Reservoir rock', tone: 'reservoir' },
        ],
      }));
      continue;
    }
    if (text.startsWith('Reservoir sand') && text.includes('Fault')) {
      pre.replaceWith(createFaultTrapDiagram());
      continue;
    }
    if (text.startsWith('Reservoir rock') && text.includes('Rock grain')) {
      pre.replaceWith(createPoreDiagram());
      continue;
    }
    if (text.startsWith('High pressure') && text.includes('Reservoir boundary')) {
      pre.replaceWith(createPressureMap());
      continue;
    }
    if (text.startsWith('Top view') && text.includes('Reservoir flow')) {
      pre.replaceWith(createRadialFlow());
      continue;
    }
    if (text.startsWith('Seal') && text.includes('Gas cap')) {
      pre.replaceWith(createFluidStack({
        title: 'Gas-cap and fluid contacts',
        note: 'Gas forms a cap above oil, and water lies below the oil zone. Contacts move as pressure changes and fluids are produced.',
        layers: [
          { label: 'Seal', tone: 'seal' },
          { label: 'Gas cap', tone: 'gas' },
          { label: 'Oil zone', tone: 'oil' },
          { label: 'Water zone', tone: 'water' },
        ],
      }));
      continue;
    }
    if (text.startsWith('Surface') && text.includes('Target') && text.includes('▼')) {
      pre.replaceWith(createFlowDiagram(parsePathLabels(text), {
        title: 'Vertical well target',
        note: 'The planned vertical path runs from surface to the geological target.',
      }));
      continue;
    }
    if (text.startsWith('Surface') && text.includes('Bottom of hole')) {
      pre.replaceWith(createFlowDiagram(parsePathLabels(text), {
        title: 'Drillstring and BHA schematic',
        note: 'Components are ordered from surface toward the bit at the bottom of the hole.',
      }));
      continue;
    }
    if (text.startsWith('Drill pipe') && text.includes('MWD / LWD tools') && text.includes('Bottom of hole')) {
      pre.replaceWith(createFlowDiagram(parsePathLabels(text), {
        title: 'MWD/LWD bottomhole assembly',
        note: 'The logging tools sit above the motor or rotary steerable system and the bit.',
      }));
      continue;
    }
    if (text.startsWith('High-angle wellbore')) {
      pre.replaceWith(createCuttingsBedDiagram());
      continue;
    }
    if (text.startsWith('Normal trend') && text.includes('Abnormal trend')) {
      pre.replaceWith(createFactComparison({
        title: 'Torque-and-drag trend check',
        note: 'A rising trend is not automatically a problem, but a departure from the expected model requires investigation.',
        kicker: 'Drilling surveillance',
        items: [
          { label: 'Normal trend', result: 'Torque and drag follow the expected model' },
          { label: 'Abnormal trend', result: 'Torque or drag rises above the model; investigate hole condition, cuttings, trajectory, BHA, mud, formation and operational history' },
        ],
      }));
      continue;
    }
    if (text.startsWith('Mud tanks → Mud pumps')) {
      pre.replaceWith(createFlowDiagram([
        'Mud tanks',
        'Mud pumps',
        'Standpipe',
        'Rotary hose',
        'Top drive',
        'Bit nozzles',
        'Annulus',
        'Flowline',
        'Solids-control equipment',
      ], {
        title: 'Circulation loop',
        note: 'Mud travels down the string, up the annulus and back through solids control to the mud tanks.',
      }));
      continue;
    }
    if (text.startsWith('Pressure decreases') && text.includes('Undersaturated oil')) {
      pre.replaceWith(createFlowDiagram(labelsFromArrowLine(text), {
        title: 'Oil pressure path',
        note: 'Pressure decreases as oil moves along the path.',
      }));
      continue;
    }
    if (text.startsWith('Pressure decreases') && text.includes('Single-phase gas')) {
      pre.replaceWith(createFlowDiagram(labelsFromArrowLine(text), {
        title: 'Gas pressure path',
        note: 'Pressure decreases as gas moves along the path.',
      }));
      continue;
    }
    if (text.startsWith('Reservoir → Wellbore') && text.includes('Stock tank')) {
      pre.replaceWith(createFlowDiagram(labelsFromArrowLine(text), {
        title: 'Production pressure path',
        note: 'Pressure and temperature fall from reservoir conditions to the stock tank.',
      }));
      continue;
    }
    if (text.startsWith('Organic-rich source shale') && text.includes('Primary migration')) {
      pre.replaceWith(createFlowDiagram(parsePathLabels(text), {
        title: 'Migration path',
        note: 'Primary migration leaves the source rock; secondary migration carries hydrocarbons to the trap.',
      }));
      continue;
    }
    if (text.startsWith('Reservoir → Perforations') && text.includes('Tubing')) {
      pre.replaceWith(createFlowDiagram(labelsFromArrowLine(text), {
        title: 'Production flow path',
        note: 'The reservoir inflow performance is linked to the vertical lift path and surface choke.',
      }));
      continue;
    }
    if (text.startsWith('Aquifer water → Oil reservoir')) {
      pre.replaceWith(createFlowDiagram(labelsFromArrowLine(text), {
        title: 'Aquifer support path',
        note: 'Aquifer water displaces oil toward the producing well.',
      }));
      continue;
    }
    if (text.startsWith('Casing') && text.includes('Cement slurry pumped down inside casing')) {
      pre.replaceWith(createFlowDiagram(parsePathLabels(text), {
        title: 'Cement placement path',
        note: 'Cement travels down the casing and returns upward through the annulus.',
      }));
      continue;
    }
    if (/[├└]──/.test(text)) {
      const tree = parseTreeText(text);
      if (tree.children.length) {
        pre.replaceWith(createTreeDiagram(tree));
        continue;
      }
    }
    const downArrows = (text.match(/↓/g) || []).length;
    if (downArrows >= 2 && !/[│├└─]/.test(text)) {
      const labels = parseFlowLabels(text);
      if (labels.length >= 3) {
        pre.replaceWith(createFlowDiagram(labels));
      }
    }
  }
}

function setCalculationStep(walkthrough, value) {
  const steps = [...walkthrough.querySelectorAll('.calc-step')];
  const nextValue = Math.max(1, Math.min(steps.length, value));
  walkthrough.dataset.current = String(nextValue);
  for (const [index, step] of steps.entries()) step.classList.toggle('is-current', index + 1 === nextValue);
  walkthrough.querySelector('.calc-progress').textContent = `Step ${nextValue} of ${steps.length}`;
  walkthrough.querySelector('.calc-prev').disabled = nextValue === 1;
  walkthrough.querySelector('.calc-next').textContent = nextValue === steps.length ? 'Done' : 'Next step';
}

function updateProgress() {
  progressText.textContent = `${completed.size} / ${lessons.length}`;
  reset.disabled = completed.size === 0;
}

function lessonButton(lesson, index) {
  const button = document.createElement('button');
  const number = document.createElement('span');
  const name = document.createElement('span');
  const check = document.createElement('span');
  button.type = 'button';
  button.dataset.lesson = lesson.id;
  button.setAttribute('aria-current', lesson.id === activeId ? 'true' : 'false');
  button.setAttribute('aria-label', `Lesson ${lessonLabel(lesson)}: ${displayTitle(lesson)}${completed.has(lesson.id) ? ', completed' : ''}`);
  number.className = 'lesson-number';
  number.textContent = lessonLabel(lesson);
  name.textContent = displayTitle(lesson);
  check.className = `lesson-check${completed.has(lesson.id) ? '' : ' empty'}`;
  check.textContent = completed.has(lesson.id) ? '✓' : '';
  check.setAttribute('aria-hidden', 'true');
  button.append(number, name, check);
  return button;
}

function renderList() {
  const query = search.value.trim().toLowerCase();
  const selectedModule = moduleFilter.value;
  let visible = 0;
  list.replaceChildren();

  for (const [groupId, groupLabel] of groups) {
    const items = lessons
      .map((lesson, index) => ({ lesson, index }))
      .filter(({ lesson }) => lesson.group === groupId)
      .filter(({ lesson }) => selectedModule === 'all' || lesson.group === selectedModule)
      .filter(({ lesson }) => {
        if (!query) return true;
        return `${lesson.title} ${lesson.fullTitle} ${lesson.summary} ${lesson.groupLabel}`.toLowerCase().includes(query);
      });

    if (!items.length) continue;
    visible += items.length;
    const section = document.createElement('section');
    const heading = document.createElement('h3');
    section.className = 'lesson-list-group';
    heading.textContent = groupLabel;
    section.append(heading);
    for (const { lesson, index } of items) section.append(lessonButton(lesson, index));
    list.append(section);
  }

  if (!visible) {
    const empty = document.createElement('p');
    empty.className = 'lesson-list-empty';
    empty.textContent = 'No lessons match that search. Try a broader term or choose another module.';
    list.append(empty);
  }
  count.textContent = `${visible} ${visible === 1 ? 'lesson' : 'lessons'}`;
}

function updateNavigation(index) {
  previous.disabled=false;next.disabled=false;
  const id=lessons[index].id;
  position.textContent='Study item '+(order.indexOf(id)+1)+' of '+order.length+' · '+lessons[index].groupLabel;
  previous.textContent=adjacent(id,-1)==='./academy.html'?'← Roadmap':'← Previous';
  next.textContent=adjacent(id,1)==='./academy.html'?'Roadmap →':'Continue →';
}

function showLesson(id, { updateHash = true } = {}) {
  const lesson = byId.get(id) ?? lessons[0];
  const index = lessons.indexOf(lesson);
  activeId = lesson.id;
  position.textContent = `Lesson ${index + 1} of ${lessons.length} · ${lesson.groupLabel}`;
  kicker.textContent = lesson.groupLabel;
  title.textContent = displayTitle(lesson);
  summary.textContent = lesson.summary;
  time.textContent = `${lesson.minutes} min read`;
  source.href = lesson.source;
  complete.checked = completed.has(lesson.id);
  content.innerHTML = lesson.html;
  enhanceFieldTerms(content);
  enhanceCalculations(content);
  enhanceDiagrams(content);
  updateNavigation(index);
  renderList();
  if (updateHash) {
    const hash = `#lesson-${lesson.id}`;
    if (location.hash !== hash) history.replaceState(null, '', hash);
  }
}

function move(direction) {
  location.href=adjacent(activeId,direction);
}

list.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-lesson]');
  if (!button) return;
  showLesson(button.dataset.lesson);
  document.querySelector('.lesson-reader').scrollIntoView({behavior:'instant'});
});

search.addEventListener('input', renderList);
moduleFilter.addEventListener('change', renderList);
previous.addEventListener('click', () => move(-1));
next.addEventListener('click', () => move(1));
window.addEventListener('hashchange', () => {
  const id = idFromHash();
  if (id && byId.has(id) && id !== activeId) showLesson(id, { updateHash: false });
  document.querySelector('.lesson-reader').scrollIntoView({behavior:'instant'});
});

complete.addEventListener('change', () => {
  if (complete.checked) completed.add(activeId);
  else completed.delete(activeId);
  saveProgress();
  updateProgress();
  renderList();
});

reset.addEventListener('click', () => {
  if (!completed.size) return;
  if (!window.confirm('Reset completion progress for all lessons on this browser?')) return;
  completed = new Set();
  saveProgress();
  updateProgress();
  complete.checked = false;
  renderList();
});

content.addEventListener('click', (event) => {
  const toggle = event.target.closest('.calc-toggle');
  if (toggle) {
    const walkthrough = toggle.closest('.calc-walkthrough');
    walkthrough.classList.add('is-stepping');
    setCalculationStep(walkthrough, 1);
    return;
  }
  const showAll = event.target.closest('.calc-show-all');
  if (showAll) {
    showAll.closest('.calc-walkthrough').classList.remove('is-stepping');
    return;
  }
  const prevStep = event.target.closest('.calc-prev');
  if (prevStep) {
    const walkthrough = prevStep.closest('.calc-walkthrough');
    setCalculationStep(walkthrough, Number(walkthrough.dataset.current) - 1);
    return;
  }
  const nextStep = event.target.closest('.calc-next');
  if (nextStep) {
    const walkthrough = nextStep.closest('.calc-walkthrough');
    if (nextStep.textContent === 'Done') {
      walkthrough.classList.remove('is-stepping');
      return;
    }
    setCalculationStep(walkthrough, Number(walkthrough.dataset.current) + 1);
  }
});

updateProgress();
showLesson(idFromHash() || lessons[0].id, { updateHash: false });

if(idFromHash())document.querySelector('.lesson-reader').scrollIntoView({behavior:'instant'});
const end=document.createElement('nav');
end.className='reader-nav';
end.innerHTML='<a href="./academy.html">Learning roadmap</a><button type="button"></button><button type="button">Continue →</button>';
content.after(end);
const [mark,advance]=end.querySelectorAll('button');
function refresh(){mark.textContent=complete.checked?'Completed ✓':'Mark complete'}
mark.onclick=()=>complete.click();
advance.onclick=()=>move(1);
complete.addEventListener('change',refresh);
new MutationObserver(refresh).observe(content,{childList:true});
refresh();
