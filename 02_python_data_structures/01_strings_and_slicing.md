# 2.1 · Strings (`str`): Train Cars of Letters & Slicing

Think of any word like `"PYTHON"` as a **train made of letter cars**, where **every car has two seat numbers**:
- **Positive numbers** start from the left at `0` (`0, 1, 2, 3, 4, 5`).
- **Negative numbers** count backwards from the right (`-6, -5, -4, -3, -2, -1`).

```text
   Index (+):    0     1     2     3     4     5
              ┌─────┬─────┬─────┬─────┬─────┬─────┐
   Word:      │  P  │  Y  │  T  │  H  │  O  │  N  │
              └─────┴─────┴─────┴─────┴─────┴─────┘
   Index (-):   -6    -5    -4    -3    -2    -1
```

### Slicing Rule: `word[start : stop]` (Stop BEFORE `stop`!)
- `word[0:2]` → `"PY"` (cars `0` and `1` — stops right before `2`!)
- `word[2:]` → `"THON"` (from car `2` to the end)
- `word[::-1]` → `"NOHTYP"` (reverse the whole train!)

### Helpful String Buttons
- **Immutable!** You can't overwrite one letter (`word[0] = "J"` raises an error); Python builds a new string cleanly (`"J" + word[1:]` → `"JYTHON"`).
- **Split & Join:** `"apple,banana,pear".split(",")` → `["apple", "banana", "pear"]`, and `"-".join(["a", "b"])` → `"a-b"`.
- **Clean Spaces & Case:** `"  hello  ".strip().upper()` → `"HELLO"`.
