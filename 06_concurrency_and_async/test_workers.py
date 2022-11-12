import asyncio

import pytest
from workers import gather_with_limit, map_in_threads


def test_map_in_threads_preserves_order():
    assert map_in_threads(lambda x: x * x, [3, 1, 4, 2], max_workers=2) == [9, 1, 16, 4]
    assert map_in_threads(lambda x: x, [], max_workers=2) == []
    with pytest.raises(ValueError):
        map_in_threads(lambda x: x, [1], max_workers=0)


def test_gather_with_limit_bounds_concurrency():
    active = 0
    peak = 0

    async def run() -> list[int]:
        def make_job(val: int):
            async def _job() -> int:
                nonlocal active, peak
                active += 1
                peak = max(peak, active)
                await asyncio.sleep(0.01)
                active -= 1
                return val * 10

            return _job

        return await gather_with_limit([make_job(i) for i in range(6)], max_concurrency=2)

    results = asyncio.run(run())
    assert results == [0, 10, 20, 30, 40, 50]
    assert peak <= 2


def test_gather_with_limit_timeout():
    async def slow_job() -> str:
        await asyncio.sleep(0.2)
        return "done"

    with pytest.raises(asyncio.TimeoutError):
        asyncio.run(gather_with_limit([slow_job], max_concurrency=1, timeout_s=0.01))
