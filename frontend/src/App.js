import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import Pages
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard'; // <--- NEW IMPORT
import LecturerDashboard from './pages/LecturerDashboard';
import CreateExam from './pages/CreateExam';
import ExamSubmissions from './pages/ExamSubmissions';
import GradePaper from './pages/GradePaper';
import StudentDashboard from './pages/StudentDashboard';
import TakeExam from './pages/TakeExam';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Public Route */}
          <Route path="/" element={<Login />} />

          {/* Admin Routes */}
          <Route path="/admin-dashboard" element={<AdminDashboard />} />

          {/* Lecturer Routes */}
          <Route path="/lecturer-dashboard" element={<LecturerDashboard />} />
          <Route path="/create-exam" element={<CreateExam />} />
          <Route path="/exam-submissions/:examId" element={<ExamSubmissions />} />
          <Route path="/grade-paper" element={<GradePaper />} />

          {/* Student Routes */}
          <Route path="/student-dashboard" element={<StudentDashboard />} />
          <Route path="/take-exam/:id" element={<TakeExam />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;