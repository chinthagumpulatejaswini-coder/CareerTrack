from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI
from fastapi.security import HTTPBearer
from routes.students import router as students_router
from routes.auth import router as auth_router
from routes.register import router as register_router
from database import engine, Base
from models import user
from models import skill
from routes.skills import router as skills_router
from models import project 
from routes.project import router as projects_router 
from models import job_application 
from routes.job_application import router as job_applications_router
app = FastAPI(title="CareerTrack API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
security = HTTPBearer()

Base.metadata.create_all(bind=engine)

app.include_router(auth_router, prefix="/auth")
app.include_router(register_router, prefix="/auth")
app.include_router(students_router, prefix="/students")
app.include_router(skills_router, prefix="/students") 
app.include_router(projects_router, prefix="/students") 
app.include_router(job_applications_router, prefix="/students")

@app.get("/")
def home():
    return {
        "message": "Welcome to CareerTrack!"
    }
