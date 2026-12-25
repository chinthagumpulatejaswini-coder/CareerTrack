from fastapi import APIRouter, Depends, HTTPException
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from models.project import Project
from models.user import User
from schemas.project import ProjectCreate
from services.auth import get_current_user, get_db

router = APIRouter()


@router.post("/projects")
def add_student_project(
    project: ProjectCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    new_project = Project(
        title=project.title,
        description=project.description,
        technologies=project.technologies,
        github_url=str(project.github_url) if project.github_url else None,
        live_url=str(project.live_url) if project.live_url else None,
        student_id=current_user.id
    )

    db.add(new_project)
    db.commit()
    db.refresh(new_project)

    return {
        "message": "Project added successfully!",
        "id": new_project.id,
        "title": new_project.title,
        "description": new_project.description,
        "technologies": new_project.technologies,
        "github_url": new_project.github_url,
        "live_url": new_project.live_url,
        "student_id": new_project.student_id
    }

@router.get("/projects")
def get_student_projects(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    projects = db.query(Project).filter(
        Project.student_id == current_user.id
    ).all()

    return {
        "message": "Student projects fetched successfully!",
        "projects": [
            {
                "id": project.id,
                "title": project.title,
                "description": project.description,
                "technologies": project.technologies,
                "github_url": project.github_url,
                "live_url": project.live_url
            }
            for project in projects
        ]
    }

@router.put("/projects/{project_id}")
def update_student_project(
    project_id: int,
    project_data: ProjectCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    existing_project = db.query(Project).filter(
        Project.id == project_id,
        Project.student_id == current_user.id
    ).first()

    if not existing_project:
        raise HTTPException(
            status_code=404,
            detail="Project not found"
        )

    existing_project.title = project_data.title
    existing_project.description = project_data.description
    existing_project.technologies = project_data.technologies
    existing_project.github_url = (
        str(project_data.github_url)
        if project_data.github_url else None
    )
    existing_project.live_url = (
        str(project_data.live_url)
        if project_data.live_url else None
    )

    db.commit()
    db.refresh(existing_project)

    return {
        "message": "Project updated successfully!",
        "id": existing_project.id,
        "title": existing_project.title,
        "description": existing_project.description,
        "technologies": existing_project.technologies,
        "github_url": existing_project.github_url,
        "live_url": existing_project.live_url
    }

@router.delete("/projects/{project_id}")
def delete_student_project(
    project_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    existing_project = db.query(Project).filter(
        Project.id == project_id,
        Project.student_id == current_user.id
    ).first()

    if not existing_project:
        raise HTTPException(
            status_code=404,
            detail="Project not found"
        )

    db.delete(existing_project)
    db.commit()

    return {
        "message": "Project deleted successfully!"
    }
