// 👶 Child Component
const Greeting = ({ name }) => {
  return <h2>Hello, {name}!</h2>;
};

// 👩‍👧 Parent Component
const Dashboard = () => {
  const userName = "Sruthi";

  return (
    <div>
      <Greeting name={userName} />
    </div>
  );
};

export default Dashboard;
