from datetime import datetime
from typing import Optional, List
from pydantic import BaseModel
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.models import User, Enrollment, Course
from app.auth.auth import get_current_user

router = APIRouter()

class UserResponse(BaseModel):
    user_id: int
    full_name: str
    email: str
    role: str
    created_at: Optional[datetime] = None
    class Config:
        from_attributes = True

@router.get("/me", response_model=UserResponse)
def read_me(current_user: User = Depends(get_current_user)):
    return current_user

@router.get("/me/enrollments")
def my_enrollments(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    if current_user.role == "student":
        enrolls = db.query(Enrollment).filter(Enrollment.student_id == current_user.user_id).all()
        result = []
        for e in enrolls:
            course = db.query(Course).filter(Course.course_id == e.course_id).first()
            teacher = db.query(User).filter(User.user_id == course.teacher_id).first() if course else None
            result.append({
                "enrollment_id": e.enrollment_id,
                "course_id": e.course_id,
                "course_code": course.course_code if course else "",
                "title": course.title if course else "Course",
                "description": course.description if course else "",
                "teacher_name": teacher.full_name if teacher else "Instructor",
                "progress_percentage": e.progress_percentage,
                "enrolled_date": e.enrolled_date.isoformat() if e.enrolled_date else None,
            })
        return result
    elif current_user.role == "teacher":
        taught = db.query(Course).filter(Course.teacher_id == current_user.user_id).all()
        return [{
            "course_id": c.course_id,
            "course_code": c.course_code,
            "title": c.title,
            "description": c.description,
            "teacher_name": current_user.full_name,
            "progress_percentage": 100,
            "enrolled_date": c.created_at.isoformat() if c.created_at else None,
        } for c in taught]
    else:
        all_courses = db.query(Course).all()
        return [{
            "course_id": c.course_id,
            "course_code": c.course_code,
            "title": c.title,
            "description": c.description,
            "teacher_name": "Instructor",
            "progress_percentage": 100,
            "enrolled_date": c.created_at.isoformat() if c.created_at else None,
        } for c in all_courses]
