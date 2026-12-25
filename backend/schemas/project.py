
from pydantic import BaseModel, Field, HttpUrl


class ProjectCreate(BaseModel):
    title: str = Field(min_length=3, max_length=150)

    description: str = Field(min_length=10)

    technologies: str = Field(min_length=2, max_length=255)

    github_url: HttpUrl | None = None

    live_url: HttpUrl | None = None
