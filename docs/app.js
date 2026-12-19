const t = document.getElementById('themeToggle');
if (t) {
  t.addEventListener('click', () => {
    const c = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', c);
    try { localStorage.setItem('theme', c); } catch (e) {}
  });
}

// --- 0. 3-Part Interactive Python Syllabus & Subtypes Explorer ---
const SYLLABUS = {
  part1: {
    lbl: 'Part I · Python Fundamentals',
    topics: [
      {
        id: 'intro', lbl: 'Introduction',
        summary: 'Interpreted, dynamically typed language using 4-space indentation for blocks (source .py → bytecode .pyc → Python VM).',
        subtypes: [
          { t: 'Indentation Blocks', c: '4 spaces (no {})', d: 'Defines scope for if, loops, def, and class cleanly.' },
          { t: 'Dynamic Typing', c: 'x = 10; x = "hi"', d: 'Variables are labels pointing to typed objects in memory.' },
          { t: 'Entrypoint Guard', c: 'if __name__ == "__main__":', d: 'Prevents scripts from auto-running when imported elsewhere.' },
        ],
        code: '# Run safely only as a script, not on import\ndef main() -> None:\n    print("Python Virtual Machine ready!")\n\nif __name__ == "__main__":\n    main()',
      },
      {
        id: 'io', lbl: 'Input & Output',
        summary: 'Read interactive text with input() (always returns str) and format rich outputs using print() and f-strings.',
        subtypes: [
          { t: 'input()', c: 'val = input("Prompt: ")', d: 'Always returns str; wrap in int() / float() for math.' },
          { t: 'print(sep, end)', c: 'print(a, b, sep=" | ")', d: 'Customize separator between items and trailing character.' },
          { t: 'f-strings', c: 'f"{pct:.1%} · {num:,}"', d: 'Fast inline expression formatting with precision specs.' },
        ],
        code: 'name = "Ada"   # e.g. from input("Name: ").strip()\nscore = 0.945\nprint("Learner", name, f"{score:.1%}", sep=" | ")',
      },
      {
        id: 'vars', lbl: 'Variables',
        summary: 'Reference labels following snake_case naming rules, resolved using the LEGB scope order.',
        subtypes: [
          { t: 'Multiple & Unpacking', c: 'a, *mid, b = [1,2,3,4]', d: 'Assign/swap in one line: a, b = b, a.' },
          { t: 'LEGB Scope Order', c: 'Local → Enclosing → Global → Built-in', d: 'Python searches scopes inside-out to resolve names.' },
          { t: 'Constants Convention', c: 'MAX_RETRIES = 3', d: 'UPPER_CASE signals read-only module configuration.' },
        ],
        code: 'TAX_RATE = 0.08            # Global constant\na, b = 10, 20\na, b = b, a                # Pythonic swap without temp var!\nhead, *tail = [1, 2, 3, 4] # head=1, tail=[2, 3, 4]',
      },
      {
        id: 'ops', lbl: 'Operators (7 Types)',
        summary: 'Python organizes operators into 7 distinct categories—never confuse == (value equality) with is (object identity)!',
        subtypes: [
          { t: '1. Arithmetic', c: '+  -  *  /  //  %  **', d: '// floor divides (7//2==3); % modulo; ** exponent.' },
          { t: '2. Comparison', c: '==  !=  <  <=  >  >=', d: 'Supports chained comparisons: 0 <= score <= 100.' },
          { t: '3. Logical', c: 'and  or  not', d: 'Short-circuit evaluation returning truthy/falsy values.' },
          { t: '4. Assignment & Walrus', c: '=  +=  -=  *=  :=', d: 'Walrus := assigns inside expressions: if (n := len(x)) > 0:' },
          { t: '5. Bitwise', c: '&  |  ^  ~  <<  >>', d: 'Operates bit-by-bit on integer flags and masks.' },
          { t: '6. Identity', c: 'is  is not', d: 'Compares memory id() — ALWAYS use `if x is None:`.' },
          { t: '7. Membership', c: 'in  not in', d: 'Tests presence in str, list, tuple, set (O(1)), or dict keys.' },
        ],
        code: 'print(7 // 2, 7 % 2, 2 ** 3)  # 3 1 8\nitems = [10, 20, 30]\nif (n := len(items)) > 2 and 20 in items:\n    print(f"Found among {n} items")',
      },
      {
        id: 'kw', lbl: 'Keywords',
        summary: 'Reserved Python words checked via `import keyword; keyword.kwlist`—grouped cleanly by role.',
        subtypes: [
          { t: 'Truth & Absence', c: 'True · False · None', d: 'Singletons representing boolean state and null.' },
          { t: 'Control & Loops', c: 'if/elif/else · for/while · break/continue/pass', d: 'Branching, iteration, and early exit.' },
          { t: 'Defs, Scope & Errors', c: 'def/return/yield · class · global/nonlocal · try/except/raise', d: 'Functions, OOP, scope override, exceptions.' },
          { t: 'Context & Async', c: 'with/as · import/from · async/await', d: 'Safe resource cleanup and concurrent coroutines.' },
        ],
        code: 'import keyword\nprint("Total keywords:", len(keyword.kwlist))\n# Soft keywords (Python 3.10+): match, case, type, _',
      },
      {
        id: 'dtypes', lbl: 'Data Types (7 Categories)',
        summary: 'Every built-in value belongs to one of 7 categories—split clearly between Mutable and Immutable objects.',
        subtypes: [
          { t: '1. Numeric (Immutable)', c: 'int · float · complex', d: 'Arbitrary-precision ints, IEEE floats, complex 3+4j.' },
          { t: '2. Sequence', c: 'str, tuple, range (Immut) · list (Mut)', d: 'Ordered indexable sequences supporting slicing [a:b].' },
          { t: '3. Mapping (Mutable)', c: 'dict {key: value}', d: 'Order-preserving O(1) hash map.' },
          { t: '4. Set Types', c: 'set (Mut) · frozenset (Immut)', d: 'Unique unordered elements; frozenset is hashable.' },
          { t: '5. Boolean & None', c: 'bool · NoneType', d: 'Note: bool is a subclass of int (`True == 1`)!' },
          { t: '6. Binary', c: 'bytes (Immut) · bytearray (Mut)', d: 'Raw byte buffers for files, images, sockets.' },
        ],
        code: 'count, ratio, cnum = 42, 3.14, 2 + 3j\nseq_types = ("immutable", [1, 2], range(3))\nunique_ro = frozenset({"py", "sql"})',
      },
      {
        id: 'cond', lbl: 'Conditional Statements (6 Forms)',
        summary: 'From simple if-guards to single-line Ternary expressions and Python 3.10+ match-case pattern matching.',
        subtypes: [
          { t: '1–3. if / if-else / if-elif-else', c: 'Multi-branch checks', d: 'First True branch runs; rest are skipped.' },
          { t: '4. Nested if (prefer early return)', c: 'Guard clauses', d: 'Keep code flat by returning early on invalid cases.' },
          { t: '5. Ternary Expression', c: 'x if cond else y', d: 'Concise value assignment in one readable line.' },
          { t: '6. match-case (3.10+)', c: 'match cmd: case ["get", k]:', d: 'Destructures sequences, dicts & classes cleanly!' },
        ],
        code: 'status = "Pass" if score >= 70 else "Retry"\nmatch ("move", 10):\n    case ("move", steps) if steps > 0:\n        print(f"Advancing {steps}")',
      },
      {
        id: 'loops', lbl: 'Loops & Controls',
        summary: 'Iterate over collections with `for` (preferred), wait on conditions with `while`, and steer flow cleanly.',
        subtypes: [
          { t: 'for + enumerate / zip', c: 'for i, v in enumerate(arr):', d: 'Iterate directly over elements without manual index bugs.' },
          { t: 'while + guard', c: 'while retries < 3:', d: 'Repeats until condition turns False (guard against infinite loops!).' },
          { t: 'break / continue / pass', c: 'Exit · Skip · Placeholder', d: 'break stops loop; continue skips step; pass is a no-op stub.' },
          { t: 'for ... else / while ... else', c: 'No-break completion hook', d: 'else block executes ONLY if loop did NOT hit break!' },
        ],
        code: 'for item in [2, 4, 6]:\n    if item == 5: break\nelse:\n    print("5 not found — loop finished cleanly!")',
      },
      {
        id: 'funcs', lbl: 'Functions (7 Types)',
        summary: 'Python functions are first-class objects—supporting flexible args, lambdas, recursion, lazy generators & decorators.',
        subtypes: [
          { t: '1. Built-in & 2. User def', c: 'len(), sum(), def fn():', d: 'Core modular building blocks with type annotations.' },
          { t: '3. Positional, Default, *args, **kwargs', c: 'def f(a, b=1, *args, **kw):', d: '*args packs tuple; **kwargs packs dict. Never use [] defaults!' },
          { t: '4. Anonymous (lambda)', c: 'lambda x: x * 2', d: 'Compact inline callback for sorted(..., key=...) & map().' },
          { t: '5. Recursive Functions', c: 'calls itself + base case', d: 'Clean tree/graph traversal (watch recursion limit / @lru_cache).' },
          { t: '6. Generator (yield) & 7. Decorators', c: 'yield x · @retry', d: 'Streams O(1) RAM sequences & wraps functions cleanly.' },
        ],
        code: 'def tag_user(name: str, *roles: str, active: bool = True) -> dict:\n    return {"name": name, "roles": roles, "active": active}\n\nsorted_pts = sorted([(1, 9), (2, 3)], key=lambda p: p[1])',
      },
    ],
  },
  part2: {
    lbl: 'Part II · Python Data Structures',
    topics: [
      {
        id: 'str', lbl: 'String (str)',
        summary: 'Immutable UTF-8 character sequences supporting negative indexing, slicing [start:stop:step], and rich text methods.',
        subtypes: [
          { t: 'Slicing & Reversal', c: 's[1:4], s[::-1]', d: 'Create substrings cleanly in O(k) without mutating original.' },
          { t: 'Cleaning & Splitting', c: '.strip(), .split(","), .join()', d: 'Use "".join(parts) instead of += inside loops (avoids O(n²) copies!).' },
        ],
        code: 'raw = "  py,sql,docker  "\ntags = raw.strip().split(",")    # ["py", "sql", "docker"]\nclean = " | ".join(t.upper() for t in tags)',
      },
      {
        id: 'list', lbl: 'List (list)',
        summary: 'Ordered, mutable dynamic array holding heterogeneous or homogeneous elements with O(1) amortized append().',
        subtypes: [
          { t: 'Mutation Methods', c: '.append(x), .extend(it), .pop()', d: 'O(1) tail push/pop; insert(0, x) is O(n) (use deque for heads!).' },
          { t: 'List Comprehensions', c: '[x*x for x in nums if x > 0]', d: 'Pythonic, readable filter+map replacement.' },
        ],
        code: 'nums = [1, 2, 3]\nnums.extend([4, 5])\nsquares = [n * n for n in nums if n % 2 == 1]  # [1, 9, 25]',
      },
      {
        id: 'tuple', lbl: 'Tuples (tuple)',
        summary: 'Ordered, immutable sequences ideal for fixed coordinate records, multi-value function returns, and dict keys.',
        subtypes: [
          { t: 'Packing / Unpacking', c: 'x, y = (37.7, -122.4)', d: 'Remember 1-item tuple needs trailing comma: single = (42,).' },
          { t: 'NamedTuple', c: 'typing.NamedTuple', d: 'Readable field access (pt.lat) with tuple immutability!' },
        ],
        code: 'def min_max(xs: list[int]) -> tuple[int, int]:\n    return min(xs), max(xs)\nlo, hi = min_max([8, 2, 15])',
      },
      {
        id: 'dict', lbl: 'Dictionary (dict)',
        summary: 'Order-preserving O(1) hash table mapping unique hashable keys to values.',
        subtypes: [
          { t: 'Safe Reads & Defaults', c: 'd.get(k, 0) · d.setdefault()', d: 'Prevents KeyError crashes cleanly.' },
          { t: 'Dict Views & Comprehensions', c: '.keys(), .values(), .items()', d: '{k: v for k, v in pairs if v > 0}' },
        ],
        code: 'counts = {"api": 4, "db": 2}\nhits = counts.get("cache", 0)    # 0 without KeyError\ninverted = {v: k for k, v in counts.items()}',
      },
      {
        id: 'set', lbl: 'Set (set & frozenset)',
        summary: 'Unordered hash table of unique items enabling O(1) `x in s` membership tests and mathematical set algebra.',
        subtypes: [
          { t: 'Set Algebra Operators', c: 'a | b (Union) · a & b (Inter) · a - b (Diff)', d: 'Express deduplication & comparisons cleanly.' },
          { t: 'frozenset', c: 'frozenset({1, 2})', d: 'Immutable, hashable set usable as a dict key.' },
        ],
        code: 'need = {"py", "sql", "docker"}\nhave = {"py", "k8s"}\nmissing = need - have     # {"sql", "docker"}\nshared = need & have      # {"py"}',
      },
      {
        id: 'arrays', lbl: 'Arrays (list vs array.array vs NumPy)',
        summary: 'Python offers 3 array flavors depending on whether you need mixed objects, compact stdlib C buffers, or vectorized math.',
        subtypes: [
          { t: '1. Python list', c: '[1, "a", True]', d: 'Flexible object pointers; great general container.' },
          { t: '2. array.array (Stdlib)', c: 'array("i", [1, 2, 3])', d: 'Contiguous homogeneous C values (~3× lower RAM than list).' },
          { t: '3. numpy.ndarray', c: 'np.array([1.0, 2.0])', d: 'Vectorized SIMD matrix/tensor math for data science & ML.' },
        ],
        code: 'from array import array\nbuf = array("i", [10, 20, 30])  # Compact signed 32-bit C ints\nbuf.append(40)',
      },
    ],
  },
  part3: {
    lbl: 'Part III · OOP, Files, DBs, Modules, DSA & GUI',
    topics: [
      {
        id: 'oop', lbl: 'OOP Concepts (4 Pillars & Types)',
        summary: 'Organize state & behavior using Classes, Objects, the 4 OOP Pillars, Method Types, and memory-lean @dataclass(slots=True).',
        subtypes: [
          { t: '4 Pillars', c: 'Encapsulation · Inheritance · Polymorphism · Abstraction', d: '_private attrs; ABC abstract methods; unified duck-typed interfaces.' },
          { t: 'Inheritance Types', c: 'Single · Multilevel · Multiple (MRO)', d: 'C3 linearization super() resolves diamond hierarchies safely.' },
          { t: '3 Method Types', c: 'instance(self) · @classmethod(cls) · @staticmethod', d: 'Factory constructors use @classmethod; stateless helpers @staticmethod.' },
          { t: 'Dataclasses + Slots', c: '@dataclass(frozen=True, slots=True)', d: 'Auto-generates __init__/__repr__ and eliminates __dict__ overhead.' },
        ],
        code: 'from dataclasses import dataclass\n@dataclass(frozen=True, slots=True)\nclass Point:\n    x: float\n    y: float',
      },
      {
        id: 'exc', lbl: 'Exception Handling',
        summary: 'Handle runtime failures explicitly with `try / except / else / finally`—never use bare `except:`.',
        subtypes: [
          { t: 'Full 4-Clause Flow', c: 'try → except E → else (no err) → finally (cleanup)', d: 'finally ALWAYS runs even if an error occurred.' },
          { t: 'Custom Exceptions', c: 'class AppError(Exception): pass', d: 'Subclass Exception to distinguish domain errors cleanly.' },
        ],
        code: 'try:\n    val = int("42")\nexcept ValueError as err:\n    print("Bad number:", err)\nelse:\n    print("Parsed cleanly:", val)\nfinally:\n    print("Cleanup always runs")',
      },
      {
        id: 'files', lbl: 'File Handling (pathlib & Modes)',
        summary: 'Always use context managers (`with open(...)`) or `pathlib.Path` so file descriptors close automatically.',
        subtypes: [
          { t: 'File Modes', c: '"r" read · "w" overwrite · "a" append · "rb/wb" binary', d: 'Specify encoding="utf-8" for portable text files.' },
          { t: 'pathlib + JSON/CSV', c: 'Path("data.json").read_text()', d: 'Cross-platform paths across Windows, Linux, and macOS.' },
        ],
        code: 'from pathlib import Path\nimport json\np = Path("config.json")\n# p.write_text(json.dumps({"env": "prod"}), encoding="utf-8")',
      },
      {
        id: 'sqlite', lbl: 'Python Database (sqlite3)',
        summary: 'Zero-config relational SQL built right into Python’s standard library following DB-API 2.0 (`?` parameterized queries).',
        subtypes: [
          { t: '5-Step DB-API Lifecycle', c: 'connect → cursor → execute(sql, ?) → commit → close', d: 'Parameterized `?` tuples prevent SQL injection completely!' },
        ],
        code: 'import sqlite3\nwith sqlite3.connect(":memory:") as conn:\n    conn.execute("CREATE TABLE t (id INT, name TEXT)")\n    conn.execute("INSERT INTO t VALUES (?, ?)", (1, "Ada"))',
      },
      {
        id: 'mongo', lbl: 'MongoDB (pymongo NoSQL)',
        summary: 'Document database storing schema-flexible JSON/BSON records inside Collections via `pymongo`.',
        subtypes: [
          { t: 'CRUD Operations', c: 'insert_one · find · update_one · delete_one', d: 'Ideal for nested JSON events, logs, and variable schemas.' },
        ],
        code: '# from pymongo import MongoClient\n# col = MongoClient("mongodb://localhost:27017")["app"]["users"]\n# col.insert_one({"name": "Ada", "tags": ["py", "ml"]})',
      },
      {
        id: 'mysql', lbl: 'MySQL (mysql-connector)',
        summary: 'Production client-server relational database accessed with `%s` parameterized placeholders and `dictionary=True` cursors.',
        subtypes: [
          { t: 'Parameterized Queries', c: 'cur.execute("SELECT * FROM u WHERE id=%s", (uid,))', d: 'Supports ACID transactions and connection pooling.' },
        ],
        code: '# import mysql.connector\n# conn = mysql.connector.connect(host="localhost", user="app", database="db")\n# cur = conn.cursor(dictionary=True)',
      },
      {
        id: 'pkg', lbl: 'Packages (__init__.py & uv)',
        summary: 'A Package is a folder containing `__init__.py` organizing cohesive modules, configured via `pyproject.toml`.',
        subtypes: [
          { t: 'Package Layout', c: 'pkg/__init__.py + pyproject.toml', d: 'Enables clean `from mypkg.etl import load` imports.' },
          { t: 'Environment Isolation', c: 'uv sync · python -m venv .venv', d: 'Keeps project dependencies reproducible via uv.lock.' },
        ],
        code: '# pyproject.toml defines project metadata & dependencies\n# uv run pytest -v   (runs safely inside .venv!)',
      },
      {
        id: 'mods', lbl: 'Modules (Imports & Stdlib)',
        summary: 'Any `.py` file is a Module—reused via `import mod`, `from mod import fn`, alongside Python’s rich Standard Library.',
        subtypes: [
          { t: 'Import Styles', c: 'import math · from pathlib import Path', d: 'Avoid wildcard `from mod import *` (pollutes namespace).' },
          { t: 'Core Stdlib Modules', c: 'os · sys · math · datetime · json · csv · re', d: 'Built-in tools ready with zero pip installs.' },
        ],
        code: 'from datetime import datetime, timezone\nnow = datetime.now(timezone.utc).isoformat()',
      },
      {
        id: 'dsalib', lbl: 'DSA Libraries (Stdlib Superpowers)',
        summary: 'Skip reinventing basic structures—Python’s stdlib ships battle-tested C-speed DSA primitives.',
        subtypes: [
          { t: 'collections', c: 'deque (O(1) queue) · Counter · defaultdict', d: 'BFS queues, sliding windows & frequency maps.' },
          { t: 'heapq & bisect', c: 'Min-Heap O(log n) · Binary Search O(log n)', d: 'Priority queues, top-K & sorted list insertion.' },
          { t: 'itertools & functools', c: 'combinations · product · @lru_cache', d: 'Lazy combinatorics & instant DP memoization.' },
        ],
        code: 'from collections import Counter, deque\nimport heapq\ncounts = Counter(["py", "sql", "py"])  # {"py": 2, "sql": 1}',
      },
      {
        id: 'gui', lbl: 'Python GUI Frameworks',
        summary: 'Build desktop utilities with built-in Tkinter, polished CustomTkinter/PyQt6, or browser data apps with Streamlit.',
        subtypes: [
          { t: 'Tkinter / CustomTkinter', c: 'Built-in stdlib GUI / modern dark theme', d: 'Zero-install desktop forms, buttons & dialogs.' },
          { t: 'PyQt6 / PySide6', c: 'Full cross-platform C++ Qt desktop suite', d: 'Rich commercial desktop apps, charts & tables.' },
          { t: 'Streamlit / Gradio', c: 'Browser-based interactive Python UIs', d: 'Fastest way to turn ML/data scripts into web apps.' },
        ],
        code: 'import tkinter as tk\n# root = tk.Tk(); root.title("Monitor")\n# tk.Label(root, text="Status: OK").pack()\n# root.mainloop()',
      },
    ],
  },
};

let activePart = 'part1';
let activeTopic = 'ops';

function renderSyllabus() {
  const parts = Object.keys(SYLLABUS);
  document.getElementById('sylPartTabs').innerHTML = parts.map((p) => `<button type="button" class="seg-btn ${p === activePart ? 'active' : ''}" data-p="${p}">${SYLLABUS[p].lbl}</button>`).join('');
  document.getElementById('sylPartTabs').querySelectorAll('.seg-btn').forEach((b) => b.addEventListener('click', () => {
    activePart = b.dataset.p;
    activeTopic = SYLLABUS[activePart].topics[0].id;
    renderSyllabus();
  }));

  const topics = SYLLABUS[activePart].topics;
  if (!topics.some((tp) => tp.id === activeTopic)) activeTopic = topics[0].id;

  document.getElementById('sylTopicTabs').innerHTML = topics.map((tp) => `<button type="button" class="seg-btn ${tp.id === activeTopic ? 'active' : ''}" data-t="${tp.id}">${tp.lbl}</button>`).join('');
  document.getElementById('sylTopicTabs').querySelectorAll('.seg-btn').forEach((b) => b.addEventListener('click', () => {
    activeTopic = b.dataset.t;
    renderSyllabus();
  }));

  const cur = topics.find((tp) => tp.id === activeTopic);
  const subHtml = cur.subtypes.map((s) => `<div class="subtype-item"><strong>${s.t}</strong><code>${s.c}</code><span>${s.d}</span></div>`).join('');
  document.getElementById('sylDetail').innerHTML = `
    <div style="margin-bottom:10px;"><strong>${cur.lbl}:</strong> <span class="muted">${cur.summary}</span></div>
    <div class="syl-grid">
      <div class="subtype-list">${subHtml}</div>
      <pre class="term">${cur.code}</pre>
    </div>`;
}

// --- 1. Type Mutability & Pass-by-Object-Reference ---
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
      <rect x="20" y="16" width="120" height="32" rx="6" fill="rgba(56,189,248,0.18)" stroke="var(--accent)"/><text x="80" y="36" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">name: a</text>
      <rect x="20" y="62" width="120" height="32" rx="6" fill="rgba(244,114,182,0.18)" stroke="#f472b6"/><text x="80" y="82" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">name: b = a</text>
      <line x1="140" y1="32" x2="290" y2="52" stroke="var(--accent)" stroke-width="2"/><line x1="140" y1="78" x2="290" y2="58" stroke="#f472b6" stroke-width="2"/>
      <rect x="295" y="25" width="390" height="60" rx="8" fill="rgba(52,211,153,0.14)" stroke="var(--accent-2)" stroke-width="2"/>
      <text x="490" y="49" text-anchor="middle" fill="var(--accent-2)" font-size="13" font-weight="800">Same List Object: [1, 2, 3, 4]</text>
      <text x="490" y="70" text-anchor="middle" fill="var(--muted)" font-size="11">Mutating b.append(4) mutates a too! (id(a) == id(b))</text>
    </svg>`;
  } else if (mode === 'copy') {
    svg = `<svg viewBox="0 0 720 110">
      <rect x="20" y="16" width="120" height="32" rx="6" fill="rgba(56,189,248,0.18)" stroke="var(--accent)"/><text x="80" y="36" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">name: a</text>
      <rect x="20" y="62" width="120" height="32" rx="6" fill="rgba(52,211,153,0.18)" stroke="var(--accent-2)"/><text x="80" y="82" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">b = a.copy()</text>
      <line x1="140" y1="32" x2="290" y2="32" stroke="var(--accent)" stroke-width="2"/><line x1="140" y1="78" x2="290" y2="78" stroke="var(--accent-2)" stroke-width="2"/>
      <rect x="295" y="14" width="390" height="36" rx="7" fill="rgba(56,189,248,0.14)" stroke="var(--accent)"/><text x="490" y="37" text-anchor="middle" fill="var(--accent)" font-size="12.5" font-weight="700">List Object #1 (unchanged): [1, 2, 3]</text>
      <rect x="295" y="60" width="390" height="36" rx="7" fill="rgba(52,211,153,0.14)" stroke="var(--accent-2)"/><text x="490" y="83" text-anchor="middle" fill="var(--accent-2)" font-size="12.5" font-weight="700">List Object #2 (independent): [1, 2, 3, 4] (id(a) != id(b))</text>
    </svg>`;
  } else {
    svg = `<svg viewBox="0 0 720 110">
      <rect x="20" y="16" width="120" height="32" rx="6" fill="rgba(56,189,248,0.18)" stroke="var(--accent)"/><text x="80" y="36" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">name: x</text>
      <rect x="20" y="62" width="120" height="32" rx="6" fill="rgba(251,191,36,0.18)" stroke="#fbbf24"/><text x="80" y="82" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">y += 1 (rebinds)</text>
      <line x1="140" y1="32" x2="290" y2="32" stroke="var(--accent)" stroke-width="2"/><line x1="140" y1="78" x2="290" y2="78" stroke="#fbbf24" stroke-width="2"/>
      <rect x="295" y="14" width="390" height="36" rx="7" fill="rgba(56,189,248,0.14)" stroke="var(--accent)"/><text x="490" y="37" text-anchor="middle" fill="var(--accent)" font-size="12.5" font-weight="700">int(10) — Immutable Object kept by x</text>
      <rect x="295" y="60" width="390" height="36" rx="7" fill="rgba(251,191,36,0.14)" stroke="#fbbf24"/><text x="490" y="83" text-anchor="middle" fill="#d97706" font-size="12.5" font-weight="700">New int(11) created &amp; bound to y (x stays 10!)</text>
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
    <div style="margin-top:6px;"><strong>bisect_left(sorted, ${tgt}):</strong> insert index <span class="pill hit">${lo}</span> in [${sorted.join(', ')}]</div>`;
}

function renderSlots() {
  const n = Number(document.getElementById('slotN').value);
  document.getElementById('slotNVal').textContent = n.toLocaleString();
  const dictMb = (n * 168) / (1024 * 1024), slotMb = (n * 56) / (1024 * 1024);
  const maxMb = Math.max(dictMb, 1), wDict = (dictMb / maxMb) * 320, wSlot = (slotMb / maxMb) * 320;
  document.getElementById('slotChart').innerHTML = `<svg viewBox="0 0 480 96">
    <text x="8" y="24" fill="var(--muted)" font-size="11">Regular Class (__dict__): ${dictMb.toFixed(2)} MB</text>
    <rect x="8" y="30" width="${wDict.toFixed(1)}" height="16" rx="4" fill="#f472b6"/>
    <text x="8" y="66" fill="var(--muted)" font-size="11">@dataclass(slots=True): ${slotMb.toFixed(2)} MB</text>
    <rect x="8" y="72" width="${wSlot.toFixed(1)}" height="16" rx="4" fill="var(--accent-2)"/>
  </svg>`;
  document.getElementById('slotMeta').innerHTML = `<strong>Memory Saved:</strong> ${(dictMb - slotMb).toFixed(2)} MB (${((1 - slotMb / dictMb) * 100).toFixed(0)}% smaller!) · Zero per-instance <code>__dict__</code> allocated.`;
}

function renderRetry() {
  const maxAtt = Number(document.getElementById('retMax').value), fails = Number(document.getElementById('retFail').value);
  document.getElementById('retMaxVal').textContent = String(maxAtt);
  document.getElementById('retFailVal').textContent = String(fails);
  const totalRun = Math.min(maxAtt, fails + 1), succeeded = fails < maxAtt;
  const boxes = [];
  for (let a = 1; a <= totalRun; a++) {
    const ok = a === fails + 1 && succeeded, x = 16 + (a - 1) * 86;
    boxes.push(`<rect x="${x}" y="22" width="72" height="44" rx="6" fill="${ok ? 'rgba(52,211,153,0.22)' : 'rgba(244,114,182,0.2)'}" stroke="${ok ? 'var(--accent-2)' : '#f472b6'}" stroke-width="1.8"/><text x="${x + 36}" y="42" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="700">Try #${a}</text><text x="${x + 36}" y="58" text-anchor="middle" fill="${ok ? 'var(--accent-2)' : '#f472b6'}" font-size="10">${ok ? 'OK ✓' : 'ERR ✗'}</text>`);
  }
  document.getElementById('retChart').innerHTML = `<svg viewBox="0 0 460 84">${boxes.join('')}</svg>`;
  document.getElementById('retMeta').innerHTML = succeeded
    ? `<span class="pill hit">Recovered on Attempt #${fails + 1}!</span> Total retries = ${fails}.`
    : `<span class="pill err">Exhausted max_attempts=${maxAtt}!</span> Wrapper re-raises <code>last_err</code>.`;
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
    rects += `<rect x="${(pad + col * bw + 3).toFixed(1)}" y="${(pad + row * bh + 3).toFixed(1)}" width="${Math.max(8, bw - 6).toFixed(1)}" height="${Math.max(10, bh - 6).toFixed(1)}" rx="4" fill="rgba(56,189,248,0.28)" stroke="var(--accent)" />`;
  }
  document.getElementById('concChart').innerHTML = `<svg viewBox="0 0 ${w} ${h}">${rects}</svg>`;
  document.getElementById('concMeta').innerHTML = `<strong>List RAM:</strong> ~${n * 8 + 56} B · <strong>Generator RAM:</strong> ~208 B (<code>O(1)</code>) · <strong>Semaphore Waves:</strong> ${waves} (${wLimit}/wave).`;
}

function renderResult() {
  const rawId = document.getElementById('resId').value.trim(), rawDur = document.getElementById('resDur').value.trim(), status = document.getElementById('resStat').value;
  const okStatuses = new Set(['pending', 'running', 'succeeded', 'failed']), durNum = Number(rawDur);
  let html = '';
  if (!rawId) html = `<span class="pill err">Result.err(SchemaError)</span> <code>job_id must be a non-empty string</code>`;
  else if (rawDur === 'True' || rawDur === 'False' || !Number.isInteger(durNum) || rawDur === '' || durNum < 0) html = `<span class="pill err">Result.err(ValidationError)</span> <code>duration_ms must be non-negative int (bools rejected!)</code>`;
  else if (!okStatuses.has(status)) html = `<span class="pill err">Result.err(ValidationError)</span> <code>unsupported status: '${status}'</code>`;
  else html = `<span class="pill hit">Result.ok(JobMetric)</span> <code>JobMetric(job_id='${rawId}', duration_ms=${durNum}, status='${status}')</code>`;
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
  const rawSvg = ivs.map(([a, b], i) => `<rect x="${sx(a).toFixed(1)}" y="${12 + i * 16}" width="${Math.max(4, sx(b) - sx(a)).toFixed(1)}" height="10" rx="3" fill="var(--accent)" opacity="0.75"/>`).join('');
  const merSvg = merged.map(([a, b]) => `<rect x="${sx(a).toFixed(1)}" y="86" width="${Math.max(4, sx(b) - sx(a)).toFixed(1)}" height="16" rx="4" fill="var(--accent-2)"/><text x="${((sx(a) + sx(b)) / 2).toFixed(1)}" y="98" text-anchor="middle" fill="#0b1020" font-size="10" font-weight="800">[${a},${b}]</text>`).join('');
  document.getElementById('ivChart').innerHTML = `<svg viewBox="0 0 440 112">${rawSvg}<line x1="20" y1="80" x2="420" y2="80" stroke="rgba(148,163,184,0.3)" stroke-dasharray="3 3"/>${merSvg}</svg>`;
  document.getElementById('ivMeta').innerHTML = `<strong>Merged Output (${merged.length}):</strong> ${merged.map(([a, b]) => `<span class="pill hit">[${a}, ${b}]</span>`).join('')}`;
}

const REPO = 'https://github.com/amirthaganeshp/python-fundamentals/tree/main';
const MODS = [
  ['00_python_basics', '2 segmented .md guides + demo: I/O, Vars, 7 Operators, Keywords, Types, Conditionals, Loops & 7 Functions'],
  ['01_data_structures', '3 .md guides + structures.py: Strings, Lists, Tuples, Dicts, Sets, Arrays, Deque & Bisect'],
  ['02_oop_and_dataclasses', '2 .md guides + models.py: OOP 4 Pillars, Inheritance, Frozen slots dataclass, Protocol, ABC'],
  ['03_iterators_generators_decorators', '2 .md guides + functional_tools.py: yield, @retry, contextlib'],
  ['04_typing_and_error_handling', '2 .md guides + validation.py: try/except/finally, Result[T,E], TypedDict, Literal'],
  ['05_files_json_csv_cli', '2 .md guides + etl_cli.py: File modes, pathlib CSV/JSON atomic writes & argparse'],
  ['06_concurrency_and_async', '2 .md guides + workers.py: ThreadPoolExecutor & asyncio Semaphore'],
  ['07_algorithms_and_testing', '2 .md guides + algorithms.py: Kahn Topo Sort, Merge Intervals, Pytest'],
  ['08_databases_packages_and_gui', '2 .md guides: SQLite, MongoDB, MySQL, Packages, Modules, DSA Libs & Tkinter/PyQt/Streamlit GUI'],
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

renderSyllabus();
renderTypes();
renderRefModel();
renderCollections();
renderSlots();
renderRetry();
renderConcurrency();
renderResult();
renderIntervals();
