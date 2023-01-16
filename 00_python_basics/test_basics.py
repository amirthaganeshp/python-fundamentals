import pytest
from basics import split_edges, summarize_scores, word_frequencies


def test_summarize_scores() -> None:
    rows = [(" Alice ", 91.24), ("Bob", 65.0), ("Carol", 70.0)]
    assert summarize_scores(rows) == {"alice": "91.2%", "carol": "70.0%"}


def test_split_edges() -> None:
    assert split_edges([10, 20, 30, 40]) == (10, [20, 30], 40)
    with pytest.raises(ValueError):
        split_edges([1])


def test_word_frequencies() -> None:
    assert word_frequencies("Data, data! Pipelines.") == {"data": 2, "pipelines": 1}
