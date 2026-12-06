from fastapi import APIRouter, Depends, HTTPException, UploadFile, File
from sqlalchemy.orm import Session
from typing import List
from app.database import get_db
from app.models.models import Course, CourseMaterial, Enrollment, User
from app.auth.auth import get_current_user
from pydantic import BaseModel
import uuid, os

router = APIRouter()

class CourseCreate(BaseModel):
    course_code: str
    title: str
    description: str | None = None
    teacher_id: int

class CourseResponse(BaseModel):
    course_id: int
    course_code: str
    title: str
    description: str | None
    teacher_id: int
    class Config:
        orm_mode = True

@router.get("", response_model=List[CourseResponse])
def list_courses(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    if current_user.role == "student":
        enrolls = db.query(Enrollment).filter(Enrollment.student_id == current_user.user_id).all()
        ids = [e.course_id for e in enrolls]
        return db.query(Course).filter(Course.course_id.in_(ids)).all()
    return db.query(Course).all()

@router.post("", response_model=CourseResponse)
def create_course(course: CourseCreate, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    if current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Only admin can create courses")
    db_course = Course(**course.dict())
    db.add(db_course)
    db.commit()
    db.refresh(db_course)
    return db_course

@router.get("/{course_id}/materials")
def get_materials(course_id: int, db: Session = Depends(get_db)):
    mats = db.query(CourseMaterial).filter(CourseMaterial.course_id == course_id).all()
    return [{"material_id": m.material_id, "title": m.title, "content_type": m.content_type, "file_url": m.file_url, "uploaded_at": m.uploaded_at.isoformat()} for m in mats]

@router.post("/{course_id}/materials")
def upload_material(course_id: int, title: str, content_type: str, file: UploadFile = File(...), current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    if current_user.role != "teacher":
        raise HTTPException(status_code=403, detail="Only teachers can upload")
    upload_dir = f"/tmp/lms_materials/{course_id}"
    os.makedirs(upload_dir, exist_ok=True)
    ext = os.path.splitext(file.filename)[1]
    name = f"{uuid.uuid4()}{ext}"
    path = os.path.join(upload_dir, name)
    with open(path, "wb") as f:
        f.write(file.file.read())
    url = f"/static/materials/{course_id}/{name}"
    mat = CourseMaterial(course_id=course_id, title=title, content_type=content_type, file_url=url)
    db.add(mat)
    db.commit()
    db.refresh(mat)
    return {"material_id": mat.material_id, "file_url": url}
