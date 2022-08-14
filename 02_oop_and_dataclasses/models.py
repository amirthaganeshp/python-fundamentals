"""OOP patterns with frozen dataclasses, Protocol, ABC, and composition."""

from __future__ import annotations

from abc import ABC, abstractmethod
from collections.abc import Sequence
from dataclasses import dataclass, field
from typing import Protocol


class Scorable(Protocol):
    """Structural interface for anything exposing credits and grade points."""

    @property
    def credits(self) -> int: ...

    @property
    def grade_points(self) -> float: ...


@dataclass(frozen=True, slots=True)
class CourseGrade:
    """Immutable graduate course grade record."""

    code: str
    credits: int
    grade_points: float

    def __post_init__(self) -> None:
        if not self.code.strip():
            raise ValueError("course code cannot be empty")
        if self.credits <= 0:
            raise ValueError("credits must be positive")
        if not (0.0 <= self.grade_points <= 4.0):
            raise ValueError("grade_points must be between 0.0 and 4.0")


class Evaluator(ABC):
    """Abstract base evaluator for a sequence of Scorable items."""

    @abstractmethod
    def score(self, items: Sequence[Scorable]) -> float:
        """Compute an aggregate score."""


class WeightedGpaEvaluator(Evaluator):
    """Credit-weighted GPA evaluator."""

    def score(self, items: Sequence[Scorable]) -> float:
        total_credits = sum(item.credits for item in items)
        if total_credits == 0:
            return 0.0
        weighted_sum = sum(item.credits * item.grade_points for item in items)
        return round(weighted_sum / total_credits, 4)


@dataclass(slots=True)
class Transcript:
    """Academic transcript composed with a pluggable Evaluator."""

    student_id: str
    courses: list[CourseGrade] = field(default_factory=list)
    evaluator: Evaluator = field(default_factory=WeightedGpaEvaluator)

    def add_course(self, course: CourseGrade) -> None:
        self.courses.append(course)

    def gpa(self) -> float:
        return self.evaluator.score(self.courses)

    def total_credits(self) -> int:
        return sum(c.credits for c in self.courses)
