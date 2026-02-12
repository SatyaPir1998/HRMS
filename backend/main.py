from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes import employees, attendance
import os
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(
    title="HRMS Lite API",
    description="A lightweight HRMS API for employee and attendance management.",
    version="1.0.0"
)

# CORS Configuration
# Load allowed origins from environment variable or default to common local ports
origins = os.getenv("CORS_ORIGINS", "http://localhost:3000,http://localhost:5173").split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routers
app.include_router(employees.router, tags=["Employees"], prefix="/api/employees")
app.include_router(attendance.router, tags=["Attendance"], prefix="/api/attendance")

@app.get("/")
async def root():
    return {"message": "Welcome to HRMS Lite API"}
