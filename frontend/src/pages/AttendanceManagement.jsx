import React, { useState, useEffect } from 'react';
import { getEmployees, getAttendance, markAttendance } from '../api';
import Layout from '../components/Layout';

const AttendanceManagement = () => {
    const [employees, setEmployees] = useState([]);
    const [selectedEmployee, setSelectedEmployee] = useState('');
    const [attendanceRecords, setAttendanceRecords] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [status, setStatus] = useState('Present');
    const [submitStatus, setSubmitStatus] = useState(null);

    useEffect(() => {
        const fetchEmployees = async () => {
            try {
                const response = await getEmployees();
                setEmployees(response.data);
            } catch (err) {
                console.error("Failed to fetch employees", err);
                setError("Failed to load employees.");
            }
        };
        fetchEmployees();
    }, []);

    useEffect(() => {
        if (selectedEmployee) {
            fetchAttendance(selectedEmployee);
        } else {
            setAttendanceRecords([]);
        }
    }, [selectedEmployee]);

    const fetchAttendance = async (employeeId) => {
        try {
            setLoading(true);
            const response = await getAttendance(employeeId);
            // Sort by date descending
            const sorted = response.data.sort((a, b) => new Date(b.date) - new Date(a.date));
            setAttendanceRecords(sorted);
            setError(null);
        } catch (err) {
            setError('Failed to fetch attendance records.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleMarkAttendance = async (e) => {
        e.preventDefault();
        if (!selectedEmployee) {
            setError("Please select an employee first.");
            return;
        }
        setSubmitStatus('submitting');
        try {
            await markAttendance({
                employee_id: selectedEmployee,
                date: date,
                status: status
            });
            setSubmitStatus('success');
            fetchAttendance(selectedEmployee); // Refresh list
            setTimeout(() => setSubmitStatus(null), 3000);
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.detail || 'Failed to mark attendance.');
            setSubmitStatus('error');
        }
    };

    return (
        <Layout>
            <div className="space-y-8">
                <header>
                    <h1 className="text-3xl font-bold text-gray-900">Attendance Management</h1>
                    <p className="mt-2 text-sm text-gray-600">Track and manage employee attendance.</p>
                </header>

                <div className="bg-white shadow rounded-lg p-6">
                    <div className="mb-6">
                        <label htmlFor="employee-select" className="block text-sm font-medium text-gray-700 mb-2">Select Employee</label>
                        <select
                            id="employee-select"
                            className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md border"
                            value={selectedEmployee}
                            onChange={(e) => setSelectedEmployee(e.target.value)}
                        >
                            <option value="">-- Select an Employee --</option>
                            {employees.map((emp) => (
                                <option key={emp.employee_id} value={emp.employee_id}>
                                    {emp.full_name} ({emp.employee_id})
                                </option>
                            ))}
                        </select>
                    </div>

                    {selectedEmployee && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t pt-6">
                            {/* Mark Attendance Form */}
                            <div>
                                <h3 className="text-lg font-medium text-gray-900 mb-4">Mark Attendance</h3>
                                <form onSubmit={handleMarkAttendance} className="space-y-4 bg-gray-50 p-4 rounded-md">
                                    <div>
                                        <label htmlFor="date" className="block text-sm font-medium text-gray-700">Date</label>
                                        <input
                                            type="date"
                                            id="date"
                                            required
                                            value={date}
                                            onChange={(e) => setDate(e.target.value)}
                                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="status" className="block text-sm font-medium text-gray-700">Status</label>
                                        <select
                                            id="status"
                                            value={status}
                                            onChange={(e) => setStatus(e.target.value)}
                                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
                                        >
                                            <option value="Present">Present</option>
                                            <option value="Absent">Absent</option>
                                        </select>
                                    </div>
                                    <button
                                        type="submit"
                                        disabled={submitStatus === 'submitting'}
                                        className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white 
                                            ${submitStatus === 'success' ? 'bg-green-600 hover:bg-green-700' : 'bg-indigo-600 hover:bg-indigo-700'}
                                            focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors`}
                                    >
                                        {submitStatus === 'submitting' ? 'Saving...' : submitStatus === 'success' ? 'Saved!' : 'Mark Attendance'}
                                    </button>
                                    {error && <p className="text-sm text-red-600 mt-2">{error}</p>}
                                </form>
                            </div>

                            {/* Attendance History */}
                            <div>
                                <h3 className="text-lg font-medium text-gray-900 mb-4">History</h3>
                                {loading ? (
                                    <p className="text-gray-500">Loading records...</p>
                                ) : attendanceRecords.length === 0 ? (
                                    <p className="text-gray-500 text-sm italic">No attendance records found for this employee.</p>
                                ) : (
                                    <div className="flow-root">
                                        <ul className="-my-5 divide-y divide-gray-200">
                                            {attendanceRecords.map((record) => (
                                                <li key={record.id} className="py-4">
                                                    <div className="flex items-center space-x-4">
                                                        <div className="flex-1 min-w-0">
                                                            <p className="text-sm font-medium text-gray-900 truncate">
                                                                {new Date(record.date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                                                            </p>
                                                        </div>
                                                        <div>
                                                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${record.status === 'Present' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                                                }`}>
                                                                {record.status}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </Layout>
    );
};

export default AttendanceManagement;
