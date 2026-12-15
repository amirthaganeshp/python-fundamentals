# 06 · Concurrency & Asyncio (`ThreadPoolExecutor` + Bounded `Semaphore`)

Concurrency prevents slow network/API waits from serializing pipelines while **bounding concurrency** stops scripts from crashing downstream servers or exhausting file descriptors.

## Segmented Guides
1. **[01_threads_vs_processes_vs_asyncio.md](01_threads_vs_processes_vs_asyncio.md)** — The GIL mental model: **I/O-bound (`threads`/`asyncio`)** vs **CPU-bound (`ProcessPoolExecutor`)**.
2. **[02_semaphore_timeouts_and_bounded_batches.md](02_semaphore_timeouts_and_bounded_batches.md)** — `asyncio.Semaphore` wave execution, lazy coroutine factories, and `asyncio.wait_for` timeout guards.

## Implementation & Tests
- Code: [workers.py](workers.py)
- Tests: [test_workers.py](test_workers.py) → `uv run pytest 06_concurrency_and_async -v`
