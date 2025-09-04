import React, { useState } from 'react';

const ToggleSwitch = () => {
  const [isOn, setIsOn] = useState(false); // 🔁 Initial state: OFF

  const handleToggle = () => setIsOn(prev => !prev); // Flip the state

  return (
    <button
      onClick={handleToggle}
      style={{
        padding: '10px 20px',
        fontSize: '16px',
        borderRadius: '6px',
        border: 'none',
        backgroundColor: isOn ? '#28a745' : '#6c757d',
        color: '#fff',
        cursor: 'pointer'
      }}
    >
      {isOn ? 'ON' : 'OFF'}
    </button>
  );
};

export default ToggleSwitch;
