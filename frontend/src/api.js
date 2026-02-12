import axios from 'axios';

// Load API URL from environment variable (Vite) or fallback to local dev URL
// Ideally, use http://127.0.0.1:8000 to avoid localhost resolution issues on Windows
const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api';

// Create Axios instance with default configuration
const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const getEmployees = () => api.get('/employees/');
export const createEmployee = (employee) => api.post('/employees/', employee);
export const deleteEmployee = (id) => api.delete(`/employees/${id}`);

export const getAttendance = (employeeId) => api.get(`/attendance/${employeeId}`);
export const markAttendance = (attendance) => api.post('/attendance/', attendance);

export default api;
