"""Beginner-friendly Chapter 1 examples verified by pytest."""

from __future__ import annotations

from collections.abc import Iterator


def check_grade(score: int) -> str:
    """Return friendly grade tier using if/elif/else."""
    if score >= 90:
        return "Gold Trophy A"
    if score >= 70:
        return "Silver Star B"
    return "Keep Practicing!"


def collect_snacks(snacks: list[str], skip: str = "broccoli") -> list[str]:
    """Demonstrate for-loop filtering with continue."""
    kept: list[str] = []
    for snack in snacks:
        if snack == skip:
            continue
        kept.append(snack)
    return kept


def make_smoothie(fruit: str, *extras: str, cups: int = 1) -> str:
    """Demonstrate default + *args parameters."""
    blend = " + ".join([fruit, *extras])
    return f"{cups}x [{blend}] Smoothie"


def stream_numbers(limit: int) -> Iterator[int]:
    """Demonstrate generator function yielding one item at a time."""
    yield from range(1, limit + 1)
