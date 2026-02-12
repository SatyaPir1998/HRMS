from pydantic import BaseModel, EmailStr, Field
from typing import Optional
from datetime import date as dt_date, datetime as dt_datetime
from enum import Enum

class AttendanceStatus(str, Enum):
    """Enumeration for attendance status."""
    PRESENT = "Present"
    ABSENT = "Absent"

class EmployeeBase(BaseModel):
    """
    Base Pydantic model for Employee data.
    Shared by creation and retrieval schemas.
    """
    employee_id: str = Field(..., description="Unique Employee ID assigned by HR")
    full_name: str = Field(..., min_length=2, description="Full name of the employee")
    email: EmailStr = Field(..., description="Official email address")
    department: str = Field(..., description="Department the employee belongs to")

class EmployeeCreate(EmployeeBase):
    """
    Schema for creating a new employee.
    Inherits fields from EmployeeBase.
    """
    pass

class Employee(EmployeeBase):
    """
    Schema for returning employee details.
    Includes the database ID.
    """
    id: str  # MongoDB _id

    class Config:
        from_attributes = True

class AttendanceBase(BaseModel):
    """
    Base Pydantic model for Attendance data.
    """
    date: dt_date = Field(..., description="Date of attendance")
    status: AttendanceStatus = Field(..., description="Status: Present or Absent")
    employee_id: str = Field(..., description="ID of the employee")

class AttendanceCreate(AttendanceBase):
    """Schema for marking attendance."""
    pass

class Attendance(AttendanceBase):
    """Schema for returning attendance records."""
    id: str

    class Config:
        from_attributes = True
