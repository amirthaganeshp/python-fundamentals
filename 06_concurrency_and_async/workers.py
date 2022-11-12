"""Bounded ThreadPoolExecutor and asyncio concurrency helpers."""

from __future__ import annotations

import asyncio
from collections.abc import Awaitable, Callable, Iterable
from concurrent.futures import ThreadPoolExecutor
from typing import TypeVar

T = TypeVar("T")
R = TypeVar("R")


def map_in_threads(fn: Callable[[T], R], items: Iterable[T], max_workers: int = 4) -> list[R]:
    """Apply fn over items with bounded threads, preserving input order."""
    if max_workers < 1:
        raise ValueError("max_workers must be >= 1")
    materialized = list(items)
    if not materialized:
        return []
    with ThreadPoolExecutor(max_workers=max_workers) as pool:
        return list(pool.map(fn, materialized))


async def gather_with_limit(
    coro_factories: Iterable[Callable[[], Awaitable[R]]],
    max_concurrency: int,
    timeout_s: float | None = None,
) -> list[R]:
    """Run async factories with a Semaphore limit and optional per-task timeout."""
    if max_concurrency < 1:
        raise ValueError("max_concurrency must be >= 1")
    sem = asyncio.Semaphore(max_concurrency)

    async def _run_one(factory: Callable[[], Awaitable[R]]) -> R:
        async with sem:
            coro = factory()
            if timeout_s is None:
                return await coro
            return await asyncio.wait_for(coro, timeout=timeout_s)

    tasks = [asyncio.create_task(_run_one(factory)) for factory in coro_factories]
    return list(await asyncio.gather(*tasks))
