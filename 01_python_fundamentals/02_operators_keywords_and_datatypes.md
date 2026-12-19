# 1.2 · Operators (All 7 Types), Keywords & Data Types

---

## 1. Operators: All 7 Tool Families

Suppose `a = 7` and `b = 2`:

| Type | Analogy | Symbols | Try It (`a=7, b=2`) |
|---|---|---|---|
| **1. Arithmetic** | Math calculator | `+`, `-`, `*`, `/`, `//`, `%`, `**` | `7 / 2 = 3.5` · `7 // 2 = 3` (whole part) · `7 % 2 = 1` (leftover) · `2 ** 3 = 8` |
| **2. Comparison** | Balance scale (`True`/`False`) | `==`, `!=`, `<`, `<=`, `>`, `>=` | `7 > 2` → `True` · `7 == 2` → `False` |
| **3. Logical** | Traffic rule combiner | `and`, `or`, `not` | `(7 > 5) and (2 < 5)` → `True` |
| **4. Assignment** | Update box shortcut | `=`, `+=`, `-=`, `*=`, `:=` | `score += 10` adds 10 directly to `score` |
| **5. Bitwise** | Light-switch `0/1` bits | `&`, `\|`, `^`, `~`, `<<`, `>>` | `7 & 2` (`0111 & 0010`) → `2` |
| **6. Identity** | Exact same twin box? | `is`, `is not` | `x is None` checks if sticky note points to `None` |
| **7. Membership** | Is this toy inside the bag? | `in`, `not in` | `"cat" in ["dog", "cat"]` → `True` |

---

## 2. Keywords (Python's Reserved Words)
Keywords are **special command words Python already claimed** (`import keyword; keyword.kwlist`). You can never name a variable `for = 5`!
- **Truth & Empty:** `True`, `False`, `None`
- **Decisions & Loops:** `if`, `elif`, `else`, `for`, `while`, `break`, `continue`, `pass`
- **Recipes & Blueprints:** `def`, `return`, `yield`, `lambda`, `class`
- **Safety & Files:** `try`, `except`, `finally`, `raise`, `with`, `as`

---

## 3. Data Types (All 7 Toy Categories!)

Every value in Python is one of these **7 Data Types**. Notice which ones let you **change items inside (Mutable)** vs **locked forever (Immutable)**:

| Category | Python Type | Everyday Example | Can Change Inside? |
|---|---|---|---|
| **1. Numeric** | `int`, `float`, `complex` | `apples = 5`, `pi = 3.14`, `z = 2+3j` | Locked (rebind for new value) |
| **2. Text / Sequence** | `str`, `list`, `tuple`, `range` | `"Hi"`, `[1, 2]`, `(3, 4)`, `range(5)` | `list` = Yes · `str/tuple/range` = Locked |
| **3. Mapping (Phonebook)** | `dict` | `{"Maya": 12, "Leo": 10}` | **Yes** |
| **4. Unique Bag (Set)** | `set`, `frozenset` | `{"red", "blue"}` | `set` = **Yes** · `frozenset` = Locked |
| **5. Yes / No Switch** | `bool` | `is_sunny = True` | Locked |
| **6. Empty / Nothing** | `NoneType` | `winner = None` | Locked |
| **7. Raw Bytes** | `bytes`, `bytearray` | `b"hello"` | `bytes` = Locked · `bytearray` = **Yes** |
