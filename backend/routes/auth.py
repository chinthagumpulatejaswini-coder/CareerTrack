
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from schemas.login import UserLogin
from services.security import verify_password
from services.token import create_access_token
from models.user import User
from services.auth import get_current_user, get_db

router = APIRouter()


@router.get("/test")
def test_auth():
    return {
        "message": "Authentication route is working!"
    }


@router.post("/login")
def login_student(
    user: UserLogin,
    db: Session = Depends(get_db)
):
    existing_user = db.query(User).filter(
        User.email == user.email
    ).first()

    if not existing_user:
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    if not verify_password(
        user.password,
        existing_user.hashed_password
    ):
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    access_token = create_access_token(
        data={"sub": existing_user.email}
    )

    return {
        "message": "Login successful!",
        "access_token": access_token,
        "token_type": "bearer",
        "student_name": existing_user.name
    }


@router.get("/me")
def get_current_student(
    current_user: User = Depends(get_current_user)
):
    return {
        "id": current_user.id,
        "name": current_user.name,
        "email": current_user.email
    }
