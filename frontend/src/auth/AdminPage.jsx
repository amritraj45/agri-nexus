import React from 'react'
import { useAuth } from './useAuth'
import { useNavigate } from 'react-router-dom'

export default function AdminPage(){
  const { user, role, loading } = useAuth()
  const navigate = useNavigate()
  
  if(loading) return <div className="loading">Loading admin panel...</div>
  
  if(!user) {
    return (
      <div className="container">
        <div className="card" style={{textAlign: 'center', maxWidth: '500px', margin: '4rem auto'}}>
          <h2 style={{marginBottom: '1rem'}}>Authentication Required</h2>
          <p style={{color: '#6b7280', marginBottom: '2rem'}}>Please sign in to access the admin panel.</p>
          <button onClick={()=>navigate('/login')} className="btn btn-primary">
            Sign In
          </button>
        </div>
      </div>
    )
  }
  
  if(role !== 'admin') {
    return (
      <div className="container">
        <div className="card" style={{textAlign: 'center', maxWidth: '500px', margin: '4rem auto'}}>
          <h2 style={{marginBottom: '1rem', color: '#ef4444'}}>Access Denied</h2>
          <p style={{color: '#6b7280', marginBottom: '2rem'}}>
            You need administrator privileges to access this page.
          </p>
          <div style={{display: 'flex', gap: '1rem', justifyContent: 'center'}}>
            <button onClick={()=>navigate('/dashboard')} className="btn btn-primary">
              Go to Dashboard
            </button>
            <button onClick={()=>navigate('/')} className="btn btn-secondary">
              Go Home
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container">
      <div className="card">
        <h1 style={{marginBottom: '2rem', color: '#374151'}}>🔧 Admin Panel</h1>
        
        <div className="user-info">
          <h3>Administrator Access</h3>
          <p><strong>Admin:</strong> {user.email}</p>
          <p><strong>Role:</strong> 
            <span className="role-badge role-admin" style={{marginLeft: '0.5rem'}}>
              Administrator
            </span>
          </p>
        </div>

        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginTop: '2rem'}}>
          <div className="card" style={{background: '#fef3c7'}}>
            <h3 style={{color: '#92400e', marginBottom: '1rem'}}>👥 User Management</h3>
            <p style={{color: '#6b7280', marginBottom: '1rem'}}>Manage user accounts and permissions</p>
            <button className="btn btn-primary">Manage Users</button>
          </div>

          <div className="card" style={{background: '#dbeafe'}}>
            <h3 style={{color: '#1e40af', marginBottom: '1rem'}}>📊 System Analytics</h3>
            <p style={{color: '#6b7280', marginBottom: '1rem'}}>View system performance and usage statistics</p>
            <button className="btn btn-primary">View Analytics</button>
          </div>

          <div className="card" style={{background: '#ecfdf5'}}>
            <h3 style={{color: '#059669', marginBottom: '1rem'}}>⚙️ System Settings</h3>
            <p style={{color: '#6b7280', marginBottom: '1rem'}}>Configure global system settings</p>
            <button className="btn btn-primary">Settings</button>
          </div>

          <div className="card" style={{background: '#fef2f2'}}>
            <h3 style={{color: '#dc2626', marginBottom: '1rem'}}>🔒 Security</h3>
            <p style={{color: '#6b7280', marginBottom: '1rem'}}>Security logs and access controls</p>
            <button className="btn btn-primary">Security Center</button>
          </div>
        </div>

        <div className="card" style={{marginTop: '2rem', background: '#f9fafb'}}>
          <h3 style={{marginBottom: '1rem', color: '#374151'}}>Recent Activity</h3>
          <div style={{color: '#6b7280'}}>
            <p>• New user registration: user@example.com (2 hours ago)</p>
            <p>• System backup completed successfully (4 hours ago)</p>
            <p>• Security scan completed - no issues found (1 day ago)</p>
          </div>
        </div>

        <div style={{marginTop: '2rem'}}>
          <button onClick={()=>navigate('/dashboard')} className="btn btn-secondary">
            ← Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  )
}
