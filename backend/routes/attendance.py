from fastapi import APIRouter, HTTPException, Body
from typing import List
from database import database
from models import Attendance, AttendanceCreate
from datetime import datetime

router = APIRouter()

@router.get("/{employee_id}", response_description="View attendance records for an employee", response_model=List[Attendance])
async def get_attendance(employee_id: str):
    """
    Get all attendance records for a specific employee.
    """
    attendance_records = []
    cursor = database.attendance.find({"employee_id": employee_id})
    async for document in cursor:
        document["id"] = str(document["_id"])
        attendance_records.append(document)
    return attendance_records

@router.post("/", response_description="Mark attendance", response_model=Attendance, status_code=201)
async def mark_attendance(attendance: AttendanceCreate = Body(...)):
    """
    Mark attendance for an employee.
    If a record already exists for the same date and employee, it updates the status.
    """
    attendance_dict = attendance.dict()
    
    # Validate that employee exists
    employee = await database.employees.find_one({"employee_id": attendance.employee_id})
    if not employee:
        raise HTTPException(status_code=404, detail="Employee not found")

    # Normalize date to midnight to ensure one record per day
    attendance_dict["date"] = datetime.combine(attendance.date, datetime.min.time()) 

    # Check update existing record or create new
    existing_record = await database.attendance.find_one({
        "employee_id": attendance.employee_id,
        "date": attendance_dict["date"]
    })
    
    if existing_record:
         # Update existing record
         await database.attendance.update_one(
             {"_id": existing_record["_id"]},
             {"$set": {"status": attendance.status}}
         )
         updated_record = await database.attendance.find_one({"_id": existing_record["_id"]})
         updated_record["id"] = str(updated_record["_id"])
         return updated_record

    new_attendance = await database.attendance.insert_one(attendance_dict)
    created_attendance = await database.attendance.find_one({"_id": new_attendance.inserted_id})
    created_attendance["id"] = str(created_attendance["_id"])
    return created_attendance
