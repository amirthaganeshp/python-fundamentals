# 2.2 · Lists, Tuples, Dictionaries, Sets & Arrays (With Examples!)

| Container | Visual Picture | Syntax | Editable? | Duplicates? | Best When |
|---|---|---|---|---|---|
| **1. List** | 🛒 **Shopping cart** | `["🍎", "🍌", "🍎"]` | **Yes** | Yes | Order matters & items change |
| **2. Tuple** | 🔒 **Locked glass box** | `(40.7, -74.0)` | **No** | Yes | Coordinates / fixed records |
| **3. Dictionary** | 📇 **Labelled lockers** | `{"Maya": 98}` | **Yes** | Keys: **No** | Instant lookup by name |
| **4. Set** | ✨ **Magic no-twins bag** | `{"⭐", "🚀"}` | `set`: Yes | **No!** | Removing duplicates & comparing |
| **5. Array** | 🥫 **Packed identical cans** | `array("i", [1, 2])` | **Yes** | Yes | Millions of same-type numbers |

---

### Full Working Examples

```python
from array import array

# 1. LIST (Editable Shopping Cart)
cart = ["milk", "bread"]
cart.append("eggs")
cart[0] = "oat milk"
print(cart)                    # Output: ['oat milk', 'bread', 'eggs']

# 2. TUPLE (Locked Glass Box)
home = (40.7, -74.0)
lat, lon = home                # Unpack cleanly!
# home[0] = 50.0               # TypeError! Locked forever.

# 3. DICTIONARY (Labelled Lockers)
scores = {"Maya": 98, "Leo": 91}
scores["Ada"] = 95
print(scores.get("Bob", 0))    # Output: 0 (safe default without crash!)

# 4. SET (Magic No-Twins Bag)
bag1 = {"⭐", "🚀", "⭐"}        # Duplicate ⭐ disappears automatically!
bag2 = {"🚀", "🐱"}
print(bag1 | bag2)             # Union (all unique): {'⭐', '🚀', '🐱'}
print(bag1 & bag2)             # Shared: {'🚀'}
print(bag1 - bag2)             # Only in bag1: {'⭐'}

# 5. ARRAY (Compact Identical Type Cans)
nums = array("i", [10, 20, 30])
nums.append(40)
print(list(nums))              # Output: [10, 20, 30, 40]
```
