# 02.2 · `Protocol` Duck Typing, `ABC` & Composition (`models.py`)

## What It Means & Why We Need It
Deep inheritance chains (`User → Employee → Manager → EngManager`) become brittle when requirements cross boundaries. Modern Python combines:
- **`Protocol` (Structural Subtyping):** *"If it has `.credits` and `.grade_points`, accept it—no inheritance required!"*
- **`ABC` (Nominal Abstract Base Class):** Shared contract subclasses explicitly inherit from (`@abstractmethod`).
- **Composition:** Inject behavior (`Transcript.evaluator`) instead of baking formulas into `Transcript` itself.

---

## 1. Visual Relationship Diagram

```mermaid
classDiagram
  class Scorable {
    <<Protocol>>
    +int credits
    +float grade_points
  }
  class CourseGrade {
    +str code
    +int credits
    +float grade_points
  }
  class Evaluator {
    <<ABC>>
    +score(items: Sequence~Scorable~) float*
  }
  class WeightedGpaEvaluator {
    +score(items) float
  }
  class Transcript {
    +str student_id
    +list~CourseGrade~ courses
    +Evaluator evaluator
    +gpa() float
  }
  Evaluator <|-- WeightedGpaEvaluator
  Transcript o-- CourseGrade : holds
  Transcript o-- Evaluator : delegates scoring to
  CourseGrade ..|> Scorable : structurally matches
```

---

## 2. Protocol vs ABC Comparison + Example ([`models.py`](models.py))

| Feature | `typing.Protocol` | `abc.ABC` |
|---|---|---|
| Coupling | Zero runtime coupling (duck typing checked by `mypy`/`pyright`) | Explicit inheritance (`class MyEval(Evaluator):`) |
| Third-party classes | Works with classes you don't own! | Requires modifying/wrapping subclass |
| Runtime enforcement | Optional (`@runtime_checkable`) | Blocks instantiation immediately if abstract method is missing |

```python
from models import CourseGrade, Transcript, WeightedGpaEvaluator

t = Transcript(student_id="gt-01", evaluator=WeightedGpaEvaluator())
t.add_course(CourseGrade("CSE6242", credits=3, grade_points=4.0))
t.add_course(CourseGrade("ISYE6501", credits=3, grade_points=3.0))
print(t.gpa())  # 3.5 (weighted cleanly via pluggable evaluator!)
```
