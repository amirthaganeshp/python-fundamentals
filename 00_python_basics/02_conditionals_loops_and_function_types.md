# 00.2 · Conditional Statements, Loops & All Function Types

---

## 1. Conditional Statements — All 6 Forms

| Form | Syntax Example | When to Use |
|---|---|---|
| **`if`** | `if temp > 100: alert()` | Single guard condition |
| **`if-else`** | `if ok: save() else: retry()` | Binary either/or branch |
| **`if-elif-else`** | `if s>=90: "A" elif s>=70: "B" else: "C"` | Mutually exclusive multi-tier rules |
| **Nested `if`** | `if user: if user.is_admin: ...` | Dependent checks (prefer early `return` to keep flat!) |
| **Ternary Expression** | `label = "Adult" if age >= 18 else "Minor"` | Compact inline value selection |
| **`match-case` (3.10+)** | `match cmd: case ["get", k]: ... case _:` | Structural pattern matching on tuples/dicts/commands |

---

## 2. Loops — All Types & Control Keywords

```python
# 1. for loop (iterate over any iterable: range, list, dict, file)
for idx, task in enumerate(["extract", "clean", "load"], start=1):
    if task == "clean":
        continue               # Skip this iteration only
    print(idx, task)

# 2. while loop (repeat until condition becomes False)
attempts = 0
while attempts < 3:
    attempts += 1
    if attempts == 2:
        break                  # Exit loop immediately!
else:
    print("Runs ONLY if loop finished normally WITHOUT hitting break!")

# 3. pass: No-op syntax placeholder inside empty stubs
def todo_feature() -> None:
    pass
```

---

## 3. Functions — All 7 Types & Argument Styles

| Function Type | Syntax / Example | Purpose |
|---|---|---|
| **1. Built-in** | `len(x)`, `sum(nums)`, `sorted(items)`, `enumerate()` | Fast C-optimized helpers ready everywhere |
| **2. User-Defined (`def`)** | `def add(a: int, b: int = 0) -> int:` | Reusable modular logic with docstrings & type hints |
| **3. Variadic (`*args`, `**kwargs`)** | `def log(lvl, *msgs, **meta):` | Accepts arbitrary positional tuple (`*args`) & keyword dict (`**kwargs`) |
| **4. Anonymous (`lambda`)** | `sorted(users, key=lambda u: u["score"])` | Short single-expression inline callbacks |
| **5. Recursive** | `def fact(n): return 1 if n<=1 else n*fact(n-1)` | Self-calling functions for trees, graphs, divide-and-conquer |
| **6. Generator (`yield`)** | `def lines(p): for l in open(p): yield l` | Lazy `O(1)` memory streaming—pauses/resumes state |
| **7. Decorator / Closure** | `@lru_cache` / `def wrap(fn): ...` | Wraps another function to add retry, timing, auth, or caching |
