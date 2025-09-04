import React, { useState } from 'react';

const Counter = () => {
  const [count, setCount] = useState(0); // 🧠 Initial state

  const increment = () => setCount(prev => prev + 1);
  const decrement = () => setCount(prev => prev - 1);

  return (
    <div style={{ textAlign: 'center', marginTop: '40px' }}>
      <h2>Count: {count}</h2>
      <button onClick={decrement} style={btnStyle}>–</button>
      <button onClick={increment} style={btnStyle}>+</button>
    </div>
  );
};

const btnStyle = {
  padding: '10px 16px',
  margin: '0 8px',
  fontSize: '18px',
  borderRadius: '6px',
  border: 'none',
  backgroundColor: '#007bff',
  color: '#fff',
  cursor: 'pointer'
};

export default Counter;
