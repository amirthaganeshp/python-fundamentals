# 04.2 · Custom Exception Hierarchies vs Explicit `Result[T, E]`

## What It Means & Why We Need It
Returning `None` on invalid records fails silently (`AttributeError: 'NoneType' object has no attribute...` five functions later). You have two disciplined choices: **raise structured domain exceptions** OR return an explicit **`Result[T, E]`** container!

---

## 1. Visual Control Flow: `Result[T, E]` Railway Pattern

```mermaid
flowchart LR
  Raw["Raw Unvalidated Dict"] --> Parse["parse_job_record(raw)"]
  Parse -- Valid --> Ok["Result.ok(JobMetric) · is_ok=True"]
  Parse -- Missing/Empty job_id --> Err1["Result.err(SchemaError)"]
  Parse -- Bad duration/status --> Err2["Result.err(ValidationError)"]
  Err1 --> Catch["Single handler catches Base ValidationError cleanly"]
  Err2 --> Catch
```

| Approach | When to Use It | Benefit |
|---|---|---|
| **Domain Exception Hierarchy** (`class SchemaError(ValidationError):`) | Exceptional faults (corrupt file, impossible invariant) | Callers can catch specific `SchemaError` or broad `ValidationError` cleanly without catching `Exception` blindly |
| **`Result[T, E]` (`Result.ok` / `Result.err`)** | Batch ETL parsing where bad rows shouldn't abort the entire batch! | Forces callers to check `res.is_ok`, collects clean rows + structured error logs cleanly |

---

## 2. Clean Example ([`validation.py`](validation.py))

```python
from validation import SchemaError, parse_job_record

bad_row = {"job_id": "", "duration_ms": 120, "status": "succeeded"}
res = parse_job_record(bad_row)

if res.is_ok and res.value is not None:
    print("Accepted:", res.value.job_id)
else:
    print(f"Rejected ({type(res.error).__name__}): {res.error}")
    assert isinstance(res.error, SchemaError)
```
