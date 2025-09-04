import React, { useState } from 'react';
import PropTypes from 'prop-types';

// 👶 Child Component
const EditableProfile = ({ initialName, initialRole }) => {
  const [name, setName] = useState(initialName);
  const [role, setRole] = useState(initialRole);

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h3>Editable Profile</h3>
      <label>Name:</label>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={inputStyle}
      />

      <label>Role:</label>
      <input
        type="text"
        value={role}
        onChange={(e) => setRole(e.target.value)}
        style={inputStyle}
      />

      <p><strong>Live Preview:</strong> {name} — {role}</p>
    </div>
  );
};

// 🔍 PropTypes validation
EditableProfile.propTypes = {
  initialName: PropTypes.string.isRequired,
  initialRole: PropTypes.string.isRequired
};

// 👩‍👧 Parent Component
const Dashboard = () => {
  return (
    <EditableProfile initialName="Sruthi" initialRole="Biotech Educator" />
  );
};

const inputStyle = {
  display: 'block',
  marginBottom: '12px',
  padding: '8px 12px',
  borderRadius: '4px',
  border: '1px solid #aaa',
  width: '100%',
  maxWidth: '300px'
};

export default Dashboard;
