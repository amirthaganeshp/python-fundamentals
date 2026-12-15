# 06.1 · Choosing Between `ThreadPoolExecutor`, `ProcessPoolExecutor` & `asyncio`

## What It Means & Why We Need It
In standard CPython, the **Global Interpreter Lock (GIL)** allows only **one thread** to execute Python bytecode at a time—**UNLESS** a thread is waiting on network sockets, database queries, or disk I/O (where the GIL is released!). Choosing threads for heavy math wastes overhead; choosing processes for 500 HTTP calls wastes RAM!

---

## 1. Visual Decision Map

```mermaid
flowchart TD
  Task{"What slows down your task?"}
  Task -- "Waiting on Network / Disk / APIs (I/O-Bound)" --> Scale{"10-50 blocking calls OR 1,000+ async calls?"}
  Scale -- "Blocking sync libs (requests/boto3)" --> Threads["ThreadPoolExecutor (map_in_threads)"]
  Scale -- "Async libs (httpx/aiohttp)" --> Async["asyncio + Semaphore (gather_with_limit)"]
  Task -- "Heavy Math / Hashing / Parsing (CPU-Bound)" --> Proc["ProcessPoolExecutor (bypasses GIL across CPU cores)"]
```

| Model | Concurrency Style | Ideal Workload | Why [`workers.py`](workers.py) Uses It |
|---|---|---|---|
| **`ThreadPoolExecutor`** | OS Threads (shared RAM) | Blocking network / disk SDK calls (`max_workers=4..16`) | `map_in_threads()` preserves input order safely via `pool.map` |
| **`asyncio`** | Single-thread cooperative event loop | Thousands of lightweight network awaits | Lowest RAM overhead; switches tasks cleanly at every `await` |
| **`ProcessPoolExecutor`** | Separate OS Processes | CPU-heavy number crunching in pure Python | Each process has its own Python interpreter & GIL |
