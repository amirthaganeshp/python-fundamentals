const t=document.getElementById('themeToggle');if(t)t.addEventListener('click',()=>{const c=document.documentElement.getAttribute('data-theme')==='light'?'dark':'light';document.documentElement.setAttribute('data-theme',c);try{localStorage.setItem('theme',c);}catch(e){}});

const TYPES = [
  { name: 'list', mut: 'Mutable', syntax: '[1, 2, 3]', desc: 'Dynamic over-allocated array; O(1) append, unhashable.' },
  { name: 'dict / defaultdict', mut: 'Mutable', syntax: '{"k": 1}', desc: 'Compact hash table preserving insertion order (3.7+).' },
  { name: 'set / Counter', mut: 'Mutable', syntax: '{1, 2, 3}', desc: 'O(1) membership, union/intersection & frequency maps.' },
  { name: 'tuple / namedtuple', mut: 'Immutable', syntax: '(1, "a")', desc: 'Fixed-size hashable record; safe as dict key.' },
  { name: 'str / bytes', mut: 'Immutable', syntax: '"utf-8"', desc: 'Concatenation creates new string; use "".join() in loops.' },
  { name: '@dataclass(frozen=True, slots=True)', mut: 'Immutable', syntax: 'slots + hashable', desc: 'No per-instance __dict__, safe value object.' },
];
let mutFilter = 'All';
document.getElementById('mutTabs').innerHTML = ['All', 'Mutable', 'Immutable'].map((m) => `<button type="button" class="seg-btn ${m==='All'?'active':''}" data-m="${m}">${m}</button>`).join('');
document.getElementById('mutTabs').querySelectorAll('.seg-btn').forEach((b) => b.addEventListener('click', () => { mutFilter = b.dataset.m; renderTypes(); }));

function renderTypes() {
  document.getElementById('mutTabs').querySelectorAll('.seg-btn').forEach((b) => b.classList.toggle('active', b.dataset.m === mutFilter));
  const list = mutFilter === 'All' ? TYPES : TYPES.filter((x) => x.mut === mutFilter);
  document.getElementById('typeGrid').innerHTML = list.map((x) => `<div class="card"><strong>${x.name} (${x.mut})</strong><code>${x.syntax}</code><span>${x.desc}</span></div>`).join('');
}

function renderCollections() {
  const raw = document.getElementById('colInput').value.split(',').map((s) => Number(s.trim())).filter(Number.isFinite);
  const tgt = Number(document.getElementById('bisectTarget').value || 0);
  const counts = {}; raw.forEach((v) => { counts[v] = (counts[v] || 0) + 1; });
  const dedup = []; const seen = new Set();
  raw.forEach((v) => { if (!seen.has(v)) { seen.add(v); dedup.push(v); } });
  const deque4 = raw.slice(-4);
  const sorted = [...dedup].sort((a, b) => a - b);
  let lo = 0, hi = sorted.length;
  while (lo < hi) { const mid = (lo + hi) >> 1; if (sorted[mid] < tgt) lo = mid + 1; else hi = mid; }
  document.getElementById('colStage').innerHTML = `
    <div><strong>Order-Preserving Dedup:</strong> ${dedup.map((v) => `<span class="pill">${v}</span>`).join('')}</div>
    <div style="margin-top:6px;"><strong>Counter Frequencies:</strong> ${Object.entries(counts).map(([k, v]) => `<span class="pill">${k}: ${v}x</span>`).join('')}</div>
    <div style="margin-top:6px;"><strong>deque(maxlen=4):</strong> [${deque4.join(', ')}]</div>
    <div style="margin-top:6px;"><strong>bisect_left(sorted, ${tgt}):</strong> insert at index <span class="pill hit">${lo}</span> inside [${sorted.join(', ')}]</div>
  `;
}

function renderConcurrency() {
  const n = Number(document.getElementById('genNInput').value);
  const wLimit = Number(document.getElementById('semInput').value);
  document.getElementById('genNVal').textContent = String(n);
  document.getElementById('semVal').textContent = String(wLimit);

  const w = 440, h = 155, pad = 22;
  const waves = Math.ceil(n / wLimit);
  const bw = (w - pad * 2) / waves, bh = (h - pad * 2) / wLimit;
  let rects = '';
  for (let i = 0; i < n; i++) {
    const col = Math.floor(i / wLimit), row = i % wLimit;
    rects += `<rect x="${(pad + col * bw + 3).toFixed(1)}" y="${(pad + row * bh + 3).toFixed(1)}" width="${Math.max(8, bw - 6).toFixed(1)}" height="${Math.max(10, bh - 6).toFixed(1)}" rx="4" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" />`;
  }
  document.getElementById('concChart').innerHTML = `<svg viewBox="0 0 ${w} ${h}">${rects}</svg>`;
  document.getElementById('concMeta').innerHTML = `<strong>List RAM:</strong> ~${n * 8 + 56} bytes upfront · <strong>Generator RAM:</strong> ~208 bytes constant (O(1)) · <strong>Async Waves:</strong> ${waves} waves (${wLimit} concurrent tasks/wave).`;
}

const REPO = 'https://github.com/amirthaganeshp/python-fundamentals/tree/main';
const MODS = [
  ['00_python_basics', 'Types, functions, loops, script_template.py'],
  ['01_data_structures', 'Counter, defaultdict, deque, bisect'],
  ['02_oop_and_dataclasses', 'Frozen slots dataclass, Protocol, ABC'],
  ['03_iterators_generators_decorators', 'Lazy yield, @retry, contextlib, lru_cache'],
  ['04_typing_and_error_handling', 'Generic Result[T], TypedDict, Literal'],
  ['05_files_json_csv_cli', 'pathlib atomic ETL, JSON/CSV, argparse'],
  ['06_concurrency_and_async', 'ThreadPoolExecutor & asyncio.Semaphore'],
  ['07_algorithms_and_testing', 'Kahn Topo Sort, Merge Intervals, Binary Search'],
];
document.getElementById('modGrid').innerHTML = MODS.map(([m, d]) => `<a class="card" href="${REPO}/${m}" target="_blank" rel="noopener"><strong>${m} ↗</strong><span>${d}</span></a>`).join('');

document.getElementById('colInput').addEventListener('input', renderCollections);
document.getElementById('bisectTarget').addEventListener('input', renderCollections);
document.getElementById('genNInput').addEventListener('input', renderConcurrency);
document.getElementById('semInput').addEventListener('input', renderConcurrency);
renderTypes();
renderCollections();
renderConcurrency();
