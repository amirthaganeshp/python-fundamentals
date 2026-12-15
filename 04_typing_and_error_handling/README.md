# 04 · Static Typing Idioms (`TypedDict`, `Literal`, `Generic`) & Structured Error Handling

Catch malformed data at **system boundaries** before bad fields silently poison downstream calculations.

## Segmented Guides
1. **[01_type_hints_typeddict_literal_generics.md](01_type_hints_typeddict_literal_generics.md)** — `TypedDict`, `Literal`, `Generic[T, E]`, union narrowing (`T | None`), and the `isinstance(True, int)` gotcha.
2. **[02_exceptions_vs_result_pattern.md](02_exceptions_vs_result_pattern.md)** — Custom domain exception hierarchies (`ValidationError → SchemaError`) vs explicit `Result[T, E]` error containers.

## Implementation & Tests
- Code: [validation.py](validation.py)
- Tests: [test_validation.py](test_validation.py) → `uv run pytest 04_typing_and_error_handling -v`
