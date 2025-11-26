import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { FaUniversity, FaChalkboardTeacher, FaUserGraduate, FaBook, FaFileAlt, FaClipboardList, FaUsers, FaCogs, FaBuilding } from 'react-icons/fa';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    department: 0, class: 0, lecturer: 0, student: 0,
    course: 0, question: 0, result: 0, user: 0
  });

  useEffect(() => {
    // Fetch real data from backend
    const fetchStats = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/admin/stats');
        setStats(res.data);
      } catch (err) {
        console.error("Error fetching admin stats", err);
      }
    };
    fetchStats();
  }, []);

  // --- UI COMPONENTS ---

  const StatCard = ({ title, count, icon, color, link }) => (
    <div style={{
      backgroundColor: color,
      color: 'white',
      borderRadius: '4px',
      position: 'relative',
      overflow: 'hidden',
      height: '140px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
    }}>
      <div style={{ padding: '20px' }}>
        <h2 style={{ margin: 0, fontSize: '38px', fontWeight: 'bold' }}>{count}</h2>
        <p style={{ margin: 0, fontSize: '16px' }}>{title}</p>
      </div>
      <div style={{
        position: 'absolute',
        top: '10px',
        right: '10px',
        opacity: 0.3,
        fontSize: '80px'
      }}>
        {icon}
      </div>
      <div 
        onClick={() => alert(`Maps to ${link}`)} 
        style={{
          backgroundColor: 'rgba(0,0,0,0.1)',
          textAlign: 'center',
          padding: '5px',
          cursor: 'pointer',
          fontSize: '14px'
        }}
      >
        More info <span style={{ marginLeft: '5px' }}>&rarr;</span>
      </div>
    </div>
  );

  const SidebarItem = ({ icon, text, active }) => (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      padding: '12px 20px',
      color: active ? 'white' : '#b8c7ce',
      backgroundColor: active ? '#1e282c' : 'transparent',
      borderLeft: active ? '3px solid #3c8dbc' : '3px solid transparent',
      cursor: 'pointer'
    }}>
      <span style={{ marginRight: '10px' }}>{icon}</span>
      <span>{text}</span>
    </div>
  );

  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: 'sans-serif', background: '#ecf0f5' }}>
      
      {/* 1. LEFT SIDEBAR */}
      <div style={{ width: '230px', backgroundColor: '#222d32', color: 'white', flexShrink: 0 }}>
        {/* User Panel */}
        <div style={{ padding: '20px', display: 'flex', alignItems: 'center', borderBottom: '1px solid #4b646f' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#00a65a', display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: '10px' }}>
             <FaUsers />
          </div>
          <div>
            <div style={{ fontWeight: 'bold' }}>Administrator</div>
            <div style={{ fontSize: '12px', color: '#00a65a' }}>● Online</div>
          </div>
        </div>

        {/* Menu */}
        <div style={{ marginTop: '10px' }}>
          <div style={{ padding: '10px 20px', fontSize: '12px', color: '#4b646f', textTransform: 'uppercase' }}>Main Menu</div>
          <SidebarItem icon={<FaClipboardList />} text="Dashboard" active={true} />
          <SidebarItem icon={<FaBuilding />} text="Master Data" />
          <SidebarItem icon={<FaCogs />} text="Relation" />
          <SidebarItem icon={<FaBook />} text="Question Bank" />
          <div style={{ padding: '10px 20px', fontSize: '12px', color: '#4b646f', textTransform: 'uppercase', marginTop: '10px' }}>Reports</div>
          <SidebarItem icon={<FaFileAlt />} text="Exam Results" />
          <div style={{ padding: '10px 20px', fontSize: '12px', color: '#4b646f', textTransform: 'uppercase', marginTop: '10px' }}>Administrator</div>
          <SidebarItem icon={<FaUsers />} text="User Management" />
          <SidebarItem icon={<FaCogs />} text="Settings" />
        </div>
      </div>

      {/* 2. MAIN CONTENT AREA */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        
        {/* Top Navbar */}
        <div style={{ height: '50px', backgroundColor: '#f39c12', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 20px', color: 'white' }}>
          <div style={{ fontSize: '20px', fontWeight: 'bold' }}>Online Exam System</div>
          <div style={{ cursor: 'pointer' }} onClick={() => { localStorage.removeItem('token'); navigate('/'); }}>Logout</div>
        </div>

        {/* Dashboard Content */}
        <div style={{ padding: '20px' }}>
          <div style={{ marginBottom: '20px' }}>
            <h1 style={{ fontSize: '24px', margin: 0, color: '#333' }}>Dashboard <span style={{ fontSize: '14px', color: '#777' }}>Application Data</span></h1>
          </div>

          {/* Grid for Cards */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', 
            gap: '20px' 
          }}>
            
            {/* Row 1 */}
            <StatCard title="Department" count={stats.department} color="#f39c12" icon={<FaBuilding />} link="departments" />
            <StatCard title="Class" count={stats.class} color="#00a65a" icon={<FaUniversity />} link="classes" />
            <StatCard title="Lecturer" count={stats.lecturer} color="#00c0ef" icon={<FaChalkboardTeacher />} link="lecturers" />
            <StatCard title="Student" count={stats.student} color="#dd4b39" icon={<FaUserGraduate />} link="students" />
            
            {/* Row 2 */}
            <StatCard title="Course" count={stats.course} color="#e83e8c" icon={<FaBook />} link="courses" />
            <StatCard title="Questions" count={stats.question} color="#00c0ef" icon={<FaFileAlt />} link="questions" />
            <StatCard title="Results Generated" count={stats.result} color="#605ca8" icon={<FaClipboardList />} link="results" />
            <StatCard title="System Users" count={stats.user} color="#3c8dbc" icon={<FaUsers />} link="users" />

          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;