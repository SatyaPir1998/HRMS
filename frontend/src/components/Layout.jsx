import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Layout = ({ children }) => {
    const location = useLocation();

    const isActive = (path) => {
        return location.pathname === path ? 'bg-indigo-700' : 'hover:bg-indigo-600';
    };

    return (
        <div className="min-h-screen bg-gray-50 font-sans">
            <nav className="bg-indigo-800 text-white shadow-lg">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <div className="flex items-center">
                            <span className="font-bold text-xl tracking-tight">HRMS System</span>
                            <div className="ml-10 flex items-baseline space-x-4">
                                <Link
                                    to="/"
                                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${isActive('/')}`}
                                >
                                    Employees
                                </Link>
                                <Link
                                    to="/attendance"
                                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${isActive('/attendance')}`}
                                >
                                    Attendance
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {children}
            </main>
        </div>
    );
};

export default Layout;
