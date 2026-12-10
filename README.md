# P4 · Check Digits ★

Starter code for the mini project *Discrete Mathematics in Code*. The full task description, rules and grading are in the project document; this README only explains the starter.

## Quick start

```bash
python main.py --data data_sample     # runs every core task; unfinished ones print [TODO]
python -m pytest                      # runs the tests
```

When your team's data is published, copy it into a folder `data/` and run `python main.py --data data`. All results in your report must come from your own data.

## Files

| File | What it is |
| --- | --- |
| `main.py` | Runs all core tasks on a data folder. Extend it as you go. |
| `checkdigits.py` | **You write:** a validator and a check-digit generator for each scheme. |
| `experiment.py` | **You write:** single-digit errors, adjacent swaps and detection rates. |
| `tests/test_checkdigits.py` | First tests; add your own. |
| `data_sample/` | Sample data in the same format as your team's data. |
| `docs/` | Templates: design document, report outline, AI use declaration, contribution form. |

## Data format

`numbers.txt` has one number per line as `TYPE NUMBER`, with types `ISBN10`, `UPC` (UPC-A), `LUHN` (card-like numbers), `TCKN` (Turkish identity number) and `IBAN` (Turkish and German). Some numbers contain a typing error. All numbers are randomly generated test data.

## Core tasks → functions

1. A validator and a check-digit generator for ISBN-10, UPC-A, Luhn, TC kimlik no and IBAN → `checkdigits.py`
2. Validate every number in your data file and report which are invalid → `main.validate_all`
3. Error experiment: every single-digit error and every adjacent swap of valid numbers; how many does each scheme detect? → `experiment.py`

**Theory to check:** ISBN-10 works modulo the prime 11 and detects all single errors and all adjacent swaps; UPC misses swaps of adjacent digits that differ by 5; Luhn misses the swap 09 ↔ 90. Explain every result with congruences.

**One extension is required for teams** (★ project): (a) your own scheme with a proof, (b) ISBN-10 vs ISBN-13, or (c) prove and verify d₁₁ ≡ 8(d₁ + d₃ + d₅ + d₇ + d₉) (mod 10) for TC kimlik numbers.

## Rules (short version)

- Python 3.11+, standard library and matplotlib only.
- Every team member must be able to explain every line. Declare AI use in `docs/ai_use_declaration.md`.
- The final zip contains the code, tests, this README (rewritten for your solution), the report, the AI declaration and one contribution form per member.
