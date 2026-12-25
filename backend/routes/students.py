from models.skill import Skill
from models.project import Project
from models.job_application import JobApplication
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from models.user import User
from services.auth import get_current_user, get_db
from schemas.student import StudentProfileUpdate

router = APIRouter()


@router.get("/profile")
def get_student_profile(
    current_user: User = Depends(get_current_user)
):
    return {
        "message": "Student profile fetched successfully!",
        "id": current_user.id,
        "name": current_user.name,
        "email": current_user.email,
        "phone": current_user.phone,
        "college": current_user.college,
        "degree": current_user.degree,
        "graduation_year": current_user.graduation_year,
        "bio": current_user.bio
    }


@router.put("/profile")
def update_student_profile(
    profile: StudentProfileUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    current_user.name = profile.name
    current_user.phone = profile.phone
    current_user.college = profile.college
    current_user.degree = profile.degree
    current_user.graduation_year = profile.graduation_year
    current_user.bio = profile.bio

    db.commit()
    db.refresh(current_user)

    return {
        "message": "Student profile updated successfully!",
        "id": current_user.id,
        "name": current_user.name,
        "email": current_user.email,
        "phone": current_user.phone,
        "college": current_user.college,
        "degree": current_user.degree,
        "graduation_year": current_user.graduation_year,
        "bio": current_user.bio
    }



@router.get("/dashboard")
def get_student_dashboard(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    total_skills = db.query(Skill).filter(
        Skill.student_id == current_user.id
    ).count()

    total_projects = db.query(Project).filter(
        Project.student_id == current_user.id
    ).count()

    applications = db.query(JobApplication).filter(
        JobApplication.student_id == current_user.id
    ).all()

    status_summary = {
        "Applied": 0,
        "Assessment": 0,
        "Interview": 0,
        "Selected": 0,
        "Rejected": 0
    }

    for application in applications:
        if application.application_status in status_summary:
            status_summary[application.application_status] += 1

    total_applications = len(applications)

    interview_rate = (
        round(
            (status_summary["Interview"] / total_applications) * 100,
            2
        )
        if total_applications > 0 else 0
    )

    selection_rate = (
        round(
            (status_summary["Selected"] / total_applications) * 100,
            2
        )
        if total_applications > 0 else 0
    )

    return {
        "message": "Student dashboard fetched successfully!",
        "student": {
            "id": current_user.id,
            "name": current_user.name,
            "email": current_user.email
        },
        "total_skills": total_skills,
        "total_projects": total_projects,
        "total_job_applications": total_applications,
        "application_status_summary": status_summary,
        "interview_rate": interview_rate,
        "selection_rate": selection_rate
    }
