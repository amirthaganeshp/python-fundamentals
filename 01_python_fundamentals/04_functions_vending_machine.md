# 1.4 · Functions: Your Reusable Snack Vending Machine (All 7 Types With Examples!)

Think of a **function** as a **vending machine**:
1. Drop **Inputs (`parameters`)** in the top slot.
2. Inside steps run cleanly.
3. Out pops the **Result (`return`)** at the bottom!

---

## Every Function Type Explained With Full Working Examples

### 1. Built-In Functions (Already inside Python!)
```python
nums = [4, 1, 9, 2]
print(len(nums))     # Output: 4
print(sum(nums))     # Output: 16
print(sorted(nums))  # Output: [1, 2, 4, 9]
```

### 2. User-Defined Functions (`def` + Default Values)
```python
def make_juice(fruit: str, cups: int = 1) -> str:
    """Blend fruit into juice cups."""
    return f"{cups}x {fruit} Juice Ready!"

print(make_juice("🍓"))            # Output: 1x 🍓 Juice Ready!
print(make_juice("🥭", cups=3))    # Output: 3x 🥭 Juice Ready!
```

### 3. Flexible Arguments (`*args` and `**kwargs`)
- **`*args`** collects *any* extra positional arguments into a **tuple**.
- **`**kwargs`** collects *any* extra `key=value` arguments into a **dictionary**.
```python
def make_pizza(size: str, *toppings: str, **notes: str) -> str:
    return f"{size} pizza with {toppings} | notes={notes}"

print(make_pizza("Large", "Corn", "Olives", crust="Thin", extra="Cheese"))
# Output: Large pizza with ('Corn', 'Olives') | notes={'crust': 'Thin', 'extra': 'Cheese'}
```

### 4. Anonymous Functions (`lambda` 1-Line Pocket Calculator)
Use `lambda` when you need a quick throwaway helper inside `sorted()` or `map()`:
```python
double = lambda x: x * 2
print(double(6))  # Output: 12

players = [("Maya", 85), ("Leo", 98), ("Ada", 91)]
print(sorted(players, key=lambda p: p[1], reverse=True))
# Output: [('Leo', 98), ('Ada', 91), ('Maya', 85)]
```

### 5. Recursive Functions (Russian Nesting Dolls)
A function that calls a smaller copy of itself until hitting a **base case** stop rule:
```python
def countdown(n: int) -> list[int]:
    if n <= 0:                     # Base case (stops recursion!)
        return []
    return [n] + countdown(n - 1)  # Smaller sub-problem

print(countdown(3))  # Output: [3, 2, 1]
```

### 6. Generator Functions (`yield` One Cup at a Time!)
Instead of building a huge 10-million-item list in RAM, **`yield`** hands out **one item per step**:
```python
def pour_cups(limit: int):
    for i in range(1, limit + 1):
        yield f"Cup #{i}"

dispenser = pour_cups(3)
print(next(dispenser))      # Output: Cup #1
print(list(dispenser))      # Output: ['Cup #2', 'Cup #3']
```

### 7. Decorators (`@gift_wrap` Adding Extra Magic)
A decorator wraps a function to add timing, logging, or retries without modifying the original function!
```python
def shout_wrapper(fn):
    def inner(name: str) -> str:
        result = fn(name)
        return result.upper() + "!!!"
    return inner

@shout_wrapper
def greet(name: str) -> str:
    return f"hello {name}"

print(greet("maya"))  # Output: HELLO MAYA!!!
```

### 8. Comprehensions (1-Line List, Dictionary & Set Builders)
Instead of writing an empty `[]`/`{}` and `.append()` loop, comprehensions build collections cleanly in 1 expression:
```python
nums = [1, 2, 3, 4]
doubled = [n * 2 for n in nums if n > 1]           # List: [4, 6, 8]
squares = {n: n * n for n in nums}                 # Dict: {1: 1, 2: 4, 3: 9, 4: 16}
unique_mod = {n % 2 for n in nums}                 # Set: {0, 1}
```
