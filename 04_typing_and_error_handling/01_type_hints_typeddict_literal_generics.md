# 04.1 · `TypedDict`, `Literal`, `Generic[T, E]` & Type Narrowing

## What It Means & Why We Need It
Untyped dictionaries (`dict[str, Any]`) invite silent typos (`raw["duraton_ms"]`) and type bugs (`"100" + 5`). Python's `typing` module documents shapes *before* code runs without sacrificing runtime simplicity.

---

## 1. Choosing the Right Type Construct ([`validation.py`](validation.py))

| Tool | What It Models | Checked When? | Best Used For |
|---|---|---|---|
| **`TypedDict`** | Plain JSON `dict` with exact expected key types | Static checker (`mypy` / `pyright`) | Raw incoming JSON/CSV dicts (`RawJobRecord`) |
| **`Literal[...]`** | Restricted exact set of constant strings/ints | Static checker + runtime check against set | Status flags (`"pending" \| "running" \| "succeeded" \| "failed"`) |
| **`@dataclass(frozen=True, slots=True)`** | Clean validated domain object | Runtime + Static | Validated internal entity (`JobMetric`) |
| **`Generic[T, E]`** | Parameterized container holding arbitrary payload `T` or error `E` | Static checker | Reusable containers (`Result[JobMetric, ValidationError]`) |

---

## 2. Classic Python Runtime Gotcha: `bool` IS a Subclass of `int`!

```text
isinstance(True, int)   ──▶  True !!   (Because bool inherits from int in Python!)
```

When validating an integer field like `duration_ms`, checking `isinstance(duration, int)` alone lets `True`/`False` sneak in as `1` or `0`! Always guard explicitly:

```python
if isinstance(duration, bool) or not isinstance(duration, int) or duration < 0:
    return Result.err(ValidationError("duration_ms must be a non-negative integer"))
```

### Type Narrowing & Union Syntax (`Python 3.10+`)
Prefer modern `T | None` instead of `Optional[T]`, and check types directly so static checkers narrow types automatically down the branch.
