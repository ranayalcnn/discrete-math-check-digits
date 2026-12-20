
import argparse
from pathlib import Path
import checkdigits as cd
import experiment as ex


def read_numbers(data):
    rows = []
    for line in (data / "numbers.txt").read_text(encoding="utf-8").splitlines():
        if line.strip() and not line.startswith("#"):
            rows.append(tuple(line.split()))
    return rows


def validate_all(rows):
    for kind, number in rows:
        result = cd.VALIDATORS[kind](number)
        print(f"{kind:7s} {number:28s} {'Valid' if result else 'Invalid'}")


def run_experiments(rows):
    for kind in cd.VALIDATORS:
        numbers = [
            number for k, number in rows
            if k == kind and cd.VALIDATORS[k](number)
        ]

        if not numbers:
            continue

        validator = cd.VALIDATORS[kind]

        print(f"\n{kind}")

        for name, generator in [
            ("Single-digit errors", ex.single_digit_errors),
            ("Adjacent swaps", ex.adjacent_swaps)
        ]:
            detected, total = ex.detection_rate(
                numbers, validator, generator
            )

            rate = detected / total * 100 if total else 0
            print(f"{name}: {detected}/{total} ({rate:.2f}%)")


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--data", default="data_sample")
    data = Path(parser.parse_args().data)

    rows = read_numbers(data)

    print("=== Validation ===")
    validate_all(rows)

    print("\n=== Error Experiments ===")
    run_experiments(rows)


if __name__ == "__main__":
    main()
