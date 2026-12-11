"""P4 · The error experiment: which typing errors does each scheme detect?"""

from __future__ import annotations


def single_digit_errors(number: str) -> list[str]:
    """Every number obtained by changing exactly one digit to a different digit.

    For an IBAN change only the digits after the first four characters.
    """

    # 1. Create an empty list for generated errors
    errors = []

    # 2. Determine where digit changes should start
    start = 4 if number[:2].isalpha() else 0

    # 3. Loop through the characters of the number
    for i in range(start, len(number)):

        # Skip letters in IBAN numbers
        if not number[i].isdigit():
            continue

        # 4. Try all possible replacement digits (0-9)
        for digit in "0123456789":

            # 5. Skip the original digit
            if digit != number[i]:

                # 6. Create a new number with the changed digit
                new_number = number[:i] + digit + number[i + 1:]

                # 7. Add the new number to the errors list
                errors.append(new_number)

    # 8. Return all generated errors
    return errors


def adjacent_swaps(number: str) -> list[str]:
    errors = []

    # For IBAN, test only the BBAN portion
    start = 4 if number[:2].isalpha() else 0

    for i in range(start, len(number) - 1):
        if (
            "0" <= number[i] <= "9"
            and "0" <= number[i + 1] <= "9"
            and number[i] != number[i + 1]
        ):
            new_number = (
                number[:i]
                + number[i + 1]
                + number[i]
                + number[i + 2:]
            )
            errors.append(new_number)

    return errors



def detection_rate(valid_numbers: list[str], is_valid, make_errors) -> tuple[int, int]:
    """Apply make_errors to every valid number; return (errors detected, errors tried).

    An error is detected when is_valid(changed number) is False.
    """

    # 1. Initialize the counters
    detected = 0
    tried = 0

    # 2. Loop through all valid numbers
    for number in valid_numbers:

        # 3. Generate errors for the current number
        errors = make_errors(number)

        # 4. Check each generated error
        for error in errors:
            tried += 1

            # 5. Check whether the validation function detects the error
            if not is_valid(error):
                detected += 1

    # 6. Return detected errors and total errors
    return detected, tried


def undetected_examples(
    valid_numbers: list[str],
    is_valid,
    make_errors,
    limit: int = 5
) -> list[tuple[str, str]]:
    """Some (original, changed) pairs that the scheme does NOT detect."""

    # 1. Create an empty list for undetected examples
    examples = []

    # 2. Loop through all valid original numbers
    for number in valid_numbers:

        # 3. Generate possible errors
        errors = make_errors(number)

        # 4. Check each generated error
        for error in errors:

            # 5. Check whether the error is still considered valid
            if is_valid(error):

                # 6. Store the original and changed numbers
                examples.append((number, error))

                # 7. Stop when the requested limit is reached
                if len(examples) >= limit:
                    return examples

    # 8. Return the undetected examples
    return examples
