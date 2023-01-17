#!/usr/bin/env python3
"""Reusable Python CLI script template with argparse, type hints, and main() guard."""

from __future__ import annotations

import argparse


def build_parser() -> argparse.ArgumentParser:
    """Define CLI flags and defaults."""
    parser = argparse.ArgumentParser(description="Starter template for Python CLI scripts.")
    parser.add_argument("--name", required=True, help="Target name to greet.")
    parser.add_argument("--repeat", type=int, default=1, help="Number of times to print.")
    return parser


def format_message(name: str) -> str:
    """Pure helper function (easy to unit test independently of CLI)."""
    return f"Hello, {name.strip()}!"


def main(argv: list[str] | None = None) -> int:
    """Parse arguments, run script logic, and return an exit status code."""
    args = build_parser().parse_args(argv)
    if args.repeat < 1:
        raise ValueError("--repeat must be >= 1")

    msg = format_message(args.name)
    for _ in range(args.repeat):
        print(msg)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
