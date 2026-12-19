# 3.2 · Exception Handling (Safety Net) & File Handling (Notebooks)

---

## 1. Exception Handling (`try / except / else / finally`)

Think of **`try / except`** as putting a **safety net under a circus acrobat**: if an accident happens (`ZeroDivisionError`, `ValueError`), your program lands safely instead of crashing!

```mermaid
flowchart LR
  T["try:\nRun risky step"] -- "Crash!" --> EX["except ValueError:\nCatch safely & recover"]
  T -- "All good!" --> EL["else:\nRuns ONLY if no crash"]
  EX --> FIN["finally:\nALWAYS cleans up!"]
  EL --> FIN
```

```python
class EmptyNameError(Exception):
    """Custom safety alarm raised when a name is blank."""


def safe_divide(a: float, b: float) -> float | None:
    try:
        answer = a / b
    except ZeroDivisionError:
        return None
    else:
        return answer
```

---

## 2. File Handling: Saving Data to Your Desk (`with open` & `pathlib`)

Memory vanishes when you turn off your computer; **files** act like a notebook on your desk! Always open files using **`with open(...)`** so Python automatically closes the notebook when done.

| Mode | Meaning | Careful! |
|---|---|---|
| `"r"` | **Read** existing text file | Fails if file doesn't exist yet |
| `"w"` | **Write** fresh file | **Erases** previous contents! |
| `"a"` | **Append** onto the end | Great for logbooks & journals |
| `"rb"` / `"wb"` | Read / Write **binary** bytes | Images, audio, `.zip` files |

```python
from pathlib import Path

diary = Path("notes.txt")
# Using pathlib (cleanest cross-platform way!)
# diary.write_text("Day 1: Learned Python files!\n", encoding="utf-8")
```
