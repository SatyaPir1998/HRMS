# HRMS System

A lightweight Human Resource Management System (HRMS) designed for efficient employee and attendance tracking. Built with modern web technologies for reliability and performance.

## Features
- **Employee Management**: Add, view, and remove employee records.
- **Attendance Tracking**: Mark daily attendance and view historical records.
- **Data Persistence**: Robust data validation and storage using MongoDB.
- **Responsive UI**: Clean, professional interface built with React and Tailwind CSS.
- **RESTful API**: Documented API endpoints served by FastAPI.

## Tech Stack
- **Frontend**: React (Vite), Tailwind CSS, Axios, React Router.
- **Backend**: Python (FastAPI), Pydantic, Motor (Async MongoDB).
- **Database**: MongoDB.

## Prerequisites
- Node.js (v18+)
- Python (v3.8+)
- MongoDB (running locally on default port 27017)

## Setup Instructions

### Backend
1.  Navigate to the `backend` directory:
    ```bash
    cd backend
    ```
2.  Create and activate a virtual environment:
    ```bash
    python -m venv venv
    # Windows:
    .\venv\Scripts\activate
    # Linux/Mac:
    source venv/bin/activate
    ```
3.  Install dependencies:
    ```bash
    pip install -r requirements.txt
    ```
4.  Configure Environment:
    - Ensure `.env` exists with `MONGO_DETAILS` and `CORS_ORIGINS`.
    - Default configuration is provided in the repository.
5.  Start the server:
    ```bash
    uvicorn main:app --reload --host 127.0.0.1 --port 8000
    ```
    API Docs: [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)

### Frontend
1.  Navigate to the `frontend` directory:
    ```bash
    cd frontend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Configure Environment:
    - Ensure `.env` exists with `VITE_API_URL`.
4.  Start the development server:
    ```bash
    npm run dev
    ```
    Access the app at [http://localhost:5173](http://localhost:5173).

## Project Structure
```
HRMS_Assigment/
├── backend/            # FastAPI Application
│   ├── routes/         # API Endpoints
│   ├── database.py     # MongoDB Connection
│   ├── main.py         # App Entry Point
│   ├── models.py       # Pydantic Schemas
│   └── requirements.txt
├── frontend/           # React Application
│   ├── src/
│   │   ├── components/ # Reusable UI Components
│   │   ├── pages/      # Route Pages
│   │   └── api.js      # API Integration
│   └── tailwind.config.js
└── README.md
```
