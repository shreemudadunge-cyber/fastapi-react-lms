from fastapi import APIRouter, Depends, HTTPException, UploadFile, File
from fastapi.responses import FileResponse
from sqlalchemy.orm import Session
from typing import List
from pathlib import Path
from app.database import get_db
from app.models.models import Course, CourseMaterial, Enrollment, User
from app.auth.auth import get_current_user
from pydantic import BaseModel, ConfigDict
import uuid, os

router = APIRouter()
MATERIALS_ROOT = Path("/tmp/lms_materials").resolve()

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
    model_config = ConfigDict(from_attributes=True)


def _require_course_access(course_id: int, current_user: User, db: Session) -> Course:
    course = db.query(Course).filter(Course.course_id == course_id).first()
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")
    if current_user.role == "admin":
        return course
    if current_user.role == "teacher" and course.teacher_id == current_user.user_id:
        return course
    enrolled = (
        db.query(Enrollment)
        .filter(Enrollment.course_id == course_id, Enrollment.student_id == current_user.user_id)
        .first()
    )
    if not enrolled:
        raise HTTPException(status_code=403, detail="Not authorized to access this course")
    return course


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
    db_course = Course(**course.model_dump())
    db.add(db_course)
    db.commit()
    db.refresh(db_course)
    return db_course

@router.get("/{course_id}/materials")
def get_materials(course_id: int, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    _require_course_access(course_id, current_user, db)
    mats = db.query(CourseMaterial).filter(CourseMaterial.course_id == course_id).all()
    return [
        {
            "material_id": m.material_id,
            "title": m.title,
            "content_type": m.content_type,
            "file_url": m.file_url,
            "uploaded_at": m.uploaded_at.isoformat() if m.uploaded_at else None,
        }
        for m in mats
    ]

@router.post("/{course_id}/materials")
def upload_material(
    course_id: int,
    title: str,
    content_type: str,
    file: UploadFile = File(...),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    course = db.query(Course).filter(Course.course_id == course_id).first()
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")
    if current_user.role not in ("teacher", "admin") or (
        current_user.role == "teacher" and course.teacher_id != current_user.user_id
    ):
        raise HTTPException(status_code=403, detail="Only the course instructor or admin can upload materials")
    upload_dir = MATERIALS_ROOT / str(course_id)
    upload_dir.mkdir(parents=True, exist_ok=True)
    ext = Path(file.filename or "").suffix.lower()
    if ext not in {".pdf", ".txt", ".md", ".mp4", ".png", ".jpg", ".jpeg", ".zip", ".docx", ".pptx"}:
        ext = ""
    mat = CourseMaterial(course_id=course_id, title=title, content_type=content_type, file_url="")
    db.add(mat)
    db.commit()
    db.refresh(mat)
    name = f"{mat.material_id}_{uuid.uuid4().hex[:8]}{ext}"
    path = (upload_dir / name).resolve()
    with open(path, "wb") as f:
        f.write(file.file.read())
    mat.file_url = f"/api/courses/{course_id}/materials/{mat.material_id}/download"
    db.commit()
    return {"material_id": mat.material_id, "file_url": mat.file_url, "stored_name": name}


@router.get("/{course_id}/materials/{material_id}/download")
def download_material(
    course_id: int,
    material_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    _require_course_access(course_id, current_user, db)
    mat = (
        db.query(CourseMaterial)
        .filter(CourseMaterial.material_id == material_id, CourseMaterial.course_id == course_id)
        .first()
    )
    if not mat:
        raise HTTPException(status_code=404, detail="Material not found")
    course_dir = (MATERIALS_ROOT / str(course_id)).resolve()
    if not course_dir.exists():
        raise HTTPException(status_code=404, detail="Material file not found")
    matches = sorted(course_dir.glob(f"{material_id}_*"))
    if not matches:
        raise HTTPException(status_code=404, detail="Material file not found")
    return FileResponse(str(matches[0]))
