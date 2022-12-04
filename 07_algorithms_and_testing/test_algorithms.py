import pytest
from algorithms import lower_bound, merge_intervals, topological_sort


def test_topological_sort_deterministic():
    nodes = ["extract", "validate", "transform", "load"]
    edges = [("extract", "validate"), ("validate", "transform"), ("transform", "load")]
    assert topological_sort(nodes, edges) == ["extract", "validate", "transform", "load"]


def test_topological_sort_detects_cycle():
    with pytest.raises(ValueError, match="cycle"):
        topological_sort(["a", "b"], [("a", "b"), ("b", "a")])


def test_merge_intervals():
    assert merge_intervals([(5, 8), (1, 3), (2, 6), (10, 12)]) == [(1, 8), (10, 12)]
    assert merge_intervals([]) == []
    with pytest.raises(ValueError):
        merge_intervals([(5, 2)])


@pytest.mark.parametrize(
    ("arr", "target", "expected"),
    [
        ([1, 3, 3, 5, 9], 3, 1),
        ([1, 3, 3, 5, 9], 4, 3),
        ([1, 3, 3, 5, 9], 10, 5),
        ([], 1, 0),
    ],
)
def test_lower_bound(arr: list[int], target: int, expected: int):
    assert lower_bound(arr, target) == expected
