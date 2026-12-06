from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app.database import get_db
from app.models.models import Assignment, Course, Enrollment, User
from app.auth.auth import get_current_user
from pydantic import BaseModel, ConfigDict
from datetime import datetime

router = APIRouter()

class AssignmentCreate(BaseModel):
    title: str
    description: str | None = None
    total_marks: int
    due_date: datetime

class AssignmentResponse(BaseModel):
    assignment_id: int
    title: str
    description: str | None
    total_marks: int
    due_date: datetime
    model_config = ConfigDict(from_attributes=True)

@router.get("/{course_id}/assignments", response_model=List[AssignmentResponse])
def list_assignments(course_id: int, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    course = db.query(Course).filter(Course.course_id == course_id).first()
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")
    if current_user.role == "student":
        enrolled = db.query(Enrollment).filter(
            Enrollment.course_id == course_id,
            Enrollment.student_id == current_user.user_id,
        ).first()
        if not enrolled:
            raise HTTPException(status_code=403, detail="Not enrolled in this course")
    elif current_user.role == "teacher" and course.teacher_id != current_user.user_id:
        raise HTTPException(status_code=403, detail="Not authorized for this course")
    return db.query(Assignment).filter(Assignment.course_id == course_id).all()

@router.post("/{course_id}/assignments", response_model=AssignmentResponse)
def create_assignment(course_id: int, payload: AssignmentCreate, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    if current_user.role != "teacher":
        raise HTTPException(status_code=403, detail="Only teachers can create")
    course = db.query(Course).filter(Course.course_id == course_id, Course.teacher_id == current_user.user_id).first()
    if not course:
        raise HTTPException(status_code=404, detail="Course not found or not yours")
    assign = Assignment(course_id=course_id, **payload.model_dump())
    db.add(assign)
    db.commit()
    db.refresh(assign)
    return assign
