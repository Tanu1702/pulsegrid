
function DeviceCard({ device }) {
  const statusClass = device.status.toLowerCase();

  return (
    <article className="device-card">
      <div className="device-card-top">
        <div>
          <span className="device-id">{device.id}</span>
          <h4>{device.name}</h4>
          <p>{device.category} · {device.location}</p>
        </div>

        <span className={`status-pill ${statusClass}`}>
          <span />
          {device.status}
        </span>
      </div>

      <div className="device-reading">
        <div>
          <span className="reading-label">CURRENT READING</span>
          <strong>{device.temperature}</strong>
        </div>
        <div className="threshold-info">
          <span className="reading-label">THRESHOLD</span>
          <strong>{device.threshold}</strong>
        </div>
      </div>

      <div className="device-card-footer">
        <span>Last updated</span>
        <span>{device.lastSeen}</span>
      </div>
    </article>
  );
}

export default DeviceCard;