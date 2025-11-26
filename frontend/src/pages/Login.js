import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import setAuthToken from '../utils/setAuthToken';
import { jwtDecode } from "jwt-decode"; 

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const { email, password } = formData;

  const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async e => {
    e.preventDefault();
    try {
      console.log("Sending to server:", formData); // <--- DEBUG LOG

      // 1. Send Login Request
      const res = await axios.post('http://localhost:5000/api/auth/login', formData);
      
      // 2. Get Token & Role
      const { token } = res.data;
      localStorage.setItem('token', token); 
      setAuthToken(token); 
      
      const decoded = jwtDecode(token);
      const role = decoded.user.role;

      // 3. Redirect based on Role
      if (role === 'admin') navigate('/admin-dashboard');
      else if (role === 'lecturer') navigate('/lecturer-dashboard');
      else if (role === 'student') navigate('/student-dashboard');

    } catch (err) {
      console.error("Login Error:", err);
      
      // FIX: Prevents crash if server is offline (err.response might be undefined)
      if (err.response && err.response.data) {
        setError(err.response.data.msg);
      } else {
        setError("Server is not running or unreachable.");
      }
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '50px auto', padding: '20px', border: '1px solid #ccc' }}>
      <h2>System Login</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <form onSubmit={onSubmit}>
        <div style={{ marginBottom: '10px' }}>
          <label>Email (Username)</label>
          <input 
            type="email" 
            name="email" 
            value={email} 
            onChange={onChange} 
            required 
            style={{ width: '100%', padding: '8px' }}
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>ID (Password)</label>
          <input 
            type="password" 
            name="password" 
            value={password} 
            onChange={onChange} 
            required 
            style={{ width: '100%', padding: '8px' }}
          />
        </div>
        <button type="submit" style={{ width: '100%', padding: '10px', background: 'blue', color: 'white' }}>
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;