import React from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import Teachers from './pages/Teachers';
import Courses from './pages/Courses';
import Students from './pages/Students';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <nav className="bg-blue-600 p-4 text-white">
          <ul className="flex space-x-6">
            <li><NavLink to="/teachers" className="hover:underline">Teachers</NavLink></li>
            <li><NavLink to="/courses" className="hover:underline">Courses</NavLink></li>
            <li><NavLink to="/students" className="hover:underline">Students</NavLink></li>
          </ul>
        </nav>
        <Routes>
          <Route path="/" element={<Teachers />} />
          <Route path="/teachers" element={<Teachers />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/students" element={<Students />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
