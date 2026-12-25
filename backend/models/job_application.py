

from sqlalchemy import Column, Integer, String, Date, Text, ForeignKey
from datetime import date
from database import Base


class JobApplication(Base):
    __tablename__ = "job_applications"

    id = Column(Integer, primary_key=True, index=True)
    company_name = Column(String(150), nullable=False)
    job_role = Column(String(150), nullable=False)
    application_status = Column(String(30), nullable=False, default="Applied")
    application_date = Column(Date, nullable=False, default=date.today)
    interview_date = Column(Date, nullable=True)
    job_link = Column(String(255), nullable=True)
    notes = Column(Text, nullable=True)
    student_id = Column(Integer, ForeignKey("users.id"), nullable=False)
