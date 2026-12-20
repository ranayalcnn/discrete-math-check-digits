
"""P4 - Error detection experiments.

This module generates typing errors and measures how many
of them are detected by each check-digit validation scheme.
"""


def single_digit_errors(number: str) -> list[str]:
    """
    Generate all possible single-digit substitutions.

    For IBAN, only digits after the first four characters
    are modified.

    For ISBN-10, X is also considered as a possible
    replacement for the final check character.
    """

    errors = []

    # IBAN: keep country code and check digits unchanged.
    start = 4 if number[:2].isalpha() else 0

    for i in range(start, len(number)):

        original = number[i]

        if not original.isdigit():
            continue

        # ISBN-10: the final check character may also be X.
        if len(number) == 10 and i == 9:
            possible_digits = "0123456789X"
        else:
            possible_digits = "0123456789"

        for digit in possible_digits:

            if digit == original:
                continue

            changed = number[:i] + digit + number[i + 1:]
            errors.append(changed)

    return errors


def adjacent_swaps(number: str) -> list[str]:
    """
    Generate all swaps between adjacent, different digits.

    For IBAN, only the BBAN part after the first four
    characters is considered.
    """

    errors = []

    start = 4 if number[:2].isalpha() else 0

    for i in range(start, len(number) - 1):

        first = number[i]
        second = number[i + 1]

        if (
            first.isdigit()
            and second.isdigit()
            and first != second
        ):

            changed = (
                number[:i]
                + second
                + first
                + number[i + 2:]
            )

            errors.append(changed)

    return errors


def detection_rate(
    valid_numbers: list[str],
    is_valid,
    make_errors
) -> tuple[int, int]:
    """
    Calculate the number of detected errors and total
    generated errors.

    An error is detected if the validator rejects
    the modified number.
    """

    detected = 0
    tried = 0

    for number in valid_numbers:

        errors = make_errors(number)

        for error in errors:

            tried += 1

            if not is_valid(error):
                detected += 1

    return detected, tried


def undetected_examples(
    valid_numbers: list[str],
    is_valid,
    make_errors,
    limit: int = 5
) -> list[tuple[str, str]]:
    """
    Return examples of errors that remain valid.

    Each result contains:
    (original_number, modified_number)
    """

    examples = []

    for number in valid_numbers:

        errors = make_errors(number)

        for error in errors:

            if is_valid(error):

                examples.append((number, error))

                if len(examples) >= limit:
                    return examples

    return examples


def calculate_percentage(detected: int, tried: int) -> float:
    """Calculate detection percentage safely."""

    if tried == 0:
        return 0.0

    return (detected / tried) * 100
