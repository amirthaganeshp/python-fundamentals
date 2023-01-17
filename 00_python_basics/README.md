# 00 · Python Anatomy, Basics & Script Template

Start here before `01_data_structures`. This module walks through how a Python program is structured, explains every core building block (`types`, `collections`, `if/else`, `for/while` loops, `functions`, `files`, `errors`), provides dummy sample files in `demo_data/`, and includes a runnable walkthrough (`demo_walkthrough.py`) plus a reusable starter template (`script_template.py`).

---

## 1. Anatomy of a Python Script

```text
my_script.py
├── """Module docstring explaining purpose."""
├── from __future__ import annotations     # 1. Imports (stdlib → third-party → local)
├── import pathlib
│
├── DEFAULT_THRESHOLD = 70.0                 # 2. Module-level constants (UPPER_CASE)
│
├── def compute_average(nums: list[float]) -> float:   # 3. Functions (snake_case)
│   """Return arithmetic mean of nums."""
│   if not nums:
│       return 0.0
│   return sum(nums) / len(nums)
│
├── def main() -> int:                       # 4. Entrypoint function
│   ...
│   return 0
│
└── if __name__ == "__main__":               # 5. Run main() only when executed directly
        raise SystemExit(main())
```

### How Execution Works
1. **Indentation = Scope:** Python uses **4 spaces** (not `{}`) to group code inside `if`, `for`, `def`, and `class`.
2. **Import vs Run Guard:** When another file does `import my_script`, `__name__` is `"my_script"`, so `main()` does **not** auto-run. When you run `python my_script.py`, `__name__` is `"__main__"`, so `main()` executes.
3. **Bytecode Execution:** CPython compiles `.py` source into bytecode (`__pycache__/*.pyc`) and executes it inside the Python Virtual Machine.

---

## 2. Core Data Types & Variables

| Type | Example | Mutable? | Notes |
|---|---|---|---|
| `int` | `count = 42` | No | Arbitrary-precision integers |
| `float` | `rate = 0.875` | No | IEEE-754 floating point |
| `str` | `name = "Ada"` | No | UTF-8 text; supports f-strings `f"{name}: {rate:.1%}"` |
| `bool` | `is_ready = True` | No | `True` / `False`; empty collections & `0` are falsy |
| `NoneType` | `result = None` | No | Explicit absence of a value (`if result is None:`) |

---

## 3. Core Collections (When to Use What)

| Type | Literal Example | Ordered? | Mutable? | Use When |
|---|---|---|---|---|
| `list` | `nums = [10, 20, 30]` | Yes | Yes | Ordered sequence you append/sort/slice |
| `tuple` | `point = (37.7, -122.4)` | Yes | No | Fixed record or function multi-return |
| `dict` | `ages = {"ada": 36}` | Yes | Yes | Fast key → value lookup (`ages.get("bob", 0)`) |
| `set` | `tags = {"py", "sql"}` | No | Yes | Deduplication & fast `x in tags` membership |

---

## 4. Control Flow, `for` / `while` Loops & Comprehensions

```python
# Conditional branching
if score >= 90:
    grade = "A"
elif score >= 70:
    grade = "Pass"
else:
    grade = "Retry"

# for-loop with enumerate (index + item)
for idx, item in enumerate(["load", "clean", "save"], start=1):
    print(f"{idx}. {item}")

# while-loop with explicit termination guard
attempts = 0
while attempts < 3:
    attempts += 1

# List & dict comprehensions (concise filter + transform)
passed = [s for s in scores if s >= 70]
labeled = {name: f"{val:.1f}%" for name, val in pairs if val >= 70}
```

---

## 5. Functions (Anatomy & Best Practices)

```python
def greet(name: str, role: str = "Engineer") -> str:
    """Return a formatted greeting string.

    Args:
        name: Person's display name.
        role: Optional title with default 'Engineer'.
    """
    clean_name = name.strip().title()
    return f"Hello, {clean_name} ({role})!"
```

- **Default arguments:** Never use a mutable object (`[]`, `{}`) as a default parameter; use `None` and create inside the function (`items = items or []`).
- **Return early:** Handle invalid/empty inputs at the top of the function to keep nesting shallow.
- **Unpacking returns:** `head, *middle, tail = [10, 20, 30, 40]` gives `head=10`, `middle=[20, 30]`, `tail=40`.

---

## 6. Files (`pathlib`) & Error Handling (`try/except`)

```python
from pathlib import Path

path = Path("00_python_basics/demo_data/notes.txt")
try:
    text = path.read_text(encoding="utf-8")
except FileNotFoundError:
    print(f"Missing file: {path}")
```

---

## 7. Dummy Data & Runnable Demo Walkthrough

We included sample files in [demo_data/](demo_data):
- [demo_data/students.csv](demo_data/students.csv) — sample student scores with whitespace and mixed cases
- [demo_data/notes.txt](demo_data/notes.txt) — sample log lines (`INFO`, `WARN`, `ERROR`)

Run the walkthrough to see every concept executed step by step:

```bash
uv run python 00_python_basics/demo_walkthrough.py
```

Expected output highlights:
- Prints types (`int`, `float`, `str`, `bool`, `None`), list slicing, dict lookups, and set deduplication
- Loops through `students.csv` with `csv.DictReader`, computes pass/fail counts using `for` + `if/elif/else` and functions
- Reads `notes.txt` line-by-line, counts severity levels (`INFO`/`WARN`/`ERROR`), and demonstrates `try/except FileNotFoundError`

Also inspect [script_template.py](script_template.py) for a clean, copy-ready Python CLI template:

```bash
uv run python 00_python_basics/script_template.py --name "Amirtha" --repeat 2
```
