# 05 · Files (`pathlib`), CSV/JSON Pipelines, Atomic Writes & `argparse` CLIs

Production-safe file pipelines read CSVs across OS line endings cleanly, build portable paths with `pathlib.Path`, and never leave half-written JSON files behind on crashes.

## Segmented Guides
1. **[01_pathlib_csv_json_and_atomic_writes.md](01_pathlib_csv_json_and_atomic_writes.md)** — `pathlib.Path` idioms, CSV `newline=""` hygiene, and crash-safe temp-file + `os.replace()` atomic writes.
2. **[02_argparse_cli_and_exit_codes.md](02_argparse_cli_and_exit_codes.md)** — Modular `build_parser()` + testable `main(argv)` CLI pattern and UNIX exit codes.

## Implementation & Tests
- Code: [etl_cli.py](etl_cli.py)
- Tests: [test_etl_cli.py](test_etl_cli.py) → `uv run pytest 05_files_json_csv_cli -v`
