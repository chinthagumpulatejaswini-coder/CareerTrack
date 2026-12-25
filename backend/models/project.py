
from sqlalchemy import Column, Integer, String, Text, ForeignKey
from database import Base


class Project(Base):
    __tablename__ = "projects"

    id = Column(Integer, primary_key=True, index=True)

    title = Column(String(150), nullable=False)

    description = Column(Text, nullable=False)

    technologies = Column(String(255), nullable=False)

    github_url = Column(String(255), nullable=True)

    live_url = Column(String(255), nullable=True)

    student_id = Column(
        Integer,
        ForeignKey("users.id"),
        nullable=False
    )
