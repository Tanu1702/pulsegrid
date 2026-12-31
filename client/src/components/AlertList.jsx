
function AlertList({ alerts }) {
  return (
    <div className="alert-list">
      {alerts.map((alert) => (
        <article className="alert-item" key={alert.id}>
          <div className={`alert-indicator ${alert.severity.toLowerCase()}`} />

          <div className="alert-content">
            <div className="alert-title-row">
              <h4>{alert.title}</h4>
              <span className={`severity-tag ${alert.severity.toLowerCase()}`}>
                {alert.severity}
              </span>
            </div>

            <p>{alert.device}</p>

            <div className="alert-meta">
              <span>{alert.id}</span>
              <span>{alert.time}</span>
              <span className={`alert-state ${alert.status.toLowerCase()}`}>
                {alert.status}
              </span>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export default AlertList;