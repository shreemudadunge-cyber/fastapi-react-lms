# FastAPI + React LMS

A full-stack Learning Management System pairing a **FastAPI + SQLAlchemy + Alembic** REST backend (with JWT authentication and bcrypt password hashing) and a **React 18 + Vite + Tailwind CSS** frontend.

---

## Features

- **Authentication & Security:** JWT bearer token authentication (`python-jose`), bcrypt password hashing (`bcrypt`/`passlib`), and protected routes.
- **Course & Academic API:** Modular FastAPI routers for users, courses, assignments, and submissions (`backend/app/routers/`).
- **Database Migrations:** SQLAlchemy ORM models managed with Alembic (`backend/alembic/`).
- **React Client:** Authentication flows (`Login`, `Register`) and course dashboard (`MyCourses`) using React Router and Lucide icons.

---

## Tech Stack

- **Backend:** Python, FastAPI, Uvicorn, SQLAlchemy, Alembic, Pydantic, `python-jose`, `passlib[bcrypt]`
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
└── frontend/
    ├── src/                 # React pages & API client
    ├── package.json
    ├── vite.config.js
    └── .env.example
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
# Set JWT_SECRET_KEY in .env

alembic upgrade head
uvicorn app.main:app --reload --port 8000
```

### 2. Frontend

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```
