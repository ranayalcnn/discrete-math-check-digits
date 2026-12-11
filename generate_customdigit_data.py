
import random
from pathlib import Path

from checkdigits import customdigit_generate, customdigit_validate


def generate_customdigit_data(count=100, seed=42):
    rng = random.Random(seed)
    numbers = set()

    while len(numbers) < count:
        body = "".join(str(rng.randint(0, 9)) for _ in range(9))
        number = body + customdigit_generate(body)

        if customdigit_validate(number):
            numbers.add(number)

    return sorted(numbers)


if __name__ == "__main__":
    numbers = generate_customdigit_data(100)

    output_dir = Path("data")
    output_dir.mkdir(exist_ok=True)

    output_file = output_dir / "customdigit_numbers.txt"

    with output_file.open("w", encoding="utf-8") as file:
        for number in numbers:
            file.write(number + "\n")

    print("Generated records:", len(numbers))
    print(
        "All records valid:",
        all(customdigit_validate(n) for n in numbers)
    )
    print("Saved to:", output_file)
