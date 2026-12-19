const t = document.getElementById('themeToggle');
if (t) {
  t.addEventListener('click', () => {
    const c = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', c);
    try { localStorage.setItem('theme', c); } catch (e) {}
  });
}

// --- 1. Sticky-Note Variables & I/O ---
function renderIO() {
  const name = (document.getElementById('ioName').value || 'Maya').slice(0, 14);
  const score = Number(document.getElementById('ioScore').value);
  const mode = document.getElementById('varMode').value;
  document.getElementById('ioScoreVal').textContent = String(score);

  let boxesSvg = '';
  let code = '';
  if (mode === 'single') {
    boxesSvg = `
      <rect x="265" y="14" width="230" height="50" rx="10" fill="rgba(56,189,248,0.14)" stroke="var(--accent)" stroke-width="1.8"/>
      <rect x="275" y="24" width="66" height="30" rx="5" fill="#fbbf24"/><text x="308" y="43" text-anchor="middle" fill="#0b1020" font-size="11.5" font-weight="800">name</text>
      <text x="362" y="44" fill="var(--accent)" font-size="14" font-weight="800">→</text>
      <text x="435" y="44" text-anchor="middle" fill="var(--text)" font-size="13.5" font-weight="800">"${name}"</text>

      <rect x="265" y="74" width="230" height="50" rx="10" fill="rgba(52,211,153,0.14)" stroke="var(--accent-2)" stroke-width="1.8"/>
      <rect x="275" y="84" width="66" height="30" rx="5" fill="#fbbf24"/><text x="308" y="103" text-anchor="middle" fill="#0b1020" font-size="11.5" font-weight="800">score</text>
      <text x="362" y="104" fill="var(--accent-2)" font-size="14" font-weight="800">→</text>
      <text x="435" y="104" text-anchor="middle" fill="var(--text)" font-size="13.5" font-weight="800">${score}</text>`;
    code = `name = input("Your name: ")   # Mailbox receives "${name}"\nscore = ${score}\nprint(f"Hi ${name}! Score: ${score}")`;
  } else if (mode === 'shared') {
    boxesSvg = `
      <rect x="265" y="16" width="84" height="32" rx="6" fill="#fbbf24"/><text x="307" y="36" text-anchor="middle" fill="#0b1020" font-size="11.5" font-weight="800">a</text>
      <rect x="265" y="76" width="84" height="32" rx="6" fill="#f472b6"/><text x="307" y="96" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="800">b = a</text>
      <line x1="349" y1="32" x2="395" y2="56" stroke="#fbbf24" stroke-width="2.2"/><line x1="349" y1="92" x2="395" y2="68" stroke="#f472b6" stroke-width="2.2"/>
      <rect x="395" y="22" width="130" height="80" rx="10" fill="rgba(52,211,153,0.16)" stroke="var(--accent-2)" stroke-width="2"/>
      <text x="460" y="54" text-anchor="middle" fill="var(--accent-2)" font-size="12.5" font-weight="800">[1, 2, 99]</text>
      <text x="460" y="78" text-anchor="middle" fill="var(--muted)" font-size="10">Same toy box!</text>`;
    code = `a = [1, 2]\nb = a          # Two sticky notes on the SAME box!\nb.append(99)\nprint(a)       # [1, 2, 99] — a changed too!`;
  } else {
    boxesSvg = `
      <rect x="265" y="16" width="76" height="32" rx="6" fill="#fbbf24"/><text x="303" y="36" text-anchor="middle" fill="#0b1020" font-size="11.5" font-weight="800">a</text>
      <rect x="265" y="76" width="76" height="32" rx="6" fill="var(--accent-2)"/><text x="303" y="96" text-anchor="middle" fill="#0b1020" font-size="11" font-weight="800">b.copy()</text>
      <line x1="341" y1="32" x2="385" y2="32" stroke="#fbbf24" stroke-width="2"/><line x1="341" y1="92" x2="385" y2="92" stroke="var(--accent-2)" stroke-width="2"/>
      <rect x="385" y="14" width="140" height="36" rx="8" fill="rgba(56,189,248,0.15)" stroke="var(--accent)"/><text x="455" y="36" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">Box 1: [1, 2]</text>
      <rect x="385" y="74" width="140" height="36" rx="8" fill="rgba(52,211,153,0.15)" stroke="var(--accent-2)"/><text x="455" y="96" text-anchor="middle" fill="var(--accent-2)" font-size="12" font-weight="700">Box 2: [1, 2, 99]</text>`;
    code = `a = [1, 2]\nb = a.copy()   # Brand-new second box!\nb.append(99)\nprint(a, b)    # [1, 2] and [1, 2, 99] safely separated!`;
  }

  document.getElementById('ioSvg').innerHTML = `<svg viewBox="0 0 880 138">
    <rect x="12" y="22" width="185" height="92" rx="10" fill="rgba(56,189,248,0.1)" stroke="var(--accent)"/>
    <text x="104" y="48" text-anchor="middle" fill="var(--accent)" font-size="12" font-weight="800">Keyboard Mailbox</text>
    <text x="104" y="70" text-anchor="middle" fill="var(--text)" font-size="11.5">input() → "${name}"</text>
    <text x="104" y="92" text-anchor="middle" fill="var(--muted)" font-size="10">(Always gives text str!)</text>
    <line x1="197" y1="68" x2="258" y2="68" stroke="var(--accent-2)" stroke-width="2.2"/>
    ${boxesSvg}
    <line x1="532" y1="68" x2="592" y2="68" stroke="var(--accent)" stroke-width="2.2"/>
    <rect x="592" y="22" width="272" height="92" rx="10" fill="#070b16" stroke="var(--accent-2)" stroke-width="1.6"/>
    <text x="728" y="48" text-anchor="middle" fill="#34d399" font-size="12" font-weight="800">Screen Megaphone (print)</text>
    <text x="728" y="76" text-anchor="middle" fill="#e2e8f0" font-size="12.5" font-weight="700">Hi ${name}! Score: ${score}</text>
  </svg>`;
  document.getElementById('ioCode').textContent = code;
}

// --- 2. Operators (All 7 Types) + Data Types & Keywords ---
const OP_TYPES = [
  { id: 'arith', lbl: '1. Arithmetic' },
  { id: 'cmp', lbl: '2. Comparison' },
  { id: 'log', lbl: '3. Logical' },
  { id: 'assign', lbl: '4. Assignment' },
  { id: 'bit', lbl: '5. Bitwise' },
  { id: 'ident', lbl: '6. Identity (is)' },
  { id: 'mem', lbl: '7. Membership (in)' },
];
let activeOp = 'arith';

function renderOps() {
  document.getElementById('opTabs').innerHTML = OP_TYPES.map((o) => `<button type="button" class="seg-btn ${o.id === activeOp ? 'active' : ''}" data-id="${o.id}">${o.lbl}</button>`).join('');
  document.getElementById('opTabs').querySelectorAll('.seg-btn').forEach((b) => b.addEventListener('click', () => { activeOp = b.dataset.id; renderOps(); }));

  const a = Number(document.getElementById('opA').value), b = Number(document.getElementById('opB').value);
  document.getElementById('opAVal').textContent = String(a);
  document.getElementById('opBVal').textContent = String(b);

  const cards = (items) => items.map(([title, val, col], i) => {
    const x = 14 + i * 218;
    return `<rect x="${x}" y="12" width="204" height="72" rx="10" fill="var(--surface-2)" stroke="${col}" stroke-width="1.6"/>
      <text x="${x + 102}" y="38" text-anchor="middle" fill="${col}" font-size="12" font-weight="800">${title}</text>
      <text x="${x + 102}" y="64" text-anchor="middle" fill="var(--text)" font-size="14" font-weight="800">${val}</text>`;
  }).join('');

  let svg = '', note = '';
  if (activeOp === 'arith') {
    svg = cards([
      [`${a} + ${b} (Add)`, `${a + b}`, 'var(--accent)'],
      [`${a} / ${b} (Exact ÷)`, `${(a / b).toFixed(2)}`, 'var(--accent-2)'],
      [`${a} // ${b} (Whole ÷)`, `${Math.floor(a / b)}`, '#fbbf24'],
      [`${a} % ${b} (Leftover)`, `${a % b}`, '#f472b6'],
    ]);
    note = `<strong>Arithmetic Calculator:</strong> <code>//</code> gives whole slices (<code>${Math.floor(a / b)}</code>), <code>%</code> gives leftover remainder (<code>${a % b}</code>), and <code>${a} ** ${b}</code> = <code>${a ** b}</code>!`;
  } else if (activeOp === 'cmp') {
    svg = cards([
      [`${a} == ${b} (Same?)`, `${a === b ? 'True ✓' : 'False ✗'}`, 'var(--accent)'],
      [`${a} != ${b} (Different?)`, `${a !== b ? 'True ✓' : 'False ✗'}`, 'var(--accent-2)'],
      [`${a} > ${b} (Bigger?)`, `${a > b ? 'True ✓' : 'False ✗'}`, '#fbbf24'],
      [`${a} <= ${b} (At most?)`, `${a <= b ? 'True ✓' : 'False ✗'}`, '#f472b6'],
    ]);
    note = `<strong>Balance Scale (Comparison):</strong> Always answers <code>True</code> or <code>False</code>—perfect inside <code>if</code> conditions!`;
  } else if (activeOp === 'log') {
    const c1 = a > 5, c2 = b < 5;
    svg = cards([
      [`A>5 is ${c1}`, `B<5 is ${c2}`, 'var(--accent)'],
      [`(A>5) and (B<5)`, `${c1 && c2 ? 'True ✓' : 'False'}`, 'var(--accent-2)'],
      [`(A>5) or (B<5)`, `${c1 || c2 ? 'True ✓' : 'False'}`, '#fbbf24'],
      [`not (A>5)`, `${!c1 ? 'True ✓' : 'False'}`, '#f472b6'],
    ]);
    note = `<strong>Traffic Rule Combiner:</strong> <code>and</code> needs BOTH True; <code>or</code> needs at least ONE True; <code>not</code> flips True ↔ False.`;
  } else if (activeOp === 'assign') {
    svg = cards([
      [`score = ${a}`, `Starts at ${a}`, 'var(--accent)'],
      [`score += ${b}`, `Now ${a + b}`, 'var(--accent-2)'],
      [`score *= ${b}`, `If ×: ${a * b}`, '#fbbf24'],
      [`Walrus (n := ${a})`, `Assigns inline!`, '#f472b6'],
    ]);
    note = `<strong>Update Sticky Note Shortcut:</strong> <code>score += ${b}</code> is clean shorthand for <code>score = score + ${b}</code>.`;
  } else if (activeOp === 'bit') {
    const bA = a.toString(2).padStart(4, '0'), bB = b.toString(2).padStart(4, '0');
    svg = cards([
      [`${a} in bits`, bA, 'var(--accent)'],
      [`${b} in bits`, bB, 'var(--accent-2)'],
      [`${a} & ${b} (AND)`, `${(a & b).toString(2).padStart(4, '0')} (${a & b})`, '#fbbf24'],
      [`${a} | ${b} (OR)`, `${(a | b).toString(2).padStart(4, '0')} (${a | b})`, '#f472b6'],
    ]);
    note = `<strong>Bitwise Light Switches:</strong> Compares each <code>0/1</code> bit side-by-side (used for flags & hardware permissions).`;
  } else if (activeOp === 'ident') {
    svg = cards([
      [`x = [1, 2]`, `Box #101`, 'var(--accent)'],
      [`y = [1, 2]`, `Box #202 (twin!)`, '#fbbf24'],
      [`x == y (Same inside?)`, `True ✓`, 'var(--accent-2)'],
      [`x is y (Same box?)`, `False ✗ (different!)`, '#f472b6'],
    ]);
    note = `<strong>Identity (<code>is</code>):</strong> Two identical backpacks hold the same toys (<code>==</code> is True), but they are two separate bags (<code>is</code> is False)! Always use <code>is None</code>.`;
  } else {
    const bag = [2, 5, 7, 10];
    svg = cards([
      [`Toy Bag`, `[2, 5, 7, 10]`, 'var(--accent)'],
      [`${a} in bag?`, `${bag.includes(a) ? 'True ✓' : 'False ✗'}`, 'var(--accent-2)'],
      [`${b} not in bag?`, `${!bag.includes(b) ? 'True ✓' : 'False ✗'}`, '#fbbf24'],
      [`"py" in "python"`, `True ✓`, '#f472b6'],
    ]);
    note = `<strong>Membership (<code>in</code>):</strong> Checks if a value lives inside a list, string, set, or dictionary keys!`;
  }
  document.getElementById('opSvg').innerHTML = `<svg viewBox="0 0 886 96">${svg}</svg>`;
  document.getElementById('opNote').innerHTML = note;
}

const DATA_TYPES = [
  { grp: 'Types', name: '1. Numeric (int, float, complex)', mut: 'Immutable', syntax: '42, 3.14, 2+3j', desc: 'Whole counting numbers, decimals, and scientific numbers.' },
  { grp: 'Types', name: '2. Sequence (str, tuple, range, list)', mut: 'Mutable (list)', syntax: '"hi", (1,2), [1,2]', desc: 'str & tuple stay locked; list lets you append & change.' },
  { grp: 'Types', name: '3. Mapping (dict)', mut: 'Mutable', syntax: '{"Maya": 95}', desc: 'Labelled phonebook lockers (key → value).' },
  { grp: 'Types', name: '4. Unique Bag (set, frozenset)', mut: 'Mutable (set)', syntax: '{"py", "sql"}', desc: 'Automatically throws away duplicates!' },
  { grp: 'Types', name: '5. Boolean & None (bool, NoneType)', mut: 'Immutable', syntax: 'True, False, None', desc: 'Yes/No light switches & "nothing here yet".' },
  { grp: 'Types', name: '6. Binary (bytes, bytearray)', mut: 'Immutable (bytes)', syntax: 'b"raw"', desc: 'Raw file/image bytes sent over networks.' },
  { grp: 'Keywords', name: 'Control & Loop Keywords', mut: 'Reserved', syntax: 'if elif else for while break continue pass', desc: 'Steer program roads & conveyor belts.' },
  { grp: 'Keywords', name: 'Function, Error & Scope Keywords', mut: 'Reserved', syntax: 'def return yield lambda class try except finally with', desc: 'Build vending machines, blueprints & safety nets.' },
];
let dtGrp = 'Types';
function renderDataTypes() {
  document.getElementById('dtTabs').innerHTML = ['Types', 'Keywords', 'All'].map((g) => `<button type="button" class="seg-btn ${g === dtGrp ? 'active' : ''}" data-g="${g}">${g}</button>`).join('');
  document.getElementById('dtTabs').querySelectorAll('.seg-btn').forEach((b) => b.addEventListener('click', () => { dtGrp = b.dataset.g; renderDataTypes(); }));
  const list = dtGrp === 'All' ? DATA_TYPES : DATA_TYPES.filter((x) => x.grp === dtGrp);
  document.getElementById('dtGrid').innerHTML = list.map((x) => {
    const isMut = x.mut.startsWith('Mutable');
    return `<div class="card"><span class="pill ${isMut ? 'mut' : 'immut'}">${x.mut}</span><strong>${x.name}</strong><code>${x.syntax}</code><span>${x.desc}</span></div>`;
  }).join('');
}

// --- 3A. Conditionals: Forked Roads (if/elif/else & match-case) ---
let roadMode = 'if';
function renderRoad() {
  document.getElementById('roadIfBtn').classList.toggle('active', roadMode === 'if');
  document.getElementById('roadMatchBtn').classList.toggle('active', roadMode === 'match');
  document.getElementById('roadScoreWrap').style.display = roadMode === 'if' ? '' : 'none';
  document.getElementById('roadCmdWrap').style.display = roadMode === 'match' ? '' : 'none';
  const col = (on) => (on ? 'var(--accent-2)' : 'rgba(148,163,184,0.28)');

  if (roadMode === 'if') {
    const s = Number(document.getElementById('roadScore').value);
    document.getElementById('roadScoreVal').textContent = String(s);
    const pathA = s >= 90, pathB = s >= 70 && s < 90, pathC = s < 70;
    document.getElementById('roadSvg').innerHTML = `<svg viewBox="0 0 430 165">
      <rect x="10" y="64" width="95" height="38" rx="8" fill="rgba(56,189,248,0.16)" stroke="var(--accent)"/><text x="57" y="87" text-anchor="middle" fill="var(--text)" font-size="11.5" font-weight="800">score = ${s}</text>
      <path d="M105 83 L165 30 L260 30" fill="none" stroke="${col(pathA)}" stroke-width="${pathA ? 3.5 : 1.8}"/>
      <path d="M105 83 L260 83" fill="none" stroke="${col(pathB)}" stroke-width="${pathB ? 3.5 : 1.8}"/>
      <path d="M105 83 L165 135 L260 135" fill="none" stroke="${col(pathC)}" stroke-width="${pathC ? 3.5 : 1.8}"/>
      <rect x="260" y="12" width="160" height="34" rx="7" fill="${pathA ? 'rgba(52,211,153,0.22)' : 'var(--surface-2)'}" stroke="${col(pathA)}"/><text x="340" y="33" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="700">if ≥90: Gold Trophy A</text>
      <rect x="260" y="65" width="160" height="34" rx="7" fill="${pathB ? 'rgba(52,211,153,0.22)' : 'var(--surface-2)'}" stroke="${col(pathB)}"/><text x="340" y="86" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="700">elif ≥70: Silver Star B</text>
      <rect x="260" y="118" width="160" height="34" rx="7" fill="${pathC ? 'rgba(52,211,153,0.22)' : 'var(--surface-2)'}" stroke="${col(pathC)}"/><text x="340" y="139" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="700">else: Keep Practicing!</text>
    </svg>`;
    document.getElementById('roadCode').textContent = `score = ${s}\nif score >= 90:\n    badge = "Gold Trophy A"   ${pathA ? '# <-- Took this road!' : ''}\nelif score >= 70:\n    badge = "Silver Star B"   ${pathB ? '# <-- Took this road!' : ''}\nelse:\n    badge = "Keep Practicing!" ${pathC ? '# <-- Took this road!' : ''}`;
  } else {
    const cmd = document.getElementById('roadMatchCmd').value;
    const m1 = cmd === 'jump', m2 = cmd === 'duck', m3 = cmd === 'wait';
    document.getElementById('roadSvg').innerHTML = `<svg viewBox="0 0 430 165">
      <rect x="10" y="64" width="102" height="38" rx="8" fill="rgba(56,189,248,0.16)" stroke="var(--accent)"/><text x="61" y="87" text-anchor="middle" fill="var(--text)" font-size="11.5" font-weight="800">cmd="${cmd}"</text>
      <path d="M112 83 L165 30 L255 30" fill="none" stroke="${col(m1)}" stroke-width="${m1 ? 3.5 : 1.8}"/>
      <path d="M112 83 L255 83" fill="none" stroke="${col(m2)}" stroke-width="${m2 ? 3.5 : 1.8}"/>
      <path d="M112 83 L165 135 L255 135" fill="none" stroke="${col(m3)}" stroke-width="${m3 ? 3.5 : 1.8}"/>
      <rect x="255" y="12" width="165" height="34" rx="7" fill="${m1 ? 'rgba(52,211,153,0.22)' : 'var(--surface-2)'}" stroke="${col(m1)}"/><text x="337" y="33" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="700">case "jump": Leap! 🦘</text>
      <rect x="255" y="65" width="165" height="34" rx="7" fill="${m2 ? 'rgba(52,211,153,0.22)' : 'var(--surface-2)'}" stroke="${col(m2)}"/><text x="337" y="86" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="700">case "duck": Slide! 🦆</text>
      <rect x="255" y="118" width="165" height="34" rx="7" fill="${m3 ? 'rgba(52,211,153,0.22)' : 'var(--surface-2)'}" stroke="${col(m3)}"/><text x="337" y="139" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="700">case _: Stand still 🧍</text>
    </svg>`;
    document.getElementById('roadCode').textContent = `command = "${cmd}"\nmatch command:\n    case "jump": action = "Leap!"         ${m1 ? '# <-- Matched!' : ''}\n    case "duck": action = "Slide!"        ${m2 ? '# <-- Matched!' : ''}\n    case _:      action = "Stand still"   ${m3 ? '# <-- Wildcard!' : ''}`;
  }
}
document.getElementById('roadIfBtn').addEventListener('click', () => { roadMode = 'if'; renderRoad(); });
document.getElementById('roadMatchBtn').addEventListener('click', () => { roadMode = 'match'; renderRoad(); });
document.getElementById('roadMatchCmd').addEventListener('change', renderRoad);

// --- 3B. Loops: for vs while vs iter() & next() ---
const BELT = ['🍎 Apple', '🥦 Broccoli', '🍌 Banana', '🍪 Cookie', '🍇 Grapes'];
let loopMode = 'for', beltIdx = 0, skipBroccoli = true, whileBat = 3, iterStep = 0;
function renderLoop() {
  document.getElementById('loopForBtn').classList.toggle('active', loopMode === 'for');
  document.getElementById('loopWhileBtn').classList.toggle('active', loopMode === 'while');
  document.getElementById('loopIterBtn').classList.toggle('active', loopMode === 'iter');
  const skipBtn = document.getElementById('loopSkip');
  skipBtn.style.display = loopMode === 'for' ? '' : 'none';
  skipBtn.classList.toggle('active', skipBroccoli);
  skipBtn.textContent = `Skip Broccoli: ${skipBroccoli ? 'ON' : 'OFF'}`;

  if (loopMode === 'for') {
    const boxes = BELT.map((item, i) => {
      const x = 14 + i * 82, active = i === beltIdx;
      const isSkip = skipBroccoli && i === 1, isBreak = i === 3;
      const stroke = active ? '#fbbf24' : isBreak ? '#f472b6' : isSkip ? 'var(--muted)' : 'var(--accent)';
      return `<rect x="${x}" y="38" width="74" height="58" rx="8" fill="${active ? 'rgba(251,191,36,0.2)' : 'var(--surface-2)'}" stroke="${stroke}" stroke-width="${active ? 2.5 : 1.3}"/>
        <text x="${x + 37}" y="64" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="700">${item}</text>
        <text x="${x + 37}" y="84" text-anchor="middle" fill="${isBreak ? '#f472b6' : 'var(--muted)'}" font-size="9">${isBreak ? 'break!' : isSkip ? 'continue' : 'keep'}</text>`;
    }).join('');
    const scanX = 51 + beltIdx * 82;
    document.getElementById('loopSvg').innerHTML = `<svg viewBox="0 0 430 120"><polygon points="${scanX - 7},14 ${scanX + 7},14 ${scanX},28" fill="#fbbf24"/><line x1="10" y1="104" x2="420" y2="104" stroke="var(--muted)" stroke-width="3" stroke-dasharray="8 5"/>${boxes}</svg>`;
    const cur = BELT[beltIdx];
    document.getElementById('loopNote').innerHTML = beltIdx === 1 && skipBroccoli
      ? `At <b>${cur}</b>: Hit <code>continue</code>! Skips straight to Banana.`
      : beltIdx === 3
        ? `At <b>${cur}</b>: Hit <code>break</code>! Stops before Grapes.`
        : `Scanner picked up <b>${cur}</b> (Step ${beltIdx + 1} of 5).`;
    document.getElementById('loopCode').textContent = `snacks = ["Apple", "Broccoli", "Banana", "Cookie", "Grapes"]\nfor item in snacks:\n${skipBroccoli ? '    if item == "Broccoli": continue   # Skip!\n' : ''}    if item == "Cookie": break        # Stop!\n    print("Kept:", item)              # Now at: ${cur}`;
  } else if (loopMode === 'while') {
    const bars = [3, 2, 1, 0].map((b, i) => {
      const x = 22 + i * 98, on = b === whileBat;
      return `<rect x="${x}" y="28" width="84" height="62" rx="8" fill="${on ? 'rgba(52,211,153,0.22)' : 'var(--surface-2)'}" stroke="${b === 0 ? '#f472b6' : on ? 'var(--accent-2)' : 'var(--border)'}" stroke-width="${on ? 2.4 : 1.2}"/>
        <text x="${x + 42}" y="54" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="800">bat = ${b}</text>
        <text x="${x + 42}" y="74" text-anchor="middle" fill="${b === 0 ? '#f472b6' : 'var(--accent-2)'}" font-size="9.5">${b > 0 ? 'Keep Going!' : 'False → Stop!'}</text>`;
    }).join('');
    document.getElementById('loopSvg').innerHTML = `<svg viewBox="0 0 430 112">${bars}</svg>`;
    document.getElementById('loopNote').innerHTML = whileBat > 0
      ? `<code>while battery > 0</code> is <b>True</b> (<code>battery=${whileBat}</code>) → Robot runs and drains 1 bar!`
      : `<code>while battery > 0</code> became <b>False</b> (<code>0 &gt; 0</code> is False) → Loop exits cleanly!`;
    document.getElementById('loopCode').textContent = `battery = 3\nwhile battery > 0:              # Currently battery=${whileBat}\n    print("Robot moving...")\n    battery -= 1                # Stops when battery hits 0!\nprint("Done!")`;
  } else {
    const items = ['🍎 Apple', '🍌 Banana', '🍪 Cookie'];
    const cards = items.map((it, i) => {
      const x = 24 + i * 130, done = i < iterStep, cur = i === iterStep - 1;
      return `<rect x="${x}" y="30" width="112" height="58" rx="8" fill="${cur ? 'rgba(56,189,248,0.22)' : 'var(--surface-2)'}" stroke="${cur ? 'var(--accent)' : done ? 'var(--accent-2)' : 'var(--border)'}" stroke-width="${cur ? 2.4 : 1.2}"/>
        <text x="${x + 56}" y="56" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">${it}</text>
        <text x="${x + 56}" y="75" text-anchor="middle" fill="${cur ? 'var(--accent)' : done ? 'var(--accent-2)' : 'var(--muted)'}" font-size="9.5">${cur ? '← next(it) returned!' : done ? 'consumed' : 'waiting'}</text>`;
    }).join('');
    document.getElementById('loopSvg').innerHTML = `<svg viewBox="0 0 430 112">${cards}</svg>`;
    document.getElementById('loopNote').innerHTML = iterStep === 0
      ? `<code>it = iter(snacks)</code> sets the bookmark at the start. Click <b>▶ Next Step</b> to call <code>next(it)</code>!`
      : iterStep <= 3
        ? `Call #${iterStep}: <code>next(it)</code> handed out <b>${items[iterStep - 1]}</b> and moved the bookmark forward.`
        : `Call #4: End of tray → Python raises <code>StopIteration</code> so a <code>for</code> loop knows to stop!`;
    document.getElementById('loopCode').textContent = `it = iter(["Apple", "Banana", "Cookie"])\n${iterStep >= 1 ? 'print(next(it))  # "Apple"\n' : ''}${iterStep >= 2 ? 'print(next(it))  # "Banana"\n' : ''}${iterStep >= 3 ? 'print(next(it))  # "Cookie"\n' : ''}${iterStep >= 4 ? '# next(it) -> raises StopIteration!' : '# Click Next Step to call next(it)!'}`;
  }
}
document.getElementById('loopForBtn').addEventListener('click', () => { loopMode = 'for'; renderLoop(); });
document.getElementById('loopWhileBtn').addEventListener('click', () => { loopMode = 'while'; renderLoop(); });
document.getElementById('loopIterBtn').addEventListener('click', () => { loopMode = 'iter'; renderLoop(); });
document.getElementById('loopNext').addEventListener('click', () => {
  if (loopMode === 'for') beltIdx = beltIdx >= 3 ? 0 : beltIdx + 1;
  else if (loopMode === 'while') whileBat = whileBat <= 0 ? 3 : whileBat - 1;
  else iterStep = iterStep >= 4 ? 0 : iterStep + 1;
  renderLoop();
});
document.getElementById('loopSkip').addEventListener('click', () => { skipBroccoli = !skipBroccoli; renderLoop(); });
document.getElementById('loopReset').addEventListener('click', () => { beltIdx = 0; whileBat = 3; iterStep = 0; renderLoop(); });

// --- 4. Function Vending Machine (All 7 Function Types) ---
const FN_TYPES = [
  { id: 'def', lbl: '1. User def + Built-in' },
  { id: 'args', lbl: '2. *args & **kwargs' },
  { id: 'lam', lbl: '3. lambda (1-liner)' },
  { id: 'rec', lbl: '4. Recursion' },
  { id: 'gen', lbl: '5. Generator (yield)' },
  { id: 'dec', lbl: '6. @Decorator' },
  { id: 'comp', lbl: '7. List / Dict / Set Comprehensions' },
];
let activeFn = 'def';
function renderFn() {
  document.getElementById('fnTabs').innerHTML = FN_TYPES.map((f) => `<button type="button" class="seg-btn ${f.id === activeFn ? 'active' : ''}" data-id="${f.id}">${f.lbl}</button>`).join('');
  document.getElementById('fnTabs').querySelectorAll('.seg-btn').forEach((b) => b.addEventListener('click', () => { activeFn = b.dataset.id; renderFn(); }));

  const fruit = document.getElementById('fnFruit').value, cups = Number(document.getElementById('fnCups').value);
  document.getElementById('fnCupsVal').textContent = String(cups);
  const emoji = fruit.split(' ')[0];

  let gearTitle = `def make_juice(fruit="${emoji}", cups=${cups}):`;
  let outputTxt = `${emoji.repeat(cups)} ${cups}x Fresh Juice!`;
  let code = `def make_juice(fruit: str, cups: int = 1) -> str:\n    return f"{cups}x {fruit} Fresh Juice!"\n\nprint(make_juice("${emoji}", cups=${cups}))  # Built-in print() + len()`;

  if (activeFn === 'args') {
    gearTitle = 'def pizza(size, *toppings, **notes):';
    outputTxt = `Packed ("olives", "corn") + {hot: True}`;
    code = `def order_snack(main, *extras, **notes):\n    return f"{main} + {extras} | {notes}"\n\norder_snack("${fruit}", "Mint", "Ice", cups=${cups})`;
  } else if (activeFn === 'lam') {
    gearTitle = 'double = lambda x: x * 2';
    outputTxt = `${cups} → instant ${cups * 2}!`;
    code = `double = lambda n: n * 2\nprint(double(${cups}))   # ${cups * 2} — mini 1-line pocket calculator!`;
  } else if (activeFn === 'rec') {
    gearTitle = 'Nesting Dolls: countdown(n)';
    outputTxt = Array.from({ length: cups }, (_, i) => cups - i).join(' → ') + ' → Go!';
    code = `def countdown(n: int) -> None:\n    if n == 0: return\n    print(n)\n    countdown(n - 1)   # Calls smaller copy of itself!`;
  } else if (activeFn === 'gen') {
    gearTitle = 'Dispenser: yield cup_i';
    outputTxt = `Yields 1 ${emoji} cup at a time (O(1) RAM!)`;
    code = `def pour_cups(n: int):\n    for i in range(1, n + 1):\n        yield f"Cup #{i} ${emoji}"   # Pauses until next()!`;
  } else if (activeFn === 'dec') {
    gearTitle = '@gift_wrap around make_juice';
    outputTxt = `⏰ Timer + ${emoji.repeat(cups)} Juice!`;
    code = `@log_time   # Gift-wraps make_juice without changing its body!\ndef make_juice():\n    return "${cups}x ${emoji} Juice"`;
  } else if (activeFn === 'comp') {
    const nums = Array.from({ length: cups + 2 }, (_, i) => i + 1);
    const listOut = nums.filter((n) => n > 1).map((n) => n * 2);
    gearTitle = '[n*2 for n in nums if n > 1]';
    outputTxt = `List [${listOut.join(',')}] · Dict {n: n²} · Set {0,1}`;
    code = `nums = [${nums.join(', ')}]\ndoubled = [n * 2 for n in nums if n > 1]  # List: [${listOut.join(', ')}]\nsquares = {n: n * n for n in nums}        # Dict: {1: 1, 2: 4, ...}\nmods    = {n % 2 for n in nums}           # Set:  {0, 1}`;
  }

  document.getElementById('fnSvg').innerHTML = `<svg viewBox="0 0 880 120">
    <rect x="14" y="22" width="215" height="74" rx="10" fill="rgba(56,189,248,0.12)" stroke="var(--accent)"/>
    <text x="121" y="50" text-anchor="middle" fill="var(--accent)" font-size="12" font-weight="800">Inputs (Ingredients)</text>
    <text x="121" y="74" text-anchor="middle" fill="var(--text)" font-size="12.5" font-weight="700">${fruit} · ${cups} cups</text>
    <line x1="229" y1="59" x2="290" y2="59" stroke="var(--accent-2)" stroke-width="2.4"/>
    <rect x="290" y="12" width="295" height="94" rx="12" fill="rgba(251,191,36,0.13)" stroke="#fbbf24" stroke-width="2"/>
    <text x="437" y="46" text-anchor="middle" fill="#d97706" font-size="12" font-weight="800">⚙ Vending Machine</text>
    <text x="437" y="74" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">${gearTitle}</text>
    <line x1="585" y1="59" x2="646" y2="59" stroke="var(--accent-2)" stroke-width="2.4"/>
    <rect x="646" y="22" width="220" height="74" rx="10" fill="rgba(52,211,153,0.15)" stroke="var(--accent-2)" stroke-width="1.8"/>
    <text x="756" y="50" text-anchor="middle" fill="var(--accent-2)" font-size="12" font-weight="800">Output (return / yield)</text>
    <text x="756" y="74" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">${outputTxt}</text>
  </svg>`;
  document.getElementById('fnCode').textContent = code;
}

const TOY_BOXES = [
  {
    id: 'list', lbl: '1. List [ ]', sub: 'Shopping Cart (Editable)', ex: '["🍎", "🍌", "🍎"]', col: 'var(--accent)',
    svg: `<rect x="14" y="18" width="400" height="86" rx="10" fill="rgba(56,189,248,0.1)" stroke="var(--accent)" stroke-width="1.8"/>
      <text x="214" y="42" text-anchor="middle" fill="var(--accent)" font-size="12.5" font-weight="800">🛒 List: Editable Numbered Slots</text>
      <text x="214" y="68" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="700">[0]="🍎"   [1]="🍌"   [2]="🍎"  + .append("🍊")</text>
      <text x="214" y="90" text-anchor="middle" fill="var(--muted)" font-size="10.5">Keeps order · Allows duplicates · Change anytime!</text>`,
    code: 'cart = ["🍎", "🍌", "🍎"]\ncart.append("🍊")       # Add to end!\ncart[1] = "🍇"          # Swap slot 1!\nprint(cart)             # ["🍎", "🍇", "🍎", "🍊"]',
  },
  {
    id: 'tuple', lbl: '2. Tuple ( )', sub: 'Locked Glass Box (Fixed)', ex: '(40.7, -74.0)', col: '#fbbf24',
    svg: `<rect x="14" y="18" width="400" height="86" rx="10" fill="rgba(251,191,36,0.1)" stroke="#fbbf24" stroke-width="1.8"/>
      <text x="214" y="42" text-anchor="middle" fill="#d97706" font-size="12.5" font-weight="800">🔒 Tuple: Padlocked Glass Case</text>
      <text x="214" y="68" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="700">lat = 40.7    lon = -74.0   (Unpacked!)</text>
      <text x="214" y="90" text-anchor="middle" fill="#f472b6" font-size="10.5">Trying home[0] = 50 raises TypeError — safe from accidental edits!</text>`,
    code: 'home = (40.7, -74.0)\nlat, lon = home         # Unpack values cleanly\nprint(lat, lon)         # 40.7 -74.0\n# home[0] = 99          # TypeError! Locked forever.',
  },
  {
    id: 'dict', lbl: '3. Dict {k:v}', sub: 'Labelled Lockers', ex: '{"Maya": 98}', col: 'var(--accent-2)',
    svg: `<rect x="14" y="18" width="400" height="86" rx="10" fill="rgba(52,211,153,0.1)" stroke="var(--accent-2)" stroke-width="1.8"/>
      <text x="214" y="42" text-anchor="middle" fill="var(--accent-2)" font-size="12.5" font-weight="800">📇 Dictionary: Instant Key → Value Lockers</text>
      <text x="214" y="68" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="700">Locker "Maya" → 98   |   Locker "Leo" → 91</text>
      <text x="214" y="90" text-anchor="middle" fill="var(--muted)" font-size="10.5">Find answers instantly by name without scanning 1,000 items!</text>`,
    code: 'scores = {"Maya": 98, "Leo": 91}\nscores["Ada"] = 95\nprint(scores["Maya"])        # 98\nprint(scores.get("Bob", 0))  # 0 (safe lookup!)',
  },
  {
    id: 'set', lbl: '4. Set { }', sub: 'Magic No-Twins Bag', ex: '{"⭐", "🚀"}', col: '#f472b6',
    svg: `<rect x="14" y="18" width="400" height="86" rx="10" fill="rgba(244,114,182,0.1)" stroke="#f472b6" stroke-width="1.8"/>
      <text x="214" y="42" text-anchor="middle" fill="#f472b6" font-size="12.5" font-weight="800">✨ Set: Magic Bag Rejecting Duplicates</text>
      <text x="214" y="68" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="700">In: {"⭐", "🚀", "⭐"}  ──▶  Kept: {"⭐", "🚀"}</text>
      <text x="214" y="90" text-anchor="middle" fill="var(--muted)" font-size="10.5">Union (|), Shared (&amp;), Difference (-) in O(1) speed!</text>`,
    code: 'bag1 = {"⭐", "🚀", "⭐"}   # Twin ⭐ removed automatically!\nbag2 = {"🚀", "🐱"}\nprint(bag1 & bag2)         # Shared: {"🚀"}\nprint(bag1 | bag2)         # Combined: {"⭐", "🚀", "🐱"}',
  },
  {
    id: 'arr', lbl: '5. Array ("i")', sub: 'Packed Identical Cans', ex: 'array("i", [1,2,3])', col: '#a78bfa',
    svg: `<rect x="14" y="18" width="400" height="86" rx="10" fill="rgba(167,139,250,0.12)" stroke="#a78bfa" stroke-width="1.8"/>
      <text x="214" y="42" text-anchor="middle" fill="#a78bfa" font-size="12.5" font-weight="800">🥫 Array: Tightly Packed Same-Type Numbers</text>
      <text x="214" y="68" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="700">[10 | 20 | 30 | 40]  (Pure C-ints, ~3× smaller RAM!)</text>
      <text x="214" y="90" text-anchor="middle" fill="var(--muted)" font-size="10.5">Use array.array or NumPy ndarray when storing huge numeric lists!</text>`,
    code: 'from array import array\nnums = array("i", [10, 20, 30])\nnums.append(40)\nprint(list(nums))          # [10, 20, 30, 40]',
  },
];
let activeToy = 'list';

function renderToyBoxes() {
  document.getElementById('dsBoxTabs').innerHTML = TOY_BOXES.map((b) => `<button type="button" class="seg-btn ${b.id === activeToy ? 'active' : ''}" data-id="${b.id}">${b.lbl}</button>`).join('');
  document.getElementById('dsBoxTabs').querySelectorAll('.seg-btn').forEach((btn) => btn.addEventListener('click', () => { activeToy = btn.dataset.id; renderToyBoxes(); }));

  document.getElementById('dsBoxGrid').innerHTML = TOY_BOXES.map((b) => `<button type="button" class="card ${b.id === activeToy ? 'active' : ''}" data-id="${b.id}"><strong>${b.lbl}</strong><code>${b.ex}</code><span>${b.sub}</span></button>`).join('');
  document.getElementById('dsBoxGrid').querySelectorAll('button.card').forEach((card) => card.addEventListener('click', () => { activeToy = card.dataset.id; renderToyBoxes(); }));

  const cur = TOY_BOXES.find((b) => b.id === activeToy);
  document.getElementById('dsBoxSvg').innerHTML = `<svg viewBox="0 0 430 120">${cur.svg}</svg>`;
  document.getElementById('dsBoxCode').textContent = cur.code;
}

// --- 5. String Index Train + 5 Toy Box Containers ---
function renderDS() {
  const word = (document.getElementById('strWord').value || 'PYTHON').toUpperCase().slice(0, 8);
  const startSlider = document.getElementById('strStart'), stopSlider = document.getElementById('strStop');
  startSlider.max = String(word.length); stopSlider.max = String(word.length);
  const start = Math.min(word.length, Number(startSlider.value)), stop = Math.min(word.length, Number(stopSlider.value));
  document.getElementById('strStartVal').textContent = String(start);
  document.getElementById('strStopVal').textContent = String(stop);

  const cw = 68, ox = Math.max(18, (880 - word.length * cw) / 2);
  const cars = [...word].map((ch, i) => {
    const x = ox + i * cw, hit = i >= start && i < stop;
    return `<text x="${x + 30}" y="22" text-anchor="middle" fill="var(--accent)" font-size="11" font-weight="800">${i}</text>
      <rect x="${x}" y="30" width="60" height="44" rx="7" fill="${hit ? 'rgba(52,211,153,0.24)' : 'var(--surface-2)'}" stroke="${hit ? 'var(--accent-2)' : 'var(--border)'}" stroke-width="${hit ? 2.2 : 1.2}"/>
      <text x="${x + 30}" y="58" text-anchor="middle" fill="var(--text)" font-size="16" font-weight="800">${ch}</text>
      <text x="${x + 30}" y="92" text-anchor="middle" fill="var(--muted)" font-size="10.5">${i - word.length}</text>`;
  }).join('');
  document.getElementById('strSvg').innerHTML = `<svg viewBox="0 0 880 104">${cars}</svg>`;
  document.getElementById('strNote').innerHTML = `<code>"${word}"[${start}:${stop}]</code> → <strong>"${word.slice(start, stop)}"</strong> (Starts at car <code>${start}</code> and stops right BEFORE car <code>${stop}</code>!)`;
  renderToyBoxes();
}

// --- 6A & 6B. OOP Complete Guide (Product/DigitalProduct) & Safety Net ---
const OOP_PILLARS = [
  {
    id: 'cutter', lbl: 'Class, Object & Instantiation',
    note: '<strong>Blueprint → Working Copies:</strong> <code>class Product</code> is the blueprint; <code>drill = Product("Cordless Drill", 100)</code> is <b>Instantiation</b> creating an independent Object.',
    svg: `<rect x="12" y="22" width="150" height="68" rx="9" fill="rgba(56,189,248,0.14)" stroke="var(--accent)"/><text x="87" y="50" text-anchor="middle" fill="var(--accent)" font-size="11.5" font-weight="800">Class: Product</text><text x="87" y="70" text-anchor="middle" fill="var(--muted)" font-size="9.5">Blueprint (__init__, __str__)</text><line x1="162" y1="56" x2="220" y2="38" stroke="var(--accent-2)" stroke-width="2"/><line x1="162" y1="56" x2="220" y2="76" stroke="#fbbf24" stroke-width="2"/><rect x="220" y="14" width="198" height="38" rx="8" fill="rgba(52,211,153,0.15)" stroke="var(--accent-2)"/><text x="319" y="38" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="700">drill = Product("Drill", 100)</text><rect x="220" y="62" width="198" height="38" rx="8" fill="rgba(251,191,36,0.15)" stroke="#fbbf24"/><text x="319" y="86" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="700">lamp = Product("Lamp", 40)</text>`,
    code: 'def format_currency(amount):\n    return f"${amount:,.2f}"\n\nclass Product:\n    tax_rate = 0.08                    # Class Attribute (shared!)\n    def __init__(self, name, price):   # Dunder initializer\n        self.name = name               # Instance Attributes on self\n        self.price = price\n\ndrill = Product("Cordless Drill", 100) # Instantiation -> Object!',
  },
  {
    id: 'encap', lbl: '1. Encapsulation & self/cls',
    note: '<strong>Bundle Data + Methods Safely:</strong> Keep attributes (<code>self.price</code>) and methods together; update shared state via <code>@classmethod (cls)</code> and check rules with <code>@staticmethod</code>.',
    svg: `<rect x="40" y="14" width="350" height="86" rx="12" fill="rgba(56,189,248,0.12)" stroke="var(--accent)" stroke-width="2"/><text x="215" y="40" text-anchor="middle" fill="var(--accent)" font-size="12" font-weight="800">🔒 Encapsulated Product Capsule</text><text x="215" y="61" text-anchor="middle" fill="var(--text)" font-size="11">Instance Attrs: self.name, self.price | Class Attr: cls.tax_rate</text><text x="215" y="81" text-anchor="middle" fill="var(--accent-2)" font-size="10.5" font-weight="700">@classmethod set_tax_rate(cls) · @staticmethod is_valid_price()</text>`,
    code: 'class Product:\n    tax_rate = 0.08\n    def get_total(self):               # Instance method reads self\n        return self.price * (1 + self.tax_rate)\n    @classmethod\n    def set_tax_rate(cls, new_rate):   # Class method updates cls!\n        cls.tax_rate = new_rate\n    @staticmethod\n    def is_valid_price(price):         # Utility: no self or cls!\n        return price > 0\n\nProduct.set_tax_rate(0.06)\nprint(Product.is_valid_price(100))     # True',
  },
  {
    id: 'inher', lbl: '2. Inheritance (super)',
    note: '<strong>Parent → Child Reuse:</strong> <code>DigitalProduct(Product)</code> inherits <code>name</code>, <code>price</code> &amp; <code>__str__</code> automatically via <code>super().__init__(name, price)</code>.',
    svg: `<rect x="20" y="22" width="155" height="68" rx="9" fill="rgba(56,189,248,0.14)" stroke="var(--accent)"/><text x="97" y="50" text-anchor="middle" fill="var(--accent)" font-size="12" font-weight="800">Parent: Product</text><text x="97" y="70" text-anchor="middle" fill="var(--muted)" font-size="10">name, price, __str__()</text><line x1="175" y1="56" x2="238" y2="56" stroke="var(--accent-2)" stroke-width="2.4"/><rect x="238" y="22" width="175" height="68" rx="9" fill="rgba(52,211,153,0.14)" stroke="var(--accent-2)"/><text x="325" y="50" text-anchor="middle" fill="var(--accent-2)" font-size="11.5" font-weight="800">Child: DigitalProduct</text><text x="325" y="70" text-anchor="middle" fill="var(--text)" font-size="10">super().__init__() + size_mb</text>`,
    code: 'class DigitalProduct(Product):         # Child inherits Parent Product!\n    def __init__(self, name, price, file_size_mb):\n        super().__init__(name, price)  # Reuse Parent initializer\n        self.file_size_mb = file_size_mb\n\nebook = DigitalProduct("Python Guide", 25, 15)',
  },
  {
    id: 'poly', lbl: '3. Polymorphism & Dunder (__str__)',
    note: '<strong>Same Method Name, Tailored Behavior:</strong> Calling <code>print(obj)</code> runs <code>__str__</code> on both objects, which calls <code>self.get_total()</code> (taxed for Drill vs tax-free for Ebook!).',
    svg: `<rect x="16" y="28" width="136" height="58" rx="9" fill="rgba(251,191,36,0.15)" stroke="#fbbf24"/><text x="84" y="55" text-anchor="middle" fill="#d97706" font-size="11.5" font-weight="800">obj.get_total()</text><text x="84" y="72" text-anchor="middle" fill="var(--muted)" font-size="9.5">called by __str__</text><line x1="152" y1="57" x2="215" y2="34" stroke="var(--accent)" stroke-width="2"/><line x1="152" y1="57" x2="215" y2="80" stroke="#f472b6" stroke-width="2"/><rect x="215" y="14" width="202" height="36" rx="8" fill="var(--surface-2)" stroke="var(--accent)"/><text x="316" y="37" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="700">drill → Cordless Drill: $106.00</text><rect x="215" y="62" width="202" height="36" rx="8" fill="var(--surface-2)" stroke="#f472b6"/><text x="316" y="85" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="700">ebook → Python Guide: $25.00</text>`,
    code: 'class DigitalProduct(Product):\n    def get_total(self):               # Polymorphism override!\n        return self.price              # Tax-free digital override!\n\ndef __str__(self):                     # Dunder formats print(obj)\n    return f"{self.name}: {format_currency(self.get_total())}"\n\nprint(drill)   # Cordless Drill: $106.00\nprint(ebook)   # Python Guide: $25.00',
  },
];
let activeOop = 'cutter';
const OOP_GLOSSARY = [
  ['Function vs Class', 'def standalone vs class bundle', 'Function forgets state; Class bundles attributes + methods.'],
  ['self vs cls', 'Object vs Class reference', 'self = this instance (self.price); cls = whole class (cls.tax_rate).'],
  ['3 Method Types', 'Instance · @classmethod · @staticmethod', 'Instance uses self; @classmethod uses cls; @staticmethod needs neither.'],
  ['Dunder (__init__/__str__)', 'Double-underscore hooks', 'Plug objects into Python syntax (creation & print(obj)).'],
];
function renderOop() {
  document.getElementById('oopTabs').innerHTML = OOP_PILLARS.map((o) => `<button type="button" class="seg-btn ${o.id === activeOop ? 'active' : ''}" data-id="${o.id}">${o.lbl}</button>`).join('');
  document.getElementById('oopTabs').querySelectorAll('.seg-btn').forEach((b) => b.addEventListener('click', () => { activeOop = b.dataset.id; renderOop(); }));
  const cur = OOP_PILLARS.find((o) => o.id === activeOop);
  document.getElementById('oopSvg').innerHTML = `<svg viewBox="0 0 430 112">${cur.svg}</svg>`;
  document.getElementById('oopNote').innerHTML = cur.note;
  document.getElementById('oopCode').textContent = cur.code;
  document.getElementById('oopGlossary').innerHTML = OOP_GLOSSARY.map(([t, c, d]) => `<div class="card"><strong>${t}</strong><code>${c}</code><span>${d}</span></div>`).join('');
}

let excCrash = false;
function renderExc() {
  document.getElementById('excOkBtn').classList.toggle('active', !excCrash);
  document.getElementById('excErrBtn').classList.toggle('active', excCrash);
  document.getElementById('excSvg').innerHTML = `<svg viewBox="0 0 430 112">
    <rect x="12" y="26" width="112" height="58" rx="8" fill="rgba(56,189,248,0.14)" stroke="var(--accent)"/><text x="68" y="51" text-anchor="middle" fill="var(--accent)" font-size="11.5" font-weight="800">try:</text><text x="68" y="68" text-anchor="middle" fill="var(--text)" font-size="11">${excCrash ? '10 / 0 💥' : '10 / 2 = 5.0'}</text>
    <path d="M124 44 L182 32" stroke="${excCrash ? 'var(--muted)' : 'var(--accent-2)'}" stroke-width="${excCrash ? 1.2 : 2.8}"/>
    <path d="M124 68 L182 82" stroke="${excCrash ? '#f472b6' : 'var(--muted)'}" stroke-width="${excCrash ? 2.8 : 1.2}"/>
    <rect x="182" y="12" width="120" height="38" rx="7" fill="${!excCrash ? 'rgba(52,211,153,0.22)' : 'var(--surface-2)'}" stroke="${!excCrash ? 'var(--accent-2)' : 'var(--border)'}"/><text x="242" y="35" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="700">else: Ok! ✓</text>
    <rect x="182" y="62" width="120" height="38" rx="7" fill="${excCrash ? 'rgba(244,114,182,0.22)' : 'var(--surface-2)'}" stroke="${excCrash ? '#f472b6' : 'var(--border)'}"/><text x="242" y="85" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="700">except: Net! 🎪</text>
    <line x1="302" y1="55" x2="334" y2="55" stroke="#fbbf24" stroke-width="2.2"/>
    <rect x="334" y="26" width="84" height="58" rx="8" fill="rgba(251,191,36,0.16)" stroke="#fbbf24"/><text x="376" y="51" text-anchor="middle" fill="#d97706" font-size="11" font-weight="800">finally:</text><text x="376" y="68" text-anchor="middle" fill="var(--text)" font-size="10">Close file ✓</text>
  </svg>`;
  document.getElementById('excNote').innerHTML = excCrash
    ? `<strong>Caught Safely!</strong> <code>except ZeroDivisionError:</code> caught the fall before returning <code>None</code>—then <code>finally:</code> still closed files!`
    : `<strong>Smooth Landing!</strong> Zero errors → jumped cleanly into <code>else:</code> → then closed up inside <code>finally:</code>!`;
  document.getElementById('excCode').textContent = `try:\n    ans = 10 / ${excCrash ? '0' : '2'}                      ${excCrash ? '# Raises ZeroDivisionError!' : '# Returns 5.0'}\nexcept ZeroDivisionError:\n    print("Cannot divide by 0!")       ${excCrash ? '# <-- Safety net caught it!' : ''}\nelse:\n    print("Answer:", ans)              ${!excCrash ? '# <-- Ran smoothly!' : ''}\nfinally:\n    print("Cleanup always runs!")\n\n# File Handling ("r" read, "w" write, "a" append):\nwith open("notes.txt", "a", encoding="utf-8") as f:\n    f.write("Saved safely!\\n")`;
}
document.getElementById('excOkBtn').addEventListener('click', () => { excCrash = false; renderExc(); });
document.getElementById('excErrBtn').addEventListener('click', () => { excCrash = true; renderExc(); });

// --- 7. Databases (SQLite/MySQL vs MongoDB), Modules/Packages, DSA & GUI ---
const ECO_VIEWS = [
  {
    id: 'dbs', lbl: 'Databases (SQLite · MySQL · MongoDB)',
    svg: `<svg viewBox="0 0 880 132">
      <rect x="14" y="14" width="405" height="104" rx="10" fill="rgba(56,189,248,0.1)" stroke="var(--accent)" stroke-width="1.6"/>
      <text x="216" y="36" text-anchor="middle" fill="var(--accent)" font-size="12" font-weight="800">SQL Tables (sqlite3 built-in &amp; MySQL)</text>
      <rect x="34" y="46" width="365" height="24" rx="4" fill="var(--surface)" stroke="var(--border)"/><text x="216" y="62" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="700">id | player | points (Strict Rows &amp; Columns)</text>
      <rect x="34" y="76" width="365" height="28" rx="4" fill="var(--surface-2)"/><text x="216" y="94" text-anchor="middle" fill="var(--accent-2)" font-size="11">1  |  "Maya" |  120</text>
      <rect x="460" y="14" width="405" height="104" rx="10" fill="rgba(52,211,153,0.1)" stroke="var(--accent-2)" stroke-width="1.6"/>
      <text x="662" y="36" text-anchor="middle" fill="var(--accent-2)" font-size="12" font-weight="800">NoSQL Documents (MongoDB Collection)</text>
      <rect x="480" y="46" width="365" height="58" rx="6" fill="var(--surface)" stroke="var(--border)"/>
      <text x="662" y="68" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="700">{"name": "Maya", "badges": ["⭐", "🚀"]}</text>
      <text x="662" y="88" text-anchor="middle" fill="var(--muted)" font-size="10">Flexible JSON folders—every item can have extra fields!</text>
    </svg>`,
    code: 'import sqlite3\nwith sqlite3.connect(":memory:") as conn:\n    conn.execute("CREATE TABLE scores (player TEXT, points INT)")\n    conn.execute("INSERT INTO scores VALUES (?, ?)", ("Maya", 120))\n# For MySQL use %s placeholders · For MongoDB use col.insert_one({...})',
  },
  {
    id: 'pkg', lbl: 'Modules, Packages & DSA Libraries',
    svg: `<svg viewBox="0 0 880 120">
      <rect x="14" y="14" width="265" height="92" rx="10" fill="rgba(251,191,36,0.1)" stroke="#fbbf24"/><text x="146" y="44" text-anchor="middle" fill="#d97706" font-size="12" font-weight="800">🧰 Module (1 .py file)</text><text x="146" y="68" text-anchor="middle" fill="var(--text)" font-size="11">math_tools.py → import math_tools</text><text x="146" y="86" text-anchor="middle" fill="var(--muted)" font-size="10">Plus built-in math, random, json</text>
      <rect x="305" y="14" width="265" height="92" rx="10" fill="rgba(56,189,248,0.1)" stroke="var(--accent)"/><text x="437" y="44" text-anchor="middle" fill="var(--accent)" font-size="12" font-weight="800">🗄️ Package (Folder + __init__.py)</text><text x="437" y="68" text-anchor="middle" fill="var(--text)" font-size="11">my_pkg/__init__.py + pyproject.toml</text><text x="437" y="86" text-anchor="middle" fill="var(--muted)" font-size="10">Install external tools with uv / pip</text>
      <rect x="596" y="14" width="270" height="92" rx="10" fill="rgba(52,211,153,0.1)" stroke="var(--accent-2)"/><text x="731" y="44" text-anchor="middle" fill="var(--accent-2)" font-size="12" font-weight="800">⚡ DSA Libraries (Stdlib)</text><text x="731" y="68" text-anchor="middle" fill="var(--text)" font-size="11">Counter · deque · heapq · bisect</text><text x="731" y="86" text-anchor="middle" fill="var(--muted)" font-size="10">Fast queues, heaps &amp; binary search!</text>
    </svg>`,
    code: 'from collections import Counter, deque\nimport heapq, bisect\nprint(Counter(["🍎", "🍌", "🍎"]))  # Counter({"🍎": 2, "🍌": 1})',
  },
  {
    id: 'gui', lbl: 'Python GUI (Tkinter · PyQt · Streamlit)',
    svg: `<svg viewBox="0 0 880 120">
      <rect x="24" y="12" width="380" height="96" rx="10" fill="var(--surface-2)" stroke="var(--accent)" stroke-width="1.8"/>
      <rect x="24" y="12" width="380" height="24" rx="8" fill="rgba(56,189,248,0.22)"/><text x="44" y="28" fill="var(--text)" font-size="10.5" font-weight="800">🪟 Tkinter Desktop Window</text>
      <text x="214" y="58" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">Hello Python GUI!</text>
      <rect x="154" y="70" width="120" height="26" rx="6" fill="var(--accent-2)"/><text x="214" y="87" text-anchor="middle" fill="#0b1020" font-size="11" font-weight="800">Click Me!</text>
      <rect x="440" y="14" width="420" height="92" rx="10" fill="rgba(244,114,182,0.1)" stroke="#f472b6"/>
      <text x="650" y="42" text-anchor="middle" fill="#f472b6" font-size="12" font-weight="800">Choose Your Python GUI Builder</text>
      <text x="650" y="64" text-anchor="middle" fill="var(--text)" font-size="11">• Tkinter / CustomTkinter → Built-in / modern desktop windows</text>
      <text x="650" y="84" text-anchor="middle" fill="var(--text)" font-size="11">• PyQt6 → Pro desktop apps  |  Streamlit → Web data apps</text>
    </svg>`,
    code: 'import tkinter as tk\n# root = tk.Tk(); root.title("My App")\n# tk.Button(root, text="Click Me!").pack(padx=20, pady=20)\n# root.mainloop()',
  },
];
let activeEco = 'dbs';
function renderEco() {
  document.getElementById('ecoTabs').innerHTML = ECO_VIEWS.map((e) => `<button type="button" class="seg-btn ${e.id === activeEco ? 'active' : ''}" data-id="${e.id}">${e.lbl}</button>`).join('');
  document.getElementById('ecoTabs').querySelectorAll('.seg-btn').forEach((b) => b.addEventListener('click', () => { activeEco = b.dataset.id; renderEco(); }));
  const cur = ECO_VIEWS.find((e) => e.id === activeEco);
  document.getElementById('ecoSvg').innerHTML = cur.svg;
  document.getElementById('ecoCode').textContent = cur.code;
}

const REPO = 'https://github.com/amirthaganeshp/python-fundamentals/tree/main';
const MODS = [
  ['Chapter 1 · Python Fundamentals', '🏷️ Sticky-Note Variables, I/O, 7 Operators, Keywords, Data Types, Roads (If/Match), Loops & 7 Functions', `${REPO}/01_python_fundamentals`],
  ['Chapter 2 · Data Structures', '🚂 String Train Slicing + Lists, Tuples, Dictionaries, Sets & Arrays', `${REPO}/02_python_data_structures`],
  ['Chapter 3 · OOP, Safety Nets & Files', '🍪 Cookie-Cutter Classes, 4 Pillars, try/except/finally & File Notebooks', `${REPO}/03_oop_errors_and_files`],
  ['Chapter 4 · Databases, Packages, DSA & GUI', '🗄️ SQLite, MySQL, MongoDB, Modules/Packages, DSA Libs & Tkinter/PyQt/Streamlit', `${REPO}/04_databases_packages_and_gui`],
];
document.getElementById('modGrid').innerHTML = MODS.map(([m, d, url]) => `<a class="card" href="${url}" target="_blank" rel="noopener"><strong>${m} ↗</strong><span>${d}</span></a>`).join('');

['ioName', 'ioScore', 'varMode'].forEach((id) => {
  document.getElementById(id).addEventListener('input', renderIO);
  document.getElementById(id).addEventListener('change', renderIO);
});
['opA', 'opB'].forEach((id) => document.getElementById(id).addEventListener('input', renderOps));
document.getElementById('roadScore').addEventListener('input', renderRoad);
['fnFruit', 'fnCups'].forEach((id) => {
  document.getElementById(id).addEventListener('input', renderFn);
  document.getElementById(id).addEventListener('change', renderFn);
});
['strWord', 'strStart', 'strStop'].forEach((id) => document.getElementById(id).addEventListener('input', renderDS));

renderIO();
renderOps();
renderDataTypes();
renderRoad();
renderLoop();
renderFn();
renderDS();
renderOop();
renderExc();
renderEco();
