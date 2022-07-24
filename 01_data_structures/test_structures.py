import pytest
from structures import (
    count_in_range,
    deduplicate_preserving_order,
    group_by_key,
    moving_averages,
    top_k_frequent,
)


def test_deduplicate_preserving_order():
    assert deduplicate_preserving_order(["b", "a", "b", "c", "a"]) == ["b", "a", "c"]
    assert deduplicate_preserving_order([]) == []


def test_top_k_frequent_tie_breaking():
    items = ["py", "sql", "py", "bash", "sql", "git"]
    assert top_k_frequent(items, 2) == [("py", 2), ("sql", 2)]
    assert top_k_frequent(items, 0) == []
    with pytest.raises(ValueError):
        top_k_frequent(items, -1)


def test_group_by_key():
    grouped = group_by_key([("fall", "ISYE6501"), ("spring", "CSE6242"), ("fall", "CSE6010")])
    assert grouped == {"fall": ["ISYE6501", "CSE6010"], "spring": ["CSE6242"]}


def test_moving_averages():
    assert moving_averages([1.0, 2.0, 3.0, 4.0, 5.0], 3) == [2.0, 3.0, 4.0]
    assert moving_averages([1.0, 2.0], 3) == []
    with pytest.raises(ValueError):
        moving_averages([1.0], 0)


def test_count_in_range():
    arr = [1, 2, 2, 4, 7, 9]
    assert count_in_range(arr, 2, 7) == 4
    assert count_in_range(arr, 10, 20) == 0
    assert count_in_range(arr, 7, 2) == 0
