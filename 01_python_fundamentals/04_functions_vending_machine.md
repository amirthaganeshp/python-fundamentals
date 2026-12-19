# 1.4 · Functions: Your Reusable Snack Vending Machine

Think of a **function** as a **juice/vending machine**:
1. Drop **Ingredients (`parameters`)** into the top slot.
2. Machine runs its hidden steps.
3. Out pops the **Result (`return`)** at the bottom!

```mermaid
flowchart LR
  IN["Inputs (Arguments)\nfruit='🍓', cups=2"] --> FN["def make_juice(fruit, cups=1):"]
  FN --> OUT["return '🍓🍓 Juice Ready!'"]
```

---

## All 7 Function Types in Python

| Function Type | Everyday Picture | Clean Example |
|---|---|---|
| **1. Built-in** | Free tools already inside Python | `len([1, 2, 3])` → `3`, `sum([2, 4])` → `6` |
| **2. User-Defined (`def`)** | Custom recipe you write once & reuse | `def greet(name="Friend"): return f"Hi {name}!"` |
| **3. Flexible Args (`*args`, `**kwargs`)** | Machine accepting *any* number of toppings | `def pizza(size, *toppings, **notes):` (`*toppings` = tuple, `**notes` = dict) |
| **4. Anonymous (`lambda`)** | Mini 1-line pocket calculator with no name | `double = lambda x: x * 2` |
| **5. Recursive** | Russian nesting dolls calling a smaller copy of itself | `def countdown(n): if n > 0: countdown(n - 1)` |
| **6. Generator (`yield`)** | Dispenser handing out 1 cup at a time (saves RAM!) | `def count_up(n): for i in range(n): yield i` |
| **7. Decorator (`@timer`)** | Gift-wrapping a function to add extra magic around it | `@timer` wraps `run_job()` without editing `run_job` |
