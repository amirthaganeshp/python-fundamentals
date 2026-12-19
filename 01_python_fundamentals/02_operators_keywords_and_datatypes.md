# 1.2 · Operators (All 7 Types), Keywords & Data Types

---

## 1. Operators: All 7 Tool Families (With Runnable Examples!)

```python
a, b = 7, 2

# 1. Arithmetic (Math Calculator)
print(a + b, a - b, a * b)   # Output: 9 5 14
print(a / b, a // b, a % b)  # Output: 3.5 3 1   (/ exact, // whole slices, % leftover)
print(a ** b)                # Output: 49        (7 squared)

# 2. Comparison (Balance Scale -> True / False)
print(a > b, a == b, 0 <= a <= 10)  # Output: True False True

# 3. Logical (Traffic Rule Combiner)
has_ticket, is_vip = True, False
print(has_ticket and is_vip)  # Output: False (both must be True)
print(has_ticket or is_vip)   # Output: True  (either one True)
print(not is_vip)             # Output: True  (flips False -> True)

# 4. Assignment (Update Sticky-Note Shortcut)
score = 10
score += 5                    # Same as: score = score + 5
print(score)                  # Output: 15

# 5. Bitwise (Light-Switch 0/1 Bits: 7 is 0111, 2 is 0010)
print(7 & 2, 7 | 2, 1 << 3)   # Output: 2 7 8

# 6. Identity (`is` checks exact same box in memory, NOT `==` value!)
bag1 = [1, 2]
bag2 = [1, 2]
print(bag1 == bag2, bag1 is bag2)  # Output: True False (same toys, two separate bags!)
winner = None
print(winner is None)              # Output: True (ALWAYS use `is None`!)

# 7. Membership (`in` checks if item is inside a group)
print("cat" in ["dog", "cat"])     # Output: True
print("py" in "python")            # Output: True
```

---

## 2. Keywords (Python's Reserved Words)
Keywords are **command words Python already claimed** (`import keyword; print(keyword.kwlist)`). You cannot name a variable `for = 5`!
- **Truth & Empty:** `True`, `False`, `None`
- **Decisions & Loops:** `if`, `elif`, `else`, `for`, `while`, `break`, `continue`, `pass`
- **Functions & Classes:** `def`, `return`, `yield`, `lambda`, `class`
- **Safety & Files:** `try`, `except`, `finally`, `raise`, `with`, `as`

---

## 3. Data Types (All 7 Toy Categories!)

```python
# 1. Numeric (Immutable)
apples = 5            # int (whole number)
price = 3.50          # float (decimal)
wave = 2 + 3j         # complex

# 2. Sequence (`str`, `tuple`, `range` are locked; `list` is editable!)
word = "Python"       # str (Immutable)
coords = (40.7, -74)  # tuple (Immutable)
steps = range(1, 4)   # range -> 1, 2, 3 (Immutable)
cart = ["milk", "egg"]# list (Mutable!)

# 3. Mapping (Phonebook - Mutable)
ages = {"Maya": 12, "Leo": 10}

# 4. Set Types (`set` Mutable, `frozenset` Locked - No Duplicates!)
stickers = {"⭐", "🚀", "⭐"}      # Automatically becomes {"⭐", "🚀"}
locked_tags = frozenset({"py", "sql"})

# 5. Boolean & 6. NoneType (Immutable)
is_sunny = True       # bool
nothing = None        # NoneType

# 7. Binary (`bytes` Locked, `bytearray` Mutable)
raw = b"hello"
```
