const $ = id => document.getElementById(id);
const items = [...document.querySelectorAll('.qa-item')];
const groups = [...document.querySelectorAll('.qa-group')];
const checks = [...document.querySelectorAll('[data-reviewed]')];
const key = 'opendrill-interview-practice-v1';
let reviewed = new Set();
try {
  const saved = JSON.parse(localStorage.getItem(key) || '[]');
  if (Array.isArray(saved)) reviewed = new Set(saved.map(String));
} catch {}
function progress() {
  const count = checks.filter(c => c.checked).length;
  $('qa-progress').textContent = count + ' / ' + checks.length + ' practiced';
  $('qa-meter').value = count;
  try {
    localStorage.setItem(key, JSON.stringify(checks.filter(c => c.checked).map(c => c.dataset.reviewed)));
  } catch {}
}
function filter() {
  const q = $('qa-search').value.trim().toLowerCase();
  const topic = $('qa-topic').value;
  const level = $('qa-level').value;
  const status = $('qa-status').value;
  let n = 0;
  for (const group of groups) {
    let count = 0;
    for (const item of group.querySelectorAll('.qa-item')) {
      const done = item.querySelector('[data-reviewed]').checked;
      item.hidden = !((!topic || topic === group.dataset.topic) &&
        (!level || level === item.dataset.level) &&
        (!status || (status === 'done' ? done : !done)) &&
        item.textContent.toLowerCase().includes(q));
      if (!item.hidden) count++;
    }
    group.hidden = count === 0;
    n += count;
  }
  $('qa-count').textContent = n ? n + ' of ' + items.length + ' questions' : 'No matching questions. Change your filters.';
  $('qa-random').disabled = n === 0;
}
for (const c of checks) {
  c.checked = reviewed.has(c.dataset.reviewed);
  c.addEventListener('change', () => {
    progress();
    filter();
    if (c.closest('.qa-item').hidden) $('qa-status').focus();
  });
}
for (const id of ['qa-search', 'qa-topic', 'qa-level', 'qa-status']) {
  $(id).addEventListener(id === 'qa-search' ? 'input' : 'change', filter);
}
$('qa-collapse').addEventListener('click', () => {
  for (const item of items) item.open = false;
});
$('qa-random').addEventListener('click', () => {
  const visible = items.filter(item => !item.hidden);
  if (!visible.length) return;
  const item = visible[Math.floor(Math.random() * visible.length)];
  item.open = false;
  item.querySelector('summary').focus();
});
$('qa-reset').addEventListener('click', () => {
  if (!confirm('Clear your saved practice progress?')) return;
  for (const c of checks) c.checked = false;
  progress();
  filter();
});
progress();
filter();
