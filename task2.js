const UserCard = ({ name, age }) => {
  return (
    <div style={{ border: '1px solid #ccc', padding: '12px', margin: '10px' }}>
      <h2>{name}</h2>
      <p>Age: {age}</p>
    </div>
  );
};

UserCard.defaultProps = {
  name: "Anonymous",
  age: "N/A"
};
