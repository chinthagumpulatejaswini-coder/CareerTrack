

from pydantic import BaseModel, Field, EmailStr
from typing import Optional


class StudentProfileUpdate(BaseModel):
    name: str = Field(min_length=3, max_length=50)
    phone: Optional[str] = None
    college: Optional[str] = None
    degree: Optional[str] = None
    graduation_year: Optional[int] = None
    bio: Optional[str] = None
