const t = document.getElementById('themeToggle');
if (t) {
  t.addEventListener('click', () => {
    const c = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', c);
    try { localStorage.setItem('theme', c); } catch (e) {}
  });
}

const TYPES = [
  { name: 'list', mut: 'Mutable', syntax: '[1, 2, 3]', desc: 'Dynamic over-allocated array; O(1) append, unhashable.' },
  { name: 'dict / defaultdict', mut: 'Mutable', syntax: '{"k": 1}', desc: 'Compact hash table preserving insertion order (3.7+).' },
  { name: 'set / Counter', mut: 'Mutable', syntax: '{1, 2, 3}', desc: 'O(1) membership, union/intersection & frequency maps.' },
  { name: 'tuple / namedtuple', mut: 'Immutable', syntax: '(1, "a")', desc: 'Fixed-size hashable record; safe as dict key.' },
  { name: 'str / bytes', mut: 'Immutable', syntax: '"utf-8"', desc: 'Concatenation allocates new string; use "".join() in loops.' },
  { name: '@dataclass(frozen=True, slots=True)', mut: 'Immutable', syntax: 'slots + hashable', desc: 'No per-instance __dict__, ~60% less RAM, safe value object.' },
];
let mutFilter = 'All';
document.getElementById('mutTabs').innerHTML = ['All', 'Mutable', 'Immutable'].map((m) => `<button type="button" class="seg-btn ${m === 'All' ? 'active' : ''}" data-m="${m}">${m}</button>`).join('');
document.getElementById('mutTabs').querySelectorAll('.seg-btn').forEach((b) => b.addEventListener('click', () => { mutFilter = b.dataset.m; renderTypes(); }));

function renderTypes() {
  document.getElementById('mutTabs').querySelectorAll('.seg-btn').forEach((b) => b.classList.toggle('active', b.dataset.m === mutFilter));
  const list = mutFilter === 'All' ? TYPES : TYPES.filter((x) => x.mut === mutFilter);
  document.getElementById('typeGrid').innerHTML = list.map((x) => `<div class="card"><strong>${x.name} (${x.mut})</strong><code>${x.syntax}</code><span>${x.desc}</span></div>`).join('');
}

function renderRefModel() {
  const mode = document.getElementById('refMode').value;
  let svg = '';
  if (mode === 'alias') {
    svg = `<svg viewBox="0 0 720 110">
      <rect x="20" y="16" width="120" height="32" rx="6" fill="rgba(56,189,248,0.18)" stroke="#38bdf8"/><text x="80" y="36" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="700">name: a</text>
      <rect x="20" y="62" width="120" height="32" rx="6" fill="rgba(244,114,182,0.18)" stroke="#f472b6"/><text x="80" y="82" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="700">name: b = a</text>
      <line x1="140" y1="32" x2="290" y2="52" stroke="#38bdf8" stroke-width="2"/><line x1="140" y1="78" x2="290" y2="58" stroke="#f472b6" stroke-width="2"/>
      <rect x="295" y="25" width="390" height="60" rx="8" fill="rgba(52,211,153,0.14)" stroke="#34d399" stroke-width="2"/>
      <text x="490" y="49" text-anchor="middle" fill="#34d399" font-size="13" font-weight="800">Same List Object: [1, 2, 3, 4]</text>
      <text x="490" y="70" text-anchor="middle" fill="#94a3b8" font-size="11">Mutating b.append(4) mutates a too! (id(a) == id(b))</text>
    </svg>`;
  } else if (mode === 'copy') {
    svg = `<svg viewBox="0 0 720 110">
      <rect x="20" y="16" width="120" height="32" rx="6" fill="rgba(56,189,248,0.18)" stroke="#38bdf8"/><text x="80" y="36" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="700">name: a</text>
      <rect x="20" y="62" width="120" height="32" rx="6" fill="rgba(52,211,153,0.18)" stroke="#34d399"/><text x="80" y="82" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="700">b = a.copy()</text>
      <line x1="140" y1="32" x2="290" y2="32" stroke="#38bdf8" stroke-width="2"/><line x1="140" y1="78" x2="290" y2="78" stroke="#34d399" stroke-width="2"/>
      <rect x="295" y="14" width="390" height="36" rx="7" fill="rgba(56,189,248,0.14)" stroke="#38bdf8"/><text x="490" y="37" text-anchor="middle" fill="#38bdf8" font-size="12.5" font-weight="700">List Object #1 (unchanged): [1, 2, 3]</text>
      <rect x="295" y="60" width="390" height="36" rx="7" fill="rgba(52,211,153,0.14)" stroke="#34d399"/><text x="490" y="83" text-anchor="middle" fill="#34d399" font-size="12.5" font-weight="700">List Object #2 (independent): [1, 2, 3, 4] (id(a) != id(b))</text>
    </svg>`;
  } else {
    svg = `<svg viewBox="0 0 720 110">
      <rect x="20" y="16" width="120" height="32" rx="6" fill="rgba(56,189,248,0.18)" stroke="#38bdf8"/><text x="80" y="36" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="700">name: x</text>
      <rect x="20" y="62" width="120" height="32" rx="6" fill="rgba(251,191,36,0.18)" stroke="#fbbf24"/><text x="80" y="82" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="700">y += 1 (rebinds)</text>
      <line x1="140" y1="32" x2="290" y2="32" stroke="#38bdf8" stroke-width="2"/><line x1="140" y1="78" x2="290" y2="78" stroke="#fbbf24" stroke-width="2"/>
      <rect x="295" y="14" width="390" height="36" rx="7" fill="rgba(56,189,248,0.14)" stroke="#38bdf8"/><text x="490" y="37" text-anchor="middle" fill="#38bdf8" font-size="12.5" font-weight="700">int(10) — Immutable Object kept by x</text>
      <rect x="295" y="60" width="390" height="36" rx="7" fill="rgba(251,191,36,0.14)" stroke="#fbbf24"/><text x="490" y="83" text-anchor="middle" fill="#fbbf24" font-size="12.5" font-weight="700">New int(11) created &amp; bound to y (x stays 10!)</text>
    </svg>`;
  }
  document.getElementById('refChart').innerHTML = svg;
}

function renderCollections() {
  const raw = document.getElementById('colInput').value.split(',').map((s) => Number(s.trim())).filter(Number.isFinite);
  const tgt = Number(document.getElementById('bisectTarget').value || 0);
  const counts = {}; raw.forEach((v) => { counts[v] = (counts[v] || 0) + 1; });
  const dedup = []; const seen = new Set();
  raw.forEach((v) => { if (!seen.has(v)) { seen.add(v); dedup.push(v); } });
  const deque4 = raw.slice(-4);
  const sorted = [...raw].sort((a, b) => a - b);
  let lo = 0, hi = sorted.length;
  while (lo < hi) { const mid = (lo + hi) >> 1; if (sorted[mid] < tgt) lo = mid + 1; else hi = mid; }
  document.getElementById('colStage').innerHTML = `
    <div><strong>Order-Preserving Dedup:</strong> ${dedup.map((v) => `<span class="pill">${v}</span>`).join('')}</div>
    <div style="margin-top:6px;"><strong>Counter Frequencies:</strong> ${Object.entries(counts).map(([k, v]) => `<span class="pill">${k}: ${v}x</span>`).join('')}</div>
    <div style="margin-top:6px;"><strong>deque(maxlen=4):</strong> [${deque4.join(', ')}]</div>
    <div style="margin-top:6px;"><strong>bisect_left(sorted, ${tgt}):</strong> insert index <span class="pill hit">${lo}</span> in [${sorted.join(', ')}]</div>
  `;
}

function renderSlots() {
  const n = Number(document.getElementById('slotN').value);
  document.getElementById('slotNVal').textContent = n.toLocaleString();
  const dictMb = (n * 168) / (1024 * 1024);
  const slotMb = (n * 56) / (1024 * 1024);
  const maxMb = Math.max(dictMb, 1);
  const wDict = (dictMb / maxMb) * 320, wSlot = (slotMb / maxMb) * 320;
  document.getElementById('slotChart').innerHTML = `<svg viewBox="0 0 480 96">
    <text x="8" y="24" fill="#94a3b8" font-size="11">Regular Class (__dict__): ${dictMb.toFixed(2)} MB</text>
    <rect x="8" y="30" width="${wDict.toFixed(1)}" height="16" rx="4" fill="#f472b6"/>
    <text x="8" y="66" fill="#94a3b8" font-size="11">@dataclass(slots=True): ${slotMb.toFixed(2)} MB</text>
    <rect x="8" y="72" width="${wSlot.toFixed(1)}" height="16" rx="4" fill="#34d399"/>
  </svg>`;
  document.getElementById('slotMeta').innerHTML = `<strong>Memory Saved:</strong> ${(dictMb - slotMb).toFixed(2)} MB (${((1 - slotMb / dictMb) * 100).toFixed(0)}% smaller!) · Zero per-instance <code>__dict__</code> hash table allocated.`;
}

function renderRetry() {
  const maxAtt = Number(document.getElementById('retMax').value), fails = Number(document.getElementById('retFail').value);
  document.getElementById('retMaxVal').textContent = String(maxAtt);
  document.getElementById('retFailVal').textContent = String(fails);
  const totalRun = Math.min(maxAtt, fails + 1), succeeded = fails < maxAtt;
  const boxes = [];
  for (let a = 1; a <= totalRun; a++) {
    const ok = a === fails + 1 && succeeded;
    const x = 16 + (a - 1) * 86;
    boxes.push(`<rect x="${x}" y="22" width="72" height="44" rx="6" fill="${ok ? 'rgba(52,211,153,0.22)' : 'rgba(244,114,182,0.2)'}" stroke="${ok ? '#34d399' : '#f472b6'}" stroke-width="1.8"/><text x="${x + 36}" y="42" text-anchor="middle" fill="#e2e8f0" font-size="11" font-weight="700">Try #${a}</text><text x="${x + 36}" y="58" text-anchor="middle" fill="${ok ? '#34d399' : '#f472b6'}" font-size="10">${ok ? 'OK ✓' : 'ERR ✗'}</text>`);
  }
  document.getElementById('retChart').innerHTML = `<svg viewBox="0 0 460 84">${boxes.join('')}</svg>`;
  document.getElementById('retMeta').innerHTML = succeeded
    ? `<span class="pill hit">Recovered on Attempt #${fails + 1}!</span> Total retries = ${fails}.`
    : `<span class="pill err">Exhausted max_attempts=${maxAtt}!</span> Wrapper re-raises <code>last_err</code> cleanly.`;
}

function renderConcurrency() {
  const n = Number(document.getElementById('genNInput').value), wLimit = Number(document.getElementById('semInput').value);
  document.getElementById('genNVal').textContent = String(n);
  document.getElementById('semVal').textContent = String(wLimit);
  const w = 440, h = 140, pad = 22, waves = Math.ceil(n / wLimit);
  const bw = (w - pad * 2) / waves, bh = (h - pad * 2) / wLimit;
  let rects = '';
  for (let i = 0; i < n; i++) {
    const col = Math.floor(i / wLimit), row = i % wLimit;
    rects += `<rect x="${(pad + col * bw + 3).toFixed(1)}" y="${(pad + row * bh + 3).toFixed(1)}" width="${Math.max(8, bw - 6).toFixed(1)}" height="${Math.max(10, bh - 6).toFixed(1)}" rx="4" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" />`;
  }
  document.getElementById('concChart').innerHTML = `<svg viewBox="0 0 ${w} ${h}">${rects}</svg>`;
  document.getElementById('concMeta').innerHTML = `<strong>List RAM:</strong> ~${n * 8 + 56} B · <strong>Generator RAM:</strong> ~208 B (<code>O(1)</code>) · <strong>Semaphore Waves:</strong> ${waves} (${wLimit}/wave).`;
}

function renderResult() {
  const rawId = document.getElementById('resId').value.trim();
  const rawDur = document.getElementById('resDur').value.trim();
  const status = document.getElementById('resStat').value;
  const okStatuses = new Set(['pending', 'running', 'succeeded', 'failed']);
  const durNum = Number(rawDur);
  let html = '';
  if (!rawId) {
    html = `<span class="pill err">Result.err(SchemaError)</span> <code>job_id must be a non-empty string</code>`;
  } else if (rawDur === 'True' || rawDur === 'False' || !Number.isInteger(durNum) || rawDur === '' || durNum < 0) {
    html = `<span class="pill err">Result.err(ValidationError)</span> <code>duration_ms must be non-negative int (bools rejected!)</code>`;
  } else if (!okStatuses.has(status)) {
    html = `<span class="pill err">Result.err(ValidationError)</span> <code>unsupported status: '${status}'</code>`;
  } else {
    html = `<span class="pill hit">Result.ok(JobMetric)</span> <code>JobMetric(job_id='${rawId}', duration_ms=${durNum}, status='${status}')</code>`;
  }
  document.getElementById('resOut').innerHTML = html;
}

function renderIntervals() {
  const ivs = document.getElementById('ivPreset').value.split(',').map((p) => p.split('-').map(Number)).sort((a, b) => a[0] - b[0]);
  const merged = [ivs[0].slice()];
  for (let i = 1; i < ivs.length; i++) {
    const prev = merged[merged.length - 1];
    if (ivs[i][0] <= prev[1]) prev[1] = Math.max(prev[1], ivs[i][1]);
    else merged.push(ivs[i].slice());
  }
  const maxX = Math.max(...ivs.flat(), 14), sx = (x) => 20 + (x / maxX) * 400;
  const rawSvg = ivs.map(([a, b], i) => `<rect x="${sx(a).toFixed(1)}" y="${12 + i * 16}" width="${Math.max(4, sx(b) - sx(a)).toFixed(1)}" height="10" rx="3" fill="#38bdf8" opacity="0.75"/>`).join('');
  const merSvg = merged.map(([a, b]) => `<rect x="${sx(a).toFixed(1)}" y="86" width="${Math.max(4, sx(b) - sx(a)).toFixed(1)}" height="16" rx="4" fill="#34d399"/><text x="${((sx(a) + sx(b)) / 2).toFixed(1)}" y="98" text-anchor="middle" fill="#0b1020" font-size="10" font-weight="800">[${a},${b}]</text>`).join('');
  document.getElementById('ivChart').innerHTML = `<svg viewBox="0 0 440 112">${rawSvg}<line x1="20" y1="80" x2="420" y2="80" stroke="rgba(148,163,184,0.3)" stroke-dasharray="3 3"/>${merSvg}</svg>`;
  document.getElementById('ivMeta').innerHTML = `<strong>Merged Output (${merged.length}):</strong> ${merged.map(([a, b]) => `<span class="pill hit">[${a}, ${b}]</span>`).join('')}`;
}

const REPO = 'https://github.com/amirthaganeshp/python-fundamentals/tree/main';
const MODS = [
  ['00_python_basics', 'README + walkthrough.py: Types, loops, functions, script template'],
  ['01_data_structures', '2 .md guides + structures.py: Counter, defaultdict, deque, bisect'],
  ['02_oop_and_dataclasses', '2 .md guides + models.py: Frozen slots dataclass, Protocol, ABC'],
  ['03_iterators_generators_decorators', '2 .md guides + functional_tools.py: yield, @retry, contextlib'],
  ['04_typing_and_error_handling', '2 .md guides + validation.py: Generic Result[T,E], TypedDict, Literal'],
  ['05_files_json_csv_cli', '2 .md guides + etl_cli.py: pathlib CSV/JSON atomic writes & argparse'],
  ['06_concurrency_and_async', '2 .md guides + workers.py: ThreadPoolExecutor & asyncio Semaphore'],
  ['07_algorithms_and_testing', '2 .md guides + algorithms.py: Kahn Topo Sort, Merge Intervals, Pytest'],
];
document.getElementById('modGrid').innerHTML = MODS.map(([m, d]) => `<a class="card" href="${REPO}/${m}" target="_blank" rel="noopener"><strong>${m} ↗</strong><span>${d}</span></a>`).join('');

['refMode', 'resStat'].forEach((id) => { const el = document.getElementById(id); el.addEventListener('input', id === 'refMode' ? renderRefModel : renderResult); el.addEventListener('change', id === 'refMode' ? renderRefModel : renderResult); });
document.getElementById('colInput').addEventListener('input', renderCollections);
document.getElementById('bisectTarget').addEventListener('input', renderCollections);
document.getElementById('slotN').addEventListener('input', renderSlots);
document.getElementById('retMax').addEventListener('input', renderRetry);
document.getElementById('retFail').addEventListener('input', renderRetry);
document.getElementById('genNInput').addEventListener('input', renderConcurrency);
document.getElementById('semInput').addEventListener('input', renderConcurrency);
document.getElementById('resId').addEventListener('input', renderResult);
document.getElementById('resDur').addEventListener('input', renderResult);
document.getElementById('ivPreset').addEventListener('change', renderIntervals);
document.getElementById('ivPreset').addEventListener('input', renderIntervals);

renderTypes();
renderRefModel();
renderCollections();
renderSlots();
renderRetry();
renderConcurrency();
renderResult();
renderIntervals();
