"""Tests for the core functions. Run from the project folder:  python -m pytest

They pass once you implement checkdigits.py. The valid numbers below are standard
textbook examples (or, for TCKN, a test number). Add your own tests.
"""

import checkdigits as cd


def test_isbn10():
    assert cd.isbn10_is_valid("0306406152")
    assert not cd.isbn10_is_valid("0306406125")
    assert cd.isbn10_check_digit("030640615") == "2"


def test_upc():
    assert cd.upc_is_valid("036000291452")
    assert not cd.upc_is_valid("036000291453")
    assert cd.upc_check_digit("03600029145") == "2"


def test_luhn():
    assert cd.luhn_is_valid("79927398713")
    assert not cd.luhn_is_valid("79927398710")
    assert cd.luhn_check_digit("7992739871") == "3"


def test_tckn():
    assert cd.tckn_is_valid("10000000146")
    assert not cd.tckn_is_valid("10000000147")
    assert not cd.tckn_is_valid("01234567890")      # may not start with 0
    assert cd.tckn_complete("100000001") == "10000000146"


def test_iban():
    assert cd.iban_is_valid("GB82WEST12345698765432")
    assert cd.iban_is_valid("DE89370400440532013000")
    assert not cd.iban_is_valid("DE89370400440532013001")
    assert cd.iban_check_digits("DE", "370400440532013000") == "89"
