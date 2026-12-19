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
