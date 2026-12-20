
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

import sys
from pathlib import Path

# Add the project root to Python's import path
PROJECT_ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(PROJECT_ROOT))

# Dataset paths
DATASET_PATH = PROJECT_ROOT / "data" / "numbers.txt"
CUSTOM_DATASET_PATH = PROJECT_ROOT / "data" / "customdigit_numbers.txt"

import checkdigits
import experiment


app = FastAPI(
    title="CheckMate API",
    description="Check Digit Validation and Generation API",
    version="1.0.0"
)

# Allow React frontend to communicate with FastAPI
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Request models
class ValidationRequest(BaseModel):
    algorithm: str
    number: str


class GenerationRequest(BaseModel):
    algorithm: str
    body: str
    country: str | None = None


# Algorithm information
ALGORITHMS = {
    "ISBN10": "ISBN-10",
    "UPC": "UPC-A",
    "LUHN": "Luhn",
    "TCKN": "Turkish Identity Number",
    "IBAN": "IBAN",
    "CUSTOMDIGIT": "CustomDigit",
}


@app.get("/")
def home():
    return {
        "message": "Welcome to CheckMate API",
        "status": "running"
    }


@app.get("/api/health")
def health():
    return {"status": "healthy"}


@app.get("/api/algorithms")
def get_algorithms():
    return [
        {
            "id": key,
            "name": value
        }
        for key, value in ALGORITHMS.items()
    ]


# Main dataset statistics
@app.get("/api/dataset/stats")
def get_dataset_stats():

    if not DATASET_PATH.exists():
        raise HTTPException(
            status_code=404,
            detail="Main dataset file not found."
        )

    algorithm_stats = {
        key: {
            "name": value,
            "total": 0,
            "valid": 0,
            "invalid": 0
        }
        for key, value in ALGORITHMS.items()
        if key != "CUSTOMDIGIT"
    }

    try:
        with open(DATASET_PATH, "r", encoding="utf-8") as file:

            for line in file:
                line = line.strip()

                if not line or line.startswith("#"):
                    continue

                parts = line.split(maxsplit=1)

                if len(parts) != 2:
                    continue

                algorithm, number = parts
                algorithm = algorithm.upper()
                number = number.strip()

                if algorithm not in algorithm_stats:
                    continue

                validator = checkdigits.VALIDATORS[algorithm]

                try:
                    is_valid = validator(number)
                except (ValueError, TypeError):
                    is_valid = False

                algorithm_stats[algorithm]["total"] += 1

                if is_valid:
                    algorithm_stats[algorithm]["valid"] += 1
                else:
                    algorithm_stats[algorithm]["invalid"] += 1

    except OSError:
        raise HTTPException(
            status_code=500,
            detail="Could not read main dataset file."
        )

    total = sum(
        item["total"] for item in algorithm_stats.values()
    )

    valid = sum(
        item["valid"] for item in algorithm_stats.values()
    )

    invalid = sum(
        item["invalid"] for item in algorithm_stats.values()
    )

    return {
        "dataset": "Main Dataset",
        "total": total,
        "valid": valid,
        "invalid": invalid,
        "algorithms": len(algorithm_stats),
        "algorithm_stats": algorithm_stats
    }


# CustomDigit dataset statistics
@app.get("/api/dataset/customdigit/stats")
def get_customdigit_stats():

    if not CUSTOM_DATASET_PATH.exists():
        raise HTTPException(
            status_code=404,
            detail="CustomDigit dataset file not found."
        )

    total = 0
    valid = 0
    invalid = 0

    try:
        with open(CUSTOM_DATASET_PATH, "r", encoding="utf-8") as file:

            for line in file:
                number = line.strip()

                if not number or number.startswith("#"):
                    continue

                total += 1

                try:
                    is_valid = checkdigits.customdigit_validate(number)
                except (ValueError, TypeError):
                    is_valid = False

                if is_valid:
                    valid += 1
                else:
                    invalid += 1

    except OSError:
        raise HTTPException(
            status_code=500,
            detail="Could not read CustomDigit dataset file."
        )

    return {
        "dataset": "CustomDigit Dataset",
        "algorithm": "CUSTOMDIGIT",
        "algorithm_name": "CustomDigit",
        "total": total,
        "valid": valid,
        "invalid": invalid
    }


@app.post("/api/validate")
def validate_number(request: ValidationRequest):
    algorithm = request.algorithm.upper().replace("-", "")
    number = request.number.strip()

    if algorithm not in checkdigits.VALIDATORS:
        raise HTTPException(
            status_code=400,
            detail="Unsupported algorithm"
        )

    validator = checkdigits.VALIDATORS[algorithm]

    try:
        is_valid = validator(number)
    except (ValueError, TypeError):
        is_valid = False

    return {
        "algorithm": algorithm,
        "algorithm_name": ALGORITHMS[algorithm],
        "number": number,
        "is_valid": is_valid,
        "status": "Valid" if is_valid else "Invalid"
    }


@app.post("/api/generate")
def generate_number(request: GenerationRequest):
    algorithm = request.algorithm.upper().replace("-", "")
    body = request.body.strip()

    try:
        if algorithm == "ISBN10":
            result = body + checkdigits.isbn10_check_digit(body)

        elif algorithm == "UPC":
            result = body + checkdigits.upc_check_digit(body)

        elif algorithm == "LUHN":
            result = body + checkdigits.luhn_check_digit(body)

        elif algorithm == "TCKN":
            result = checkdigits.tckn_complete(body)

        elif algorithm == "IBAN":
            if not request.country:
                raise ValueError("Country code is required for IBAN.")

            country = request.country.upper()
            digits = checkdigits.iban_check_digits(country, body)
            result = country + digits + body

        elif algorithm == "CUSTOMDIGIT":
            result = body + checkdigits.customdigit_generate(body)

        else:
            raise HTTPException(
                status_code=400,
                detail="Unsupported algorithm"
            )

    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        )

    return {
        "algorithm": algorithm,
        "generated_number": result
    }


@app.get("/api/experiments")
def get_experiment_results():
    if not DATASET_PATH.exists():
        raise HTTPException(
            status_code=404,
            detail="Main dataset file not found."
        )

    grouped_numbers = {}

    try:
        with open(DATASET_PATH, "r", encoding="utf-8") as file:
            for line in file:
                line = line.strip()

                if not line or line.startswith("#"):
                    continue

                parts = line.split(maxsplit=1)

                if len(parts) != 2:
                    continue

                algorithm, number = parts
                algorithm = algorithm.upper()

                if algorithm not in checkdigits.VALIDATORS:
                    continue

                validator = checkdigits.VALIDATORS[algorithm]

                if validator(number):
                    grouped_numbers.setdefault(
                        algorithm, []
                    ).append(number)

    except OSError:
        raise HTTPException(
            status_code=500,
            detail="Could not read dataset."
        )

    results = []

    for algorithm, numbers in grouped_numbers.items():
        validator = checkdigits.VALIDATORS[algorithm]

        single_detected, single_total = experiment.detection_rate(
            numbers,
            validator,
            experiment.single_digit_errors
        )

        swap_detected, swap_total = experiment.detection_rate(
            numbers,
            validator,
            experiment.adjacent_swaps
        )

        single_examples = experiment.undetected_examples(
            numbers,
            validator,
            experiment.single_digit_errors,
            limit=5
        )

        swap_examples = experiment.undetected_examples(
            numbers,
            validator,
            experiment.adjacent_swaps,
            limit=5
        )

        single_rate = (
            single_detected / single_total * 100
            if single_total else 0
        )

        swap_rate = (
            swap_detected / swap_total * 100
            if swap_total else 0
        )

        results.append({
            "algorithm": algorithm,
            "name": ALGORITHMS.get(algorithm, algorithm),
            "valid_numbers": len(numbers),
            "single_digit": {
                "detected": single_detected,
                "total": single_total,
                "rate": round(single_rate, 2),
                "undetected_examples": [
                    {
                        "original": original,
                        "modified": modified
                    }
                    for original, modified in single_examples
                ]
            },
            "adjacent_swap": {
                "detected": swap_detected,
                "total": swap_total,
                "rate": round(swap_rate, 2),
                "undetected_examples": [
                    {
                        "original": original,
                        "modified": modified
                    }
                    for original, modified in swap_examples
                ]
            }
        })

    single_detected = sum(
        item["single_digit"]["detected"] for item in results
    )
    single_total = sum(
        item["single_digit"]["total"] for item in results
    )

    swap_detected = sum(
        item["adjacent_swap"]["detected"] for item in results
    )
    swap_total = sum(
        item["adjacent_swap"]["total"] for item in results
    )

    total_detected = single_detected + swap_detected
    total_errors = single_total + swap_total

    return {
        "summary": {
            "algorithms": len(results),
            "single_digit": {
                "detected": single_detected,
                "total": single_total,
                "rate": round(
                    single_detected / single_total * 100, 2
                ) if single_total else 0
            },
            "adjacent_swap": {
                "detected": swap_detected,
                "total": swap_total,
                "rate": round(
                    swap_detected / swap_total * 100, 2
                ) if swap_total else 0
            },
            "overall": {
                "detected": total_detected,
                "total": total_errors,
                "rate": round(
                    total_detected / total_errors * 100, 2
                ) if total_errors else 0
            }
        },
        "results": results
    }

@app.get("/api/dataset/records")
def get_dataset_records():
    if not DATASET_PATH.exists():
        raise HTTPException(
            status_code=404,
            detail="Main dataset file not found."
        )

    records = []

    try:
        with open(DATASET_PATH, "r", encoding="utf-8") as file:
            for line in file:
                line = line.strip()

                if not line or line.startswith("#"):
                    continue

                parts = line.split(maxsplit=1)

                if len(parts) != 2:
                    continue

                algorithm, number = parts
                algorithm = algorithm.upper()
                number = number.strip()

                if algorithm not in checkdigits.VALIDATORS:
                    continue

                try:
                    is_valid = checkdigits.VALIDATORS[algorithm](number)
                except (ValueError, TypeError):
                    is_valid = False

                records.append({
                    "id": len(records) + 1,
                    "algorithm": algorithm,
                    "algorithm_name": ALGORITHMS.get(
                        algorithm, algorithm
                    ),
                    "number": number,
                    "is_valid": is_valid,
                    "status": "Valid" if is_valid else "Invalid"
                })

    except OSError:
        raise HTTPException(
            status_code=500,
            detail="Could not read main dataset file."
        )

    return {
        "total": len(records),
        "valid": sum(1 for item in records if item["is_valid"]),
        "invalid": sum(1 for item in records if not item["is_valid"]),
        "records": records
    }