import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { FaBook, FaClock, FaCheckCircle, FaSignOutAlt } from 'react-icons/fa';

const StudentDashboard = () => {
  const navigate = useNavigate();
  const [exams, setExams] = useState([]);
  const [student, setStudent] = useState({});

  useEffect(() => {
    // 1. Get Student Info
    const storedStudent = localStorage.getItem('student');
    if (storedStudent) setStudent(JSON.parse(storedStudent));

    // 2. Fetch Assigned Exams
    const fetchExams = async () => {
        const token = localStorage.getItem('token');
        try {
            // Using the new Backend route
            const res = await axios.get('http://localhost:5000/api/exams/student', {
                headers: { 'x-auth-token': token }
            });
            setExams(res.data);
        } catch (err) {
            console.error("Error fetching exams", err);
        }
    };
    fetchExams();
  }, []);

  return (
    <div style={{ background: '#f3f4f6', minHeight: '100vh', fontFamily: 'Arial, sans-serif' }}>
      
      {/* Header */}
      <div style={{ background: '#fff', padding: '15px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
        <div style={{ fontWeight: 'bold', fontSize: '20px', color: '#333' }}>Student Portal</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <span style={{ color: '#555' }}>Welcome, <b>{student.name}</b> ({student.studentId})</span>
            <button onClick={() => { localStorage.clear(); navigate('/'); }} style={{ border: 'none', background: 'transparent', color: '#dd4b39', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}>
                <FaSignOutAlt/> Logout
            </button>
        </div>
      </div>

      {/* Exam Grid */}
      <div style={{ maxWidth: '1000px', margin: '40px auto', padding: '0 20px' }}>
        <h2 style={{ color: '#333', marginBottom: '20px' }}>My Assigned Exams</h2>
        
        {exams.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '50px', background: 'white', borderRadius: '8px' }}>No exams assigned to your class ({student.classEnrolled || 'Unknown'}).</div>
        ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
                {exams.map(exam => (
                    <div key={exam._id} style={{ background: 'white', borderRadius: '10px', overflow: 'hidden', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', transition: 'transform 0.2s' }}>
                        <div style={{ background: '#007bff', padding: '15px', color: 'white' }}>
                            <div style={{ fontSize: '18px', fontWeight: 'bold' }}>{exam.title}</div>
                            <div style={{ fontSize: '12px', opacity: 0.8 }}>Class: {exam.assignedToClass}</div>
                        </div>
                        <div style={{ padding: '20px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '10px', color: '#666' }}>
                                <FaClock style={{ marginRight: '10px', color: '#f39c12' }}/> {exam.durationMinutes} Minutes
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '20px', color: '#666' }}>
                                <FaBook style={{ marginRight: '10px', color: '#00a65a' }}/> {exam.questions.length} Questions
                            </div>
                            
                            <button 
                                onClick={() => navigate(`/student/instructions/${exam._id}`)} // SEND ID HERE
                                style={{ width: '100%', padding: '12px', background: '#28a745', color: 'white', border: 'none', borderRadius: '5px', fontSize: '16px', cursor: 'pointer', fontWeight: 'bold' }}
                            >
                                Take Exam
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        )}
      </div>
    </div>
  );
};

export default StudentDashboard;