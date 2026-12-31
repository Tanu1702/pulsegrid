
function StatCard({ stat }) {
  return (
    <article className="stat-card">
      <div className={`stat-icon ${stat.color}`}>{stat.icon}</div>
      <p className="stat-label">{stat.label}</p>
      <div className="stat-value">{stat.value}</div>
      <p className="stat-detail">{stat.detail}</p>
    </article>
  );
}

export default StatCard;