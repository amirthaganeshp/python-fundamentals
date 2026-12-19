"""Chapter 4 SQLite database and standard-library DSA examples verified by pytest."""

from __future__ import annotations

import bisect
import heapq
import sqlite3
from collections import Counter, deque


def sqlite_top_players(records: list[tuple[str, int]]) -> list[tuple[str, int]]:
    """Store (player, points) in SQLite and return rows sorted by highest points."""
    with sqlite3.connect(":memory:") as conn:
        conn.execute("CREATE TABLE scores (player TEXT, points INTEGER)")
        conn.executemany("INSERT INTO scores (player, points) VALUES (?, ?)", records)
        return conn.execute("SELECT player, points FROM scores ORDER BY points DESC").fetchall()


def dsa_toolbox_demo(items: list[str], nums: list[int], target: int) -> dict[str, object]:
    """Showcase Counter, deque, heapq, and bisect in one clean helper."""
    freq = dict(Counter(items))
    line: deque[str] = deque(items, maxlen=3)
    heap = list(nums)
    heapq.heapify(heap)
    smallest = heapq.heappop(heap) if heap else None
    sorted_nums = sorted(nums)
    insert_pos = bisect.bisect_left(sorted_nums, target)
    return {
        "counts": freq,
        "recent_3": list(line),
        "smallest": smallest,
        "insert_pos": insert_pos,
    }
