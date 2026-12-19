# 1.3 · Conditional Statements (Roads) & Loops (Conveyor Belts)

---

## 1. Conditional Statements: Traffic Lights & Forked Roads

```mermaid
flowchart TD
  S["Start: score = 85"] --> C1{"if score >= 90?"}
  C1 -- "Yes" --> A["Print 'Gold Trophy A'"]
  C1 -- "No" --> C2{"elif score >= 70?"}
  C2 -- "Yes" --> B["Print 'Silver Star B'"]
  C2 -- "No" --> C["else: Print 'Keep Practicing!'"]
```

### All 6 Conditional Forms (With Runnable Code)
```python
# 1, 2, 3. if / elif / else (Multi-lane road)
score = 85
if score >= 90:
    badge = "Gold Trophy A"
elif score >= 70:
    badge = "Silver Star B"
else:
    badge = "Keep Practicing!"
print(badge)  # Output: Silver Star B

# 4. Nested if (Question inside a question)
has_key, battery_ok = True, True
if has_key:
    if battery_ok:
        print("Door unlocked!")

# 5. Ternary Expression (One-line if/else)
weather = "hot"
snack = "Ice Cream" if weather == "hot" else "Hot Cocoa"
print(snack)  # Output: Ice Cream

# 6. match - case (Python 3.10+ command router)
command = "jump"
match command:
    case "jump":
        print("Character leaps!")   # Output: Character leaps!
    case "duck":
        print("Character slides!")
    case _:
        print("Stand still")
```

---

## 2. Loops: Factory Conveyor Belts (`for`, `while`, `break`, `continue`, `for-else`)

### A. `for` Loop (When you know every item on the belt)
```python
snacks = ["Apple", "Broccoli", "Banana", "Cookie", "Grapes"]
kept = []

for item in snacks:
    if item == "Broccoli":
        continue       # Skip Broccoli and jump to Banana!
    if item == "Cookie":
        print("Found Cookie -> STOP!")
        break          # Exit loop immediately before Grapes!
    kept.append(item)

print("Kept:", kept)   # Output: Kept: ['Apple', 'Banana']
```

### B. `while` Loop (Keep running until condition turns False)
```python
battery = 3
while battery > 0:
    print(f"Robot running (battery={battery})")
    battery -= 1       # Always change the condition so it doesn't loop forever!
print("Out of battery!")
```

### C. Nested Loops & `for ... else`
```python
# Nested loop: 2 rows x 3 seats
for row in ["A", "B"]:
    for seat in [1, 2, 3]:
        print(f"{row}{seat}", end=" ")
# Output: A1 A2 A3 B1 B2 B3

# for ... else: `else:` runs ONLY if loop finished WITHOUT hitting `break`!
for num in [2, 4, 6]:
    if num == 5:
        break
else:
    print("5 was never found!")  # Runs because break never happened!
```

### D. How Loops Work Under the Hood: `iter()` & `next()`
Every `for` loop calls `iter(...)` to get a bookmark cursor, then calls `next(...)` repeatedly until `StopIteration`:
```python
belt = iter(["🍎 Apple", "🍌 Banana", "🍪 Cookie"])
print(next(belt))   # Output: 🍎 Apple
print(next(belt))   # Output: 🍌 Banana
print(next(belt))   # Output: 🍪 Cookie
# next(belt) now raises StopIteration — loop stops cleanly!
```
