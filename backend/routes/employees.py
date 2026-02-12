from fastapi import APIRouter, HTTPException, Body
from typing import List
from database import database
from models import Employee, EmployeeCreate
from pymongo.errors import DuplicateKeyError

router = APIRouter()

@router.get("/", response_description="List all employees", response_model=List[Employee])
async def list_employees():
    """
    Retrieve a list of all employees from the database.
    """
    employees = []
    cursor = database.employees.find()
    async for document in cursor:
        document["id"] = str(document["_id"])
        employees.append(document)
    return employees

@router.post("/", response_description="Add new employee", response_model=Employee, status_code=201)
async def create_employee(employee: EmployeeCreate = Body(...)):
    """
    Create a new employee record.
    Checks for duplicate Employee ID and Email before insertion.
    """
    employee_dict = employee.dict()
    
    # Check for duplicate Employee ID
    existing_employee = await database.employees.find_one({"employee_id": employee.employee_id})
    if existing_employee:
        raise HTTPException(status_code=400, detail=f"Employee with ID {employee.employee_id} already exists")

    # Check for duplicate Email
    existing_email = await database.employees.find_one({"email": employee.email})
    if existing_email:
        raise HTTPException(status_code=400, detail=f"Employee with Email {employee.email} already exists")

    new_employee = await database.employees.insert_one(employee_dict)
    created_employee = await database.employees.find_one({"_id": new_employee.inserted_id})
    created_employee["id"] = str(created_employee["_id"])
    return created_employee

@router.delete("/{id}", response_description="Delete an employee")
async def delete_employee(id: str):
    """
    Delete an employee by their Employee ID.
    Also removes associated attendance records.
    """
    # Deleting by custom employee_id as per requirement
    delete_result = await database.employees.delete_one({"employee_id": id})

    if delete_result.deleted_count == 1:
        # Cascade delete attendance records to maintain data integrity
        await database.attendance.delete_many({"employee_id": id})
        return {"message": f"Employee {id} deleted successfully"}

    raise HTTPException(status_code=404, detail=f"Employee {id} not found")
