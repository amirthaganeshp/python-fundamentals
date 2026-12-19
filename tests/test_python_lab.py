"""Clean unit tests verifying all 4 beginner Python chapters."""

from __future__ import annotations

import importlib.util
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def _load(rel_path: str, mod_name: str):
    spec = importlib.util.spec_from_file_location(mod_name, ROOT / rel_path)
    assert spec and spec.loader
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def test_chapter1_fundamentals() -> None:
    ch1 = _load("01_python_fundamentals/examples.py", "ch1")
    assert ch1.check_grade(95) == "Gold Trophy A"
    assert ch1.check_grade(75) == "Silver Star B"
    assert ch1.check_grade(50) == "Keep Practicing!"
    assert ch1.collect_snacks(["apple", "broccoli", "cookie"]) == ["apple", "cookie"]
    assert ch1.make_smoothie("Berry", "Banana", cups=2) == "2x [Berry + Banana] Smoothie"
    assert list(ch1.stream_numbers(4)) == [1, 2, 3, 4]


def test_chapter2_data_structures() -> None:
    ch2 = _load("02_python_data_structures/examples.py", "ch2")
    assert ch2.slice_train("PYTHON", 0, 2) == "PY"
    assert ch2.slice_train("PYTHON", 2, 6) == "THON"
    assert ch2.unique_shared_tags(["py", "sql", "py"], ["sql", "docker"]) == ["sql"]
    arr = ch2.build_int_array([10, 20, 30])
    assert list(arr) == [10, 20, 30]


def test_chapter3_oop_errors_and_files(tmp_path: Path) -> None:
    ch3 = _load("03_oop_errors_and_files/examples.py", "ch3")
    drill = ch3.Product("Cordless Drill", 100)
    ebook = ch3.DigitalProduct("Python Guide", 25, 15)
    ch3.Product.set_tax_rate(0.06)
    assert ch3.Product.is_valid_price(100) is True
    assert str(drill) == "Cordless Drill: $106.00"
    assert str(ebook) == "Python Guide: $25.00"
    assert ch3.safe_divide(10, 2) == 5.0
    assert ch3.safe_divide(10, 0) is None
    assert ch3.write_and_read_note(tmp_path, "diary.txt", "Hello Python!") == "Hello Python!"


def test_chapter4_databases_and_dsa() -> None:
    ch4 = _load("04_databases_packages_and_gui/examples.py", "ch4")
    rows = ch4.sqlite_top_players([("Maya", 120), ("Leo", 150), ("Ada", 90)])
    assert rows[0] == ("Leo", 150)
    res = ch4.dsa_toolbox_demo(["a", "b", "a", "c"], [30, 10, 20], 15)
    assert res["counts"] == {"a": 2, "b": 1, "c": 1}
    assert res["recent_3"] == ["b", "a", "c"]
    assert res["smallest"] == 10
    assert res["insert_pos"] == 1
