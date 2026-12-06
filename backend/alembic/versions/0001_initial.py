"""initial schema"""
from alembic import op
import sqlalchemy as sa
import enum

revision = '0001_initial'
down_revision = None
branch_labels = None
depends_on = None

class RoleEnum(enum.Enum):
    admin = "admin"
    teacher = "teacher"
    student = "student"

def upgrade():
    op.create_table('users',
        sa.Column('user_id', sa.Integer, primary_key=True),
        sa.Column('full_name', sa.String(255), nullable=False),
        sa.Column('email', sa.String(255), unique=True, nullable=False),
        sa.Column('password_hash', sa.String(255), nullable=False),
        sa.Column('role', sa.Enum(RoleEnum), nullable=False),
        sa.Column('created_at', sa.DateTime, server_default=sa.func.now()),
    )
    op.create_table('courses',
        sa.Column('course_id', sa.Integer, primary_key=True),
        sa.Column('course_code', sa.String(50), nullable=False),
        sa.Column('title', sa.String(255), nullable=False),
        sa.Column('description', sa.Text),
        sa.Column('teacher_id', sa.Integer, sa.ForeignKey('users.user_id'), nullable=False),
        sa.Column('created_at', sa.DateTime, server_default=sa.func.now()),
    )
    op.create_table('enrollments',
        sa.Column('enrollment_id', sa.Integer, primary_key=True),
        sa.Column('student_id', sa.Integer, sa.ForeignKey('users.user_id'), nullable=False),
        sa.Column('course_id', sa.Integer, sa.ForeignKey('courses.course_id'), nullable=False),
        sa.Column('enrolled_date', sa.DateTime, server_default=sa.func.now()),
        sa.Column('progress_percentage', sa.Integer, server_default='0'),
    )
    op.create_table('course_materials',
        sa.Column('material_id', sa.Integer, primary_key=True),
        sa.Column('course_id', sa.Integer, sa.ForeignKey('courses.course_id'), nullable=False),
        sa.Column('title', sa.String(255), nullable=False),
        sa.Column('content_type', sa.Enum('pdf', 'video', 'link'), nullable=False),
        sa.Column('file_url', sa.String(500), nullable=False),
        sa.Column('uploaded_at', sa.DateTime, server_default=sa.func.now()),
    )
    op.create_table('assignments',
        sa.Column('assignment_id', sa.Integer, primary_key=True),
        sa.Column('course_id', sa.Integer, sa.ForeignKey('courses.course_id'), nullable=False),
        sa.Column('title', sa.String(255), nullable=False),
        sa.Column('description', sa.Text),
        sa.Column('total_marks', sa.Integer, nullable=False),
        pa.Column('due_date', sa.DateTime, nullable=False),
    )
    op.create_table('submissions',
        sa.Column('submission_id', sa.Integer, primary_key=True),
        sa.Column('assignment_id', sa.Integer, sa.ForeignKey('assignments.assignment_id'), nullable=False),
        sa.Column('student_id', sa.Integer, sa.ForeignKey('users.user_id'), nullable=False),
        sa.Column('submission_file_url', sa.String(500), nullable=False),
        sa.Column('submitted_at', sa.DateTime, server_default=sa.func.now()),
        sa.Column('marks_obtained', sa.Integer, nullable=True),
        sa.Column('teacher_feedback', sa.Text, nullable=True),
    )

def downgrade():
    op.drop_table('submissions')
    op.drop_table('assignments')
    op.drop_table('course_materials')
    op.drop_table('enrollments')
    op.drop_table('courses')
    op.drop_table('users')
