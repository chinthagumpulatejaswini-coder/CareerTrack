
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from models.job_application import JobApplication
from models.user import User
from schemas.job_application import JobApplicationCreate, JobApplicationUpdate
from schemas.job_application import JobApplicationCreate
from services.auth import get_current_user, get_db

router = APIRouter()


# Add a job application
@router.post("/job-applications")
def create_job_application(
    application: JobApplicationCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    new_application = JobApplication(
        company_name=application.company_name,
        job_role=application.job_role,
        application_status=application.application_status,
        application_date=application.application_date,
        interview_date=application.interview_date,
        job_link=str(application.job_link) if application.job_link else None,
        notes=application.notes,
        student_id=current_user.id
    )

    db.add(new_application)
    db.commit()
    db.refresh(new_application)

    return {
        "message": "Job application added successfully!",
        "id": new_application.id,
        "company_name": new_application.company_name,
        "job_role": new_application.job_role,
        "application_status": new_application.application_status
    }

# View all job applications of logged-in student
@router.get("/job-applications")
def get_job_applications(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    applications = db.query(JobApplication).filter(
        JobApplication.student_id == current_user.id
    ).all()

    return {
        "message": "Job applications fetched successfully!",
        "applications": applications
    } 

# Update a job application
@router.put("/job-applications/{application_id}")
def update_job_application(
    application_id: int,
    application: JobApplicationUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    existing_application = db.query(JobApplication).filter(
        JobApplication.id == application_id,
        JobApplication.student_id == current_user.id
    ).first()

    if not existing_application:
        raise HTTPException(
            status_code=404,
            detail="Job application not found"
        )

    update_data = application.model_dump(exclude_unset=True)

    for key, value in update_data.items():
        if key == "job_link" and value is not None:
            value = str(value)
        setattr(existing_application, key, value)

    db.commit()
    db.refresh(existing_application)

    return {
        "message": "Job application updated successfully!",
        "id": existing_application.id,
        "company_name": existing_application.company_name,
        "job_role": existing_application.job_role,
        "application_status": existing_application.application_status
    }

# Delete a job application
@router.delete("/job-applications/{application_id}")
def delete_job_application(
    application_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    application = db.query(JobApplication).filter(
        JobApplication.id == application_id,
        JobApplication.student_id == current_user.id
    ).first()

    if not application:
        raise HTTPException(
            status_code=404,
            detail="Job application not found"
        )

    db.delete(application)
    db.commit()

    return {
        "message": "Job application deleted successfully!"
    }
