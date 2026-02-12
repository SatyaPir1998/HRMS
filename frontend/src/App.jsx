import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import EmployeeManagement from './pages/EmployeeManagement';
import AttendanceManagement from './pages/AttendanceManagement';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<EmployeeManagement />} />
        <Route path="/attendance" element={<AttendanceManagement />} />
      </Routes>
    </Router>
  );
}

export default App;
