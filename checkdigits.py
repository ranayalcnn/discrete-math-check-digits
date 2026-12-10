"""P4 · Check Digits: validators and check-digit generators.

Numbers are strings of digits (an ISBN-10 may end in "X", an IBAN starts with letters).
Each scheme has a validator  *_is_valid(number) -> bool  and a generator that
computes the check digit(s) for the other digits.
"""

from __future__ import annotations


# ISBN-10: sum of i * x_i for i = 1..10 is divisible by 11 (x_10 = 10 is written "X").

def isbn10_check_digit(first9: str) -> str:
    # Check whether the input contains exactly 9 digits
    if len(first9) != 9 or not first9.isdigit():
        raise ValueError("Input must contain exactly 9 digits")

    # Initialize the weighted sum
    total = 0

    # Multiply each digit by its position (1 to 9)
    for i, digit in enumerate(first9):
        total += (10 - i) * int(digit)

    # Calculate the check digit using modulo 11
    check_digit = (-total) % 11

    # In ISBN-10, the value 10 is represented by X
    if check_digit == 10:
        return "X"

    return str(check_digit)



def isbn10_is_valid(number: str) -> bool:

    # 1. Check whether the input has exactly 10 characters
    if len(number) != 10:
        return False

    # 2. Check whether the first 9 characters are digits
    if not number[:9].isdigit():
        return False

    # 3. Check whether the last character is a digit or X
    if not (number[-1].isdigit() or number[-1] == "X"):
        return False

    # 4. Initialize the weighted sum
    total = 0

    # 5. Multiply the first 9 digits by weights 10 to 2
    for i, digit in enumerate(number[:9]):
        total += (10 - i) * int(digit)

    # 6. Convert the last character to its numerical value
    if number[-1] == "X":
        last_digit = 10
    else:
        last_digit = int(number[-1])

    # 7. Add the last digit to the total
    total += last_digit

    # 8. Check whether the total is divisible by 11
    return total % 11 == 0


# UPC-A: 3(d1 + d3 + ... + d11) + (d2 + d4 + ... + d10) + d12 ≡ 0 (mod 10).
def upc_check_digit(first11: str) -> str:
    raise NotImplementedError("upc_check_digit")


def upc_is_valid(number: str) -> bool:
    raise NotImplementedError("upc_is_valid")


# Luhn: from the right, double every second digit (subtract 9 if > 9); the sum is ≡ 0 (mod 10).
def luhn_check_digit(body: str) -> str:
    raise NotImplementedError("luhn_check_digit")


def luhn_is_valid(number: str) -> bool:
    raise NotImplementedError("luhn_is_valid")


# Turkish identity number (TC kimlik no): 11 digits, d1 != 0,
#   d10 = ((d1 + d3 + d5 + d7 + d9) * 7 - (d2 + d4 + d6 + d8)) mod 10,
#   d11 = (d1 + d2 + ... + d10) mod 10.
def tckn_complete(first9: str) -> str:
    """Return the full 11-digit number."""
    raise NotImplementedError("tckn_complete")


def tckn_is_valid(number: str) -> bool:
    raise NotImplementedError("tckn_is_valid")


# IBAN (ISO 13616, check with ISO 7064 mod 97): move the first 4 characters to the end,
# replace letters by numbers (A = 10, ..., Z = 35); the result is ≡ 1 (mod 97).
# Turkish IBANs have 26 characters, German ones 22.
def iban_check_digits(country: str, bban: str) -> str:
    """The two check digits for country code + bban."""
    raise NotImplementedError("iban_check_digits")


def iban_is_valid(number: str) -> bool:
    raise NotImplementedError("iban_is_valid")


VALIDATORS = {
    "ISBN10": isbn10_is_valid,
    "UPC": upc_is_valid,
    "LUHN": luhn_is_valid,
    "TCKN": tckn_is_valid,
    "IBAN": iban_is_valid,
}
