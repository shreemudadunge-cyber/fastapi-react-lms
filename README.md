# FastAPI + React LMS

A full-stack Learning Management System pairing a **FastAPI + SQLAlchemy + Alembic** REST backend (with JWT authentication and bcrypt password hashing) and a **React 18 + Vite + Tailwind CSS** frontend.

---

## Features

- **Role-Safe Authentication:** JWT bearer token authentication (`python-jose`), bcrypt password hashing, and student-default self-registration (`POST /api/auth/register` always assigns the `student` role).
- **Protected Course & Material Endpoints:** Authenticated routes for courses, assignments, submissions, and course material upload/download with enrollment and instructor ownership checks.
- **Database Migrations:** SQLAlchemy ORM models managed with Alembic (`backend/alembic/`).
- **React Client:** Authentication flows (`Login`, `Register`) and course dashboard (`MyCourses`) built with React Router and `VITE_API_URL` environment support.

---

## Tech Stack

- **Backend:** Python, FastAPI, Uvicorn, SQLAlchemy, Alembic, Pydantic v2, `python-jose`, `passlib[bcrypt]`
- **Frontend:** React 18, Vite, React Router, Tailwind CSS, Lucide React

---

## Project Structure

```text
fastapi-react-lms/
├── backend/
│   ├── alembic/             # Database migrations
│   ├── app/
│   │   ├── auth/            # JWT & password hashing helpers
│   │   ├── models/          # SQLAlchemy models
│   │   ├── routers/         # Users, courses, assignments, submissions APIs
│   │   ├── database.py
│   │   └── main.py
│   ├── alembic.ini
│   ├── requirements.txt
│   └── .env.example
├── frontend/
│   ├── src/                 # React pages & API client
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── .env.example
└── LICENSE
```

---

## Local Setup

### 1. Backend

```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt

cp .env.example .env
# Set JWT_SECRET_KEY and CORS_ORIGINS in .env

alembic upgrade head
uvicorn app.main:app --reload --port 8000
```

*(Uses SQLite by default; uncomment `mysqlclient` in `requirements.txt` only if connecting to MySQL.)*

### 2. Frontend

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

To create a production build:

```bash
npm run build
```
