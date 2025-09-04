import React, { useState } from 'react';

const ProfileEditor = () => {
  const [profile, setProfile] = useState({
    name: 'Sruthi',
    email: 'sruthi@example.com',
    role: 'researcher'
  });

  const updateEmail = () => {
    setProfile(prev => ({
      ...prev,              
      email: 'newemail@example.com' 
    }));
  };

  return (
    <div style={{ padding: '20px' }}>
      <h3>User Profile</h3>
      <p><strong>Name:</strong> {profile.name}</p>
      <p><strong>Email:</strong> {profile.email}</p>
      <p><strong>Role:</strong> {profile.role}</p>

      <button
        onClick={updateEmail}
        style={{
          marginTop: '12px',
          padding: '8px 16px',
          backgroundColor: '#007bff',
          color: '#fff',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        Update Email
      </button>
    </div>
  );
};

export default ProfileEditor;
