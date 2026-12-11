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

    # 1. Check whether the input contains exactly 11 digits
    if len(first11) != 11 or not first11.isdigit():
        raise ValueError("Input must contain exactly 11 digits")

    # 2. Initialize the sums for odd and even positions
    odd_sum = 0
    even_sum = 0

    # 3. Loop through the first 11 digits
    for i, digit in enumerate(first11):

        # Convert the current character into an integer
        digit = int(digit)

        # 4. Add digits at odd positions
        if i % 2 == 0:
            odd_sum += digit

        # 5. Add digits at even positions
        else:
            even_sum += digit

    # 6. Multiply the odd-position sum by 3
    total = (odd_sum * 3) + even_sum

    # 7. Calculate the check digit using modulo 10
    check_digit = (10 - total % 10) % 10

    # 8. Return the check digit as a string
    return str(check_digit)


def upc_is_valid(number: str) -> bool:

    # 1. Check whether the input contains exactly 12 digits
    if len(number) != 12 or not number.isdigit():
        return False

    # 2. Extract the first 11 digits
    first11 = number[:11]

    # 3. Extract the last digit
    check_digit = number[-1]

    # 4. Calculate the expected check digit
    expected_digit = upc_check_digit(first11)

    # 5. Compare the calculated digit with the given digit
    return expected_digit == check_digit


# Luhn: from the right, double every second digit (subtract 9 if > 9); the sum is ≡ 0 (mod 10).
def luhn_check_digit(body: str) -> str:

    # 1. Check whether the input contains only digits
    if not body.isdigit():
        raise ValueError("Input must contain only digits")

    # 2. Initialize the total sum
    total = 0

    # 3. Process digits from right to left
    for i, digit in enumerate(reversed(body)):

        # Convert the current character into an integer
        digit = int(digit)

        # 4. Double every second digit from the right
        if i % 2 == 0:
            digit *= 2

            # Subtract 9 if the doubled digit is greater than 9
            if digit > 9:
                digit -= 9

        # 5. Add the processed digit to the total
        total += digit

    # 6. Calculate the check digit
    check_digit = (10 - total % 10) % 10

    # 7. Return the check digit as a string
    return str(check_digit)


def luhn_is_valid(number: str) -> bool:

    # 1. Check whether the input contains only digits
    if not number.isdigit():
        return False

    # 2. Initialize the total sum
    total = 0

    # 3. Process digits from right to left
    for i, digit in enumerate(reversed(number)):

        digit = int(digit)

        # 4. Double every second digit from the right
        if i % 2 == 1:
            digit *= 2

            if digit > 9:
                digit -= 9

        # 5. Add the processed digit
        total += digit

    # 6. A valid Luhn number must be divisible by 10
    return total % 10 == 0


# Turkish identity number (TC kimlik no): 11 digits, d1 != 0,
#   d10 = ((d1 + d3 + d5 + d7 + d9) * 7 - (d2 + d4 + d6 + d8)) mod 10,
#   d11 = (d1 + d2 + ... + d10) mod 10.
def tckn_complete(first9: str) -> str:
    """Return the full 11-digit number."""

    # 1. Check whether the input contains exactly 9 digits
    if len(first9) != 9 or not first9.isdigit():
        raise ValueError("Input must contain exactly 9 digits")

    # 2. Convert the first 9 characters into a list of integers
    digits = [int(d) for d in first9]

    # 3. Calculate the sum of digits at odd positions
    odd_sum = digits[0] + digits[2] + digits[4] + digits[6] + digits[8]

    # 4. Calculate the sum of digits at even positions
    even_sum = digits[1] + digits[3] + digits[5] + digits[7]

    # 5. Calculate the 10th digit
    digit10 = (7 * odd_sum - even_sum) % 10

    # 6. Calculate the sum of the first 10 digits
    total = sum(digits) + digit10

    # 7. Calculate the 11th digit
    digit11 = total % 10

    # 8. Combine all digits into an 11-digit string
    return first9 + str(digit10) + str(digit11)


def tckn_is_valid(number: str) -> bool:

    # 1. Check whether the input contains exactly 11 digits
    if len(number) != 11 or not number.isdigit():
        return False

    # 2. Check whether the first digit is not zero
    if number[0] == "0":
        return False

    # 3. Extract the first 9 digits
    first9 = number[:9]

    # 4. Generate the expected 11-digit number
    expected_number = tckn_complete(first9)

    # 5. Compare the generated number with the input
    return expected_number == number


# IBAN (ISO 13616, check with ISO 7064 mod 97): move the first 4 characters to the end,
# replace letters by numbers (A = 10, ..., Z = 35); the result is ≡ 1 (mod 97).
# Turkish IBANs have 26 characters, German ones 22.
def iban_check_digits(country: str, bban: str) -> str:
    """Return the two check digits for country code + bban."""

    # 1. Check whether the country code contains exactly 2 letters
    if len(country) != 2 or not country.isalpha():
        raise ValueError("Invalid country code")

    # 2. Check whether the BBAN contains only letters and digits
    if not bban.isalnum():
        raise ValueError("Invalid BBAN")

    # 3. Convert the country code to uppercase
    country = country.upper()

    # 4. Create the rearranged IBAN with temporary check digits 00
    rearranged = bban + country + "00"

    # 5. Initialize an empty string for the numeric representation
    numeric_string = ""

    # 6. Convert each character into its numeric representation
    for char in rearranged:

        if char.isalpha():
            # Convert letters A-Z into numbers 10-35
            numeric_string += str(ord(char) - ord("A") + 10)
        else:
            # Keep numeric characters unchanged
            numeric_string += char

    # 7. Calculate the remainder when divided by 97
    remainder = int(numeric_string) % 97

    # 8. Calculate the two check digits
    check_digits = 98 - remainder

    # 9. Return the result as a two-character string
    return f"{check_digits:02d}"



def iban_is_valid(number: str) -> bool:

    # 1. Remove spaces and convert the input to uppercase
    number = number.replace(" ", "").upper()

    # 2. Check whether the IBAN contains only letters and digits
    if not number.isalnum():
        return False

    # 3. Check whether the IBAN has a valid basic structure
    if len(number) < 5 or not number[:2].isalpha() or not number[2:4].isdigit():
        return False

    # 4. Check country-specific IBAN length
    iban_lengths = {
        "TR": 26,
        "DE": 22,
        "GB": 22
    }

    country = number[:2]

    if country not in iban_lengths:
        return False

    if len(number) != iban_lengths[country]:
        return False

    # 5. Move the first four characters to the end
    rearranged = number[4:] + number[:4]

    # 6. Initialize the numeric representation
    numeric_string = ""

    # 7. Convert letters into numbers
    for char in rearranged:
        if char.isalpha():
            numeric_string += str(ord(char) - ord("A") + 10)
        else:
            numeric_string += char

    # 8. Check whether the remainder is equal to 1
    return int(numeric_string) % 97 == 1



def customdigit_generate(body: str) -> str:
    """Generate a CustomDigit check symbol for a 9-digit body."""
    if len(body) != 9 or not body.isdigit():
        raise ValueError("CustomDigit requires exactly 9 digits.")

    total = 0

    for i, digit in enumerate(body):
        weight = 1 if i % 2 == 0 else 2
        total += weight * int(digit)

    check = (-6 * total) % 11

    return "X" if check == 10 else str(check)


def customdigit_validate(number: str) -> bool:
    """Validate a 9-digit body followed by a CustomDigit symbol."""
    if len(number) != 10:
        return False

    body = number[:9]
    check = number[9]

    if not body.isdigit():
        return False

    if check not in "0123456789X":
        return False

    return customdigit_generate(body) == check


VALIDATORS = {
    "ISBN10": isbn10_is_valid,
    "UPC": upc_is_valid,
    "LUHN": luhn_is_valid,
    "TCKN": tckn_is_valid,
    "IBAN": iban_is_valid,
    "CUSTOMDIGIT": customdigit_validate,
}