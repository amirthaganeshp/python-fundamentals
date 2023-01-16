"""Core Python syntax examples: comprehensions, unpacking, slicing, and formatting."""

from __future__ import annotations

from collections.abc import Iterable


def summarize_scores(records: Iterable[tuple[str, float]]) -> dict[str, str]:
    """Filter passing scores (>= 70) and format each label cleanly."""
    return {
        name.strip().lower(): f"{score:.1f}%"
        for name, score in records
        if score >= 70.0
    }


def split_edges(items: list[int]) -> tuple[int, list[int], int]:
    """Demonstrate extended iterable unpacking for first, middle, and last items."""
    if len(items) < 2:
        raise ValueError("Expected at least two elements")
    first, *middle, last = items
    return first, middle, last


def word_frequencies(text: str) -> dict[str, int]:
    """Count normalized words using safe dictionary defaults."""
    counts: dict[str, int] = {}
    for raw in text.split():
        token = raw.strip(".,!?").lower()
        if token:
            counts[token] = counts.get(token, 0) + 1
    return counts
