import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

const ExamSubmissions = () => {
  const { examId } = useParams(); // Get Exam ID from URL
  const navigate = useNavigate();
  const [submissions, setSubmissions] = useState([]);

  useEffect(() => {
    const fetchSubmissions = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/submissions/exam/${examId}`);
        setSubmissions(res.data);
      } catch (err) {
        console.error("Error fetching submissions", err);
      }
    };
    fetchSubmissions();
  }, [examId]);

  return (
    <div style={{ padding: '20px', maxWidth: '1000px', margin: 'auto' }}>
      <button onClick={() => navigate('/lecturer-dashboard')}>&larr; Back to Dashboard</button>
      <h2>Exam Submissions</h2>
      
      {submissions.length === 0 ? <p>No submissions yet.</p> : (
        <table border="1" cellPadding="10" style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
          <thead>
            <tr style={{ background: '#f4f4f4' }}>
              <th>Student Name</th>
              <th>Email</th>
              <th>Submitted At</th>
              <th>Status</th>
              <th>Total Score</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {submissions.map(sub => (
              <tr key={sub._id}>
                <td>{sub.student.name}</td>
                <td>{sub.student.email}</td>
                <td>{new Date(sub.createdAt).toLocaleString()}</td>
                <td>
                  <span style={{ 
                    padding: '5px 10px', 
                    borderRadius: '4px', 
                    color: 'white',
                    background: sub.status === 'Graded' ? 'green' : 'orange' 
                  }}>
                    {sub.status}
                  </span>
                </td>
                <td>{sub.status === 'Graded' ? sub.totalScore : '-'}</td>
                <td>
                  <button 
                    onClick={() => navigate('/grade-paper', { state: { submission: sub } })}
                    style={{ padding: '5px 10px', background: '#007bff', color: 'white', border: 'none', cursor: 'pointer' }}
                  >
                    Grade Paper
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ExamSubmissions;