import React, { useState } from 'react';

const ImageToggle = () => {
  const [isVisible, setIsVisible] = useState(false); // 🔁 Initial state: hidden

  const toggleImage = () => setIsVisible(prev => !prev);

  return (
    <div style={{ textAlign: 'center', marginTop: '40px' }}>
      <button
        onClick={toggleImage}
        style={{
          padding: '10px 16px',
          backgroundColor: '#007bff',
          color: '#fff',
          border: 'none',
          borderRadius: '6px',
          cursor: 'pointer',
          marginBottom: '20px'
        }}
      >
        {isVisible ? 'Hide Image' : 'Show Image'}
      </button>

      {isVisible && (
        <img
          src="https://via.placeholder.com/300x200.png?text=Therapy+Diagram"
          alt="Therapy Diagram"
          style={{ borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
        />
      )}
    </div>
  );
};

export default ImageToggle;
