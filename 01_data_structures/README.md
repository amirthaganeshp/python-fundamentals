# 01 · Standard Library Data Structures (`collections` & `bisect`)

Choosing the right built-in container turns brute-force `O(n²)` scripts into clean `O(n)` or `O(log n)` pipelines.

## Segmented Guides
1. **[01_lists_dicts_sets_and_comprehensions.md](01_lists_dicts_sets_and_comprehensions.md)** — Hash tables vs dynamic arrays, `O(1)` lookup, order-preserving deduplication, `Counter`, `defaultdict`.
2. **[02_deque_bisect_and_sliding_windows.md](02_deque_bisect_and_sliding_windows.md)** — `deque` ring buffers (`O(1)` left/right pops), sliding moving averages, and `bisect_left` / `bisect_right` sorted range queries.

## Implementation & Tests
- Code: [structures.py](structures.py)
- Tests: [test_structures.py](test_structures.py) → `uv run pytest 01_data_structures -v`
