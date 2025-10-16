from fastapi import APIRouter, Depends, HTTPException, status
from sqlmodel import Session

from src.database import get_db
from src.users.schemas import UserCreateModel, UserLoginModel, UserModel, Token
from src.users.security import (
    verify_password,
    create_access_token,
    create_refresh_token,
)
from src.users import service as user_service

from src.users.dependencies import get_current_user
from src.users.models import User
from src.users.schemas import UserModel

# ... existing router code ...

# Add this new endpoint at the end of the file

router = APIRouter()


@router.post("/register", response_model=UserModel, status_code=status.HTTP_201_CREATED)
def register_user(user: UserCreateModel, db: Session = Depends(get_db)):
    db_user = user_service.get_user_by_email(db, email=user.email)
    if db_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered",
        )
    return user_service.create_user(db=db, user_create=user)


@router.post("/login", response_model=Token)
def login_for_access_token(form_data: UserLoginModel, db: Session = Depends(get_db)):
    user = user_service.get_user_by_email(db, email=form_data.email)
    if not user or not verify_password(form_data.password, user.password_hash):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
        )

    access_token = create_access_token(data={"sub": user.username})
    refresh_token = create_refresh_token(data={"sub": user.username})

    return {
        "access_token": access_token,
        "refresh_token": refresh_token,
        "token_type": "bearer",
    }


@router.get("/me", response_model=UserModel)
def read_users_me(current_user: User = Depends(get_current_user)):
    """
    Fetch the current logged-in user.
    """
    return current_user
