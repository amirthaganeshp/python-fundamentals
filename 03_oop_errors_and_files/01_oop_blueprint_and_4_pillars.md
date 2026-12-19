# 3.1 · OOP Complete Guide: Building Blocks, State, Methods & 4 Pillars

---

## 1. Core Building Blocks
- **Function (`def`):** Standalone reusable block of code that runs an action and typically forgets its data once finished (`def format_currency(amount):`).
- **Class (`class`):** Blueprint or template bundling **data (attributes)** and **behavior (methods)** together (*Cookie Cutter*).
- **Object (Instance):** A specific working copy built from a class blueprint (*if `Car` is the class, `my_toyota` is the object*).
- **Instantiation:** The act of creating a new object from a class (`drill = Product("Cordless Drill", 100)`).

## 2. Data & State (`Attributes`, `self`, `cls`)
- **Attribute:** Variable belonging to a class or object storing its state/data:
  - **Instance Attribute:** Unique data owned by *one specific object* (`self.price = 100`).
  - **Class Attribute:** Shared data across *every object* of that class (`tax_rate = 0.08`).
- **`self`:** Reference to the **current object instance**, passed as the first parameter to instance methods so an object reads/updates its own attributes.
- **`cls`:** Reference to the **class itself**, passed as the first parameter to `@classmethod`.

## 3. Behavior (`Methods` & `Dunder` Methods)
- **Method:** Any function defined inside a class.
- **Instance Method (`def get_total(self):`):** Uses `self` to read or modify one specific object's attributes.
- **Class Method (`@classmethod def set_tax_rate(cls, new_rate):`):** Uses `cls` to read or modify class-wide shared data.
- **Static Method (`@staticmethod def is_valid_price(price):`):** Helper grouped cleanly inside the class (`no self`, `no cls`).
- **Dunder (Magic) Method (`__init__`, `__str__`):** Built-in double-underscore methods letting objects plug into Python syntax (`__init__` initializes new objects; `__str__` controls `print(obj)`).

## 4. Key OOP Concepts (4 Pillars)
- **Encapsulation:** Bundling data (attributes) and the methods operating on it inside a single class unit.
- **Inheritance:** Creating a child class (`DigitalProduct(Product)`) that automatically gets the parent's attributes and methods via `super().__init__(...)`.
- **Polymorphism:** Allowing different classes to share the same method name (`.get_total()`, `.speak()`) with each implementing its own behavior.
- **Abstraction (`abc.ABC`):** Hiding messy internal steps behind clean required method contracts.

---

## Complete All-in-One Example (`Product` & `DigitalProduct`)

```python
# 1. FUNCTION: Standalone reusable block of code (not tied to any class)
def format_currency(amount: float) -> str:
    return f"${amount:,.2f}"


# 2. CLASS: Blueprint bundling data + behavior together (Encapsulation)
class Product:
    # 3. CLASS ATTRIBUTE: Shared across all instances of Product
    tax_rate = 0.08

    # 4. DUNDER METHOD (__init__): Runs automatically during instantiation
    def __init__(self, name: str, price: float) -> None:
        # 5. INSTANCE ATTRIBUTES: Unique data stored on 'self'
        self.name = name
        self.price = price

    # 6. INSTANCE METHOD: Uses 'self' to compute this object's total
    def get_total(self) -> float:
        return self.price * (1 + self.tax_rate)

    # 7. CLASS METHOD: Uses 'cls' to update data shared by all Products
    @classmethod
    def set_tax_rate(cls, new_rate: float) -> None:
        cls.tax_rate = new_rate

    # 8. STATIC METHOD: Utility helper grouped inside class (no self/cls)
    @staticmethod
    def is_valid_price(price: float) -> bool:
        return price > 0

    # 9. DUNDER METHOD (__str__): Controls what print(object) displays
    def __str__(self) -> str:
        return f"{self.name}: {format_currency(self.get_total())}"


# 10. INHERITANCE: Child inherits attributes & methods from Product (Parent)
class DigitalProduct(Product):
    def __init__(self, name: str, price: float, file_size_mb: int) -> None:
        super().__init__(name, price)   # Calls Parent's __init__
        self.file_size_mb = file_size_mb

    # 11. POLYMORPHISM: Overrides Parent's get_total() with tax-free digital logic
    def get_total(self) -> float:
        return self.price


# --- USING THE CODE ---
# 12. INSTANTIATION: Creating independent Objects (Instances)
drill = Product("Cordless Drill", 100)
ebook = DigitalProduct("Python Guide", 25, 15)

Product.set_tax_rate(0.06)          # Updates tax for all Products -> 6%
print(Product.is_valid_price(100))  # Output: True
print(drill)                        # Output: Cordless Drill: $106.00
print(ebook)                        # Output: Python Guide: $25.00
```
