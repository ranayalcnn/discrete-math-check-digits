
from checkdigits import customdigit_validate
from experiment import (
    detection_rate,
    single_digit_errors,
    adjacent_swaps
)


def read_customdigit_data():
    with open("data/customdigit_numbers.txt", encoding="utf-8") as file:
        return [line.strip() for line in file if line.strip()]


if __name__ == "__main__":
    numbers = read_customdigit_data()

    single_detected, single_total = detection_rate(
        numbers,
        customdigit_validate,
        single_digit_errors
    )

    swap_detected, swap_total = detection_rate(
        numbers,
        customdigit_validate,
        adjacent_swaps
    )

    print("CUSTOMDIGIT EXPERIMENT")
    print("----------------------")
    print(f"Valid records: {len(numbers)}")

    print(
        f"Single-digit errors: "
        f"{single_detected}/{single_total} "
        f"({single_detected / single_total * 100:.2f}%)"
    )

    print(
        f"Adjacent swaps: "
        f"{swap_detected}/{swap_total} "
        f"({swap_detected / swap_total * 100:.2f}%)"
    )
