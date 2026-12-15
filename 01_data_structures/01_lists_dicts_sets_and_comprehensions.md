# 01.1 · Lists, Dicts, Sets, `Counter` & `defaultdict`

## What It Means & Why We Need It
Most slow Python loops happen because someone used a `list` (`x in my_list` → scans every item `O(n)`) where a `set` or `dict` (`O(1)` hash lookup) belonged. Knowing how Python lays out arrays vs hash tables in RAM prevents accidental quadratic slowdowns.

---

## 1. Visual Memory & Complexity Map

```text
list (Dynamic Array)                   dict / set (Compact Hash Table)
Indices: [ 0 ] [ 1 ] [ 2 ] [ _ ]       hash(key) % size ──▶ bucket slot
           │     │     │                                      │
          "a"   "b"   "c"               key ─▶ ("apple", 3) ◄─┘ O(1) average lookup!
O(1) append/index, O(n) insert(0)       Preserves insertion order (Python 3.7+)
```

| Container | Ordered? | Mutable? | Lookup (`x in c`) | Append / Pop End | Pop Front (`pop(0)`) | Best Used For |
|---|---|---|---|---|---|---|
| `list` | Yes | Yes | `O(n)` | `O(1)` amortized | `O(n)` (shifts!) | Indexed sequences, sorting, slicing |
| `set` | No | Yes | **`O(1)`** avg | `O(1)` (`add`) | — | Fast uniqueness & set math (`&`, `\|`, `-`) |
| `dict` | Yes (insertion) | Yes | **`O(1)`** avg | `O(1)` | `O(1)` (`pop(first)`) | Key → value mappings & grouping |
| `Counter` | Yes | Yes | `O(1)` | `O(1)` | — | Frequency histograms (`most_common`) |
| `defaultdict` | Yes | Yes | `O(1)` | `O(1)` | — | Grouping without `if k not in d:` boilerplate |

---

## 2. Core Patterns in [`structures.py`](structures.py)

### A. Order-Preserving Deduplication (`deduplicate_preserving_order`)
Using `list(set(items))` destroys original order! Pair a `seen: set[T]` (for `O(1)` checks) with a `result: list[T]` (to keep first-seen order) for total `O(n)` speed:

```python
from structures import deduplicate_preserving_order

deduplicate_preserving_order(["etl", "api", "etl", "ml", "api"])
# ['etl', 'api', 'ml']
```

### B. Counting & Grouping (`top_k_frequent`, `group_by_key`)
- **`Counter(items)`** tallies elements in `O(n)` time (`counts[item] += 1` safely returns `0` for unseen keys).
- **`defaultdict(list)`** auto-creates an empty `[]` whenever an unseen key is accessed, avoiding noisy `setdefault()` calls. Converting back with `dict(grouped)` prevents downstream reads from accidentally mutating missing keys!

```python
from structures import group_by_key, top_k_frequent

top_k_frequent(["err", "ok", "err", "warn", "ok", "err"], k=2)
# [('err', 3), ('ok', 2)]

group_by_key([("us", "sfo"), ("eu", "fra"), ("us", "nyc")])
# {'us': ['sfo', 'nyc'], 'eu': ['fra']}
```
