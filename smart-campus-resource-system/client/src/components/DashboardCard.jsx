const DashboardCard = ({ title, value }) => {
  return (
    <div className="dashboard-card">
      <p className="dashboard-card-title">{title}</p>
      <p className="dashboard-card-value">{value}</p>
    </div>
  );
};

export default DashboardCard;
