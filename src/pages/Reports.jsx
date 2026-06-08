
const Reports = () => {

  const stats = [
    {
      title: "Total Projects",
      value: 12
    },
    {
      title: "Completed Tasks",
      value: 87
    },
    {
      title: "Pending Tasks",
      value: 24
    }
  ];

  return (
    <div>

      <h2>Project Reports</h2>

      <div className="dashboard-grid">

        {stats.map((item, index) => (
          <div
            className="dashboard-card"
            key={index}
          >
            <h2>{item.value}</h2>
            <p>{item.title}</p>
          </div>
        ))}

      </div>

    </div>
  );
};

export default Reports;