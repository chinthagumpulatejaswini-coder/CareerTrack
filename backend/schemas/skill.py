
from pydantic import BaseModel, Field


class SkillCreate(BaseModel):
    name: str = Field(min_length=2, max_length=100)
    level: str = Field(min_length=2, max_length=30)
