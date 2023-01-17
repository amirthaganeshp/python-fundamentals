from pathlib import Path

import pytest
from basics import split_edges, summarize_scores, word_frequencies
from demo_walkthrough import (
    DEMO_DIR,
    classify_score,
    count_log_levels,
    load_and_summarize_students,
)
from demo_walkthrough import (
    main as demo_main,
)
from script_template import main as template_main


def test_summarize_scores() -> None:
    rows = [(" Alice ", 91.24), ("Bob", 65.0), ("Carol", 70.0)]
    assert summarize_scores(rows) == {"alice": "91.2%", "carol": "70.0%"}


def test_split_edges() -> None:
    assert split_edges([10, 20, 30, 40]) == (10, [20, 30], 40)
    with pytest.raises(ValueError):
        split_edges([1])


def test_word_frequencies() -> None:
    assert word_frequencies("Data, data! Pipelines.") == {"data": 2, "pipelines": 1}


def test_demo_walkthrough_on_dummy_data(capsys: pytest.CaptureFixture[str]) -> None:
    assert classify_score(92.0) == "A"
    assert classify_score(75.0) == "Pass"
    assert classify_score(60.0) == "Retry"

    summary = load_and_summarize_students(Path(DEMO_DIR) / "students.csv")
    assert summary["total_students"] == 5
    assert summary["passed_students"] == ["Alice", "Carol", "Dave"]
    assert count_log_levels(Path(DEMO_DIR) / "notes.txt") == {"INFO": 3, "WARN": 1, "ERROR": 1}

    assert demo_main() == 0
    out = capsys.readouterr().out
    assert "Passed: Alice" in out
    assert "Handled expected error cleanly" in out


def test_script_template(capsys: pytest.CaptureFixture[str]) -> None:
    assert template_main(["--name", " Ada ", "--repeat", "2"]) == 0
    lines = capsys.readouterr().out.strip().splitlines()
    assert lines == ["Hello, Ada!", "Hello, Ada!"]
