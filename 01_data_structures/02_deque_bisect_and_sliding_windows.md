# 01.2 · `deque` Sliding Windows & `bisect` Sorted Searches

## What It Means & Why We Need It
Removing the first item of a Python `list` (`items.pop(0)`) shifts every remaining element left (`O(n)`), turning a 1-million-item sliding window into `O(n · k)` work. Using **`collections.deque`** (`O(1)` pops at *both* ends) and **`bisect`** (`O(log n)` binary search on sorted arrays) keeps streaming and range queries instantaneous.

---

## 1. Visual Architecture: `deque` Ring Buffer vs `bisect` Bounds

```text
collections.deque (Doubly-Linked Block Queue)
  popleft() ◄── [ 10 | 20 | 30 | 40 ] ──▶ pop() / append()
    O(1)                                      O(1)

bisect_left vs bisect_right on [10, 20, 20, 20, 35], target = 20
  Index:          0    1    2    3    4
  Values:       [10,  20,  20,  20,  35]
                      ▲              ▲
              bisect_left=1    bisect_right=4   ──▶ Count of 20s = 4 - 1 = 3 in O(log n)!
```

```mermaid
flowchart LR
  Stream["Incoming Stream Value x"] --> Push["buf.append(x) & add to running_sum"]
  Push --> Check{"len(buf) > window?"}
  Check -- Yes --> Pop["running_sum -= buf.popleft() O(1)"]
  Check -- No --> Full{"len(buf) == window?"}
  Pop --> Full
  Full -- Yes --> Out["Emit running_sum / window"]
```

---

## 2. How [`structures.py`](structures.py) Implements Them

### A. Exact `O(n)` Sliding Moving Average (`moving_averages`)
Instead of re-summing `sum(vals[i : i+w])` each step (`O(n · w)`), maintain `running_sum` and evict the oldest value via `buf.popleft()` in `O(1)` per item:

```python
from structures import moving_averages

moving_averages([10, 20, 30, 40, 50], window=3)
# [20.0, 30.0, 40.0]
```

### B. `O(log n)` Sorted Range Counts (`count_in_range`)
- **`bisect_left(a, low)`:** First index `>= low` (inclusive left boundary).
- **`bisect_right(a, high)`:** First index `> high` (exclusive right boundary).
- Number of elements satisfying `low <= x <= high` is simply `right - left`!

```python
from structures import count_in_range

scores = [52, 68, 70, 70, 84, 91, 98]
count_in_range(scores, low=70, high=91)  # 4 items in O(log n)
```
