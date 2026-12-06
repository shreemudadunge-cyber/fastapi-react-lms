from typing import Optional
from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import User
from app.auth.auth import get_password_hash, verify_password, create_access_token, Token
from pydantic import BaseModel, EmailStr

auth_router = APIRouter()

class RegisterUser(BaseModel):
    full_name: str
    email: EmailStr
    password: str
    role: Optional[str] = "student"  # Ignored on self-registration; defaults to student

@auth_router.post("/register", response_model=Token)
def register(user: RegisterUser, db: Session = Depends(get_db)):
    if db.query(User).filter(User.email == user.email).first():
        raise HTTPException(status_code=400, detail="Email already registered")
    hashed = get_password_hash(user.password)
    # Prevent unauthorized privilege escalation: self-registered accounts always receive 'student'.
    db_user = User(full_name=user.full_name, email=user.email, password_hash=hashed, role="student")
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    token = create_access_token({"sub": str(db_user.user_id)})
    return {"access_token": token, "token_type": "bearer"}

@auth_router.post("/login", response_model=Token)
def login(form: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == form.username).first()
    if not user or not verify_password(form.password, user.password_hash):
        raise HTTPException(status_code=400, detail="Incorrect email or password")
    token = create_access_token({"sub": str(user.user_id)})
    return {"access_token": token, "token_type": "bearer"}
