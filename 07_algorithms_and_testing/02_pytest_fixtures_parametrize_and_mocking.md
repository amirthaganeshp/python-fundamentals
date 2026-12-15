# 07.2 · `pytest` Patterns: `@parametrize`, `tmp_path` & `pytest.raises`

## What It Means & Why We Need It
Clean unit tests read like executable specifications. Rather than writing 5 near-identical test functions for different edge cases, `pytest` lets you parameterize inputs cleanly and isolate filesystem tests with temporary paths.

---

## 1. Anatomy of Clean `pytest` Tests

| `pytest` Tool | What It Solves | Example Usage |
|---|---|---|
| **`Arrange / Act / Assert`** | Separates setup, function call, and expectation clearly | Clean 3-phase flow in every `test_*.py` |
| **`@pytest.mark.parametrize`** | Tests 5+ boundary cases with zero duplicated code | Testing empty list, ties, negatives |
| **`tmp_path: Path`** | Auto-creates & cleans isolated temp directory per test | Testing `clean_csv_records` & `atomic_write_json` safely |
| **`pytest.raises(ValueError)`** | Proves invalid inputs fail fast with explicit error message (`match="..."`) | Verifying DAG cycle errors & negative window errors |

---

## 2. Example Combining All Four Patterns

```python
from pathlib import Path
import pytest
from algorithms import merge_intervals, topological_sort

@pytest.mark.parametrize(
    ("raw", "expected"),
    [
        ([], []),
        ([(1, 4), (2, 5)], [(1, 5)]),
        ([(1, 2), (4, 6)], [(1, 2), (4, 6)]),
    ],
)
def test_merge_intervals(raw: list[tuple[int, int]], expected: list[tuple[int, int]]) -> None:
    assert merge_intervals(raw) == expected

def test_cycle_raises_value_error() -> None:
    with pytest.raises(ValueError, match="cycle"):
        topological_sort(["a", "b"], [("a", "b"), ("b", "a")])

def test_tmp_path_isolation(tmp_path: Path) -> None:
    sample = tmp_path / "data.txt"
    sample.write_text("hello", encoding="utf-8")
    assert sample.read_text(encoding="utf-8") == "hello"
```
