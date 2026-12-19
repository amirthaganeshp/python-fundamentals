# 00.1 · Introduction, I/O, Variables, Operators (All 7 Types), Keywords & Data Types

---

## 1. Introduction & How Python Runs
Python is an **interpreted, dynamically typed, high-level language** built for readability:
- **Indentation defines scope** (4 spaces replace `{}` braces).
- **Dynamic typing:** Names are references pointing to typed objects (`x = 10`, then `x = "hi"` rebinds `x` to a new `str` object).
- **Execution flow:** `.py` source → CPython bytecode (`.pyc`) → Python Virtual Machine (PVM).

---

## 2. Input & Output (`input()` & `print()`)
```python
name = input("Enter your name: ").strip()     # input() ALWAYS returns str!
age = int(input("Enter your age: "))         # Cast explicitly for math

# print() customization: sep (between args) and end (line ending)
print("User", name, age, sep=" | ", end="\n")
print(f"{name} will be {age + 1} next year ({age / 100:.1%})")
```

---

## 3. Variables & Scope (`LEGB` Rule)
- **Naming:** `snake_case` letters/digits/underscore (`user_id = 7`, never start with a digit or use reserved keywords).
- **Scope (`LEGB`):** Python resolves any variable name inside-out: **L**ocal (current `def`) → **E**nclosing (outer `def`) → **G**lobal (module top-level) → **B**uilt-in (`len`, `print`).

---

## 4. Operators — All 7 Types Explained

| Operator Type | Symbols | Example & Result | When Used |
|---|---|---|---|
| **1. Arithmetic** | `+`, `-`, `*`, `/`, `//`, `%`, `**` | `7 // 2 == 3` (floor div), `7 % 2 == 1` (mod), `2 ** 3 == 8` | Numeric math & remainder checks |
| **2. Comparison** | `==`, `!=`, `<`, `<=`, `>`, `>=` | `10 == 10.0` → `True`, `5 != 3` → `True` | Branching & sorting (`bool` result) |
| **3. Logical** | `and`, `or`, `not` | `age >= 18 and has_id` (short-circuits!) | Combining conditions safely |
| **4. Assignment** | `=`, `+=`, `-=`, `*=`, `/=`, `:=` | `total += price` · `(n := len(items)) > 0` | Updating counters & walrus inline assign |
| **5. Bitwise** | `&`, `\|`, `^`, `~`, `<<`, `>>` | `5 & 3 == 1` (`0101 & 0011`), `1 << 3 == 8` | Flags, masks, low-level protocols |
| **6. Identity** | `is`, `is not` | `if val is None:` (compares memory `id()`, NOT value!) | Always use `is` for `None` / singletons |
| **7. Membership** | `in`, `not in` | `"py" in {"py", "sql"}` → `True` | Fast lookup in strings, lists, sets, dicts |

---

## 5. Python Keywords (`import keyword; keyword.kwlist`)
Reserved words you cannot use as variable names, grouped by purpose:
- **Truth & Null:** `True`, `False`, `None`
- **Branching & Loops:** `if`, `elif`, `else`, `for`, `while`, `break`, `continue`, `pass`
- **Functions & Classes:** `def`, `return`, `yield`, `lambda`, `class`
- **Errors & Context:** `try`, `except`, `finally`, `raise`, `assert`, `with`, `as`
- **Scope, Imports & Async:** `import`, `from`, `global`, `nonlocal`, `del`, `async`, `await`

---

## 6. Built-In Data Types — All Categories & Mutability

```mermaid
flowchart LR
  DT["Python Built-in Data Types"]
  DT --> NUM["Numeric (Immutable)\nint · float · complex"]
  DT --> SEQ["Sequence\nstr (Immut) · tuple (Immut) · range (Immut) · list (Mut)"]
  DT --> MAP["Mapping (Mutable)\ndict {k: v}"]
  DT --> SET["Set Types\nset (Mutable) · frozenset (Immutable)"]
  DT --> BOOL["Boolean & None (Immutable)\nbool (True/False) · NoneType (None)"]
  DT --> BIN["Binary\nbytes (Immut) · bytearray (Mut)"]
```

- **Key rule:** `Immutable` objects (`int`, `float`, `str`, `tuple`, `frozenset`, `bytes`) can safely serve as `dict` keys and `set` members because their hash never changes.
