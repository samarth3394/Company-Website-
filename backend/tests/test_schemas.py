import pathlib, sys
import pytest
from pydantic import ValidationError

sys.path.insert(0, str(pathlib.Path(__file__).parents[1]))
from schemas import ContactIn

GOOD = dict(full_name="Test User", work_email="t@example.com", service="Generative AI",
            description="A test project description long enough.")

def test_valid():
    assert ContactIn(**GOOD).company == ""

@pytest.mark.parametrize("change", [
    {"full_name": "  a "}, {"work_email": "bad"}, {"service": "Other"}, {"description": "short"},
    {"description": "x" * 4001}, {"company": "x" * 151}, {"extra": "1"}, {"full_name": "ab\x00cd"},
])
def test_invalid(change):
    with pytest.raises(ValidationError):
        ContactIn(**{**GOOD, **change})
