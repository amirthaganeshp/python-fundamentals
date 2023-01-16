# Python Basics & Quick Reference

Quick-reference guide to core Python syntax, built-in types, control flow, comprehensions, virtual environments, and `uv`/`pytest` commands.

## 1. Environment & Tooling CLI

| Command | Example | Purpose |
|---|---|---|
| `python -m venv` | `python -m venv .venv` | Create isolated virtual environment |
| `uv sync` | `uv sync` | Create `.venv` and install locked dependencies |
| `uv run` | `uv run pytest -v` | Run a command inside the project `.venv` |
| `ruff` | `uv run ruff check .` | Lint & check code style |
| `pytest` | `uv run pytest -k test_basics` | Run filtered unit tests |

## 2. Core Data Types & Expressions

| Concept | Example | Notes |
|---|---|---|
| F-strings | `f"{name}: {score:.2f}"` | Formatted string interpolation |
| List comprehension | `[x * 2 for x in nums if x > 0]` | Filter and transform sequences |
| Dict comprehension | `{k: v for k, v in pairs}` | Build mappings concisely |
| Enumerate | `for i, val in enumerate(items, start=1):` | Index + item iteration |
| Zip | `for a, b in zip(xs, ys, strict=True):` | Lockstep iteration (`strict=True` in 3.10+) |
| Slicing | `items[::-1]` / `items[1:4]` | Reverse or slice sequences |
| Unpacking | `head, *middle, tail = seq` | Extended iterable unpacking |
| Context manager | `with Path("a.txt").open("r") as f:` | Auto-close files and locks |
| Dict `.get` / `setdefault` | `counts[k] = counts.get(k, 0) + 1` | Safe key lookup with defaults |
| `try / except / else` | `try: ... except ValueError: ...` | Explicit error handling |
