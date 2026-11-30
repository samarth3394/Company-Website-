import re
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field, field_validator

EMAIL = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]{2,}$")
Service = Literal["Artificial Intelligence", "Generative AI", "Software Engineering",
                  "Data & Cloud Engineering", "Something else"]


class ContactIn(BaseModel):
    """Mirrors frontend/lib/validation.ts."""
    model_config = ConfigDict(str_strip_whitespace=True, extra="forbid")

    full_name: str = Field(min_length=2, max_length=100)
    work_email: str = Field(max_length=254)
    company: str = Field(default="", max_length=150)
    service: Service
    description: str = Field(min_length=20, max_length=4000)
    website: str = Field(default="", max_length=200)  # honeypot: people never see it

    @field_validator("*")
    @classmethod
    def no_null_bytes(cls, v: str) -> str:
        if "\x00" in v:
            raise ValueError("invalid character")
        return v

    @field_validator("work_email")
    @classmethod
    def email_format(cls, v: str) -> str:
        if not EMAIL.match(v):
            raise ValueError("invalid email address")
        return v
