
# CheckMate – Check Digit Validators and Generators

**Course:** Discrete Mathematics for Software Engineering  
**Project:** P4 – Check Digits  
**Semester:** Fall 2026  
**Programming Language:** Python 3.11+

## 1. Project Overview

CheckMate is a check-digit validation and generation application developed for the P4 – Check Digits mini project.

The project implements mathematical check-digit schemes used in identification numbers and investigates their ability to detect common typing errors.

The main Python application supports five standard check-digit schemes:

- ISBN-10
- UPC-A
- Luhn
- Turkish Identity Number (TCKN)
- IBAN

For each scheme, the application provides validation and check-digit generation functions. It also processes the assigned dataset and performs experiments involving single-digit substitutions and adjacent-digit swaps.

In addition to the five standard schemes, the project includes an independently developed CustomDigit algorithm based on weighted sums and modulo 11 arithmetic.

The repository also provides a FastAPI backend and a React-based web interface for interacting with the implemented algorithms.

## 2. Features

- Validate identification numbers using five standard check-digit schemes.
- Generate check digits for supported formats.
- Process the assigned dataset and classify records as valid or invalid.
- Generate single-digit substitution errors.
- Generate adjacent-digit swap errors.
- Calculate error-detection rates.
- Identify examples of undetected errors.
- Explore the CustomDigit algorithm through validation, generation, and separate experiments.
- Access validation, generation, dataset statistics, and experimental results through a web interface.

## 3. Mathematical Background

The project uses modular arithmetic and weighted sums to implement check-digit algorithms.

| Scheme | Mathematical method |
|---|---|
| ISBN-10 | Weighted sum modulo 11 |
| UPC-A | Alternating weights 3 and 1 modulo 10 |
| Luhn | Digit transformation and modulo 10 |
| TCKN | Two check digits calculated using modulo 10 |
| IBAN | ISO 7064 MOD 97-10 |
| CustomDigit | Alternating weights 1 and 2, modulo 11 |

The error-detection experiments investigate two types of errors:

1. **Single-digit substitution:** Replacing one digit with another digit.
2. **Adjacent-digit swap:** Swapping two neighboring, different digits.

An error is considered detected when the corresponding validator rejects the modified number.

## 4. Technologies

### Main Python Application

- Python 3.11+
- Python Standard Library
- pytest
- matplotlib

### Additional Web Application

- React
- Vite
- FastAPI
- Uvicorn

The Python command-line application is the main project implementation. The web application provides an additional interface for using and exploring its functionality.

## 5. Project Structure

```text
discrete-math-check-digits/
│
├── backend/
│   └── api.py
│
├── data/
│   ├── numbers.txt
│   ├── customdigit_numbers.txt
│   └── README.txt
│
├── data_sample/
│   ├── P4A.zip
│   ├── P4B.zip
│   ├── P4C.zip
│   ├── P4D.zip
│   ├── P4E.zip
│   └── P4F.zip
│
├── docs/
│   ├── ai_use_declaration.md
│   ├── contribution_form.md
│   ├── design_document.md
│   └── report_outline.md
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── styles/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── tests/
│   ├── conftest.py
│   └── test_checkdigits.py
│
├── checkdigits.py
├── experiment.py
├── customdigit_experiment.py
├── generate_customdigit_data.py
├── main.py
├── requirements.txt
└── README.md
```

### Main Files and Their Responsibilities

| File | Description |
|---|---|
| `checkdigits.py` | Implements validation and check-digit generation functions for all supported schemes. |
| `experiment.py` | Generates typing errors, calculates detection rates, and identifies undetected examples. |
| `main.py` | Runs the main validation and error-detection experiments on the assigned dataset. |
| `customdigit_experiment.py` | Runs error-detection experiments specifically for CustomDigit. |
| `generate_customdigit_data.py` | Generates valid CustomDigit records for the custom dataset. |
| `backend/api.py` | Provides API endpoints for validation, generation, dataset statistics, and experiments. |
| `tests/test_checkdigits.py` | Contains tests for the check-digit functions. |
| `tests/conftest.py` | Provides shared test configuration and fixtures. |
| `requirements.txt` | Lists Python dependencies for the main application and tests. |
| `data/numbers.txt` | Contains the assigned P4 dataset. |
| `data/customdigit_numbers.txt` | Contains generated CustomDigit records. |

### Frontend Structure

The `frontend/src` directory contains the React application:

- `components/`: Shared interface components, including Sidebar and Topbar.
- `layouts/`: Main application layout.
- `pages/`: Dashboard, Validator, Generator, Experiments, Dataset, and CustomDigit pages.
- `services/api.js`: Functions used to communicate with the backend API.
- `styles/`: Shared styles and animations.

The `docs/` directory contains the AI use declaration, contribution form, design document, and report outline.

## 6. Installation and Setup

### Requirements

- Python 3.11 or newer (tested with Python 3.14.0)
- Node.js and npm (for the web interface)

### Step 1: Clone the Repository

```bash
git clone https://github.com/ranayalcnn/discrete-math-check-digits.git
cd discrete-math-check-digits
```

### Step 2: Create a Virtual Environment

```bash
python -m venv .venv
```

Activate the environment.

**Windows PowerShell:**

```powershell
.venv\Scripts\Activate.ps1
```

**Linux / macOS:**

```bash
source .venv/bin/activate
```

### Step 3: Install Python Dependencies

```bash
python -m pip install -r requirements.txt
```

### Step 4: Prepare the Dataset

The assigned dataset is stored in the `data/` directory.

The expected structure is:

```text
data/
├── numbers.txt
├── customdigit_numbers.txt
└── README.txt
```

The main application uses `numbers.txt` for validation and error-detection experiments. The assigned dataset should be used when producing the final project results.

## 7. Running the Main Application

Run the following command from the project root directory:

```bash
python main.py --data data
```

This command:

1. Reads the assigned dataset.
2. Validates each record using its corresponding check-digit algorithm.
3. Displays valid and invalid records.
4. Generates single-digit substitution errors.
5. Generates adjacent-digit swap errors.
6. Calculates and displays error-detection rates.

The `--data` argument specifies the directory containing `numbers.txt`.

### Running the Tests

Run the test suite with:

```bash
python -m pytest -v
```

The test suite covers the five standard check-digit schemes and additional CustomDigit functionality.

**Latest verified test result:**

```text
9 passed
```

The tests were successfully executed using Python 3.14.0 and pytest 9.2.0.

## 8. Running the CustomDigit Experiment

The CustomDigit algorithm is an additional scheme developed for the project.

### Generate the CustomDigit Dataset

```bash
python generate_customdigit_data.py
```

This script generates 100 valid CustomDigit records using a fixed random seed and saves them to:

```text
data/customdigit_numbers.txt
```

### Run the CustomDigit Experiment

```bash
python customdigit_experiment.py
```

The experiment evaluates the detection of:

- Single-digit substitutions.
- Adjacent-digit swaps.

The results include the number of detected errors, total generated errors, and the corresponding detection rates.

## 9. Running the Web Application

The web interface provides an additional way to interact with the project's algorithms and datasets.

### Backend Setup

Install the additional web dependencies:

```bash
python -m pip install fastapi uvicorn
```

Start the API from the project root directory:

```bash
python -m uvicorn backend.api:app --reload
```

The API is available at:

```text
http://127.0.0.1:8000
```

Interactive API documentation:

```text
http://127.0.0.1:8000/docs
```

### Frontend Setup

Open a second terminal and navigate to the frontend directory:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite, usually:

```text
http://localhost:5173
```

## 10. Testing and Experimental Analysis

The project evaluates the error-detection capabilities of check-digit schemes using controlled experiments.

The experiments start with numbers accepted by the corresponding validators. Generated errors are then introduced, and each modified number is validated again.

The detection rate is calculated as:

\[
\text{Detection Rate} =
\frac{\text{Detected Errors}}{\text{Total Generated Errors}}
\times 100
\]

The assigned dataset contains 40 records, with eight records for each of the five standard schemes.

The latest verified execution completed validation and both error-detection experiments for all five schemes.

The experimental results are specific to the tested dataset and generated error cases. They should not be interpreted as universal guarantees for every possible identification number.

## 11. Repository

**GitHub Repository:**

https://github.com/ranayalcnn/discrete-math-check-digits
