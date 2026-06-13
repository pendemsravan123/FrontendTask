import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Landing.css';

function Landing() {
  const navigate = useNavigate();

  return (
    <div className="phone">
      <div className="top-space"></div>
      <div className="bottom-card">
        <h1>Welcome to PopX</h1>
        
        <button className="btn btn-primary" onClick={() => navigate('/register')}>
          Create Account
        </button>
        <button className="btn btn-secondary" onClick={() => navigate('/login')}>
          Already Registered? Login
        </button>
      </div>
    </div>
  );
}

export default Landing;