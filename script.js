// ── Theme Toggle ──
const themeBtn = document.getElementById('themeBtn');
const savedTheme = localStorage.getItem('bigo-theme') || 'light';
document.documentElement.setAttribute('data-theme', savedTheme);
themeBtn.textContent = savedTheme === 'dark' ? '☀️' : '🌙';

themeBtn.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  themeBtn.textContent = next === 'dark' ? '☀️' : '🌙';
  localStorage.setItem('bigo-theme', next);
  updateChartTheme();
});

// ── Data ──
const complexityClasses = [
  { notation: 'O(1)',      label: 'Constant',        cls: 'c-good',     desc: 'Executes in the same time regardless of input size.', example: 'Array index access, hash table lookup' },
  { notation: 'O(log n)', label: 'Logarithmic',     cls: 'c-good',     desc: 'Grows logarithmically — very efficient on large data.', example: 'Binary search, balanced BST ops' },
  { notation: 'O(n)',     label: 'Linear',           cls: 'c-fair',     desc: 'Grows proportionally with input size.', example: 'Linear search, single loop' },
  { notation: 'O(n log n)', label: 'Linearithmic',  cls: 'c-fair',     desc: 'Slightly worse than linear — typical of efficient sorts.', example: 'Merge sort, heap sort, quicksort (avg)' },
  { notation: 'O(n²)',    label: 'Quadratic',        cls: 'c-bad',      desc: 'Grows with the square of input — avoid on large data.', example: 'Bubble sort, nested loops' },
  { notation: 'O(2ⁿ)',    label: 'Exponential',      cls: 'c-horrible', desc: 'Doubles with each addition to input — extremely slow.', example: 'Recursive Fibonacci, power set' },
  { notation: 'O(n!)',    label: 'Factorial',        cls: 'c-horrible', desc: 'Worst possible — grows faster than exponential.', example: 'Brute-force travelling salesman, permutations' },
];

const dataStructures = [
  { name: 'Array',              access: ['O(1)','g'],   search: ['O(n)','f'],   insert: ['O(n)','f'],   del: ['O(n)','f'],   space: ['O(n)','f'] },
  { name: 'Dynamic Array',      access: ['O(1)','g'],   search: ['O(n)','f'],   insert: ['O(1)*','g'],  del: ['O(n)','f'],   space: ['O(n)','f'] },
  { name: 'Singly Linked List', access: ['O(n)','f'],   search: ['O(n)','f'],   insert: ['O(1)','g'],   del: ['O(1)','g'],   space: ['O(n)','f'] },
  { name: 'Doubly Linked List', access: ['O(n)','f'],   search: ['O(n)','f'],   insert: ['O(1)','g'],   del: ['O(1)','g'],   space: ['O(n)','f'] },
  { name: 'Stack',              access: ['O(n)','f'],   search: ['O(n)','f'],   insert: ['O(1)','g'],   del: ['O(1)','g'],   space: ['O(n)','f'] },
  { name: 'Queue',              access: ['O(n)','f'],   search: ['O(n)','f'],   insert: ['O(1)','g'],   del: ['O(1)','g'],   space: ['O(n)','f'] },
  { name: 'Hash Table',         access: ['N/A',''],     search: ['O(1)*','g'],  insert: ['O(1)*','g'],  del: ['O(1)*','g'],  space: ['O(n)','f'] },
  { name: 'Binary Search Tree', access: ['O(log n)','g'], search: ['O(log n)','g'], insert: ['O(log n)','g'], del: ['O(log n)','g'], space: ['O(n)','f'] },
  { name: 'AVL Tree',           access: ['O(log n)','g'], search: ['O(log n)','g'], insert: ['O(log n)','g'], del: ['O(log n)','g'], space: ['O(n)','f'] },
  { name: 'Red-Black Tree',     access: ['O(log n)','g'], search: ['O(log n)','g'], insert: ['O(log n)','g'], del: ['O(log n)','g'], space: ['O(n)','f'] },
  { name: 'Heap (Binary)',      access: ['O(n)','f'],   search: ['O(n)','f'],   insert: ['O(log n)','g'], del: ['O(log n)','g'], space: ['O(n)','f'] },
  { name: 'Trie',               access: ['O(k)','g'],   search: ['O(k)','g'],   insert: ['O(k)','g'],   del: ['O(k)','g'],   space: ['O(n·k)','f'] },
  { name: 'Graph (adj. list)',  access: ['O(V+E)','f'], search: ['O(V+E)','f'], insert: ['O(1)','g'],   del: ['O(E)','f'],   space: ['O(V+E)','f'] },
];

const sortingAlgorithms = [
  { name: 'Bubble Sort',    best: ['O(n)','g'],     avg: ['O(n²)','b'],    worst: ['O(n²)','b'],    space: ['O(1)','g'],     stable: true },
  { name: 'Selection Sort', best: ['O(n²)','b'],    avg: ['O(n²)','b'],    worst: ['O(n²)','b'],    space: ['O(1)','g'],     stable: false },
  { name: 'Insertion Sort', best: ['O(n)','g'],     avg: ['O(n²)','b'],    worst: ['O(n²)','b'],    space: ['O(1)','g'],     stable: true },
  { name: 'Merge Sort',     best: ['O(n log n)','f'], avg: ['O(n log n)','f'], worst: ['O(n log n)','f'], space: ['O(n)','f'], stable: true },
  { name: 'Quick Sort',     best: ['O(n log n)','f'], avg: ['O(n log n)','f'], worst: ['O(n²)','b'],  space: ['O(log n)','g'], stable: false },
  { name: 'Heap Sort',      best: ['O(n log n)','f'], avg: ['O(n log n)','f'], worst: ['O(n log n)','f'], space: ['O(1)','g'], stable: false },
  { name: 'Counting Sort',  best: ['O(n+k)','g'],   avg: ['O(n+k)','g'],   worst: ['O(n+k)','g'],   space: ['O(k)','f'],     stable: true },
  { name: 'Radix Sort',     best: ['O(nk)','g'],    avg: ['O(nk)','g'],    worst: ['O(nk)','g'],    space: ['O(n+k)','f'],   stable: true },
  { name: 'Bucket Sort',    best: ['O(n+k)','g'],   avg: ['O(n+k)','g'],   worst: ['O(n²)','b'],    space: ['O(n)','f'],     stable: true },
  { name: 'Tim Sort',       best: ['O(n)','g'],     avg: ['O(n log n)','f'], worst: ['O(n log n)','f'], space: ['O(n)','f'],  stable: true },
  { name: 'Shell Sort',     best: ['O(n log n)','f'], avg: ['O(n log²n)','f'], worst: ['O(n²)','b'], space: ['O(1)','g'],     stable: false },
];

const rules = [
  { title: 'Drop Constants',       body: 'O(2n) simplifies to O(n). Constants are ignored in Big O notation since they don\'t affect growth rate.' },
  { title: 'Drop Non-Dominants',   body: 'O(n² + n) simplifies to O(n²). Only the fastest-growing term matters at scale.' },
  { title: 'Different Inputs → Different Variables', body: 'If a function takes two arrays, use <code>O(a + b)</code> — not <code>O(n)</code>. Each input has its own variable.' },
  { title: 'Nested Loops Multiply', body: 'A loop inside a loop over the same input is <code>O(n²)</code>. Sequential loops add: <code>O(n + m)</code>.' },
  { title: 'Log is Fast',          body: '<code>O(log n)</code> algorithms are extremely efficient — they halve the problem space each step (e.g. binary search).' },
  { title: 'Amortized Analysis',   body: 'Dynamic array append is O(1) amortized — occasional O(n) resizes average out over many operations.' },
  { title: 'Space vs. Time',       body: 'You can often trade space for time. Hash tables use O(n) space to give O(1) lookups instead of O(n).' },
  { title: 'Recursion Depth',      body: 'Recursive calls add to the call stack. A recursion depth of n means at least O(n) space even if no other data is stored.' },
];

// ── Badge helpers ──
const gradeMap = { g: 'good', f: 'fair', b: 'bad', h: 'horrible' };
function badge(text, grade) {
  if (!text || text === 'N/A') return `<span style="color:var(--text-muted)">N/A</span>`;
  const cls = gradeMap[grade] || 'fair';
  return `<span class="badge badge-${cls}">${text}</span>`;
}
function yesNo(val) {
  return val
    ? `<span class="badge badge-yes">Yes</span>`
    : `<span class="badge badge-no">No</span>`;
}

// ── Render Complexity Cards ──
const complexityGrid = document.getElementById('complexityGrid');
complexityClasses.forEach(c => {
  complexityGrid.innerHTML += `
    <div class="complexity-card ${c.cls}">
      <div class="notation">${c.notation}</div>
      <div class="label">${c.label}</div>
      <div class="desc">${c.desc}</div>
      <div class="example">${c.example}</div>
    </div>`;
});

// ── Render Data Structures Table ──
function renderDS(filter = '') {
  const tbody = document.getElementById('dsBody');
  const rows = dataStructures.filter(d => d.name.toLowerCase().includes(filter.toLowerCase()));
  tbody.innerHTML = rows.map(d => `
    <tr>
      <td class="ds-name">${d.name}</td>
      <td>${badge(...d.access)}</td>
      <td>${badge(...d.search)}</td>
      <td>${badge(...d.insert)}</td>
      <td>${badge(...d.del)}</td>
      <td>${badge(...d.space)}</td>
    </tr>`).join('');
}
renderDS();
document.getElementById('dsSearch').addEventListener('input', e => renderDS(e.target.value));

// ── Render Sorting Table ──
function renderSort(filter = '') {
  const tbody = document.getElementById('sortBody');
  const rows = sortingAlgorithms.filter(s => s.name.toLowerCase().includes(filter.toLowerCase()));
  tbody.innerHTML = rows.map(s => `
    <tr>
      <td class="ds-name">${s.name}</td>
      <td>${badge(...s.best)}</td>
      <td>${badge(...s.avg)}</td>
      <td>${badge(...s.worst)}</td>
      <td>${badge(...s.space)}</td>
      <td>${yesNo(s.stable)}</td>
    </tr>`).join('');
}
renderSort();
document.getElementById('sortSearch').addEventListener('input', e => renderSort(e.target.value));

// ── Render Rules ──
const rulesGrid = document.getElementById('rulesGrid');
rules.forEach(r => {
  rulesGrid.innerHTML += `
    <div class="rule-card">
      <h3>${r.title}</h3>
      <p>${r.body}</p>
    </div>`;
});

// ── Chart ──
const SERIES = [
  { label: 'O(1)',       color: '#22c55e', fn: () => 1 },
  { label: 'O(log n)',   color: '#84cc16', fn: n => Math.log2(n) },
  { label: 'O(n)',       color: '#eab308', fn: n => n },
  { label: 'O(n log n)', color: '#f97316', fn: n => n * Math.log2(n) },
  { label: 'O(n²)',      color: '#ef4444', fn: n => n * n },
  { label: 'O(2ⁿ)',      color: '#dc2626', fn: n => Math.pow(2, n) },
  { label: 'O(n!)',      color: '#7f1d1d', fn: n => factorial(n) },
];

function factorial(n) {
  if (n <= 1) return 1;
  let r = 1;
  for (let i = 2; i <= n; i++) r *= i;
  return r;
}

const MAX_N = 20;
const labels = Array.from({ length: MAX_N }, (_, i) => i + 1);
const CAP = 1e6;

function buildDatasets() {
  return SERIES.map(s => ({
    label: s.label,
    data: labels.map(n => Math.min(s.fn(n), CAP)),
    borderColor: s.color,
    backgroundColor: s.color + '22',
    borderWidth: 2.5,
    pointRadius: 0,
    tension: 0.35,
    hidden: ['O(2ⁿ)', 'O(n!)'].includes(s.label),
  }));
}

function getChartColors() {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  return {
    grid: isDark ? '#334155' : '#e2e8f0',
    text: isDark ? '#94a3b8' : '#718096',
  };
}

const ctx = document.getElementById('complexityChart').getContext('2d');
let chart = new Chart(ctx, {
  type: 'line',
  data: { labels, datasets: buildDatasets() },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: 'index', intersect: false },
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: ctx => {
            const val = ctx.raw;
            return ` ${ctx.dataset.label}: ${val >= CAP ? '> 1M' : val.toFixed(val < 10 ? 2 : 0)}`;
          }
        }
      }
    },
    scales: {
      x: {
        title: { display: true, text: 'n (input size)', color: getChartColors().text },
        ticks: { color: getChartColors().text },
        grid:  { color: getChartColors().grid },
      },
      y: {
        title: { display: true, text: 'Operations', color: getChartColors().text },
        ticks: { color: getChartColors().text, callback: v => v >= 1000 ? (v/1000).toFixed(0)+'k' : v },
        grid:  { color: getChartColors().grid },
        max: 400,
      }
    }
  }
});

function updateChartTheme() {
  const c = getChartColors();
  chart.options.scales.x.title.color = c.text;
  chart.options.scales.x.ticks.color = c.text;
  chart.options.scales.x.grid.color  = c.grid;
  chart.options.scales.y.title.color = c.text;
  chart.options.scales.y.ticks.color = c.text;
  chart.options.scales.y.grid.color  = c.grid;
  chart.update();
}

// ── Legend Toggle Buttons ──
const togglesEl = document.getElementById('legendToggles');
SERIES.forEach((s, i) => {
  const btn = document.createElement('button');
  btn.className = 'legend-btn' + (['O(2ⁿ)', 'O(n!)'].includes(s.label) ? ' hidden' : '');
  btn.style.borderColor = s.color;
  btn.innerHTML = `<span class="legend-dot" style="background:${s.color}"></span>${s.label}`;
  btn.addEventListener('click', () => {
    const ds = chart.data.datasets[i];
    ds.hidden = !ds.hidden;
    btn.classList.toggle('hidden', ds.hidden);
    chart.update();
  });
  togglesEl.appendChild(btn);
});
