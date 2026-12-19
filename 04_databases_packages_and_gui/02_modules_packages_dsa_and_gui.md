# 4.2 · Modules, Packages, DSA Libraries & Python GUI

---

## 1. Modules vs Packages (`Toolbox` vs `Tool Chest`)
- **Module:** **One `.py` file** full of helpful functions (`math_tools.py` → `import math_tools`). Python also includes a giant built-in **Standard Library** (`math`, `random`, `datetime`, `json`, `pathlib`, `os`).
- **Package:** A **folder containing `__init__.py`** that bundles multiple modules together (`my_app/` with `pyproject.toml`), installed cleanly with `uv` or `pip`.

---

## 2. DSA Libraries (Built-In Speed Superpowers!)
Before writing heavy algorithms from scratch, check Python's built-in speed tools:

| Tool | What It Looks Like | Everyday Superpower |
|---|---|---|
| **`collections.Counter`** | Tallies stickers in 1 line | `Counter(["🍎", "🍌", "🍎"])` → `{"🍎": 2, "🍌": 1}` |
| **`collections.deque`** | Line at a slide (push/pop both ends!) | `O(1)` `.appendleft()` & `.popleft()` for queues/BFS |
| **`heapq`** | Priority ER triage line | Always pops the smallest/highest-priority item in `O(log n)` |
| **`bisect`** | Dictionary page lookup | Binary search on sorted lists in `O(log n)` |
| **`functools.lru_cache`** | Sticky-note answer memory | Remembers past results so slow recursion becomes instant! |

---

## 3. Python GUI (Making Real Clickable App Windows!)
Instead of staring at black terminal text, GUI frameworks draw windows, buttons, and charts:

| GUI Tool | What It Builds | Best When |
|---|---|---|
| **`Tkinter`** | Built-in Desktop Window (0 installs!) | Simple buttons, input boxes & calculators |
| **`CustomTkinter`** | Modern dark/light desktop UI | Clean hobby/desktop utilities |
| **`PyQt6 / PySide6`** | Pro Desktop Apps (IDEs, media tools) | Complex multi-window desktop software |
| **`Streamlit`** | Interactive Browser App in Python | Dashboards, data stories & ML demos |

```python
import tkinter as tk

# Creates a real clickable window on Windows, Mac, or Linux:
# root = tk.Tk(); root.title("My First App")
# tk.Label(root, text="Hello Python GUI!").pack(padx=20, pady=20)
# root.mainloop()
```
