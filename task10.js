import React, { useState } from 'react';

const ControlledInput = () => {
  const [text, setText] = useState(''); // 🧠 Initial state

  const handleChange = (e) => {
    setText(e.target.value); // 🔁 Update state as user types
  };

  return (
    <div style={{ padding: '20px' }}>
      <label htmlFor="input" style={{ display: 'block', marginBottom: '8px' }}>
        Type something:
      </label>
      <input
        id="input"
        type="text"
        value={text}
        onChange={handleChange}
        style={{
          padding: '8px 12px',
          fontSize: '16px',
          borderRadius: '4px',
          border: '1px solid #ccc',
          width: '100%',
          maxWidth: '300px'
        }}
      />
      <p style={{ marginTop: '12px' }}>You typed: <strong>{text}</strong></p>
    </div>
  );
};

export default ControlledInput;
