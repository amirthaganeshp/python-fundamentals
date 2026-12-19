"""Chapter 2 beginner examples verified by pytest."""

from __future__ import annotations

from array import array


def slice_train(word: str, start: int, stop: int) -> str:
    """Slice a string like train cars from start up to (not including) stop."""
    return word[start:stop]


def unique_shared_tags(group_a: list[str], group_b: list[str]) -> list[str]:
    """Use Sets to find sorted tags shared by both groups without duplicates."""
    return sorted(set(group_a) & set(group_b))


def build_int_array(values: list[int]) -> array:
    """Pack pure integers into a compact typed stdlib array('i')."""
    return array("i", values)
