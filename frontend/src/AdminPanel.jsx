import React, { useState, useEffect } from 'react';

const AdminPanel = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [adminStats, setAdminStats] = useState({
    totalUsers: 12547,
    activeFarms: 8932,
    totalRevenue: 2456789,
    systemAlerts: 23,
    pendingApprovals: 15,
    activeDevices: 45678,
    dataProcessed: 1234567,
    serverUptime: 99.8
  });

  const [recentActivities, setRecentActivities] = useState([
    { id: 1, user: 'John Smith', action: 'Created new farm profile', time: '2 minutes ago', type: 'create' },
    { id: 2, user: 'Sarah Johnson', action: 'Updated irrigation settings', time: '5 minutes ago', type: 'update' },
    { id: 3, user: 'Mike Davis', action: 'Generated crop report', time: '8 minutes ago', type: 'report' },
    { id: 4, user: 'Emma Wilson', action: 'System alert resolved', time: '12 minutes ago', type: 'alert' },
    { id: 5, user: 'Tom Brown', action: 'Added new sensor device', time: '15 minutes ago', type: 'device' }
  ]);

  const [farmData, setFarmData] = useState([
    { id: 1, name: 'Green Valley Farm', owner: 'John Smith', location: 'California', area: '250 acres', status: 'Active', devices: 45 },
    { id: 2, name: 'Sunrise Agriculture', owner: 'Sarah Johnson', location: 'Texas', area: '180 acres', status: 'Active', devices: 32 },
    { id: 3, name: 'Mountain View Farm', owner: 'Mike Davis', location: 'Oregon', area: '320 acres', status: 'Warning', devices: 58 },
    { id: 4, name: 'Prairie Fields', owner: 'Emma Wilson', location: 'Kansas', area: '420 acres', status: 'Active', devices: 67 },
    { id: 5, name: 'Coastal Crops', owner: 'Tom Brown', location: 'Florida', area: '195 acres', status: 'Offline', devices: 28 }
  ]);

  const [systemAlerts, setSystemAlerts] = useState([
    { id: 1, type: 'critical', title: 'Server Load High', message: 'CPU usage exceeding 85%', time: '5 min ago' },
    { id: 2, type: 'warning', title: 'Sensor Offline', message: 'Temperature sensor #T-2847 not responding', time: '12 min ago' },
    { id: 3, type: 'info', title: 'Maintenance Scheduled', message: 'System maintenance planned for tonight 2-4 AM', time: '1 hour ago' },
    { id: 4, type: 'warning', title: 'High Data Usage', message: 'Data transfer limit approaching 80%', time: '2 hours ago' }
  ]);

  const [users, setUsers] = useState([
    { id: 1, name: 'John Smith', email: 'john@email.com', role: 'Farmer', status: 'Active', joinDate: '2024-01-15', farms: 2 },
    { id: 2, name: 'Sarah Johnson', email: 'sarah@email.com', role: 'Farmer', status: 'Active', joinDate: '2024-02-20', farms: 1 },
    { id: 3, name: 'Mike Davis', email: 'mike@email.com', role: 'Consultant', status: 'Active', joinDate: '2024-01-08', farms: 5 },
    { id: 4, name: 'Emma Wilson', email: 'emma@email.com', role: 'Farmer', status: 'Pending', joinDate: '2024-03-01', farms: 1 },
    { id: 5, name: 'Tom Brown', email: 'tom@email.com', role: 'Manager', status: 'Active', joinDate: '2023-12-10', farms: 3 }
  ]);

  const renderOverview = () => (
    <div className="admin-overview">
      <div className="admin-stats-grid">
        <div className="admin-stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-info">
            <h3>{adminStats.totalUsers.toLocaleString()}</h3>
            <p>Total Users</p>
            <span className="stat-change positive">+12.5%</span>
          </div>
        </div>
        <div className="admin-stat-card">
          <div className="stat-icon">🌾</div>
          <div className="stat-info">
            <h3>{adminStats.activeFarms.toLocaleString()}</h3>
            <p>Active Farms</p>
            <span className="stat-change positive">+8.3%</span>
          </div>
        </div>
        <div className="admin-stat-card">
          <div className="stat-icon">💰</div>
          <div className="stat-info">
            <h3>${adminStats.totalRevenue.toLocaleString()}</h3>
            <p>Total Revenue</p>
            <span className="stat-change positive">+15.7%</span>
          </div>
        </div>
        <div className="admin-stat-card">
          <div className="stat-icon">🚨</div>
          <div className="stat-info">
            <h3>{adminStats.systemAlerts}</h3>
            <p>System Alerts</p>
            <span className="stat-change negative">+3</span>
          </div>
        </div>
      </div>

      <div className="admin-charts-row">
        <div className="admin-chart-card">
          <h3>User Growth</h3>
          <div className="chart-placeholder">
            <div className="chart-bars">
              <div className="chart-bar" style={{height: '60%'}}></div>
              <div className="chart-bar" style={{height: '75%'}}></div>
              <div className="chart-bar" style={{height: '85%'}}></div>
              <div className="chart-bar" style={{height: '70%'}}></div>
              <div className="chart-bar" style={{height: '90%'}}></div>
              <div className="chart-bar" style={{height: '95%'}}></div>
            </div>
          </div>
        </div>
        <div className="admin-chart-card">
          <h3>Revenue Trend</h3>
          <div className="chart-placeholder">
            <div className="revenue-line">
              <svg width="100%" height="200" viewBox="0 0 300 200">
                <polyline 
                  points="0,150 50,120 100,100 150,80 200,70 250,60 300,50"
                  fill="none"
                  stroke="var(--primary-green)"
                  strokeWidth="3"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <div className="admin-activity-section">
        <h3>Recent Activities</h3>
        <div className="activity-list">
          {recentActivities.map(activity => (
            <div key={activity.id} className="activity-item">
              <div className={`activity-icon ${activity.type}`}>
                {activity.type === 'create' && '➕'}
                {activity.type === 'update' && '✏️'}
                {activity.type === 'report' && '📊'}
                {activity.type === 'alert' && '🚨'}
                {activity.type === 'device' && '📡'}
              </div>
              <div className="activity-details">
                <p><strong>{activity.user}</strong> {activity.action}</p>
                <span className="activity-time">{activity.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderFarms = () => (
    <div className="admin-farms">
      <div className="farms-header">
        <h2>Farm Management</h2>
        <div className="farms-actions">
          <button className="btn-secondary">Export Data</button>
          <button className="btn-primary">Add Farm</button>
        </div>
      </div>
      <div className="farms-table">
        <table>
          <thead>
            <tr>
              <th>Farm Name</th>
              <th>Owner</th>
              <th>Location</th>
              <th>Area</th>
              <th>Status</th>
              <th>Devices</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {farmData.map(farm => (
              <tr key={farm.id}>
                <td className="farm-name">{farm.name}</td>
                <td>{farm.owner}</td>
                <td>{farm.location}</td>
                <td>{farm.area}</td>
                <td>
                  <span className={`status-badge ${farm.status.toLowerCase()}`}>
                    {farm.status}
                  </span>
                </td>
                <td>{farm.devices}</td>
                <td className="farm-actions">
                  <button className="action-btn view">👁️</button>
                  <button className="action-btn edit">✏️</button>
                  <button className="action-btn delete">🗑️</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderUsers = () => (
    <div className="admin-users">
      <div className="users-header">
        <h2>User Management</h2>
        <div className="users-actions">
          <button className="btn-secondary">Export Users</button>
          <button className="btn-primary">Invite User</button>
        </div>
      </div>
      <div className="users-filters">
        <select className="filter-select">
          <option>All Roles</option>
          <option>Farmer</option>
          <option>Consultant</option>
          <option>Manager</option>
        </select>
        <select className="filter-select">
          <option>All Status</option>
          <option>Active</option>
          <option>Pending</option>
          <option>Suspended</option>
        </select>
        <input type="text" placeholder="Search users..." className="search-input" />
      </div>
      <div className="users-table">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Join Date</th>
              <th>Farms</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.id}>
                <td className="user-name">{user.name}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>
                <td>
                  <span className={`status-badge ${user.status.toLowerCase()}`}>
                    {user.status}
                  </span>
                </td>
                <td>{user.joinDate}</td>
                <td>{user.farms}</td>
                <td className="user-actions">
                  <button className="action-btn view">👁️</button>
                  <button className="action-btn edit">✏️</button>
                  <button className="action-btn suspend">⏸️</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderAlerts = () => (
    <div className="admin-alerts">
      <div className="alerts-header">
        <h2>System Alerts</h2>
        <div className="alerts-actions">
          <button className="btn-secondary">Mark All Read</button>
          <button className="btn-primary">Create Alert</button>
        </div>
      </div>
      <div className="alerts-list">
        {systemAlerts.map(alert => (
          <div key={alert.id} className={`alert-item ${alert.type}`}>
            <div className="alert-icon">
              {alert.type === 'critical' && '🔴'}
              {alert.type === 'warning' && '🟡'}
              {alert.type === 'info' && '🔵'}
            </div>
            <div className="alert-content">
              <h4>{alert.title}</h4>
              <p>{alert.message}</p>
              <span className="alert-time">{alert.time}</span>
            </div>
            <div className="alert-actions">
              <button className="btn-small">Resolve</button>
              <button className="btn-small-secondary">Dismiss</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderSettings = () => (
    <div className="admin-settings">
      <div className="settings-section">
        <h3>System Configuration</h3>
        <div className="settings-grid">
          <div className="setting-item">
            <label>Maintenance Mode</label>
            <div className="toggle-switch">
              <input type="checkbox" id="maintenance" />
              <label htmlFor="maintenance"></label>
            </div>
          </div>
          <div className="setting-item">
            <label>Auto Backup</label>
            <div className="toggle-switch">
              <input type="checkbox" id="backup" defaultChecked />
              <label htmlFor="backup"></label>
            </div>
          </div>
          <div className="setting-item">
            <label>Email Notifications</label>
            <div className="toggle-switch">
              <input type="checkbox" id="email" defaultChecked />
              <label htmlFor="email"></label>
            </div>
          </div>
        </div>
      </div>
      
      <div className="settings-section">
        <h3>System Performance</h3>
        <div className="performance-metrics">
          <div className="metric-item">
            <label>Server Uptime</label>
            <div className="metric-value">{adminStats.serverUptime}%</div>
          </div>
          <div className="metric-item">
            <label>Active Devices</label>
            <div className="metric-value">{adminStats.activeDevices.toLocaleString()}</div>
          </div>
          <div className="metric-item">
            <label>Data Processed (GB)</label>
            <div className="metric-value">{(adminStats.dataProcessed / 1000000).toFixed(2)}</div>
          </div>
        </div>
      </div>

      <div className="settings-section">
        <h3>Security Settings</h3>
        <div className="security-actions">
          <button className="btn-primary">Reset API Keys</button>
          <button className="btn-secondary">Download Logs</button>
          <button className="btn-danger">Force Logout All Users</button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="admin-panel">
      <div className="admin-header">
        <div className="admin-header-left">
          <h1>🏛️ Admin Panel</h1>
          <p>Welcome back, {user?.name || 'Administrator'}</p>
        </div>
        <div className="admin-header-right">
          <div className="admin-notifications">
            <button className="notification-btn">
              🔔 <span className="notification-badge">{adminStats.systemAlerts}</span>
            </button>
          </div>
          <div className="admin-user-menu">
            <span className="admin-user-name">{user?.name || 'Admin'}</span>
            <button onClick={onLogout} className="admin-logout-btn">Logout</button>
          </div>
        </div>
      </div>

      <div className="admin-content">
        <div className="admin-sidebar">
          <nav className="admin-nav">
            <button 
              className={`nav-item ${activeTab === 'overview' ? 'active' : ''}`}
              onClick={() => setActiveTab('overview')}
            >
              📊 Overview
            </button>
            <button 
              className={`nav-item ${activeTab === 'farms' ? 'active' : ''}`}
              onClick={() => setActiveTab('farms')}
            >
              🌾 Farms
            </button>
            <button 
              className={`nav-item ${activeTab === 'users' ? 'active' : ''}`}
              onClick={() => setActiveTab('users')}
            >
              👥 Users
            </button>
            <button 
              className={`nav-item ${activeTab === 'alerts' ? 'active' : ''}`}
              onClick={() => setActiveTab('alerts')}
            >
              🚨 Alerts
            </button>
            <button 
              className={`nav-item ${activeTab === 'settings' ? 'active' : ''}`}
              onClick={() => setActiveTab('settings')}
            >
              ⚙️ Settings
            </button>
          </nav>
        </div>

        <div className="admin-main">
          {activeTab === 'overview' && renderOverview()}
          {activeTab === 'farms' && renderFarms()}
          {activeTab === 'users' && renderUsers()}
          {activeTab === 'alerts' && renderAlerts()}
          {activeTab === 'settings' && renderSettings()}
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
