"""Runnable step-by-step Python basics walkthrough using dummy files in demo_data/."""

from __future__ import annotations

import csv
from pathlib import Path

DEMO_DIR = Path(__file__).resolve().parent / "demo_data"


def classify_score(score: float, passing: float = 70.0) -> str:
    """Return letter/status grade using if/elif/else branching."""
    if score >= 90.0:
        return "A"
    if score >= passing:
        return "Pass"
    return "Retry"


def load_and_summarize_students(csv_path: Path) -> dict[str, object]:
    """Read dummy CSV with pathlib + csv.DictReader, loop rows, and aggregate results."""
    passed: list[str] = []
    tracks: set[str] = set()
    scores: list[float] = []

    with csv_path.open("r", encoding="utf-8", newline="") as handle:
        for row in csv.DictReader(handle):
            name = row["name"].strip().title()
            track = row["track"].strip()
            score = float(row["score"])
            tracks.add(track)
            scores.append(score)
            if classify_score(score) != "Retry":
                passed.append(name)

    avg = sum(scores) / len(scores) if scores else 0.0
    return {
        "total_students": len(scores),
        "passed_students": passed,
        "unique_tracks": sorted(tracks),
        "average_score": round(avg, 2),
    }


def count_log_levels(notes_path: Path) -> dict[str, int]:
    """Count INFO/WARN/ERROR lines from a text file using a while/for loop pattern."""
    counts = {"INFO": 0, "WARN": 0, "ERROR": 0}
    for line in notes_path.read_text(encoding="utf-8").splitlines():
        level = line.split(maxsplit=1)[0] if line.strip() else ""
        if level in counts:
            counts[level] += 1
    return counts


def main() -> int:
    print("=== 1. Types & F-Strings ===")
    count, rate, label, active, missing = 5, 0.875, "Python", True, None
    print(
        f"count={count} ({type(count).__name__}), rate={rate:.1%}, "
        f"label={label}, active={active}, missing={missing}"
    )

    print("\n=== 2. Lists, Slicing, Tuples, Dicts & Sets ===")
    nums = [10, 20, 30, 40, 50]
    first, *middle, last = nums
    print(f"sliced[1:4]={nums[1:4]}, unpacked=({first}, {middle}, {last})")
    raw_tags = ["py", "sql", "py", "bash"]
    unique_tags = sorted(set(raw_tags))
    print(f"deduped tags={unique_tags}")

    print("\n=== 3. Loops & Functions on demo_data/students.csv ===")
    summary = load_and_summarize_students(DEMO_DIR / "students.csv")
    for idx, student in enumerate(summary["passed_students"], start=1):  # type: ignore[arg-type]
        print(f"  {idx}. Passed: {student}")
    print(f"Summary: {summary}")

    print("\n=== 4. Reading demo_data/notes.txt & Error Handling ===")
    print("Log levels:", count_log_levels(DEMO_DIR / "notes.txt"))
    try:
        (DEMO_DIR / "does_not_exist.txt").read_text(encoding="utf-8")
    except FileNotFoundError as exc:
        print(f"Handled expected error cleanly: {exc.filename}")

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
