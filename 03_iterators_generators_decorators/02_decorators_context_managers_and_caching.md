# 03.2 · Decorators (`@retry`), Context Managers & `@lru_cache`

## What It Means & Why We Need It
Instead of copy-pasting retry loops, timing logs, and `try/finally: close()` blocks inside 20 functions, Python lets you wrap *cross-cutting behavior* cleanly around any callable or block.

---

## 1. Anatomy of Parameterized Decorators & Context Managers

```mermaid
flowchart LR
  Call["Caller calls wrapped fn(x)"] --> Dec["retry(max_attempts=3) -> decorator -> wrapper"]
  Dec --> Try{"Attempt i <= 3"}
  Try -- Success --> Ret["Return func(x)"]
  Try -- Exception in tuple --> Try
  Try -- Exhausted --> Raise["Re-raise last_err"]
```

```text
@contextmanager def measure_elapsed(sink):
  with measure_elapsed(timings):        ──▶ 1. Runs code BEFORE yield (start = perf_counter())
      do_work()                         ──▶ 2. Yields control INTO the `with` body
                                        ──▶ 3. finally ALWAYS runs even if do_work() raises!
```

| Pattern | Crucial Best Practice | Example in [`functional_tools.py`](functional_tools.py) |
|---|---|---|
| **Decorator (`@wraps`)** | Always apply `@functools.wraps(func)` on inner `wrapper` so `fn.__name__` & docstrings aren't erased! | `retry(max_attempts, exceptions=(...,))` |
| **Context Manager** | Put cleanup/timers inside `finally:` after `yield` so exceptions inside `with` still close cleanly. | `measure_elapsed(sink, key="elapsed_s")` |
| **Memoization (`@lru_cache`)** | Only decorate **pure** functions with **hashable** arguments (`int`, `str`, `tuple`, frozen `dataclass`). | `@lru_cache(maxsize=256)` on `fibonacci(n)` turns `O(2ⁿ)` recursion into `O(n)`! |

---

## 2. Usage Example ([`functional_tools.py`](functional_tools.py))

```python
from functional_tools import fibonacci, measure_elapsed, retry

attempts = 0

@retry(max_attempts=3, exceptions=(RuntimeError,))
def flaky_fetch() -> str:
    global attempts
    attempts += 1
    if attempts < 2:
        raise RuntimeError("transient network drop")
    return "payload"

timings: dict[str, float] = {}
with measure_elapsed(timings, "run_s"):
    res = flaky_fetch()
    fib_35 = fibonacci(35)
```
