"""Static typing idioms, Result container, and structured validation errors."""

from __future__ import annotations

from dataclasses import dataclass
from typing import Generic, Literal, TypedDict, TypeVar

T = TypeVar("T")
E = TypeVar("E")

JobStatus = Literal["pending", "running", "succeeded", "failed"]


class RawJobRecord(TypedDict):
    """Unvalidated job dictionary parsed from JSON or CSV."""

    job_id: str
    duration_ms: int
    status: str


class ValidationError(Exception):
    """Base error for domain validation failures."""


class SchemaError(ValidationError):
    """Raised when required fields are missing or malformed."""


@dataclass(frozen=True, slots=True)
class JobMetric:
    """Validated job execution metric."""

    job_id: str
    duration_ms: int
    status: JobStatus


@dataclass(frozen=True, slots=True)
class Result(Generic[T, E]):
    """Explicit success/failure container avoiding silent None returns."""

    value: T | None = None
    error: E | None = None

    @property
    def is_ok(self) -> bool:
        return self.error is None

    @classmethod
    def ok(cls, value: T) -> Result[T, E]:
        return cls(value=value, error=None)

    @classmethod
    def err(cls, error: E) -> Result[T, E]:
        return cls(value=None, error=error)


_VALID_STATUSES: set[str] = {"pending", "running", "succeeded", "failed"}


def parse_job_record(raw: dict[str, object]) -> Result[JobMetric, ValidationError]:
    """Validate an untyped mapping into a JobMetric wrapped in Result."""
    job_id = raw.get("job_id")
    duration = raw.get("duration_ms")
    status = raw.get("status")

    if not isinstance(job_id, str) or not job_id.strip():
        return Result.err(SchemaError("job_id must be a non-empty string"))
    if isinstance(duration, bool) or not isinstance(duration, int) or duration < 0:
        return Result.err(ValidationError("duration_ms must be a non-negative integer"))
    if not isinstance(status, str) or status not in _VALID_STATUSES:
        return Result.err(ValidationError(f"unsupported status: {status!r}"))

    validated_status: JobStatus = status  # type: ignore[assignment]
    metric = JobMetric(
        job_id=job_id.strip(),
        duration_ms=duration,
        status=validated_status,
    )
    return Result.ok(metric)
