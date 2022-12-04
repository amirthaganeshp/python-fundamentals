"""Core algorithmic utilities: topological sort, interval merging, binary search."""

from __future__ import annotations

import heapq
from collections import defaultdict
from collections.abc import Iterable, Sequence


def topological_sort(nodes: Iterable[str], edges: Iterable[tuple[str, str]]) -> list[str]:
    """Return lexicographically deterministic topological order using Kahn's algorithm."""
    all_nodes = set(nodes)
    indegree: dict[str, int] = {node: 0 for node in all_nodes}
    adj: defaultdict[str, list[str]] = defaultdict(list)

    for src, dst in edges:
        if src not in indegree:
            indegree[src] = 0
        if dst not in indegree:
            indegree[dst] = 0
        adj[src].append(dst)
        indegree[dst] += 1

    heap = [node for node, deg in indegree.items() if deg == 0]
    heapq.heapify(heap)

    order: list[str] = []
    while heap:
        curr = heapq.heappop(heap)
        order.append(curr)
        for nxt in adj[curr]:
            indegree[nxt] -= 1
            if indegree[nxt] == 0:
                heapq.heappush(heap, nxt)

    if len(order) != len(indegree):
        raise ValueError("cycle detected in dependency graph")
    return order


def merge_intervals(intervals: Sequence[tuple[int, int]]) -> list[tuple[int, int]]:
    """Merge overlapping [start, end] integer intervals."""
    if not intervals:
        return []
    for start, end in intervals:
        if start > end:
            raise ValueError(f"invalid interval ({start}, {end})")

    sorted_ivs = sorted(intervals)
    merged: list[tuple[int, int]] = [sorted_ivs[0]]
    for start, end in sorted_ivs[1:]:
        prev_start, prev_end = merged[-1]
        if start <= prev_end:
            merged[-1] = (prev_start, max(prev_end, end))
        else:
            merged.append((start, end))
    return merged


def lower_bound(sorted_nums: Sequence[int], target: int) -> int:
    """Return first index i where sorted_nums[i] >= target (or len if none)."""
    lo, hi = 0, len(sorted_nums)
    while lo < hi:
        mid = (lo + hi) // 2
        if sorted_nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid
    return lo
