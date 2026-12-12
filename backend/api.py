
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

import sys
from pathlib import Path

# Add the project root to Python's import path
PROJECT_ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(PROJECT_ROOT))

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
