# 3.1 · OOP Concepts: Cookie Cutters (`Class`) & The 4 Pillars

- **Class = Cookie Cutter (Blueprint):** Describes what properties and abilities something has (`flavor`, `bake()`).
- **Object = Real Baked Cookie:** Created from the blueprint (`cookie1 = Cookie("Chocolate")`, `cookie2 = Cookie("Vanilla")`).

```mermaid
flowchart LR
  CLS["CookieCutter (Class Blueprint)\ndef __init__(self, flavor)"] --> OBJ1["Object #1: Chocolate Cookie"]
  CLS --> OBJ2["Object #2: Vanilla Cookie"]
```

---

## The 4 Pillars of OOP (In Plain English!)

| Pillar | Everyday Picture | What It Means in Python |
|---|---|---|
| **1. Encapsulation** | 🔒 **Locked piggy bank / wallet** | Keep sensitive data (`_balance`) safe inside the object so outside code changes it only via trusted methods (`deposit(amount)`). |
| **2. Inheritance** | 🧬 **Parent → Child traits** | `ElectricCar(Car)` inherits `.drive()` from `Car` automatically, and adds `.charge_battery()`! (*Single*, *Multilevel*, *Multiple* inheritance). |
| **3. Polymorphism** | 🎮 **One `Play ▶` button, many instruments** | Both `Dog.speak()` (`"Woof!"`) and `Cat.speak()` (`"Meow!"`) respond cleanly to `pet.speak()` in their own way. |
| **4. Abstraction** | 🚗 **Car steering wheel** | You press the gas pedal without needing to know how spark plugs work (`abc.ABC` hides internal mess behind clean interfaces). |

### Method Types Inside a Class
- **Instance Method (`def bark(self):`)** — acts on *one specific* dog (`self`).
- **Class Method (`@classmethod def from_str(cls, s):`)** — alternative recipe to build the class (`cls`).
- **Static Method (`@staticmethod def is_valid(x):`)** — helper utility tucked neatly inside the class.
