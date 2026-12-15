# 02 · Object-Oriented Design, `@dataclass(slots=True)`, `Protocol` & Composition

Clean Python OOP favors **small immutable value objects (`dataclass`)**, **structural interfaces (`Protocol`)**, and **composition over deep inheritance**.

## Segmented Guides
1. **[01_classes_dataclasses_and_slots.md](01_classes_dataclasses_and_slots.md)** — How `@dataclass(frozen=True, slots=True)` cuts per-object RAM by ~60%+, enables hashing, and enforces invariants in `__post_init__`.
2. **[02_protocol_abc_and_composition.md](02_protocol_abc_and_composition.md)** — Duck typing (`Protocol`) vs explicit inheritance (`ABC`), plus pluggable composition (`Transcript` + `Evaluator`).

## Implementation & Tests
- Code: [models.py](models.py)
- Tests: [test_models.py](test_models.py) → `uv run pytest 02_oop_and_dataclasses -v`
