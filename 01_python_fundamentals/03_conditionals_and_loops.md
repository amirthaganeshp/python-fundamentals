# 1.3 · Conditional Statements (Roads) & Loops (Conveyor Belts)

---

## 1. Conditional Statements: Traffic Lights & Forked Roads

Python checks a question and drives down the **first green road**!

```mermaid
flowchart TD
  S["Start: score = 85"] --> C1{"if score >= 90?"}
  C1 -- "Yes" --> A["Print 'Gold Trophy A'"]
  C1 -- "No" --> C2{"elif score >= 70?"}
  C2 -- "Yes" --> B["Print 'Silver Star B'"]
  C2 -- "No" --> C["else: Print 'Keep Practicing!'"]
```

### All 6 Conditional Forms Explained Simply
1. **`if`:** Do this extra step *only if* true (`if raining: take_umbrella()`).
2. **`if - else`:** Two-way fork (`if age >= 18: "Adult" else: "Kid"`).
3. **`if - elif - else`:** Multi-lane highway (`A` / `B` / `C` grades).
4. **Nested `if`:** A question *inside* another question (`if logged_in: if is_admin: ...`).
5. **Ternary (1-line shortcut):** `snack = "Ice Cream" if hot else "Cocoa"`.
6. **`match - case` (Python 3.10+):** Clean command router:
```python
command = "jump"
match command:
    case "jump":
        action = "Character leaps!"
    case "duck":
        action = "Character slides!"
    case _:
        action = "Stand still"
```

---

## 2. Loops: Factory Conveyor Belts (`for` & `while`)

Instead of copy-pasting `print(...)` 100 times, use a loop!
- **`for` loop:** You know **every item on the belt** (`for fruit in ["🍎", "🍌", "🍇"]:`).
- **`while` loop:** Keep going **until a rule stops being true** (`while battery > 0:`).

### Loop Steering Buttons (`break`, `continue`, `pass`, `else`)
- **`break`:** Hit the **EMERGENCY STOP** button — exit the whole loop right now!
- **`continue`:** **Skip just this one item** and jump to the next item on the belt.
- **`pass`:** **Empty sticky note** — "I'll write code here later, don't crash!"
- **`for ... else`:** Runs *only* if the conveyor belt finished without anyone pressing `break`!

```python
snacks = ["apple", "broccoli", "cookie"]
for item in snacks:
    if item == "broccoli":
        continue          # Skip broccoli, keep going!
    if item == "cookie":
        break             # Found cookie — stop searching!
```
