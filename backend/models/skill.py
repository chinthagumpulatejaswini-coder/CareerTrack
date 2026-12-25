
from sqlalchemy import Column, Integer, String, ForeignKey
from database import Base

class Skill(Base):
    __tablename__ = "skills"

    id = Column(Integer, primary_key=True, index=True)

    name = Column(String(100), nullable=False)

    level = Column(String(30), nullable=False)

    student_id = Column(
        Integer,
        ForeignKey("users.id"),
        nullable=False
    )