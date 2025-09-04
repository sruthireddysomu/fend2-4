import React from 'react';
import PropTypes from 'prop-types';

const RoleBadge = ({ role }) => {
  return (
    <span style={{
      padding: '6px 12px',
      borderRadius: '4px',
      backgroundColor: role === 'admin' ? '#ffcc00' : '#e0e0e0',
      color: '#333',
      fontWeight: 'bold'
    }}>
      {role === 'admin' ? 'Admin' : 'User'}
    </span>
  );
};

// 🔍 PropTypes validation
RoleBadge.propTypes = {
  role: PropTypes.string.isRequired
};

// 🧪 Usage
export default function App() {
  return (
    <div>
      <RoleBadge role="admin" />
      <RoleBadge role="user" />
    </div>
  );
}
