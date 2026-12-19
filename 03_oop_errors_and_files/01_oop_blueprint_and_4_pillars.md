# 3.1 · OOP Concepts: Cookie Cutters (`Class`) & The 4 Pillars

- **Class = Cookie Cutter (Blueprint)** defining traits and actions.
- **Object = Real Baked Cookie** stamped from the Class (`c1 = Cookie("Choco")`).

---

## Full Working Examples of All 4 Pillars + Method Types

### 1. Class, Object & Encapsulation (Locked Piggy Bank)
```python
class PiggyBank:
    def __init__(self, owner: str, balance: int = 0) -> None:
        self.owner = owner
        self._balance = balance     # Underscore = keep private inside!

    def deposit(self, amount: int) -> None:
        if amount > 0:
            self._balance += amount

    def check_balance(self) -> int:
        return self._balance

bank = PiggyBank("Maya", 20)
bank.deposit(15)
print(bank.check_balance())         # Output: 35
```

### 2. Inheritance (Parent → Child Traits: Single, Multilevel & Multiple)
```python
class Vehicle:
    def move(self) -> str:
        return "Rolling forward!"

class ElectricCar(Vehicle):         # Inherits move() from Vehicle automatically!
    def charge(self) -> str:
        return "Battery at 100%!"

ev = ElectricCar()
print(ev.move(), "|", ev.charge())  # Output: Rolling forward! | Battery at 100%!
```

### 3. Polymorphism (One Button, Different Behaviors)
```python
class Dog:
    def speak(self) -> str: return "Woof!"

class Cat:
    def speak(self) -> str: return "Meow!"

for pet in [Dog(), Cat()]:
    print(pet.speak())              # Output: Woof! then Meow!
```

### 4. Abstraction (`abc.ABC` Hiding Complexity Behind Rules) + Method Types
```python
from abc import ABC, abstractmethod

class Shape(ABC):
    @abstractmethod
    def area(self) -> float: ...    # Every Shape MUST implement area()!

class Square(Shape):
    def __init__(self, side: float) -> None:
        self.side = side

    def area(self) -> float:        # Instance method (uses self)
        return self.side * self.side

    @classmethod
    def unit(cls) -> "Square":      # Class method (factory using cls)
        return cls(1.0)

    @staticmethod
    def is_valid_side(s: float) -> bool:  # Static helper
        return s > 0

print(Square(4).area(), Square.unit().area(), Square.is_valid_side(4))
# Output: 16.0 1.0 True
```
