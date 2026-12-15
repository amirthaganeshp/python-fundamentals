# 05.2 · Testable `argparse` CLI Pattern & Exit Codes

## What It Means & Why We Need It
Scripts that read `sys.argv` directly inside module-level code are painful to unit-test. Passing an optional **`argv: Sequence[str] | None = None`** into `main(argv)` lets `pytest` call `main([str(in_csv), str(out_json)])` at Python speed without spawning slow subprocesses!

---

## 1. Testable CLI Anatomy ([`etl_cli.py`](etl_cli.py))

```text
python etl_cli.py input.csv output.json
       │
       ▼
if __name__ == "__main__":
    raise SystemExit(main())      ◀── Passes sys.argv automatically when None!
       │
       ▼
def main(argv: Sequence[str] | None = None) -> int:
    args = build_parser().parse_args(argv)
    ...
    return 0                      ◀── 0 = Success; non-zero = CLI failure
```

```python
from etl_cli import build_parser, main

# Unit testing directly without subprocess:
exit_code = main(["sample.csv", "out.json"])
assert exit_code == 0
```
