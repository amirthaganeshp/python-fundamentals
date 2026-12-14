# Python Fundamentals

Structured, standard-library-first Python modules and `pytest` suites covering core engineering patterns used across data pipelines, APIs, and ML tooling.

**Live Interactive Visual Lab:** https://amirthaganeshp.github.io/python-fundamentals/

## Modules

| Module | Topics Covered | Code | Tests |
|---|---|---|---|
| `00_python_basics` | Python anatomy, types, loops, functions, `demo_data/` walkthrough, script template | [README.md](00_python_basics/README.md), [demo_walkthrough.py](00_python_basics/demo_walkthrough.py), [script_template.py](00_python_basics/script_template.py) | [test_basics.py](00_python_basics/test_basics.py) |
| `01_data_structures` | `Counter`, `defaultdict`, `deque`, order-preserving dedup, `bisect` | [structures.py](01_data_structures/structures.py) | [test_structures.py](01_data_structures/test_structures.py) |
| `02_oop_and_dataclasses` | Frozen `dataclass(slots=True)`, `Protocol`, `ABC`, composition | [models.py](02_oop_and_dataclasses/models.py) | [test_models.py](02_oop_and_dataclasses/test_models.py) |
| `03_iterators_generators_decorators` | Lazy generators, custom iterators, `@retry`, context managers, `lru_cache` | [functional_tools.py](03_iterators_generators_decorators/functional_tools.py) | [test_functional_tools.py](03_iterators_generators_decorators/test_functional_tools.py) |
| `04_typing_and_error_handling` | `Generic[T]` `Result`, `TypedDict`, `Literal`, custom error hierarchy | [validation.py](04_typing_and_error_handling/validation.py) | [test_validation.py](04_typing_and_error_handling/test_validation.py) |
| `05_files_json_csv_cli` | `pathlib` CSV-to-JSON ETL, atomic file writes, `argparse` CLI | [etl_cli.py](05_files_json_csv_cli/etl_cli.py) | [test_etl_cli.py](05_files_json_csv_cli/test_etl_cli.py) |
| `06_concurrency_and_async` | `ThreadPoolExecutor` batching, `asyncio` semaphore & timeouts | [workers.py](06_concurrency_and_async/workers.py) | [test_workers.py](06_concurrency_and_async/test_workers.py) |
| `07_algorithms_and_testing` | Kahn's topological sort, interval merging, binary search bounds | [algorithms.py](07_algorithms_and_testing/algorithms.py) | [test_algorithms.py](07_algorithms_and_testing/test_algorithms.py) |

## Quickstart

```bash
uv sync
uv run pytest -v
uv run ruff check .
```
