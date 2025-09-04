import React from 'react';

// 🧩 UserCard Component
const UserCard = ({ name, age }) => {
  return (
    <div style={styles.card}>
      <h2>{name}</h2>
      <p>Age: {age}</p>
    </div>
  );
};

// 💡 Example usage
const App = () => {
  return (
    <div>
      <UserCard name="Sruthi" age={29} />
      <UserCard name="John Doe" age={34} />
    </div>
  );
};

// 🎨 Simple styling
const styles = {
  card: {
    border: '1px solid #ccc',
    borderRadius: '8px',
    padding: '16px',
    margin: '12px',
    maxWidth: '200px',
    boxShadow: '2px 2px 6px rgba(0,0,0,0.1)'
  }
};

export default App;
