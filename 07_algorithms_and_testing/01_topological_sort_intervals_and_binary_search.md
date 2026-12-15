# 07.1 · Kahn's Topological Sort, Interval Merging & `lower_bound`

## What Each Algorithm Means & How It Works ([`algorithms.py`](algorithms.py))

### 1. Lexicographic Topological Sort (`topological_sort`) — Build/DAG Scheduling
- **What It Solves:** Orders tasks `(A -> B)` so dependencies run before dependents, breaking ties alphabetically using `heapq`.
- **How Kahn's Algorithm Works:**
  1. Compute `indegree[node]` (incoming dependency count) for every node.
  2. Push all `indegree == 0` ready nodes into a min-heap (`heapq`).
  3. Pop smallest ready node, append to `order`, decrement neighbor indegrees; push neighbors reaching `0`.
  4. **Cycle Detection:** If `len(order) < len(indegree)`, remaining nodes form a cycle → raise `ValueError`!

```mermaid
flowchart LR
  extract["extract (deg 0)"] --> transform["transform (deg 1 -> 0)"]
  config["config (deg 0)"] --> transform
  transform --> load["load (deg 1 -> 0)"]
```

### 2. Overlapping Interval Merging (`merge_intervals`)
- **How Sort + Linear Sweep Works (`O(n log n)`):** Sort intervals by `(start, end)`. For each new `[start, end]`, compare `start <= merged[-1][1]`: if overlapping, expand `end = max(prev_end, end)`; otherwise append a new interval.

```text
Input:    [1, 3],   [2, 6],        [8, 10]
Sorted:   ├───┤
            ├──────┤         ├───┤
Merged:   ├────────┤ (1..6)  ├───┤ (8..10)
```

### 3. Binary Search `lower_bound` (`O(log n)`)
Maintains invariant `lo < hi`: if `sorted_nums[mid] < target`, discard left half (`lo = mid + 1`); otherwise keep `mid` (`hi = mid`). Terminates cleanly at exact first index `>= target` (matching `bisect.bisect_left`).

```python
from algorithms import lower_bound, merge_intervals, topological_sort

order = topological_sort(["extract", "transform", "load"], [("extract", "transform"), ("transform", "load")])
merged = merge_intervals([(8, 10), (1, 3), (2, 6)])  # [(1, 6), (8, 10)]
idx = lower_bound([10, 20, 20, 35], 20)              # 1
```
