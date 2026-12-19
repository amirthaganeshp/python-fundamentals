"""Chapter 3 OOP, exception, and file-handling examples verified by pytest."""

from __future__ import annotations

from pathlib import Path


def format_currency(amount: float) -> str:
    """Standalone reusable function formatting money cleanly."""
    return f"${amount:,.2f}"


class Product:
    """Blueprint bundling attributes and methods (Encapsulation)."""

    tax_rate = 0.08

    def __init__(self, name: str, price: float) -> None:
        self.name = name
        self.price = price

    def get_total(self) -> float:
        return self.price * (1 + self.tax_rate)

    @classmethod
    def set_tax_rate(cls, new_rate: float) -> None:
        cls.tax_rate = new_rate

    @staticmethod
    def is_valid_price(price: float) -> bool:
        return price > 0

    def __str__(self) -> str:
        return f"{self.name}: {format_currency(self.get_total())}"


class DigitalProduct(Product):
    """Child class inheriting Product + overriding get_total (Polymorphism)."""

    def __init__(self, name: str, price: float, file_size_mb: int) -> None:
        super().__init__(name, price)
        self.file_size_mb = file_size_mb

    def get_total(self) -> float:
        return self.price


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
