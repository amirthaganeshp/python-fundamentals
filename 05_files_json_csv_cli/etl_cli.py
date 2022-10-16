"""Pathlib CSV-to-JSON ETL cleaner with atomic writes and an argparse CLI."""

from __future__ import annotations

import argparse
import csv
import json
import os
import tempfile
from collections.abc import Sequence
from pathlib import Path


def clean_csv_records(csv_path: Path) -> list[dict[str, str]]:
    """Read a CSV file, strip keys/values, and drop completely blank rows."""
    cleaned: list[dict[str, str]] = []
    with csv_path.open("r", encoding="utf-8", newline="") as fh:
        reader = csv.DictReader(fh)
        for row in reader:
            normalized = {
                (k or "").strip(): (v or "").strip()
                for k, v in row.items()
                if k is not None
            }
            if any(normalized.values()):
                cleaned.append(normalized)
    return cleaned


def atomic_write_json(target: Path, payload: object) -> None:
    """Write JSON atomically via a same-directory temp file and os.replace."""
    target.parent.mkdir(parents=True, exist_ok=True)
    fd, tmp_name = tempfile.mkstemp(prefix=".tmp_", suffix=".json", dir=str(target.parent))
    tmp_path = Path(tmp_name)
    try:
        with os.fdopen(fd, "w", encoding="utf-8", newline="\n") as fh:
            json.dump(payload, fh, indent=2)
            fh.write("\n")
        os.replace(tmp_path, target)
    except BaseException:
        tmp_path.unlink(missing_ok=True)
        raise


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(description="Convert and clean a CSV file into JSON.")
    parser.add_argument("input_csv", type=Path, help="Path to source CSV file")
    parser.add_argument("output_json", type=Path, help="Path to output JSON file")
    return parser


def main(argv: Sequence[str] | None = None) -> int:
    args = build_parser().parse_args(argv)
    records = clean_csv_records(args.input_csv)
    atomic_write_json(args.output_json, records)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
