# 05.1 · `pathlib`, CSV Cleaning & Crash-Safe Atomic JSON Writes

## What It Means & Why We Need It
Writing directly to `target.open("w")` destroys existing data the instant a process crashes mid-write or runs out of disk space, leaving truncated invalid JSON. **Atomic write (`temp file in same folder → flush → os.replace()`)** guarantees readers see **either** the complete previous file **or** the complete new file—never a half-written file!

---

## 1. Visual Flow of Atomic ETL ([`etl_cli.py`](etl_cli.py))

```mermaid
flowchart LR
  CSV["source.csv"] --> Open["csv_path.open('r', encoding='utf-8', newline='')"]
  Open --> Clean["Strip keys/vals + drop blank rows"]
  Clean --> Tmp["Write JSON into same-dir .tmp_*.json"]
  Tmp -- Success --> Swap["os.replace(tmp_path, target) · Atomic Rename!"]
  Tmp -- Error/Interrupt --> Unlink["tmp_path.unlink(missing_ok=True) + re-raise"]
```

### Critical Standard-Library Rules
1. **Why same directory for `mkstemp(dir=str(target.parent))`?** `os.replace()` is only guaranteed atomic if temp and target live on the **same filesystem**! Putting temp files in `/tmp` can cross disks and turn rename into a non-atomic copy.
2. **Always pass `newline=""` with `csv`:** Without `newline=""`, Windows CRLF newlines break embedded multiline CSV fields.
3. **`pathlib.Path` over `os.path` string joining:** Use `base_dir / "data" / "out.json"`, `.parent.mkdir(parents=True, exist_ok=True)`, `.stem`, and `.suffix`.

```python
from pathlib import Path
from etl_cli import atomic_write_json, clean_csv_records

rows = clean_csv_records(Path("raw_events.csv"))
atomic_write_json(Path("out/clean_events.json"), rows)
```
