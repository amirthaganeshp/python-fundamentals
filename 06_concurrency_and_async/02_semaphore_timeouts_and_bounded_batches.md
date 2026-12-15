# 06.2 · `asyncio.Semaphore`, Lazy Coroutine Factories & Timeouts

## What It Means & Why We Need It
Running raw `asyncio.gather(*(fetch(u) for u in 10_000_urls))` fires **10,000 simultaneous connections**, immediately getting rate-limited (`HTTP 429`) or crashing local sockets. Wrapping tasks with **`asyncio.Semaphore(max_concurrency)`** acts like a tollbooth allowing only `K` workers in flight at once, while **`asyncio.wait_for(..., timeout=timeout_s)`** prevents one stalled server from hanging forever!

---

## 1. Visual Bounded Execution (`max_concurrency = 3`, `N = 8` tasks)

```text
Time ──▶   Wave 1          Wave 2          Wave 3
Lane 1: [ Task 0 ]      [ Task 3 ]      [ Task 6 ]
Lane 2: [ Task 1 ]      [ Task 4 ]      [ Task 7 ]
Lane 3: [ Task 2 ]      [ Task 5 ]      (idle)
         ▲ Only 3 permits held inside `async with sem:` at any instant!
```

### Why [`gather_with_limit`](workers.py#L25) Takes `Callable[[], Awaitable[R]]` Factories
Passing an already-created coroutine allocates unawaited objects upfront and emits `RuntimeWarning: coroutine was never awaited` if an earlier task cancels or raises! Taking **factories** (`lambda u=u: fetch(u)`) defers coroutine creation until inside `_run_one` right after acquiring the semaphore:

```python
import asyncio
from workers import gather_with_limit

async def demo() -> list[int]:
    factories = [lambda i=i: asyncio.sleep(0.01, result=i * 2) for i in range(6)]
    return await gather_with_limit(factories, max_concurrency=2, timeout_s=1.0)
```
