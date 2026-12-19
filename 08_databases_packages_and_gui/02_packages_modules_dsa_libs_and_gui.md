# 08.2 · Modules, Packages, DSA Libraries & Python GUI Frameworks

---

## 1. Modules vs Packages

| Concept | What It Is on Disk | Example |
|---|---|---|
| **Module** | A **single `.py` file** containing functions, classes, and constants | `basics.py` → `import basics` or `from basics import mean` |
| **Package** | A **directory of modules** containing `__init__.py` (plus `pyproject.toml` when distributed) | `etl/clean.py` → `from etl.clean import normalize` |
| **Standard Library** | Batteries included with Python (zero `pip` needed) | `os`, `sys`, `pathlib`, `math`, `datetime`, `json`, `csv`, `sqlite3` |
| **External Install** | Community packages installed inside isolated `.venv` (`uv add` / `pip install`) | `pytest`, `pydantic`, `pandas`, `pymongo`, `fastapi` |

---

## 2. Python DSA Libraries (Standard Library Superpowers)

| Module / Tool | Data Structure / Algorithm | Why Use It |
|---|---|---|
| **`collections.deque`** | Doubly-linked queue | `O(1)` `.appendleft()` / `.popleft()` for BFS & sliding windows |
| **`collections.Counter`** | Hash frequency map | Instant histogram & `.most_common(k)` |
| **`collections.defaultdict`** | Auto-initializing dict | Eliminates `if key not in d:` boilerplate |
| **`heapq`** | Binary Min-Heap (`heappush`, `heappop`) | `O(log n)` Priority Queues, Dijkstra, Top-K streams |
| **`bisect`** | Binary search (`bisect_left`, `insort`) | `O(log n)` lookups on sorted lists |
| **`itertools`** | `chain`, `groupby`, `combinations`, `product` | Lazy memory-free combinatorics & stream joins |
| **`functools.lru_cache`** | Memoization decorator | Turns exponential DP / recursion into `O(n)` instantly |

---

## 3. Python GUI & Interactive App Ecosystem

| Framework | Type | Best When |
|---|---|---|
| **`Tkinter`** | Built-in Desktop GUI (zero install!) | Simple internal desktop forms, file pickers & utilities |
| **`CustomTkinter`** | Modern themed wrapper over Tkinter | Clean dark/light desktop tools without heavy dependencies |
| **`PyQt6 / PySide6`** | Full C++ Qt Desktop Suite | Professional multi-window desktop IDEs, CAD, audio/video tools |
| **`Streamlit` / `Gradio`** | Python → Web Data/ML App | Turning Python scripts/ML models into interactive browser UIs in minutes |

```python
import tkinter as tk

root = tk.Tk()
root.title("Quick Metric Viewer")
tk.Label(root, text="Pipeline Status: Healthy", padx=24, pady=16).pack()
# root.mainloop()
```
