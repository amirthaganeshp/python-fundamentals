"""Iterators, lazy generators, context managers, and decorators."""

from __future__ import annotations

from collections.abc import Callable, Iterable, Iterator
from contextlib import contextmanager
from functools import lru_cache, wraps
from itertools import islice
from time import perf_counter
from typing import TypeVar

T = TypeVar("T")
R = TypeVar("R")


def chunked(iterable: Iterable[T], size: int) -> Iterator[tuple[T, ...]]:
    """Lazily yield fixed-size tuples (last chunk may be shorter)."""
    if size <= 0:
        raise ValueError("chunk size must be positive")
    it = iter(iterable)
    while batch := tuple(islice(it, size)):
        yield batch


class CountRange:
    """Custom stateful iterator producing [start, stop) by step."""

    def __init__(self, start: int, stop: int, step: int = 1) -> None:
        if step == 0:
            raise ValueError("step cannot be zero")
        self._current = start
        self._stop = stop
        self._step = step

    def __iter__(self) -> CountRange:
        return self

    def __next__(self) -> int:
        if (self._step > 0 and self._current >= self._stop) or (
            self._step < 0 and self._current <= self._stop
        ):
            raise StopIteration
        val = self._current
        self._current += self._step
        return val


def retry(
    max_attempts: int, exceptions: tuple[type[BaseException], ...] = (Exception,)
) -> Callable[[Callable[..., R]], Callable[..., R]]:
    """Decorator that retries a callable up to max_attempts on matched exceptions."""
    if max_attempts < 1:
        raise ValueError("max_attempts must be >= 1")

    def decorator(func: Callable[..., R]) -> Callable[..., R]:
        @wraps(func)
        def wrapper(*args: object, **kwargs: object) -> R:
            last_err: BaseException | None = None
            for _ in range(max_attempts):
                try:
                    return func(*args, **kwargs)
                except exceptions as exc:
                    last_err = exc
            assert last_err is not None
            raise last_err

        return wrapper

    return decorator


@contextmanager
def measure_elapsed(sink: dict[str, float], key: str = "elapsed_s") -> Iterator[None]:
    """Context manager recording elapsed wall-clock seconds into sink[key]."""
    start = perf_counter()
    try:
        yield
    finally:
        sink[key] = perf_counter() - start


@lru_cache(maxsize=256)
def fibonacci(n: int) -> int:
    """Memoized Fibonacci number for n >= 0."""
    if n < 0:
        raise ValueError("n must be non-negative")
    if n < 2:
        return n
    return fibonacci(n - 1) + fibonacci(n - 2)
