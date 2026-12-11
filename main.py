"""P4 · Check Digits: run every core task on a data folder.

    python main.py --data data_sample     # the sample data that comes with the starter
    python main.py --data data            # your team's data
"""

import argparse
from pathlib import Path
import checkdigits as cd
import experiment as ex


def task(title, fn, *args):
    print(f"\n=== {title} ===")
    try:
        fn(*args)
    except NotImplementedError as e:
        print(f"[TODO] not implemented yet: {e}")


def read_numbers(data: Path) -> list[tuple[str, str]]:
    rows = []
    for line in (data / "numbers.txt").read_text(encoding="utf-8").splitlines():
        if line.strip() and not line.startswith("#"):
            kind, number = line.split()
            rows.append((kind, number))
    return rows


def validate_all(data: Path):
    for kind, number in read_numbers(data):
        ok = cd.VALIDATORS[kind](number)
        print(f"{kind:7s} {number:28s} {'valid' if ok else 'INVALID'}")



def error_experiment(data: Path):
    by_kind = {}

    for kind, number in read_numbers(data):
        if cd.VALIDATORS[kind](number):
            by_kind.setdefault(kind, []).append(number)

    for kind, numbers in by_kind.items():
        valid = cd.VALIDATORS[kind]

        d1, t1 = ex.detection_rate(
            numbers, valid, ex.single_digit_errors
        )

        d2, t2 = ex.detection_rate(
            numbers, valid, ex.adjacent_swaps
        )

        print(
            f"{kind:7s} single-digit errors: {d1}/{t1} detected "
            f"adjacent swaps: {d2}/{t2} detected"
        )

        # Show undetected adjacent swaps
        examples = ex.undetected_examples(
            numbers,
            valid,
            ex.adjacent_swaps,
            limit=20
        )

        if examples:
            print(f"\n  Undetected adjacent swaps for {kind}:")
            for original, changed in examples:
                print(f"  {original} -> {changed}")
        else:
            print(f"  No undetected adjacent swaps for {kind}.")



def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--data", default="data_sample", help="data folder (default: data_sample)")
    data = Path(ap.parse_args().data)
    task("Validate every number", validate_all, data)
    task("Error experiment", error_experiment, data)


if __name__ == "__main__":
    main()
