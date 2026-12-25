
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from models.skill import Skill
from models.user import User
from schemas.skill import SkillCreate
from services.auth import get_current_user, get_db

router = APIRouter()

@router.post("/skills")
def add_student_skill(
    skill: SkillCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    existing_skill = db.query(Skill).filter(
        Skill.name == skill.name,
        Skill.student_id == current_user.id
    ).first()

    if existing_skill:
        raise HTTPException(
            status_code=400,
            detail="Skill already exists"
        )

    new_skill = Skill(
        name=skill.name,
        level=skill.level,
        student_id=current_user.id
    )

    db.add(new_skill)
    db.commit()
    db.refresh(new_skill)

    return {
        "message": "Skill added successfully!",
        "id": new_skill.id,
        "name": new_skill.name,
        "level": new_skill.level,
        "student_id": new_skill.student_id
    }

@router.get("/skills")
def get_student_skills(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    skills = db.query(Skill).filter(
        Skill.student_id == current_user.id
    ).all()

    return {
        "message": "Student skills fetched successfully!",
        "skills": [
            {
                "id": skill.id,
                "name": skill.name,
                "level": skill.level
            }
            for skill in skills
        ]
    }
@router.put("/skills/{skill_id}")
def update_student_skill(
    skill_id: int,
    skill_data: SkillCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    existing_skill = db.query(Skill).filter(
        Skill.id == skill_id,
        Skill.student_id == current_user.id
    ).first()

    if not existing_skill:
        raise HTTPException(
            status_code=404,
            detail="Skill not found"
        )

    existing_skill.name = skill_data.name
    existing_skill.level = skill_data.level

    db.commit()
    db.refresh(existing_skill)

    return {
        "message": "Skill updated successfully!",
        "id": existing_skill.id,
        "name": existing_skill.name,
        "level": existing_skill.level
    } 
@router.delete("/skills/{skill_id}")
def delete_student_skill(
    skill_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    existing_skill = db.query(Skill).filter(
        Skill.id == skill_id,
        Skill.student_id == current_user.id
    ).first()

    if not existing_skill:
        raise HTTPException(
            status_code=404,
            detail="Skill not found"
        )

    db.delete(existing_skill)
    db.commit()

    return {
        "message": "Skill deleted successfully!"
    }