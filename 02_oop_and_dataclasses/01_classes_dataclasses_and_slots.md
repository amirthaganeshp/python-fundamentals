# 02.1 · Classes, `@dataclass(frozen=True, slots=True)` & Validation Invariants

## What It Means & Why We Need It
Standard Python classes allocate a dynamic per-instance `__dict__` hash table (~150+ bytes overhead per object even for 3 fields!). Adding **`slots=True`** replaces `__dict__` with fixed C-level pointers, while **`frozen=True`** prevents accidental mid-pipeline mutations and makes objects hashable (`set` / `dict` keys).

---

## 1. Visual Memory Anatomy (`__dict__` vs `slots=True`)

```text
Regular Class Instance                      @dataclass(frozen=True, slots=True)
┌─────────────────────────┐                 ┌───────────────────────────┐
│ Object Header           │                 │ Object Header             │
│ __dict__ ptr ──────┐    │                 │ slot[0]: code  -> "CS6601"│
└────────────────────┼────┘                 │ slot[1]: credits -> 3     │
                     ▼                      │ slot[2]: grade   -> 4.0   │
         ┌──────────────────────┐           └───────────────────────────┘
         │ Per-Object HashTable │             No __dict__ hash table!
         │ "code": "CS6601"     │             Smaller RAM + faster attr read
         │ "credits": 3 ...     │             Immutable + Hashable!
         └──────────────────────┘
```

---

## 2. Guarding Invariants in `__post_init__` ([`models.py`](models.py))
Because `@dataclass` auto-generates `__init__`, put validation rules inside **`__post_init__`** so invalid states (`credits <= 0` or `grade_points > 4.0`) fail at construction time rather than corrupting downstream averages:

```python
from models import CourseGrade

c = CourseGrade(code="CS6515", credits=3, grade_points=4.0)
# c.credits = 4  -> raises FrozenInstanceError!
# CourseGrade("CS", -1, 4.0) -> raises ValueError immediately!
```

| Decorator Option | Effect | When to Use |
|---|---|---|
| `frozen=True` | Disallows attribute reassignment & auto-generates `__hash__` | Records, configs, cache keys, events |
| `slots=True` (3.10+) | Removes `__dict__`; slashes RAM on 10k–1M instances | Data rows, AST nodes, metrics |
| `field(default_factory=list)` | Gives each instance its **own fresh list** (never use `= []` default!) | Mutable container attributes |
