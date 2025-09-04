import React, { useState } from 'react';

const TherapyList = () => {
  const [therapies, setTherapies] = useState([
    "Immunotherapy",
    "Chemotherapy"
  ]);

  const addTherapy = () => {
    const newTherapy = "Microbiome Modulation";
    setTherapies(prev => [...prev, newTherapy]); // 🔁 Append new item
  };

  return (
    <div style={{ padding: '20px' }}>
      <h3>Therapy Strategies</h3>
      <ul>
        {therapies.map((therapy, index) => (
          <li key={index}>{therapy}</li>
        ))}
      </ul>
      <button
        onClick={addTherapy}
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
        Add Therapy
      </button>
    </div>
  );
};

export default TherapyList;
