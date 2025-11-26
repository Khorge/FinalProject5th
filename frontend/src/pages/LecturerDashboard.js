import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { 
  FaTachometerAlt, FaBook, FaEdit, FaFileAlt, FaUserCircle, 
  FaSignOutAlt, FaBars, FaPlus, FaTrash, FaSearch, FaEye 
} from 'react-icons/fa';

const LecturerDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard'); // Controls which view is shown
  const [user, setUser] = useState({ name: 'Lecturer', email: '' });

  // Mock Data to match your screenshots (We will replace this with DB data later)
  const [questions, setQuestions] = useState([
    { id: 1, course: 'Control Systems', text: 'Nomor berapakah ini?', date: '2025-02-16' },
    { id: 2, course: 'Control Systems', text: '(2000 x 3) : 4 x 0 = ...', date: '2025-02-16' }
  ]);

  const [exams, setExams] = useState([
    { id: 1, title: 'Try Out 01', course: 'Control Systems', questions: 2, time: '1 Minute', token: 'GETQB' }
  ]);

  const [results, setResults] = useState([
    { id: 1, title: 'Try Out 01', course: 'Control Systems', student: 'Bhabok', score: 'Pending' }
  ]);

  useEffect(() => {
    // Fetch User Info
    const token = localStorage.getItem('token');
    if (!token) navigate('/');
    // You can fetch real user data here using axios.get('/api/auth/me') if you build that route
  }, [navigate]);

  // --- SUB-COMPONENTS (THE VIEWS) ---

  // 1. DASHBOARD HOME VIEW (Matches Screenshot 3)
  const RenderDashboard = () => (
    <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
      {/* Account Info Card */}
      <div style={{ flex: 1, background: 'white', padding: '0', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
        <div style={{ padding: '15px', borderBottom: '1px solid #eee', fontWeight: 'bold', fontSize: '18px' }}>
          Account Information
        </div>
        <table style={{ width: '100%', padding: '15px', fontSize: '14px' }}>
          <tbody>
            <tr><td style={{ fontWeight: 'bold', padding: '8px' }}>Name</td><td>Bhabok (You)</td></tr>
            <tr><td style={{ fontWeight: 'bold', padding: '8px' }}>NIP</td><td>01234567</td></tr>
            <tr><td style={{ fontWeight: 'bold', padding: '8px' }}>Email</td><td>bhabok@mail.com</td></tr>
            <tr><td style={{ fontWeight: 'bold', padding: '8px' }}>Course</td><td>Control Systems</td></tr>
            <tr><td style={{ fontWeight: 'bold', padding: '8px' }}>Class List</td><td>1. OES116<br/>2. OES229</td></tr>
          </tbody>
        </table>
      </div>

      {/* Instructions Card */}
      <div style={{ flex: 1.5, background: 'white', padding: '0', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
        <div style={{ padding: '15px', background: '#f39c12', color: 'white', fontWeight: 'bold', fontSize: '18px' }}>
          Before You Kick Off:
        </div>
        <div style={{ padding: '20px', fontSize: '14px', lineHeight: '1.6' }}>
          <p>Welcome to Online Examination System. Here are some tips to get you through:</p>
          <ul>
            <li>First, all Questions are listed in the "Question Bank" section.</li>
            <li>You can manage questionnaires to setup examinations.</li>
            <li>Every examination should have its own name, date, and timing details.</li>
            <li>You need to copy and share the TOKEN code to students.</li>
            <li>Once students complete the exam, you can view details in "Exam Results".</li>
          </ul>
        </div>
      </div>
    </div>
  );

  // 2. QUESTION BANK VIEW (Matches Screenshot 2)
  const RenderQuestionBank = () => (
    <div style={{ background: 'white', padding: '20px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
        <button style={{ background: '#dd4b39', color: 'white', border: 'none', padding: '8px 15px' }}><FaTrash/> Bulk Delete</button>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button style={{ background: '#007bff', color: 'white', border: 'none', padding: '8px 15px' }} onClick={() => navigate('/create-question')}><FaPlus/> Create Questions</button>
          <button style={{ background: '#dc3545', color: 'white', border: 'none', padding: '8px 15px' }}>Reload</button>
        </div>
      </div>
      
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
        <thead style={{ background: '#f4f4f4', textAlign: 'left' }}>
          <tr>
            <th style={{ padding: '10px' }}>#</th>
            <th>Course</th>
            <th>Question</th>
            <th>Created Date</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {questions.map((q, i) => (
            <tr key={q.id} style={{ borderBottom: '1px solid #eee' }}>
              <td style={{ padding: '10px' }}>{i+1}</td>
              <td>{q.course}</td>
              <td>{q.text}</td>
              <td>{q.date}</td>
              <td>
                <button style={{ background: '#00a65a', color: 'white', border: 'none', padding: '5px 10px', marginRight: '5px' }}>Detail</button>
                <button style={{ background: '#f39c12', color: 'white', border: 'none', padding: '5px 10px' }}>Edit</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  // 3. EXAM MANAGEMENT VIEW (Matches Screenshot 4)
  const RenderExam = () => (
    <div style={{ background: 'white', padding: '20px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
        <button style={{ background: '#dd4b39', color: 'white', border: 'none', padding: '8px 15px' }}><FaTrash/> Bulk Delete</button>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button style={{ background: '#007bff', color: 'white', border: 'none', padding: '8px 15px' }} onClick={() => navigate('/create-exam')}><FaPlus/> Conduct New Exam</button>
        </div>
      </div>

      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
        <thead style={{ background: '#f4f4f4', textAlign: 'left' }}>
          <tr>
            <th style={{ padding: '10px' }}>#</th>
            <th>Exam Name</th>
            <th>Course</th>
            <th>Total Ques.</th>
            <th>Time</th>
            <th>Token</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {exams.map((ex, i) => (
            <tr key={ex.id} style={{ borderBottom: '1px solid #eee' }}>
              <td style={{ padding: '10px' }}>{i+1}</td>
              <td>{ex.title}</td>
              <td>{ex.course}</td>
              <td>{ex.questions}</td>
              <td>{ex.time}</td>
              <td><span style={{ background: '#605ca8', color: 'white', padding: '3px 8px', borderRadius: '3px', fontSize: '11px' }}>{ex.token}</span></td>
              <td>
                <button style={{ background: '#f39c12', color: 'white', border: 'none', padding: '5px 10px' }}><FaEdit/></button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  // 4. RESULTS VIEW (Matches Screenshot 1)
  const RenderResults = () => (
    <div style={{ background: 'white', padding: '20px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
      <button style={{ background: '#605ca8', color: 'white', border: 'none', padding: '8px 15px', marginBottom: '20px' }}>Reload</button>
      
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
        <thead style={{ background: '#f4f4f4', textAlign: 'left' }}>
          <tr>
            <th style={{ padding: '10px' }}>#</th>
            <th>Exam</th>
            <th>Course</th>
            <th>Student</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {results.map((res, i) => (
            <tr key={res.id} style={{ borderBottom: '1px solid #eee' }}>
              <td style={{ padding: '10px' }}>{i+1}</td>
              <td>{res.title}</td>
              <td>{res.course}</td>
              <td>{res.student}</td>
              <td>{res.score}</td>
              <td>
                <button 
                  onClick={() => navigate(`/exam-submissions/${res.id}`)}
                  style={{ background: '#00a65a', color: 'white', border: 'none', padding: '5px 10px' }}
                >
                  <FaEye/> View Results
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  // --- MAIN LAYOUT ---
  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: 'sans-serif', background: '#ecf0f5' }}>
      
      {/* 1. LEFT SIDEBAR (Dark) */}
      <div style={{ width: '230px', backgroundColor: '#222d32', color: '#b8c7ce', flexShrink: 0 }}>
        <div style={{ padding: '20px', display: 'flex', alignItems: 'center', background: '#222d32', borderBottom: '1px solid #1a2226' }}>
          <FaUserCircle size={40} style={{ marginRight: '10px' }} />
          <div>
            <div style={{ color: 'white', fontWeight: 'bold' }}>01234567</div>
            <div style={{ fontSize: '12px' }}><span style={{ color: '#00a65a' }}>●</span> Online</div>
          </div>
        </div>

        <div style={{ padding: '15px 20px', fontSize: '12px', textTransform: 'uppercase', background: '#1a2226', color: '#4b646f' }}>
          Main Menu
        </div>
        
        <div 
          onClick={() => setActiveTab('dashboard')}
          style={{ padding: '12px 20px', cursor: 'pointer', borderLeft: activeTab === 'dashboard' ? '3px solid #3c8dbc' : '3px solid transparent', background: activeTab === 'dashboard' ? '#1e282c' : 'transparent', color: activeTab === 'dashboard' ? '#fff' : '#b8c7ce' }}
        >
          <FaTachometerAlt style={{ marginRight: '10px' }} /> Dashboard
        </div>
        
        <div 
          onClick={() => setActiveTab('questionBank')}
          style={{ padding: '12px 20px', cursor: 'pointer', borderLeft: activeTab === 'questionBank' ? '3px solid #3c8dbc' : '3px solid transparent', background: activeTab === 'questionBank' ? '#1e282c' : 'transparent', color: activeTab === 'questionBank' ? '#fff' : '#b8c7ce' }}
        >
          <FaBook style={{ marginRight: '10px' }} /> Question Bank
        </div>

        <div 
          onClick={() => setActiveTab('exam')}
          style={{ padding: '12px 20px', cursor: 'pointer', borderLeft: activeTab === 'exam' ? '3px solid #3c8dbc' : '3px solid transparent', background: activeTab === 'exam' ? '#1e282c' : 'transparent', color: activeTab === 'exam' ? '#fff' : '#b8c7ce' }}
        >
          <FaEdit style={{ marginRight: '10px' }} /> Exam
        </div>

        <div style={{ padding: '15px 20px', fontSize: '12px', textTransform: 'uppercase', background: '#1a2226', color: '#4b646f', marginTop: '10px' }}>
          Reports
        </div>

        <div 
          onClick={() => setActiveTab('results')}
          style={{ padding: '12px 20px', cursor: 'pointer', borderLeft: activeTab === 'results' ? '3px solid #3c8dbc' : '3px solid transparent', background: activeTab === 'results' ? '#1e282c' : 'transparent', color: activeTab === 'results' ? '#fff' : '#b8c7ce' }}
        >
          <FaFileAlt style={{ marginRight: '10px' }} /> Exam Results
        </div>
      </div>

      {/* 2. MAIN CONTENT */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        
        {/* Top Navbar (Orange) */}
        <div style={{ height: '50px', backgroundColor: '#f39c12', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 20px', color: 'white' }}>
          <div style={{ display: 'flex', alignItems: 'center', fontSize: '20px', fontWeight: 'bold' }}>
            <span style={{ marginRight: '20px' }}>Online Exam System</span>
            <FaBars style={{ fontSize: '16px', cursor: 'pointer' }} />
          </div>
          <div style={{ cursor: 'pointer', display: 'flex', alignItems: 'center' }} onClick={() => { localStorage.removeItem('token'); navigate('/'); }}>
            <span style={{ marginRight: '10px' }}>Hi, Lecturer</span>
            <FaSignOutAlt />
          </div>
        </div>

        {/* Dynamic Content Area */}
        <div style={{ padding: '20px' }}>
          
          {/* Header Title */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h2 style={{ margin: 0, color: '#333' }}>
              {activeTab === 'dashboard' && 'Dashboard'}
              {activeTab === 'questionBank' && 'Question Bank'}
              {activeTab === 'exam' && 'Exam Management'}
              {activeTab === 'results' && 'Exam Results'}
              <span style={{ fontSize: '14px', color: '#777', marginLeft: '10px', fontWeight: 'normal' }}>
                {activeTab === 'dashboard' ? 'Application Data' : 'Control Panel'}
              </span>
            </h2>
            <div style={{ fontSize: '12px', color: '#777' }}>
              <FaTachometerAlt /> Home &gt; {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
            </div>
          </div>

          {/* Render The Selected View */}
          {activeTab === 'dashboard' && <RenderDashboard />}
          {activeTab === 'questionBank' && <RenderQuestionBank />}
          {activeTab === 'exam' && <RenderExam />}
          {activeTab === 'results' && <RenderResults />}

        </div>
      </div>
    </div>
  );
};

export default LecturerDashboard;