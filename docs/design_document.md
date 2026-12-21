# Design Document – P4: Check Digits

**Team and project:** Individual project (instructor-approved)  
**Student:** Rana Yalçın  
**Project:** P4 – Check Digits  
**Dataset:** P4A

## 1. The problem in your own words

This project implements validators and check-digit generators for five schemes: ISBN-10, UPC-A, Luhn, Turkish Identity Number (TCKN), and IBAN using ISO 7064 mod 97. The program processes the assigned P4A dataset and identifies valid and invalid numbers. It also generates single-digit substitutions and adjacent-digit swaps to examine which types of errors each scheme can detect. An additional CustomDigit scheme is implemented to explore the design and error-detection performance of a custom check-digit algorithm.

## 2. Data structures

The input records are read from text files and stored in lists for sequential processing. Each record contains a scheme identifier and a number. Dictionaries are used to associate scheme names with their corresponding validation and check-digit generation functions. Experiment results are stored in dictionaries containing the number of generated errors, detected errors, and undetected errors for each scheme. This structure makes it easier to compare the performance of different algorithms.

## 3. Algorithms

The program uses separate validation and check-digit generation functions for ISBN-10, UPC-A, Luhn, TCKN, and IBAN. Each validator applies the corresponding mathematical rule, mainly based on weighted sums and modular arithmetic.

The main algorithms include:
- **Validation:** Calculate the required checksum and determine whether the input number satisfies the scheme's rules.
- **Check-digit generation:** Calculate the appropriate check digit and append it to the input number.
- **Single-digit error experiment:** Replace individual digits with other possible digits and validate the modified numbers.
- **Adjacent-swap experiment:** Exchange neighboring digits and check whether the modified number is rejected.
- **CustomDigit experiment:** Apply a custom weighted-sum algorithm with modulo 11 and evaluate its error-detection performance.

## 4. Theory to check

The project examines the error-detection properties of check-digit schemes using congruences and modular arithmetic, as covered in Section 4.5 of the course.

The experiments investigate the following theoretical properties:
- ISBN-10 detects all single-digit errors and adjacent-digit swaps.
- UPC-A detects all single-digit errors but may fail to detect adjacent swaps when the two digits differ by 5.
- Luhn detects all single-digit errors but does not detect the adjacent swap 09 ↔ 90.
- TCKN and IBAN are evaluated through the generated error experiments to observe their detection performance.
- CustomDigit is evaluated to determine whether its modulo 11-based design detects the tested single-digit substitutions and adjacent swaps.

The experimental detection rates are compared with the expected mathematical properties.

## 5. Test plan

The validation and check-digit generation functions for all five standard schemes are tested with valid and invalid inputs. The generated check digits are also checked by validating the resulting numbers.

The test plan includes:
- Testing valid and invalid ISBN-10, UPC-A, Luhn, TCKN, and IBAN examples.
- Checking that generated check digits produce valid numbers.
- Testing single-digit substitution and adjacent-swap experiment functions with small inputs whose expected results can be calculated manually.
- Running the program on the assigned P4A dataset and checking that all records are processed.
- Running the automated test suite using `python -m pytest`.

The CustomDigit implementation and its error experiments are tested separately using its own dataset.

## 6. Work split and plan

This is an instructor-approved individual project. All project tasks are carried out independently by the student.

The work includes implementing the five standard check-digit schemes, preparing the data-processing functionality, developing the error-generation and detection experiments, implementing the CustomDigit extension, writing automated tests, evaluating the results, and preparing the documentation and final report.

The implementation, experiments, testing, and report preparation have been completed.

## 7. Status of the draft

The project is implemented and runs successfully on the assigned P4A dataset using:

`python main.py --data data`

The program processes 40 records and reports validation results for all five standard schemes. The experiments detect 100% of the generated single-digit errors and 95.03% of the generated adjacent swaps across the five schemes.

The automated test suite passes all 9 tests. The separate CustomDigit experiment also runs successfully on 100 records, detecting 100% of the tested single-digit errors and adjacent swaps.

The source code, tests, README, experiments, and report have been prepared. The project is ready for final demonstration and submission.