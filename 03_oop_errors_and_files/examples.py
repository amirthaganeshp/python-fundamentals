"""Chapter 3 beginner OOP, exception, and file-handling examples verified by pytest."""

from __future__ import annotations

from pathlib import Path


class Pet:
    """Base blueprint (Parent Class)."""

    def __init__(self, name: str) -> None:
        self.name = name

    def speak(self) -> str:
        return "..."


class Dog(Pet):
    """Child Class inheriting Pet + overriding speak() (Polymorphism)."""

    def speak(self) -> str:
        return f"{self.name} says Woof!"


def safe_divide(a: float, b: float) -> float | None:
    """Return a / b safely or None when dividing by zero."""
    try:
        result = a / b
    except ZeroDivisionError:
        return None
    else:
        return result


def write_and_read_note(folder: Path, filename: str, text: str) -> str:
    """Write UTF-8 text safely via pathlib and read it back."""
    target = folder / filename
    target.write_text(text, encoding="utf-8")
    return target.read_text(encoding="utf-8")
