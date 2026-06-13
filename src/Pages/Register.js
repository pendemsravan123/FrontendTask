import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Register.css';

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: '',
    company: '',
    isAgency: 'yes',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRadio = (val) => {
    setForm({ ...form, isAgency: val });
  };

  return (
    <div className="phone">
      <div className="form-screen">

        <h1>Create your<br />PopX account</h1>

        <div className="field">
          <label>Full Name*</label>
          <input
            type="text"
            name="fullName"
            placeholder="Marry Doe"
            value={form.fullName}
            onChange={handleChange}
          />
        </div>

        <div className="field">
          <label>Phone number*</label>
          <input
            type="tel"
            name="phone"
            placeholder="Marry Doe"
            value={form.phone}
            onChange={handleChange}
          />
        </div>

        <div className="field">
          <label>Email address*</label>
          <input
            type="email"
            name="email"
            placeholder="Marry Doe"
            value={form.email}
            onChange={handleChange}
          />
        </div>

        <div className="field">
          <label>Password*</label>
          <input
            type="password"
            name="password"
            placeholder="Marry Doe"
            value={form.password}
            onChange={handleChange}
          />
        </div>

        <div className="field">
          <label>Company name</label>
          <input
            type="text"
            name="company"
            placeholder="Marry Doe"
            value={form.company}
            onChange={handleChange}
          />
        </div>

        <div className="radio-group">
          <p>Are you an Agency?*</p>
          <div className="radio-options">

            <div className="radio-opt" onClick={() => handleRadio('yes')}>
              <div className={`radio-circle ${form.isAgency === 'yes' ? 'checked' : ''}`}>
                {form.isAgency === 'yes' && <div className="radio-dot" />}
              </div>
              <span>Yes</span>
            </div>

            <div className="radio-opt" onClick={() => handleRadio('no')}>
              <div className={`radio-circle ${form.isAgency === 'no' ? 'checked' : ''}`}>
                {form.isAgency === 'no' && <div className="radio-dot" />}
              </div>
              <span>No</span>
            </div>

          </div>
        </div>

        <button
          className="btn btn-primary"
          onClick={() => navigate('/account')}
        >
          Create Account
        </button>

      </div>
    </div>
  );
}

export default Register;