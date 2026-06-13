import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const isValid = email && password;

  return (
    <div className="phone">
      <div className="form-screen">

        <h1>Signin to your<br />PopX account</h1>
       
        <div className="field">
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="field">
          <label>Password</label>
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button
          className={`btn ${isValid ? 'btn-primary' : 'btn-disabled'}`}
          onClick={() => isValid && navigate('/account')}
        >
          Login
        </button>

        <p className="redirect">
          Don't have an account?{' '}
          <span onClick={() => navigate('/register')}>Register</span>
        </p>

      </div>
    </div>
  );
}

export default Login;