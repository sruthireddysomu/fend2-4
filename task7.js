// 👶 Child Component
const ActionButton = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      style={{
        padding: '10px 16px',
        backgroundColor: '#007bff',
        color: '#fff',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer'
      }}
    >
      Trigger Action
    </button>
  );
};

// 👩‍👧 Parent Component
const Dashboard = () => {
  const handleClick = () => {
    alert("Button clicked in child component!");
  };

  return (
    <div>
      <h3>Dashboard</h3>
      <ActionButton onClick={handleClick} />
    </div>
  );
};

export default Dashboard;
