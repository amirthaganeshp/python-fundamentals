import pytest
from functional_tools import CountRange, chunked, fibonacci, measure_elapsed, retry


def test_chunked_lazy_generation():
    gen = chunked(range(7), 3)
    assert next(gen) == (0, 1, 2)
    assert list(gen) == [(3, 4, 5), (6,)]
    with pytest.raises(ValueError):
        list(chunked(range(3), 0))


def test_count_range_forward_and_backward():
    assert list(CountRange(0, 6, 2)) == [0, 2, 4]
    assert list(CountRange(5, 0, -2)) == [5, 3, 1]
    with pytest.raises(ValueError):
        CountRange(0, 5, 0)


def test_retry_succeeds_after_transient_failures():
    attempts = {"n": 0}

    @retry(max_attempts=3, exceptions=(RuntimeError,))
    def flaky() -> str:
        attempts["n"] += 1
        if attempts["n"] < 3:
            raise RuntimeError("transient")
        return "ok"

    assert flaky() == "ok"
    assert attempts["n"] == 3
    assert flaky.__name__ == "flaky"


def test_retry_exhausted_raises():
    @retry(max_attempts=2, exceptions=(ValueError,))
    def always_fails() -> None:
        raise ValueError("bad input")

    with pytest.raises(ValueError, match="bad input"):
        always_fails()


def test_measure_elapsed_and_fibonacci():
    timings: dict[str, float] = {}
    with measure_elapsed(timings):
        val = fibonacci(30)
    assert val == 832040
    assert timings["elapsed_s"] >= 0.0
