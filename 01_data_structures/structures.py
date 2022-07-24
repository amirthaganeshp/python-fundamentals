"""Data structure idioms using collections and bisect."""

from __future__ import annotations

from bisect import bisect_left, bisect_right
from collections import Counter, defaultdict, deque
from collections.abc import Hashable, Iterable, Sequence
from typing import TypeVar

T = TypeVar("T", bound=Hashable)
K = TypeVar("K", bound=Hashable)
V = TypeVar("V")


def deduplicate_preserving_order(items: Iterable[T]) -> list[T]:
    """Return unique items in first-seen order."""
    seen: set[T] = set()
    result: list[T] = []
    for item in items:
        if item not in seen:
            seen.add(item)
            result.append(item)
    return result


def top_k_frequent(items: Iterable[T], k: int) -> list[tuple[T, int]]:
    """Return the k most common items sorted by (-count, item)."""
    if k < 0:
        raise ValueError("k must be non-negative")
    if k == 0:
        return []
    counts = Counter(items)
    ordered = sorted(counts.items(), key=lambda pair: (-pair[1], str(pair[0])))
    return ordered[:k]


def group_by_key(pairs: Iterable[tuple[K, V]]) -> dict[K, list[V]]:
    """Group (key, value) pairs into a plain dict of lists."""
    grouped: defaultdict[K, list[V]] = defaultdict(list)
    for key, value in pairs:
        grouped[key].append(value)
    return dict(grouped)


def moving_averages(values: Iterable[float], window: int) -> list[float]:
    """Compute exact sliding-window averages in O(n) time using deque."""
    if window <= 0:
        raise ValueError("window must be positive")
    buf: deque[float] = deque()
    running_sum = 0.0
    averages: list[float] = []
    for val in values:
        buf.append(val)
        running_sum += val
        if len(buf) > window:
            running_sum -= buf.popleft()
        if len(buf) == window:
            averages.append(running_sum / window)
    return averages


def count_in_range(sorted_values: Sequence[float], low: float, high: float) -> int:
    """Count elements x in sorted_values satisfying low <= x <= high in O(log n)."""
    if low > high:
        return 0
    left = bisect_left(sorted_values, low)
    right = bisect_right(sorted_values, high)
    return right - left
