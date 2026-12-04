import os, smtplib, datetime as dt
from email.message import EmailMessage
from typing import Optional
import bcrypt, jwt
from dotenv import load_dotenv
from fastapi import FastAPI, Depends, HTTPException, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from pydantic import BaseModel, EmailStr, Field
from sqlalchemy import create_engine, Column, Integer, String, Text, DateTime
from sqlalchemy.orm import declarative_base, sessionmaker

load_dotenv()
env = os.getenv
engine = create_engine(env("DATABASE_URL"), pool_pre_ping=True)
Session = sessionmaker(bind=engine)
Base = declarative_base()

class Admin(Base):
    __tablename__ = "admins"
    id = Column(Integer, primary_key=True)
    email = Column(String(190), unique=True, nullable=False)
    password_hash = Column(String(255), nullable=False)
    role = Column(String(30), nullable=False, default="admin")

class Appointment(Base):
    __tablename__ = "appointments"
    id = Column(Integer, primary_key=True)
    name = Column(String(100)); phone = Column(String(20))
    email = Column(String(120), nullable=True)
    treatment = Column(String(100)); message = Column(Text, nullable=True)
    preferred_date = Column(String(20), nullable=True)
    status = Column(String(20), default="pending")
    created_at = Column(DateTime, default=dt.datetime.utcnow)

Base.metadata.create_all(engine)
with Session() as db:
    if not db.query(Admin).first():
        pw = bcrypt.hashpw(
            env("ADMIN_PASSWORD", "change-me").encode(),
            bcrypt.gensalt()
        ).decode()

        db.add(Admin(
            email=env("ADMIN_USER"),
            password_hash=pw,
            role="admin"
        ))
        db.commit()

app = FastAPI(title="Kumaran Siddha API")
app.add_middleware(CORSMiddleware, allow_origins=env("CORS_ORIGINS", "*").split(","),
                   allow_methods=["*"], allow_headers=["*"])

def get_db():
    with Session() as db:
        yield db

# ---------- SMTP ----------
def send_mail(to: str, subject: str, body: str):
    if not (env("SMTP_HOST") and to):
        return
    m = EmailMessage(); m["From"] = env("SMTP_USER"); m["To"] = to; m["Subject"] = subject
    m.set_content(body)
    try:
        with smtplib.SMTP(env("SMTP_HOST"), int(env("SMTP_PORT", 587))) as s:
            s.starttls(); s.login(env("SMTP_USER"), env("SMTP_PASS")); s.send_message(m)
    except Exception as e:
        print("SMTP error:", e)

# ---------- JWT ----------
bearer = HTTPBearer()
def make_token(user: str):
    return jwt.encode({"sub": user, "exp": dt.datetime.utcnow() + dt.timedelta(hours=8)},
                      env("JWT_SECRET"), algorithm="HS256")
def current_admin(c: HTTPAuthorizationCredentials = Depends(bearer)):
    try:
        return jwt.decode(c.credentials, env("JWT_SECRET"), algorithms=["HS256"])["sub"]
    except jwt.PyJWTError:
        raise HTTPException(401, "Invalid or expired token")

# ---------- Schemas ----------
class Login(BaseModel):
    email: str
    password: str

class AppointmentIn(BaseModel):
    name: str = Field(min_length=2, max_length=100)
    phone: str = Field(min_length=7, max_length=20)
    email: Optional[EmailStr] = None
    treatment: str; message: Optional[str] = None; preferred_date: Optional[str] = None
class StatusIn(BaseModel):
    status: str

# ---------- Routes ----------
@app.post("/api/auth/login")
def login(d: Login, db=Depends(get_db)):
    a = db.query(Admin).filter_by(email=d.email).first()

    if not a or not bcrypt.checkpw(
        d.password.encode(),
        a.password_hash.encode()
    ):
        raise HTTPException(401, "Wrong email or password")

    return {"token": make_token(a.email)}

@app.post("/api/appointments", status_code=201)
def book(d: AppointmentIn, bg: BackgroundTasks, db=Depends(get_db)):
    ap = Appointment(**d.model_dump()); db.add(ap); db.commit()
    bg.add_task(send_mail, env("CLINIC_EMAIL"), f"New appointment: {d.name}",
                f"Name: {d.name}\nPhone: {d.phone}\nTreatment: {d.treatment}\nDate: {d.preferred_date}\n\n{d.message or ''}")
    if d.email:
        bg.add_task(send_mail, d.email, "Kumaran Siddha Vaithiya Salai - request received",
                    f"Dear {d.name},\n\nWe received your appointment request and will call you soon.\n\nKumaran Siddha Vaithiya Salai")
    return {"id": ap.id}

@app.get("/api/appointments")
def list_all(_=Depends(current_admin), db=Depends(get_db)):
    rows = db.query(Appointment).order_by(Appointment.id.desc()).all()
    return [{c.name: str(getattr(r, c.name)) if getattr(r, c.name) is not None else "" for c in Appointment.__table__.columns} for r in rows]

@app.patch("/api/appointments/{aid}")
def set_status(aid: int, d: StatusIn, bg: BackgroundTasks, _=Depends(current_admin), db=Depends(get_db)):
    if d.status not in {"pending", "confirmed", "completed", "cancelled"}:
        raise HTTPException(400, "Bad status")
    ap = db.get(Appointment, aid)
    if not ap: raise HTTPException(404)
    ap.status = d.status; db.commit()
    if d.status == "confirmed" and ap.email:
        bg.add_task(send_mail, ap.email, "Appointment confirmed",
                    f"Dear {ap.name},\n\nYour appointment request is confirmed. We will contact you on {ap.phone}.\n\nKumaran Siddha Vaithiya Salai")
    return {"ok": True}
