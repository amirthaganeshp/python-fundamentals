# Python Fundamentals — Visual Curriculum & Complete Ecosystem Guide

Structured, visually explained Python curriculum matching the 3-part progression (**Part I: Python Fundamentals**, **Part II: Data Structures**, **Part III: OOP, Files, Errors, Databases, Packages, DSA Libraries & GUI**), paired with standard-library implementations and `pytest` suites.

**Live Interactive Visual Lab:** https://amirthaganeshp.github.io/python-fundamentals/

---

## Segmented Curriculum (Visual Markdown Guides + Code & Tests)

| Module | Topic Guides (`.md`) | Code & Tests |
|---|---|---|
| [`00_python_basics/`](00_python_basics/README.md) | [01 Intro, I/O, Variables, 7 Operator Types, Keywords & Data Types](00_python_basics/01_fundamentals_io_vars_operators_keywords_types.md) · [02 Conditionals, Loops & 7 Function Types](00_python_basics/02_conditionals_loops_and_function_types.md) | [demo_walkthrough.py](00_python_basics/demo_walkthrough.py), [script_template.py](00_python_basics/script_template.py), [test_basics.py](00_python_basics/test_basics.py) |
| [`01_data_structures/`](01_data_structures/README.md) | [01 Lists/Dicts/Sets](01_data_structures/01_lists_dicts_sets_and_comprehensions.md) · [02 Deque & Bisect](01_data_structures/02_deque_bisect_and_sliding_windows.md) · [03 Strings, Tuples, Arrays Matrix](01_data_structures/03_strings_tuples_arrays_and_collections_matrix.md) | [structures.py](01_data_structures/structures.py), [test_structures.py](01_data_structures/test_structures.py) |
| [`02_oop_and_dataclasses/`](02_oop_and_dataclasses/README.md) | [01 Dataclasses & `slots=True`](02_oop_and_dataclasses/01_classes_dataclasses_and_slots.md) · [02 `Protocol` vs `ABC`](02_oop_and_dataclasses/02_protocol_abc_and_composition.md) | [models.py](02_oop_and_dataclasses/models.py), [test_models.py](02_oop_and_dataclasses/test_models.py) |
| [`03_iterators_generators_decorators/`](03_iterators_generators_decorators/README.md) | [01 Iterators & `yield` RAM](03_iterators_generators_decorators/01_iterators_and_lazy_generators.md) · [02 `@retry`, `contextlib` & Cache](03_iterators_generators_decorators/02_decorators_context_managers_and_caching.md) | [functional_tools.py](03_iterators_generators_decorators/functional_tools.py), [test_functional_tools.py](03_iterators_generators_decorators/test_functional_tools.py) |
| [`04_typing_and_error_handling/`](04_typing_and_error_handling/README.md) | [01 `TypedDict`, `Literal`, `Generic`](04_typing_and_error_handling/01_type_hints_typeddict_literal_generics.md) · [02 Exceptions vs `Result`](04_typing_and_error_handling/02_exceptions_vs_result_pattern.md) | [validation.py](04_typing_and_error_handling/validation.py), [test_validation.py](04_typing_and_error_handling/test_validation.py) |
| [`05_files_json_csv_cli/`](05_files_json_csv_cli/README.md) | [01 `pathlib` & Atomic Writes](05_files_json_csv_cli/01_pathlib_csv_json_and_atomic_writes.md) · [02 Testable `argparse`](05_files_json_csv_cli/02_argparse_cli_and_exit_codes.md) | [etl_cli.py](05_files_json_csv_cli/etl_cli.py), [test_etl_cli.py](05_files_json_csv_cli/test_etl_cli.py) |
| [`06_concurrency_and_async/`](06_concurrency_and_async/README.md) | [01 GIL: Threads vs Processes vs Async](06_concurrency_and_async/01_threads_vs_processes_vs_asyncio.md) · [02 `Semaphore` Waves](06_concurrency_and_async/02_semaphore_timeouts_and_bounded_batches.md) | [workers.py](06_concurrency_and_async/workers.py), [test_workers.py](06_concurrency_and_async/test_workers.py) |
| [`07_algorithms_and_testing/`](07_algorithms_and_testing/README.md) | [01 Topo Sort, Intervals & Binary Search](07_algorithms_and_testing/01_topological_sort_intervals_and_binary_search.md) · [02 `pytest` Patterns](07_algorithms_and_testing/02_pytest_fixtures_parametrize_and_mocking.md) | [algorithms.py](07_algorithms_and_testing/algorithms.py), [test_algorithms.py](07_algorithms_and_testing/test_algorithms.py) |
| [`08_databases_packages_and_gui/`](08_databases_packages_and_gui/README.md) | [01 `sqlite3`, MongoDB & MySQL](08_databases_packages_and_gui/01_databases_sqlite_mongodb_mysql.md) · [02 Packages, Modules, DSA Libs & GUI](08_databases_packages_and_gui/02_packages_modules_dsa_libs_and_gui.md) | Database, packaging, DSA stdlib & GUI patterns |

---

## Quickstart

```bash
uv sync
uv run pytest -v
uv run ruff check .
```
