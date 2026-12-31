
import {
  dashboardStats,
  devices,
  alerts,
  activities,
} from '../data/mockData';

import StatCard from '../components/StatCard';
import DeviceCard from '../components/DeviceCard';
import AlertList from '../components/AlertList';

function Dashboard() {
  return (
    <div className="dashboard">
      <section className="stats-grid">
        {dashboardStats.map((stat) => (
          <StatCard key={stat.label} stat={stat} />
        ))}
      </section>

      <section className="dashboard-grid">
        <div className="dashboard-panel equipment-panel">
          <div className="panel-heading">
            <div>
              <h3>Equipment overview</h3>
              <p>Current status of monitored equipment</p>
            </div>
            <span className="panel-count">24 TOTAL</span>
          </div>

          <div className="device-grid">
            {devices.map((device) => (
              <DeviceCard key={device.id} device={device} />
            ))}
          </div>
        </div>

        <div className="dashboard-panel alerts-panel">
          <div className="panel-heading">
            <div>
              <h3>Recent alerts</h3>
              <p>Events requiring attention</p>
            </div>
            <span className="live-label">
              <span /> SAMPLE
            </span>
          </div>

          <AlertList alerts={alerts} />
        </div>
      </section>

      <section className="dashboard-panel activity-panel">
        <div className="panel-heading">
          <div>
            <h3>Recent activity</h3>
            <p>Latest actions across your workspace</p>
          </div>
        </div>

        <div className="activity-list">
          {activities.map((activity) => (
            <div className="activity-item" key={activity.id}>
              <div className={`activity-marker ${activity.type}`} />

              <div className="activity-description">
                <p>
                  <strong>{activity.user}</strong> {activity.action}{' '}
                  <strong>{activity.target}</strong>
                </p>
                <span>{activity.time}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Dashboard;