from pydantic import BaseModel, Field, HttpUrl
from datetime import date
from typing import Optional, Literal


class JobApplicationCreate(BaseModel):
    company_name: str = Field(min_length=2, max_length=150)
    job_role: str = Field(min_length=2, max_length=150)

    application_status: Literal[
        "Applied",
        "Assessment",
        "Interview",
        "Selected",
        "Rejected"
    ] = "Applied"

    application_date: date = Field(default_factory=date.today)
    interview_date: Optional[date] = None
    job_link: Optional[HttpUrl] = None
    notes: Optional[str] = None 

class JobApplicationUpdate(BaseModel):
    company_name: Optional[str] = Field(
        default=None, min_length=2, max_length=150
    )
    job_role: Optional[str] = Field(
        default=None, min_length=2, max_length=150
    )
    application_status: Optional[Literal[
        "Applied",
        "Assessment",
        "Interview",
        "Selected",
        "Rejected"
    ]] = None
    application_date: Optional[date] = None
    interview_date: Optional[date] = None
    job_link: Optional[HttpUrl] = None
    notes: Optional[str] = None

