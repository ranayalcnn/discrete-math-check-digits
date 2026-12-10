"""P4 · The error experiment: which typing errors does each scheme detect?"""

from __future__ import annotations


def single_digit_errors(number: str) -> list[str]:
    """Every number obtained by changing exactly one digit to a different digit.

    For an IBAN change only the digits after the first four characters.
    """
    raise NotImplementedError("single_digit_errors")


def adjacent_swaps(number: str) -> list[str]:
    """Every number obtained by swapping two adjacent, different digits."""
    raise NotImplementedError("adjacent_swaps")


def detection_rate(valid_numbers: list[str], is_valid, make_errors) -> tuple[int, int]:
    """Apply make_errors to every valid number; return (errors detected, errors tried).

    An error is detected when is_valid(changed number) is False.
    """
    raise NotImplementedError("detection_rate")


def undetected_examples(valid_numbers: list[str], is_valid, make_errors, limit: int = 5) -> list[tuple[str, str]]:
    """Some (original, changed) pairs that the scheme does NOT detect: explain them with congruences."""
    raise NotImplementedError("undetected_examples")
