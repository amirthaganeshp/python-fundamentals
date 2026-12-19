# 2.2 · Lists, Tuples, Dictionaries, Sets & Arrays (The 5 Toy Boxes!)

| Container | Visual Picture | Syntax | Can I Edit It? | Duplicates Allowed? | When to Pick It |
|---|---|---|---|---|---|
| **1. List** | 🛒 **Open shopping cart** | `["🍎", "🍌", "🍎"]` | **Yes** (add/remove/sort) | Yes | Order matters and items will change |
| **2. Tuple** | 🔒 **Locked glass display case** | `(37.7, -122.4)` | **No** (locked safe!) | Yes | Coordinates, RGB colors, multi-returns |
| **3. Dictionary** | 📇 **Labelled lockers (`key → value`)** | `{"Ada": 95, "Leo": 88}` | **Yes** | Keys: **No** | Instant lookup by name instead of slot # |
| **4. Set** | ✨ **Magic bag rejecting twins** | `{"py", "sql"}` | `set`: **Yes**<br>`frozenset`: No | **No!** (auto-dedups) | Removing duplicates & comparing groups |
| **5. Array** | 🥫 **Tightly packed identical cans** | `array("i", [1, 2, 3])` | **Yes** | Yes | Millions of *same-type* numbers cleanly |

```python
from array import array

# 1. List: change anytime
cart = ["milk", "bread"]
cart.append("eggs")

# 2. Tuple: locked coordinates
home = (40.7, -74.0)

# 3. Dictionary: find score by student name instantly
scores = {"Maya": 98, "Leo": 91}
maya_score = scores.get("Maya", 0)

# 4. Set: remove duplicate stickers + compare collections
my_stickers = {"⭐", "🚀", "⭐"}      # Automatically {"⭐", "🚀"}
friend = {"🚀", "🐱"}
shared = my_stickers & friend          # {"🚀"}

# 5. Array: tiny memory footprint for pure integers
nums = array("i", [10, 20, 30])
```
