
import { useState } from 'react';
import './App.css';
import Dashboard from './pages/Dashboard';

const navigation = [
  {
    label: 'WORKSPACE',
    items: [
      { name: 'Overview', icon: '◫' },
      { name: 'Equipment', icon: '▤' },
      { name: 'Alerts', icon: '◉', count: 4 },
      { name: 'Telemetry', icon: '⌁' },
    ],
  },
  {
    label: 'MANAGEMENT',
    items: [
      { name: 'Team', icon: '♙' },
      { name: 'Activity log', icon: '◷' },
    ],
  },
];

function App() {
  const [activePage, setActivePage] = useState('Overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="app-layout">
      {sidebarOpen && (
        <div
          className="sidebar-backdrop"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside className={`sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-mark">P</div>
          <div>
            <h1>pulsegrid</h1>
            <span>OPERATIONS PLATFORM</span>
          </div>
        </div>

        <div className="workspace-label">WORKSPACE</div>

        <div className="workspace-switcher">
          <div className="workspace-avatar">N</div>
          <div className="workspace-info">
            <strong>Northstar Industries</strong>
            <span>Industrial workspace</span>
          </div>
          <span className="switcher-arrow">⌄</span>
        </div>

        <nav className="sidebar-navigation">
          {navigation.map((group) => (
            <div className="nav-group" key={group.label}>
              <p className="nav-heading">{group.label}</p>

              {group.items.map((item) => (
                <button
                  key={item.name}
                  className={`nav-item ${
                    activePage === item.name ? 'active' : ''
                  }`}
                  onClick={() => {
                    setActivePage(item.name);
                    setSidebarOpen(false);
                  }}
                >
                  <span className="nav-icon">{item.icon}</span>
                  <span>{item.name}</span>
                  {item.count && (
                    <span className="nav-count">{item.count}</span>
                  )}
                </button>
              ))}
            </div>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="system-status">
            <span className="status-dot" />
            <div>
              <strong>All systems operational</strong>
              <span>Platform status</span>
            </div>
          </div>

          <div className="sidebar-profile">
            <div className="profile-avatar">AC</div>
            <div className="profile-info">
              <strong>Alex Carter</strong>
              <span>Administrator</span>
            </div>
            <span className="profile-menu">···</span>
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="mobile-menu-button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation"
            >
              ☰
            </button>
            <div className="breadcrumb">
              Workspace <span>/</span> <strong>{activePage}</strong>
            </div>
          </div>

          <div className="topbar-actions">
            <div className="environment-tag">
              <span />
              SIMULATED ENVIRONMENT
            </div>
            <button className="icon-button" aria-label="Notifications">
              ♧
              <span className="notification-dot" />
            </button>
            <div className="topbar-avatar">AC</div>
          </div>
        </header>

        <section className="page-content">
          <div className="page-heading">
            <div>
              <p className="eyebrow">WEDNESDAY, DECEMBER 30, 2026</p>
              <h2>{activePage}</h2>
              <p className="page-description">
                Monitor equipment health and keep operations running smoothly.
              </p>
            </div>

            <button className="primary-button">
              <span>＋</span> Add equipment
            </button>
          </div>

          {activePage === 'Overview' ? (
  <Dashboard />
) : (
  <div className="coming-soon">
    <div className="coming-soon-icon">⌁</div>
    <h3>{activePage}</h3>
    <p>This section is coming as we build the PulseGrid features.</p>
  </div>
)}
        </section>
      </main>
    </div>
  );
}

export default App;