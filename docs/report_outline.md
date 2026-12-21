# Check Digits: Validators and Check-Digit Generators

**Course:** Discrete Mathematics in Code – Fall 2026  
**Project:** P4 – Check Digits  
**Project Type:** Individual Project  
**Dataset:** P4A  
**Programming Language:** Python 3.14.0

## 1. Introduction

Check digits are mathematical values added to identification numbers to help detect errors during data entry and transmission. They are widely used in systems that process product codes, identity numbers, books, and bank account information. A single incorrect digit can cause a failed transaction, an incorrect record, or a data-processing error.

The purpose of this project is to develop a Python application that validates identification numbers using five check-digit schemes: ISBN-10, UPC-A, Luhn, Turkish Identity Number (TCKN), and IBAN. The application also implements check-digit generation functions and processes the assigned P4A dataset.

In addition to validation, the project investigates error-detection capabilities. Two types of errors are generated: changing one digit to another digit and swapping two adjacent different digits. The results are used to compare the practical behavior of the schemes with their mathematical properties.

An additional CustomDigit algorithm was also developed to explore a check-digit method based on weighted sums and modulo 11 arithmetic.

## 2. Mathematical Background

The project is based mainly on modular arithmetic and weighted sums. A congruence

\[
a \equiv b \pmod m
\]

means that \(a\) and \(b\) have the same remainder when divided by \(m\). Check-digit algorithms use this property to determine whether a number satisfies a required mathematical condition.

### 2.1 ISBN-10

ISBN-10 uses a weighted sum modulo 11. For digits \(d_1,\ldots,d_{10}\), a valid number satisfies

\[
10d_1+9d_2+\cdots+2d_9+d_{10}
\equiv 0 \pmod{11}.
\]

The final check symbol can be `X`, representing the value 10. Since 11 is prime, every nonzero residue modulo 11 has a multiplicative inverse. The weighting scheme allows ISBN-10 to detect every single-digit substitution and every adjacent transposition of different digits.

### 2.2 UPC-A

UPC-A uses a weighted sum modulo 10. The first eleven digits are multiplied alternately by 3 and 1, starting with weight 3. The check digit is selected so that the complete weighted sum is divisible by 10:

\[
3(d_1+d_3+\cdots+d_{11})
+(d_2+d_4+\cdots+d_{10})+d_{12}
\equiv 0 \pmod{10}.
\]

This scheme detects single-digit substitutions. However, some adjacent transpositions can remain undetected, particularly when the two digits differ by 5.

### 2.3 Luhn Algorithm

The Luhn algorithm uses modulo 10 arithmetic. Starting from the rightmost digit, every second digit is doubled. If a doubled value is greater than 9, 9 is subtracted from it. The transformed digits are added, and a valid number has a total congruent to zero modulo 10.

The check digit is selected to make the complete sum divisible by 10. Luhn detects single-digit substitutions, but it does not detect every adjacent transposition. In particular, the transposition 09 ↔ 90 can remain undetected.

### 2.4 Turkish Identity Number (TCKN)

TCKN uses two check digits calculated from the first nine digits. Let \(d_1,\ldots,d_9\) denote the first nine digits. The tenth digit is calculated as

\[
d_{10}\equiv
7(d_1+d_3+d_5+d_7+d_9)
-(d_2+d_4+d_6+d_8)
\pmod{10}.
\]

The eleventh digit is

\[
d_{11}\equiv d_1+d_2+\cdots+d_{10}\pmod{10}.
\]

A valid TCKN must satisfy these relationships and must not start with zero. The two check digits provide consistency checks, although some adjacent transpositions may preserve the required modular relationships.

### 2.5 IBAN

IBAN validation uses the ISO 7064 MOD 97-10 check. The first four characters are moved to the end of the number. Letters are converted into numerical values, where A = 10, B = 11, and so on. The resulting integer is valid when

\[
N \equiv 1 \pmod{97}.
\]

For check-digit generation, the BBAN is followed by the country code and `00`. The remainder modulo 97 is calculated, and the check digits are obtained by subtracting that remainder from 98.

### 2.6 CustomDigit

CustomDigit is an additional check-digit algorithm developed for this project. It uses a nine-digit body and one check symbol.

The algorithm applies alternating weights of 1 and 2 to the digits of the body. Let \(d_1,\ldots,d_9\) represent the nine digits. The weighted sum is

\[
S = d_1 + 2d_2 + d_3 + 2d_4 + \cdots + d_9.
\]

The check value is calculated using modulo 11:

\[
c = (-6S)\bmod 11.
\]

If the resulting value is 10, it is represented by `X`; otherwise, the corresponding decimal digit is used. The resulting ten-character number is validated by recalculating and comparing the check symbol.

## 3. Design and Implementation

The project is implemented in Python and separates validation, error generation, and experiment calculations into functions.

### 3.1 Data Structures

- **Strings:** Identification numbers are stored as strings to preserve leading zeros and symbols such as the ISBN-10 check character `X`.
- **Lists:** Lists store digits, generated error cases, and valid input numbers.
- **Dictionaries:** Dictionaries organize validation functions by identification-number type.
- **Tuples:** Tuples store experiment results, such as the number of detected errors and the total number of attempted errors.

### 3.2 Main Functions

The `checkdigits.py` module contains the validators and check-digit generators for the five standard schemes, together with the additional CustomDigit functions.

The `experiment.py` module contains four main functions:

- `single_digit_errors(number)`: generates all possible changes of one eligible digit, excluding the original digit. For IBAN, only digits after the first four characters are modified.
- `adjacent_swaps(number)`: generates changes by swapping adjacent, different digits.
- `detection_rate(valid_numbers, is_valid, make_errors)`: counts generated errors and determines how many are rejected by the validator.
- `undetected_examples(valid_numbers, is_valid, make_errors)`: returns examples of modified numbers that are still accepted as valid.

The `main.py` module reads the assigned dataset, validates its records, and runs the error-detection experiments.

The `customdigit_experiment.py` module performs separate error-detection experiments for CustomDigit. The `generate_customdigit_data.py` module generates valid CustomDigit records for this experiment.

The experiment functions use the same validators as the main application. This keeps the error-detection experiments consistent with the implemented validation rules.

### 3.3 Testing

The project includes automated tests in `tests/test_checkdigits.py`.

The tests cover:

- ISBN-10 validation and check-digit generation.
- UPC-A validation and check-digit generation.
- Luhn validation and check-digit generation.
- TCKN validation and number completion.
- IBAN validation and check-digit generation.
- CustomDigit generation and validation.
- CustomDigit single-digit substitutions.
- CustomDigit adjacent swaps.
- CustomDigit check-digit errors.

The latest verified test execution completed successfully:

**9 tests passed.**

## 4. Results on Your Data

The assigned P4A dataset contained 40 records: eight records for each of the five identification-number types. Every record was checked using its corresponding validator.

| Type | Total records | Valid | Invalid |
|---|---:|---:|---:|
| ISBN-10 | 8 | 5 | 3 |
| UPC-A | 8 | 6 | 2 |
| Luhn | 8 | 5 | 3 |
| TCKN | 8 | 5 | 3 |
| IBAN | 8 | 5 | 3 |
| **Total** | **40** | **26** | **14** |

The application classified 26 records as valid and 14 as invalid. Therefore, 65% of the assigned records passed validation.

The CustomDigit algorithm was evaluated separately using its generated dataset and is not included in the 40-record P4A dataset results.

## 5. Theory Checks and Experiments

Two controlled experiments were performed using only records that passed the corresponding validator. The first experiment changed one digit at a time to each of the other possible digits. The second experiment swapped adjacent, different digits. Each modified number was checked again. An error was counted as detected when the validator rejected the modified number.

### 5.1 Single-Digit Error Detection

| Scheme | Detected errors | Tried errors | Detection rate |
|---|---:|---:|---:|
| ISBN-10 | 445 | 445 | 100% |
| UPC-A | 648 | 648 | 100% |
| Luhn | 720 | 720 | 100% |
| TCKN | 495 | 495 | 100% |
| IBAN | 954 | 954 | 100% |
| **Total** | **3,262** | **3,262** | **100%** |

All five schemes detected every single-digit substitution generated from the valid records. This agrees with the expected single-error detection behavior of these check-digit methods.

### 5.2 Adjacent-Swap Error Detection

| Scheme | Detected errors | Tried errors | Detection rate |
|---|---:|---:|---:|
| ISBN-10 | 41 | 41 | 100% |
| UPC-A | 51 | 61 | 83.61% |
| Luhn | 62 | 63 | 98.41% |
| TCKN | 42 | 46 | 91.30% |
| IBAN | 91 | 91 | 100% |
| **Total** | **287** | **302** | **95.03%** |

The results show that adjacent-swap detection differs between schemes.

ISBN-10 detected all tested adjacent swaps, which agrees with its modulo 11 weighting property. IBAN also detected all swaps in this dataset, although this experimental result alone does not prove that IBAN detects every possible adjacent transposition.

UPC-A had the lowest adjacent-swap detection rate. Ten swaps remained undetected. This agrees with the known limitation of UPC-A: when adjacent digits differ by 5, the change in the weighted sum can be a multiple of 10, leaving the check condition unchanged.

Luhn missed one adjacent swap:

`9907936174012039` → `9097936174012039`

This is consistent with the known limitation involving the transposition of 09 and 90. The transformed contributions can be equal, so the checksum remains unchanged.

TCKN missed four adjacent swaps. Its check digits depend on weighted sums and modular relationships between selected digit positions. Some swaps can preserve these relationships, allowing the modified number to pass validation.

### 5.3 Interpretation

The experiments confirm that a high single-digit detection rate does not necessarily mean that a scheme detects every type of typing error. The mathematical structure of each checksum determines which transformations change the final check condition.

The overall adjacent-swap detection rate was **95.03%** for the tested records. This is an experimental measurement on the P4A dataset, not a universal probability for all possible identification numbers.

### 5.4 CustomDigit Experiment

CustomDigit was evaluated separately using the generated dataset stored in `data/customdigit_numbers.txt`.

The dataset generation script creates 100 valid records using a fixed random seed. The experiment produced the following results:

| Error type | Detected errors | Tried errors | Detection rate |
|---|---:|---:|---:|
| Single-digit substitutions | 9,010 | 9,010 | 100% |
| Adjacent swaps | 814 | 814 | 100% |

The experiment detected all generated single-digit substitutions and adjacent swaps in the 100 valid CustomDigit records.

These results indicate that the implemented CustomDigit algorithm performed successfully against both tested error types on the generated dataset. However, these experimental results do not establish that every possible error pattern will always be detected.

CustomDigit results are considered separately from the P4A dataset experiments because CustomDigit is an additional algorithm and is not one of the five assigned identification-number schemes.

## 6. Extensions

In addition to the five required check-digit schemes, an independently developed CustomDigit algorithm was implemented.

The extension includes:

- A check-digit generation function.
- A validation function.
- A script for generating a separate dataset of valid CustomDigit records.
- A separate experiment for single-digit substitutions and adjacent swaps.
- Automated tests covering generation, validation, and error detection.

The CustomDigit experiment used 100 generated valid records and achieved a 100% detection rate for both single-digit substitutions and adjacent swaps in the tested cases.

The CustomDigit implementation provides an additional opportunity to apply weighted sums and modular arithmetic to a check-digit system.

## 7. Conclusion

This project implemented five check-digit validation and generation schemes using Python. The application processed the assigned P4A dataset, classified its records, and performed systematic error-detection experiments.

All five standard schemes detected every single-digit substitution generated in the experiments. However, their adjacent-swap detection rates differed. ISBN-10 and IBAN detected all tested swaps, while UPC-A, Luhn, and TCKN had some undetected cases. These results demonstrate how modular arithmetic and weighted sums influence the error-detection capabilities of check-digit systems.

An additional CustomDigit algorithm was also developed and evaluated separately. In its experiment, CustomDigit detected all 9,010 generated single-digit substitutions and all 814 generated adjacent swaps. The project included automated tests for the standard algorithms and the additional implementation, with nine tests passing in the latest verified test run.

The project provided practical experience in translating mathematical definitions into algorithms, designing test cases, processing structured input data, and interpreting experimental results. It also showed that passing unit tests and detecting common errors do not eliminate every possible limitation of a validation scheme.

## 8. References

1. Rosen, K. H. *Discrete Mathematics and Its Applications*, 7th Edition. Section 4.5: Applications of Number Theory.
2. *Mini Project: Discrete Mathematics in Code*, Fall 2026. P4 – Check Digits project description and report requirements.
3. ISO 7064:2003. *Information technology — Security techniques — Check character systems*.
4. GS1. *GS1 General Specifications* — UPC-A check-digit calculation.
5. International ISBN Agency. *ISBN Users' Manual* — ISBN-10 check-digit method.