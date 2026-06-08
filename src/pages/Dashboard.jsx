const Dashboard = () => {
  const stats = [
    {
      title: "Total Projects",
      value: 12,
    },
    {
      title: "Completed Tasks",
      value: 87,
    },
    {
      title: "Pending Tasks",
      value: 24,
    },
    {
      title: "Team Members",
      value: 18,
    },
  ];

  return (
    <div className="container">
      <h1>Dashboard</h1>

      <div className="dashboard-grid">
        {stats.map((item, index) => (
          <div className="dashboard-card" key={index}>
            <h2>{item.value}</h2>
            <p>{item.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;