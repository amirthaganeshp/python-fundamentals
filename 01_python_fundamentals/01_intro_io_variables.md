# 1.1 · Introduction, Input & Output, and Variables

---

## 1. Introduction: How Python Reads Your Code
Imagine giving a robot a recipe card. Python reads your `.py` file **top to bottom**, using **4 spaces of indentation** to see which steps belong inside a rule or loop.

```mermaid
flowchart LR
  YOU["1. You Write English-Like Code\nhello.py"] --> PVM["2. Python Helper Reads Line by Line\nChecks 4-space indentation"]
  PVM --> OUT["3. Screen Action!\nHello, Maya!"]
```

---

## 2. Input & Output (`input()` Mailbox + `print()` Megaphone)
- **`input("...")` is a mailbox:** Python pauses, waits for the user to type something, and **always hands it back as text (`str`)**.
- **`print(...)` is a megaphone:** Displays results on screen! Use **`f"..."` (f-strings)** to drop variables cleanly inside text.

```python
# Mailbox (always gives text, so wrap in int() if you want a number!)
name = "Maya"           # Imagine: input("What is your name? ")
age = 12                # Imagine: int(input("How old are you? "))

# Megaphone with f-string + custom separator
print("Hi", name, "Next year you will be", age + 1, sep=" -> ")
print(f"Welcome {name}! In 2 years you'll be {age + 2}.")
```

---

## 3. Variables: Sticky-Note Nametags on Boxes!
Forget complicated memory talk—think of a **variable** as a **sticky note** stuck onto a box holding a value!

```text
   ┌──────────┐            ┌───────────────┐
   │  score   │ ─────────▶ │      95       │   (A box holding the number 95)
   └──────────┘            └───────────────┘
```

- **Rename / Swap in 1 second:** `a, b = b, a` swaps two sticky notes cleanly!
- **Rules for sticky-note names:** Use lowercase words with underscores (`player_score = 100`). Never start with a number (`1player` breaks!) and never use a Python Keyword (`if`, `for`, `class`).
- **Scope (`LEGB`):** A sticky note written *inside* a function stays private inside that room (`Local`); one written at the top of the file can be seen anywhere (`Global`).
