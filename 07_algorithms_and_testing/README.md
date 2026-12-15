# 07 · Graph Algorithms, Interval Sweep, Binary Search & `pytest` Engineering

Core problem-solving patterns used across task schedulers, data compaction, range lookups, and parameterized test suites.

## Segmented Guides
1. **[01_topological_sort_intervals_and_binary_search.md](01_topological_sort_intervals_and_binary_search.md)** — Kahn's min-heap topological sort + cycle detection, interval merge sweep, and `lower_bound` loop invariants.
2. **[02_pytest_fixtures_parametrize_and_mocking.md](02_pytest_fixtures_parametrize_and_mocking.md)** — `pytest` Arrange-Act-Assert pattern, `@pytest.mark.parametrize`, `tmp_path`, and `pytest.raises`.

## Implementation & Tests
- Code: [algorithms.py](algorithms.py)
- Tests: [test_algorithms.py](test_algorithms.py) → `uv run pytest 07_algorithms_and_testing -v`
