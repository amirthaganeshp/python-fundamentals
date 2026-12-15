# 03 · Iterators, Lazy Generators, Decorators & Context Managers

Process multi-gigabyte streams in **`O(1)` constant RAM**, compose cross-cutting behavior cleanly with **`@decorator` wrappers**, and guarantee cleanup using **`@contextmanager`**.

## Segmented Guides
1. **[01_iterators_and_lazy_generators.md](01_iterators_and_lazy_generators.md)** — Iterator protocol (`__iter__` / `__next__`), `StopIteration`, `yield` pause/resume state frames, and `islice` lazy batching (`chunked`).
2. **[02_decorators_context_managers_and_caching.md](02_decorators_context_managers_and_caching.md)** — Closures + `@wraps`, parameterized `@retry`, `@contextmanager` (`try/yield/finally`), and `@lru_cache` memoization.

## Implementation & Tests
- Code: [functional_tools.py](functional_tools.py)
- Tests: [test_functional_tools.py](test_functional_tools.py) → `uv run pytest 03_iterators_generators_decorators -v`
