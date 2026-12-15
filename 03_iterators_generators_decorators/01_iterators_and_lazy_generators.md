# 03.1 · Iterators & Lazy Generators (`O(1)` Memory Streaming)

## What It Means & Why We Need It
Returning a huge `list` (`[parse(x) for x in rows]`) loads every single element into RAM upfront (`O(n)` memory). A **generator (`yield`)** pauses function state between items and produces **1 element or batch at a time** in constant `O(1)` memory—letting Python stream files larger than RAM!

---

## 1. Visual Execution: Eager List vs Lazy `yield` Pipeline

```text
Eager List [x*2 for x in 1..1M]        Lazy Generator (yield / islice chunked)
┌─────────────────────────────┐        chunked(stream, 1000)
│ Allocates 1,000,000 slots   │          ├──▶ yields tuple #1 (1000 items) ─▶ processed & freed!
│ in RAM before step 2 starts │          ├──▶ pauses at yield (only ~208 bytes frame kept)
└─────────────────────────────┘          └──▶ next() resumes cleanly until exhausted!
```

| Concept | Protocol / Syntax | Reusable Multiple Times? | Memory Footprint | Example in `functional_tools.py` |
|---|---|---|---|---|
| **Iterable** | Implements `__iter__()` | Yes (`list`, `tuple`, `str`, `range`) | Depends on container | Passed into `chunked(iterable, size)` |
| **Custom Iterator** | `__iter__()` returns `self`; `__next__()` returns next item or raises `StopIteration` | Single pass per instance | **`O(1)`** | `CountRange(start, stop, step)` |
| **Generator Function** | Uses `yield` (auto-generates `__iter__`/`__next__`) | Single pass per call | **`O(1)`** (~200 B frame) | `chunked()` with `itertools.islice` |

---

## 2. How [`functional_tools.py`](functional_tools.py) Uses Them

```python
from functional_tools import CountRange, chunked

# 1. Custom class-based iterator [10, 8, 6]
print(list(CountRange(10, 4, step=-2)))

# 2. Lazy batching via walrus (:=) + itertools.islice
batches = chunked(range(7), size=3)
print(list(batches))  # [(0, 1, 2), (3, 4, 5), (6,)]
```

> **Pitfall Alert:** Once a generator/iterator finishes, a second `for x in gen:` produces **zero items**! Never iterate the same generator twice without re-calling the generator function.
