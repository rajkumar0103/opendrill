import { lessons } from './lessons-data.mjs';

const byId = new Map(lessons.map((lesson) => [lesson.id, lesson]));
const list = document.querySelector('#lesson-list');
const count = document.querySelector('#lesson-count');
const search = document.querySelector('#lesson-search');
const moduleFilter = document.querySelector('#lesson-module-filter');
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

function enhanceDiagrams(root) {
  for (const pre of [...root.querySelectorAll('pre')]) {
    const code = pre.querySelector('code');
    if (!code) continue;
    const text = code.textContent.trim();
    if (!text) continue;
    if (/^Surface\s*\n[\s\S]*├── Crust[\s\S]*└── Core/.test(text)) {
      pre.replaceWith(createEarthExplorer());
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
  previous.disabled = index <= 0;
  next.disabled = index >= lessons.length - 1;
  previous.dataset.lesson = lessons[index - 1]?.id ?? '';
  next.dataset.lesson = lessons[index + 1]?.id ?? '';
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
  const index = lessons.findIndex((lesson) => lesson.id === activeId);
  const target = lessons[index + direction];
  if (!target) return;
  showLesson(target.id);
  document.querySelector('#course').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

list.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-lesson]');
  if (!button) return;
  showLesson(button.dataset.lesson);
});

search.addEventListener('input', renderList);
moduleFilter.addEventListener('change', renderList);
previous.addEventListener('click', () => move(-1));
next.addEventListener('click', () => move(1));
window.addEventListener('hashchange', () => {
  const id = idFromHash();
  if (id && byId.has(id) && id !== activeId) showLesson(id, { updateHash: false });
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
