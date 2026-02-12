import React, { useState, useEffect } from 'react';
import { getEmployees, createEmployee, deleteEmployee } from '../api';
import Layout from '../components/Layout';

const EmployeeManagement = () => {
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [newEmployee, setNewEmployee] = useState({
        employee_id: '',
        full_name: '',
        email: '',
        department: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const fetchEmployees = async () => {
        try {
            setLoading(true);
            const response = await getEmployees();
            setEmployees(response.data);
            setError(null);
        } catch (err) {
            setError('Failed to fetch employees. Please make sure the backend is running.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEmployees();
    }, []);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setNewEmployee((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            await createEmployee(newEmployee);
            setNewEmployee({ employee_id: '', full_name: '', email: '', department: '' });
            fetchEmployees(); // Refresh list
        } catch (err) {
            setError(err.response?.data?.detail || 'Failed to add employee.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this employee?")) return;
        try {
            // Using employee_id for deletion based on API design
            await deleteEmployee(id);
            fetchEmployees();
        } catch (err) {
            setError('Failed to delete employee.');
        }
    };

    return (
        <Layout>
            <div className="space-y-8">
                <header>
                    <h1 className="text-3xl font-bold text-gray-900">Employee Management</h1>
                    <p className="mt-2 text-sm text-gray-600">Manage your organization's workforce.</p>
                </header>

                {error && (
                    <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded shadow-sm">
                        <div className="flex">
                            <div className="ml-3">
                                <p className="text-sm text-red-700">{error}</p>
                            </div>
                        </div>
                    </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Add Employee Form */}
                    <div className="lg:col-span-1">
                        <div className="bg-white shadow rounded-lg p-6 sticky top-8">
                            <h2 className="text-lg font-medium text-gray-900 mb-4">Add New Employee</h2>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label htmlFor="employee_id" className="block text-sm font-medium text-gray-700">Employee ID</label>
                                    <input
                                        type="text"
                                        name="employee_id"
                                        id="employee_id"
                                        required
                                        value={newEmployee.employee_id}
                                        onChange={handleInputChange}
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
                                        placeholder="EMP001"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="full_name" className="block text-sm font-medium text-gray-700">Full Name</label>
                                    <input
                                        type="text"
                                        name="full_name"
                                        id="full_name"
                                        required
                                        value={newEmployee.full_name}
                                        onChange={handleInputChange}
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
                                        placeholder="John Doe"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
                                    <input
                                        type="email"
                                        name="email"
                                        id="email"
                                        required
                                        value={newEmployee.email}
                                        onChange={handleInputChange}
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
                                        placeholder="john@example.com"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="department" className="block text-sm font-medium text-gray-700">Department</label>
                                    <input
                                        type="text"
                                        name="department"
                                        id="department"
                                        required
                                        value={newEmployee.department}
                                        onChange={handleInputChange}
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
                                        placeholder="Engineering"
                                    />
                                </div>
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 ${isSubmitting ? 'opacity-75 cursor-not-allowed' : ''}`}
                                >
                                    {isSubmitting ? 'Adding...' : 'Add Employee'}
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* Employee List */}
                    <div className="lg:col-span-2">
                        <div className="bg-white shadow rounded-lg overflow-hidden">
                            <div className="px-6 py-4 border-b border-gray-200">
                                <h3 className="text-lg font-medium text-gray-900">Registered Employees</h3>
                            </div>
                            {loading ? (
                                <div className="p-8 text-center text-gray-500">Loading employees...</div>
                            ) : employees.length === 0 ? (
                                <div className="p-8 text-center text-gray-500">No employees found. Add one to get started.</div>
                            ) : (
                                <ul className="divide-y divide-gray-200">
                                    {employees.map((emp) => (
                                        <li key={emp.employee_id} className="px-6 py-4 hover:bg-gray-50 transition-colors duration-150">
                                            <div className="flex items-center justify-between">
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-sm font-medium text-indigo-600 truncate">{emp.full_name}</p>
                                                    <p className="text-sm text-gray-500 truncate">{emp.email}</p>
                                                    <div className="mt-1 flex items-center text-xs text-gray-400 space-x-2">
                                                        <span className="bg-gray-100 px-2 py-0.5 rounded text-gray-600 font-medium">{emp.employee_id}</span>
                                                        <span>&bull;</span>
                                                        <span>{emp.department}</span>
                                                    </div>
                                                </div>
                                                <div className="ml-4 flex-shrink-0">
                                                    <button
                                                        onClick={() => handleDelete(emp.employee_id)}
                                                        className="text-red-600 hover:text-red-900 text-sm font-medium bg-red-50 hover:bg-red-100 px-3 py-1 rounded transition-colors"
                                                    >
                                                        Delete
                                                    </button>
                                                </div>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default EmployeeManagement;
