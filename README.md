# Kumaran Siddha Vaithiya Salai: full-stack website

React + Tailwind + Framer Motion + Three.js (frontend) · FastAPI + MySQL + JWT + SMTP (backend)

## 1. Database
Create the database (tables are auto-created on first run):
    mysql -u root -p < backend/schema.sql

## 2. Backend
    cd backend
    python -m venv venv && source venv/bin/activate     # Windows: venv\Scripts\activate
    pip install -r requirements.txt
    cp .env.example .env        # edit DB password, JWT_SECRET, admin login, SMTP
    uvicorn main:app --reload --port 8000
API docs: http://localhost:8000/docs

## 3. Frontend
    cd frontend
    npm install
    npm run dev                 # http://localhost:5173
Admin dashboard: http://localhost:5173/#/admin (login = ADMIN_USER / ADMIN_PASSWORD from .env)

## Features
- Tamil / English switch, 3D floating-leaf hero, animated sections
- Appointment form -> saved in MySQL -> email to clinic (+ confirmation to patient if email given)
- JWT-protected admin: view appointments, set status (patient is emailed on "confirmed")

## Before going live
- Replace phone, address, doctor details and YouTube links in frontend/src (App.jsx, content.js)
- Gmail SMTP needs an "App password". Use a strong JWT_SECRET and admin password, and serve over HTTPS.
- Production: `npm run build`, serve frontend/dist with nginx and proxy /api to uvicorn.
