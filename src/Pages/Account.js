import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Account.css';

function Account() {
  const navigate = useNavigate();

  return (
    <div className="phone">
      <div className="account-screen">

        <h2>Account Settings</h2>

        <div className="profile-section">
          <div className="avatar-wrap">
            <div className="avatar">
              <img
                src="https://i.pravatar.cc/100"
                alt="Profile"
              />
            </div>
            <div className="cam-badge">
              <svg
                width="10"
                height="10"
                viewBox="0 0 24 24"
                fill="white"
              >
                <path d="M12 15.2A3.2 3.2 0 1 1 15.2 12 3.2 3.2 0 0 1 12 
                15.2M20 4h-3.17L15 2H9L7.17 4H4a2 2 0 0 0-2 2v12a2 
                2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z"
                />
              </svg>
            </div>
          </div>

          <div className="profile-info">
            <h3>Eswar</h3>
            <p>Esar@gmail.com</p>
          </div>
        </div>

        <hr className="divider" />

        <p className="bio">
            HI This is my account
        </p>

        <hr className="divider" />

      </div>
    </div>
  );
}

export default Account;