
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
