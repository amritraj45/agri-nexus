import React from 'react'
import { useAuth } from './useAuth'
import { useNavigate } from 'react-router-dom'

export default function Dashboard(){
  const { user, role, logout, loading } = useAuth()
  const navigate = useNavigate()
  
  if(loading) return <div className="loading">Loading your dashboard...</div>
  
  if(!user) {
    return (
      <div className="container">
        <div className="card" style={{textAlign: 'center', maxWidth: '500px', margin: '4rem auto'}}>
          <h2 style={{marginBottom: '1rem'}}>Access Denied</h2>
          <p style={{color: '#6b7280', marginBottom: '2rem'}}>Please sign in to access your dashboard.</p>
          <button onClick={()=>navigate('/login')} className="btn btn-primary">
            Sign In
          </button>
        </div>
      </div>
    )
  }

  const handleLogout = async () => {
    await logout()
    navigate('/')
  }

  return (
    <div className="container">
      <div className="card">
        <h1 style={{marginBottom: '2rem', color: '#374151'}}>Dashboard</h1>
        
        <div className="user-info">
          <h3>Account Information</h3>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>User ID:</strong> {user.uid}</p>
          <p>
            <strong>Role:</strong> 
            <span className={`role-badge role-${role || 'user'}`} style={{marginLeft: '0.5rem'}}>
              {role || 'user'}
            </span>
          </p>
        </div>

        <div style={{display: 'flex', gap: '1rem', flexWrap: 'wrap'}}>
          {role === 'admin' && (
            <button 
              onClick={()=>navigate('/admin')} 
              className="btn btn-primary"
            >
              🔧 Admin Panel
            </button>
          )}
          
          {role === 'farmer' && (
            <button 
              onClick={()=>navigate('/farm')} 
              className="btn btn-primary"
            >
              🌾 Farm Management
            </button>
          )}
          
          <button 
            onClick={handleLogout} 
            className="btn btn-secondary"
          >
            Sign Out
          </button>
        </div>

        <div className="card" style={{marginTop: '2rem', background: '#f9fafb'}}>
          <h3 style={{marginBottom: '1rem', color: '#374151'}}>Quick Actions</h3>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem'}}>
            {role === 'farmer' ? (
              <>
                <div style={{padding: '1rem', background: 'white', borderRadius: '8px', border: '1px solid #e5e7eb'}}>
                  <h4 style={{color: '#667eea', marginBottom: '0.5rem'}}>🌱 My Crops</h4>
                  <p style={{color: '#6b7280', fontSize: '0.875rem'}}>Manage your crop planting and harvest</p>
                </div>
                <div style={{padding: '1rem', background: 'white', borderRadius: '8px', border: '1px solid #e5e7eb'}}>
                  <h4 style={{color: '#667eea', marginBottom: '0.5rem'}}>🚜 Equipment</h4>
                  <p style={{color: '#6b7280', fontSize: '0.875rem'}}>Track farm equipment and maintenance</p>
                </div>
                <div style={{padding: '1rem', background: 'white', borderRadius: '8px', border: '1px solid #e5e7eb'}}>
                  <h4 style={{color: '#667eea', marginBottom: '0.5rem'}}>🌦️ Weather</h4>
                  <p style={{color: '#6b7280', fontSize: '0.875rem'}}>Check weather forecasts for your farm</p>
                </div>
              </>
            ) : role === 'admin' ? (
              <>
                <div style={{padding: '1rem', background: 'white', borderRadius: '8px', border: '1px solid #e5e7eb'}}>
                  <h4 style={{color: '#667eea', marginBottom: '0.5rem'}}>👥 Users</h4>
                  <p style={{color: '#6b7280', fontSize: '0.875rem'}}>Manage system users and permissions</p>
                </div>
                <div style={{padding: '1rem', background: 'white', borderRadius: '8px', border: '1px solid #e5e7eb'}}>
                  <h4 style={{color: '#667eea', marginBottom: '0.5rem'}}>📊 Reports</h4>
                  <p style={{color: '#6b7280', fontSize: '0.875rem'}}>System analytics and reporting</p>
                </div>
                <div style={{padding: '1rem', background: 'white', borderRadius: '8px', border: '1px solid #e5e7eb'}}>
                  <h4 style={{color: '#667eea', marginBottom: '0.5rem'}}>⚙️ Settings</h4>
                  <p style={{color: '#6b7280', fontSize: '0.875rem'}}>Configure system settings</p>
                </div>
              </>
            ) : (
              <>
                <div style={{padding: '1rem', background: 'white', borderRadius: '8px', border: '1px solid #e5e7eb'}}>
                  <h4 style={{color: '#667eea', marginBottom: '0.5rem'}}>📊 Analytics</h4>
                  <p style={{color: '#6b7280', fontSize: '0.875rem'}}>View agricultural market analytics</p>
                </div>
                <div style={{padding: '1rem', background: 'white', borderRadius: '8px', border: '1px solid #e5e7eb'}}>
                  <h4 style={{color: '#667eea', marginBottom: '0.5rem'}}>🏪 Marketplace</h4>
                  <p style={{color: '#6b7280', fontSize: '0.875rem'}}>Browse agricultural marketplace</p>
                </div>
                <div style={{padding: '1rem', background: 'white', borderRadius: '8px', border: '1px solid #e5e7eb'}}>
                  <h4 style={{color: '#667eea', marginBottom: '0.5rem'}}>📖 Resources</h4>
                  <p style={{color: '#6b7280', fontSize: '0.875rem'}}>Agricultural guides and resources</p>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
