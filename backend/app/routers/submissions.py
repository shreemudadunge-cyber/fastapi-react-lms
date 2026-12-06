from fastapi import APIRouter, Depends, HTTPException, UploadFile, File
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.models import Submission, Assignment, User
from app.auth.auth import get_current_user
import uuid, os

router = APIRouter()

@router.post("/assignments/{assignment_id}/submit")
def submit(assignment_id: int, file: UploadFile = File(...), current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    if current_user.role != "student":
        raise HTTPException(status_code=403, detail="Only students can submit")
    assignment = db.query(Assignment).filter(Assignment.assignment_id == assignment_id).first()
    if not assignment:
        raise HTTPException(status_code=404, detail="Assignment not found")
    dir_path = f"/tmp/lms_submissions/{assignment_id}"
    os.makedirs(dir_path, exist_ok=True)
    ext = os.path.splitext(file.filename)[1]
    name = f"{uuid.uuid4()}{ext}"
    path = os.path.join(dir_path, name)
    with open(path, "wb") as f:
        f.write(file.file.read())
    url = f"/static/submissions/{assignment_id}/{name}"
    sub = Submission(assignment_id=assignment_id, student_id=current_user.user_id, submission_file_url=url)
    db.add(sub)
    db.commit()
    db.refresh(sub)
    return {"submission_id": sub.submission_id, "file_url": url}

@router.get("/assignments/{assignment_id}/submissions")
def view_subs(assignment_id: int, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    if current_user.role != "teacher":
        raise HTTPException(status_code=403, detail="Only teachers can view")
    subs = db.query(Submission).filter(Submission.assignment_id == assignment_id).all()
    return [{"submission_id": s.submission_id, "student_id": s.student_id, "url": s.submission_file_url, "submitted_at": s.submitted_at.isoformat(), "marks_obtained": s.marks_obtained, "teacher_feedback": s.teacher_feedback} for s in subs]

@router.put("/submissions/{submission_id}/grade")
def grade(submission_id: int, marks_obtained: int, feedback: str | None = None, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    if current_user.role != "teacher":
        raise HTTPException(status_code=403, detail="Only teachers can grade")
    sub = db.query(Submission).filter(Submission.submission_id == submission_id).first()
    if not sub:
        raise HTTPException(status_code=404, detail="Submission not found")
    sub.marks_obtained = marks_obtained
    sub.teacher_feedback = feedback
    db.commit()
    return {"status": "graded", "submission_id": submission_id}
