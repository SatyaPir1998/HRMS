import httpx
import time

BASE_URL = "http://127.0.0.1:8000/api"

def test_api():
    print("Testing API...")
    
    # 1. Create Employee
    print("1. Creating Employee...")
    employee_data = {
        "employee_id": f"TEST_{int(time.time())}",
        "full_name": "Test User",
        "email": f"test_{int(time.time())}@example.com",
        "department": "QA"
    }
    try:
        response = httpx.post(f"{BASE_URL}/employees/", json=employee_data)
        if response.status_code == 201:
            print("   Success: Employee created.")
            created_emp = response.json()
            emp_id = created_emp['employee_id']
        else:
            print(f"   Failed: {response.status_code} - {response.text}")
            return
    except Exception as e:
        print(f"   Error: {e}")
        return

    # 2. Get Employees
    print("2. Fetching Employees...")
    response = httpx.get(f"{BASE_URL}/employees/")
    if response.status_code == 200:
        employees = response.json()
        print(f"   Success: Fetched {len(employees)} employees.")
        found = any(e['employee_id'] == emp_id for e in employees)
        if found:
            print("   Persistence Check: Created employee found in list.")
        else:
            print("   Persistence Check Failed: Created employee NOT found.")
    else:
        print(f"   Failed: {response.status_code}")

    # 3. Clean up (Delete)
    print(f"3. Deleting Employee {emp_id}...")
    response = httpx.delete(f"{BASE_URL}/employees/{emp_id}")
    if response.status_code == 200:
        print("   Success: Employee deleted.")
    else:
        print(f"   Failed: {response.status_code} - {response.text}")

if __name__ == "__main__":
    test_api()
