import { useState, useEffect } from 'react';

const Dashboard = ({ user: propUser, onLogout }) => {
  const [user, setUser] = useState(propUser || { name: 'John Farmer', farmType: 'Mixed Farming' });
  const [activeTab, setActiveTab] = useState('overview');
  const [weatherData, setWeatherData] = useState({
    temperature: 24,
    humidity: 68,
    rainfall: 2.5,
    windSpeed: 12,
    condition: 'Partly Cloudy'
  });
  
  const [crops, setCrops] = useState([
    { id: 1, name: 'Wheat', area: 15, stage: 'Flowering', health: 92, daysToHarvest: 45 },
    { id: 2, name: 'Corn', area: 12, stage: 'Vegetative', health: 88, daysToHarvest: 78 },
    { id: 3, name: 'Soybeans', area: 8, stage: 'Podding', health: 95, daysToHarvest: 32 },
    { id: 4, name: 'Tomatoes', area: 3, stage: 'Fruiting', health: 85, daysToHarvest: 15 }
  ]);

  const [alerts, setAlerts] = useState([
    { id: 1, type: 'warning', message: 'Low soil moisture detected in Field A', time: '2 hours ago', severity: 'medium' },
    { id: 2, type: 'info', message: 'Weather forecast: Rain expected tomorrow', time: '4 hours ago', severity: 'low' },
    { id: 3, type: 'urgent', message: 'Pest activity detected in Corn Field B', time: '6 hours ago', severity: 'high' },
    { id: 4, type: 'success', message: 'Irrigation system activated successfully', time: '1 day ago', severity: 'low' }
  ]);

  const [livestock, setLivestock] = useState([
    { id: 1, type: 'Cattle', count: 45, health: 96, avgWeight: 520 },
    { id: 2, type: 'Chickens', count: 150, health: 91, avgWeight: 2.1 },
    { id: 3, type: 'Goats', count: 25, health: 94, avgWeight: 35 }
  ]);

  const [financialData, setFinancialData] = useState({
    monthlyRevenue: 45670,
    monthlyExpenses: 28340,
    profit: 17330,
    profitMargin: 38
  });

  const handleLogout = () => {
    // Call the parent logout function to navigate back to home
    if (onLogout) {
      onLogout();
    } else {
      // Fallback for direct dashboard access
      window.location.href = '/';
    }
  };

  const handleTaskComplete = (taskId) => {
    // Simulate task completion
    console.log(`Task ${taskId} completed`);
  };

  const getHealthColor = (health) => {
    if (health >= 90) return '#27AE60';
    if (health >= 75) return '#F2C94C';
    return '#E74C3C';
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high': return '#E74C3C';
      case 'medium': return '#F39C12';
      case 'low': return '#3498DB';
      default: return '#7F8C8D';
    }
  };

  const upcomingTasks = [
    { id: 1, task: 'Check irrigation system', field: 'Field A', time: '09:00 AM', priority: 'high' },
    { id: 2, task: 'Apply fertilizer', field: 'Corn Field B', time: '11:30 AM', priority: 'medium' },
    { id: 3, task: 'Livestock health check', field: 'Barn 1', time: '02:00 PM', priority: 'high' },
    { id: 4, task: 'Harvest tomatoes', field: 'Greenhouse 2', time: '04:00 PM', priority: 'medium' }
  ];

  return (
    <div className="dashboard">
      {/* Dashboard Header */}
      <header className="dashboard-header">
        <div className="header-content">
          <div className="header-left">
            <h1 className="dashboard-title">🌾 AgriNexus Dashboard</h1>
            <p className="welcome-message">Welcome back, {user.name}! 👋</p>
          </div>
          <div className="header-right">
            <div className="header-stats">
              <span className="farm-type">{user.farmType}</span>
              <span className="last-updated">Last updated: {new Date().toLocaleTimeString()}</span>
            </div>
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Dashboard Navigation Tabs */}
      <nav className="dashboard-nav">
        <div className="nav-tabs">
          <button 
            className={`nav-tab ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            📊 Overview
          </button>
          <button 
            className={`nav-tab ${activeTab === 'crops' ? 'active' : ''}`}
            onClick={() => setActiveTab('crops')}
          >
            🌱 Crops
          </button>
          <button 
            className={`nav-tab ${activeTab === 'livestock' ? 'active' : ''}`}
            onClick={() => setActiveTab('livestock')}
          >
            🐄 Livestock
          </button>
          <button 
            className={`nav-tab ${activeTab === 'weather' ? 'active' : ''}`}
            onClick={() => setActiveTab('weather')}
          >
            🌤️ Weather
          </button>
          <button 
            className={`nav-tab ${activeTab === 'analytics' ? 'active' : ''}`}
            onClick={() => setActiveTab('analytics')}
          >
            📈 Analytics
          </button>
          <button 
            className={`nav-tab ${activeTab === 'tasks' ? 'active' : ''}`}
            onClick={() => setActiveTab('tasks')}
          >
            ✅ Tasks
          </button>
        </div>
      </nav>

      {/* Dashboard Content */}
      <main className="dashboard-main">
        {activeTab === 'overview' && (
          <div className="overview-section">
            {/* Quick Stats */}
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon">🌾</div>
                <div className="stat-content">
                  <h3>Total Crops</h3>
                  <p className="stat-number">{crops.length}</p>
                  <span className="stat-change positive">+2 this month</span>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">🚨</div>
                <div className="stat-content">
                  <h3>Active Alerts</h3>
                  <p className="stat-number">{alerts.length}</p>
                  <span className="stat-change neutral">2 high priority</span>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">💰</div>
                <div className="stat-content">
                  <h3>Monthly Revenue</h3>
                  <p className="stat-number">${financialData.monthlyRevenue.toLocaleString()}</p>
                  <span className="stat-change positive">+12% vs last month</span>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">📈</div>
                <div className="stat-content">
                  <h3>Profit Margin</h3>
                  <p className="stat-number">{financialData.profitMargin}%</p>
                  <span className="stat-change positive">+5% improvement</span>
                </div>
              </div>
            </div>

            {/* Weather Widget */}
            <div className="dashboard-row">
              <div className="weather-widget">
                <h3>Current Weather</h3>
                <div className="weather-content">
                  <div className="weather-main">
                    <div className="temperature">{weatherData.temperature}°C</div>
                    <div className="condition">{weatherData.condition}</div>
                  </div>
                  <div className="weather-details">
                    <div className="weather-item">
                      <span className="weather-label">Humidity</span>
                      <span className="weather-value">{weatherData.humidity}%</span>
                    </div>
                    <div className="weather-item">
                      <span className="weather-label">Wind</span>
                      <span className="weather-value">{weatherData.windSpeed} km/h</span>
                    </div>
                    <div className="weather-item">
                      <span className="weather-label">Rainfall</span>
                      <span className="weather-value">{weatherData.rainfall} mm</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recent Alerts */}
              <div className="alerts-widget">
                <h3>Recent Alerts</h3>
                <div className="alerts-list">
                  {alerts.slice(0, 4).map(alert => (
                    <div key={alert.id} className={`alert-item ${alert.type}`}>
                      <div className="alert-icon" style={{ backgroundColor: getSeverityColor(alert.severity) }}>
                        {alert.type === 'urgent' ? '⚠️' : alert.type === 'warning' ? '⚡' : alert.type === 'success' ? '✅' : 'ℹ️'}
                      </div>
                      <div className="alert-content">
                        <p className="alert-message">{alert.message}</p>
                        <span className="alert-time">{alert.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Today's Tasks */}
            <div className="tasks-widget">
              <h3>Today's Tasks</h3>
              <div className="tasks-grid">
                {upcomingTasks.map(task => (
                  <div key={task.id} className={`task-card priority-${task.priority}`}>
                    <div className="task-header">
                      <h4>{task.task}</h4>
                      <span className={`priority-badge ${task.priority}`}>
                        {task.priority}
                      </span>
                    </div>
                    <div className="task-details">
                      <span className="task-field">📍 {task.field}</span>
                      <span className="task-time">🕐 {task.time}</span>
                    </div>
                    <button 
                      onClick={() => handleTaskComplete(task.id)}
                      className="task-complete-btn"
                    >
                      Mark Complete
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'crops' && (
          <div className="crops-section">
            <div className="section-header">
              <h2>Crop Management</h2>
              <button className="add-crop-btn">+ Add New Crop</button>
            </div>
            <div className="crops-grid">
              {crops.map(crop => (
                <div key={crop.id} className="crop-card">
                  <div className="crop-header">
                    <h3>{crop.name}</h3>
                    <div className="crop-health" style={{ backgroundColor: getHealthColor(crop.health) }}>
                      {crop.health}% Health
                    </div>
                  </div>
                  <div className="crop-details">
                    <div className="crop-detail">
                      <span className="label">Area:</span>
                      <span className="value">{crop.area} acres</span>
                    </div>
                    <div className="crop-detail">
                      <span className="label">Stage:</span>
                      <span className="value">{crop.stage}</span>
                    </div>
                    <div className="crop-detail">
                      <span className="label">Harvest in:</span>
                      <span className="value">{crop.daysToHarvest} days</span>
                    </div>
                  </div>
                  <div className="crop-progress">
                    <div className="progress-bar">
                      <div 
                        className="progress-fill" 
                        style={{ 
                          width: `${crop.health}%`,
                          backgroundColor: getHealthColor(crop.health)
                        }}
                      ></div>
                    </div>
                  </div>
                  <div className="crop-actions">
                    <button className="action-btn primary">View Details</button>
                    <button className="action-btn secondary">Monitor</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'livestock' && (
          <div className="livestock-section">
            <div className="section-header">
              <h2>Livestock Management</h2>
              <button className="add-livestock-btn">+ Add Livestock</button>
            </div>
            <div className="livestock-grid">
              {livestock.map(animal => (
                <div key={animal.id} className="livestock-card">
                  <div className="livestock-header">
                    <h3>{animal.type}</h3>
                    <div className="livestock-count">{animal.count} animals</div>
                  </div>
                  <div className="livestock-stats">
                    <div className="stat">
                      <span className="stat-label">Health Score</span>
                      <div className="stat-value">
                        <span style={{ color: getHealthColor(animal.health) }}>
                          {animal.health}%
                        </span>
                        <div className="mini-progress">
                          <div 
                            className="mini-progress-fill"
                            style={{ 
                              width: `${animal.health}%`,
                              backgroundColor: getHealthColor(animal.health)
                            }}
                          ></div>
                        </div>
                      </div>
                    </div>
                    <div className="stat">
                      <span className="stat-label">Avg Weight</span>
                      <span className="stat-value">{animal.avgWeight} kg</span>
                    </div>
                  </div>
                  <div className="livestock-actions">
                    <button className="action-btn primary">Health Check</button>
                    <button className="action-btn secondary">Feed Schedule</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'weather' && (
          <div className="weather-section">
            <div className="weather-main-card">
              <h2>Weather Forecast</h2>
              <div className="current-weather">
                <div className="current-temp">{weatherData.temperature}°C</div>
                <div className="current-condition">{weatherData.condition}</div>
                <div className="weather-icon">⛅</div>
              </div>
              <div className="weather-metrics">
                <div className="metric">
                  <div className="metric-icon">💧</div>
                  <div className="metric-info">
                    <span className="metric-label">Humidity</span>
                    <span className="metric-value">{weatherData.humidity}%</span>
                  </div>
                </div>
                <div className="metric">
                  <div className="metric-icon">💨</div>
                  <div className="metric-info">
                    <span className="metric-label">Wind Speed</span>
                    <span className="metric-value">{weatherData.windSpeed} km/h</span>
                  </div>
                </div>
                <div className="metric">
                  <div className="metric-icon">🌧️</div>
                  <div className="metric-info">
                    <span className="metric-label">Rainfall</span>
                    <span className="metric-value">{weatherData.rainfall} mm</span>
                  </div>
                </div>
                <div className="metric">
                  <div className="metric-icon">🌡️</div>
                  <div className="metric-info">
                    <span className="metric-label">Feels Like</span>
                    <span className="metric-value">26°C</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="forecast-grid">
              {['Tomorrow', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map((day, index) => (
                <div key={day} className="forecast-card">
                  <h4>{day}</h4>
                  <div className="forecast-icon">
                    {index % 2 === 0 ? '☀️' : '⛅'}
                  </div>
                  <div className="forecast-temp">
                    <span className="high">{25 - index}°</span>
                    <span className="low">{18 - index}°</span>
                  </div>
                  <div className="forecast-condition">
                    {index % 2 === 0 ? 'Sunny' : 'Cloudy'}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="analytics-section">
            <div className="analytics-header">
              <h2>Farm Analytics</h2>
              <div className="analytics-filters">
                <select className="filter-select">
                  <option>Last 7 days</option>
                  <option>Last 30 days</option>
                  <option>Last 3 months</option>
                </select>
              </div>
            </div>
            
            <div className="analytics-cards">
              <div className="analytics-card">
                <h3>Financial Overview</h3>
                <div className="financial-summary">
                  <div className="financial-item">
                    <span className="financial-label">Revenue</span>
                    <span className="financial-value positive">${financialData.monthlyRevenue.toLocaleString()}</span>
                  </div>
                  <div className="financial-item">
                    <span className="financial-label">Expenses</span>
                    <span className="financial-value negative">-${financialData.monthlyExpenses.toLocaleString()}</span>
                  </div>
                  <div className="financial-item">
                    <span className="financial-label">Net Profit</span>
                    <span className="financial-value positive">${financialData.profit.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <div className="analytics-card">
                <h3>Crop Performance</h3>
                <div className="performance-chart">
                  {crops.map(crop => (
                    <div key={crop.id} className="performance-item">
                      <span className="crop-name">{crop.name}</span>
                      <div className="performance-bar">
                        <div 
                          className="performance-fill"
                          style={{ 
                            width: `${crop.health}%`,
                            backgroundColor: getHealthColor(crop.health)
                          }}
                        ></div>
                      </div>
                      <span className="performance-value">{crop.health}%</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="analytics-card">
                <h3>Resource Usage</h3>
                <div className="resource-metrics">
                  <div className="resource-item">
                    <div className="resource-icon">💧</div>
                    <div className="resource-info">
                      <span className="resource-label">Water Usage</span>
                      <span className="resource-value">1,250 L/day</span>
                      <span className="resource-trend down">-8% from last week</span>
                    </div>
                  </div>
                  <div className="resource-item">
                    <div className="resource-icon">⚡</div>
                    <div className="resource-info">
                      <span className="resource-label">Energy Consumption</span>
                      <span className="resource-value">45 kWh/day</span>
                      <span className="resource-trend up">+12% from last week</span>
                    </div>
                  </div>
                  <div className="resource-item">
                    <div className="resource-icon">🌱</div>
                    <div className="resource-info">
                      <span className="resource-label">Fertilizer Usage</span>
                      <span className="resource-value">25 kg/week</span>
                      <span className="resource-trend stable">No change</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'tasks' && (
          <div className="tasks-section">
            <div className="section-header">
              <h2>Task Management</h2>
              <button className="add-task-btn">+ Add New Task</button>
            </div>
            
            <div className="tasks-filters">
              <button className="filter-btn active">All Tasks</button>
              <button className="filter-btn">High Priority</button>
              <button className="filter-btn">Today</button>
              <button className="filter-btn">Overdue</button>
            </div>

            <div className="tasks-list">
              {upcomingTasks.map(task => (
                <div key={task.id} className={`task-item priority-${task.priority}`}>
                  <div className="task-checkbox">
                    <input type="checkbox" id={`task-${task.id}`} />
                    <label htmlFor={`task-${task.id}`}></label>
                  </div>
                  <div className="task-content">
                    <h4 className="task-title">{task.task}</h4>
                    <div className="task-meta">
                      <span className="task-field">📍 {task.field}</span>
                      <span className="task-time">🕐 {task.time}</span>
                      <span className={`task-priority ${task.priority}`}>
                        {task.priority} priority
                      </span>
                    </div>
                  </div>
                  <div className="task-actions">
                    <button className="task-edit">✏️</button>
                    <button className="task-delete">🗑️</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
