import json
from pathlib import Path

from etl_cli import clean_csv_records, main


def test_clean_csv_records_trims_and_drops_empty_rows(tmp_path: Path):
    src = tmp_path / "raw.csv"
    src.write_text(
        " name , role \n Alice , Data Engineer \n , \n Bob , ML Engineer\n",
        encoding="utf-8",
    )

    records = clean_csv_records(src)
    assert records == [
        {"name": "Alice", "role": "Data Engineer"},
        {"name": "Bob", "role": "ML Engineer"},
    ]


def test_cli_end_to_end_atomic_write(tmp_path: Path):
    src = tmp_path / "in.csv"
    dst = tmp_path / "nested" / "out.json"
    src.write_text("id,score\n1,95\n2,88\n", encoding="utf-8")

    exit_code = main([str(src), str(dst)])
    assert exit_code == 0
    assert json.loads(dst.read_text(encoding="utf-8")) == [
        {"id": "1", "score": "95"},
        {"id": "2", "score": "88"},
    ]
