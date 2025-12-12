import React from 'react'
import { useAuth } from './useAuth'
import { useNavigate } from 'react-router-dom'

export default function FarmPage(){
  const { user, role, loading } = useAuth()
  const navigate = useNavigate()
  
  if(loading) return <div className="loading">Loading farm management...</div>
  
  if(!user) {
    return (
      <div className="container">
        <div className="card" style={{textAlign: 'center', maxWidth: '500px', margin: '4rem auto'}}>
          <h2 style={{marginBottom: '1rem'}}>Authentication Required</h2>
          <p style={{color: '#6b7280', marginBottom: '2rem'}}>Please sign in to access farm management.</p>
          <button onClick={()=>navigate('/login')} className="btn btn-primary">
            Sign In
          </button>
        </div>
      </div>
    )
  }
  
  if(role !== 'farmer') {
    return (
      <div className="container">
        <div className="card" style={{textAlign: 'center', maxWidth: '500px', margin: '4rem auto'}}>
          <h2 style={{marginBottom: '1rem', color: '#ef4444'}}>Access Denied</h2>
          <p style={{color: '#6b7280', marginBottom: '2rem'}}>
            You need farmer privileges to access this page.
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
        <h1 style={{marginBottom: '2rem', color: '#374151'}}>🌾 Farm Management</h1>
        
        <div className="user-info">
          <h3>Farmer Dashboard</h3>
          <p><strong>Farmer:</strong> {user.email}</p>
          <p><strong>Role:</strong> 
            <span className="role-badge role-farmer" style={{marginLeft: '0.5rem'}}>
              Farmer
            </span>
          </p>
        </div>

        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginTop: '2rem'}}>
          <div className="card" style={{background: '#d1fae5'}}>
            <h3 style={{color: '#065f46', marginBottom: '1rem'}}>🌱 Crop Management</h3>
            <p style={{color: '#6b7280', marginBottom: '1rem'}}>Plan, plant, and track your crops throughout the season</p>
            <button className="btn btn-primary">Manage Crops</button>
          </div>

          <div className="card" style={{background: '#fef3c7'}}>
            <h3 style={{color: '#92400e', marginBottom: '1rem'}}>🚜 Equipment Tracking</h3>
            <p style={{color: '#6b7280', marginBottom: '1rem'}}>Track farm equipment, maintenance, and schedules</p>
            <button className="btn btn-primary">View Equipment</button>
          </div>

          <div className="card" style={{background: '#dbeafe'}}>
            <h3 style={{color: '#1e40af', marginBottom: '1rem'}}>🌦️ Weather & Irrigation</h3>
            <p style={{color: '#6b7280', marginBottom: '1rem'}}>Monitor weather conditions and irrigation systems</p>
            <button className="btn btn-primary">Weather Dashboard</button>
          </div>

          <div className="card" style={{background: '#f3e8ff'}}>
            <h3 style={{color: '#7c3aed', marginBottom: '1rem'}}>📊 Farm Analytics</h3>
            <p style={{color: '#6b7280', marginBottom: '1rem'}}>View yield predictions and farm performance metrics</p>
            <button className="btn btn-primary">View Analytics</button>
          </div>

          <div className="card" style={{background: '#fdf2f8'}}>
            <h3 style={{color: '#be185d', marginBottom: '1rem'}}>💰 Financial Tracking</h3>
            <p style={{color: '#6b7280', marginBottom: '1rem'}}>Track expenses, revenue, and profit margins</p>
            <button className="btn btn-primary">Financial Reports</button>
          </div>

          <div className="card" style={{background: '#ecfdf5'}}>
            <h3 style={{color: '#059669', marginBottom: '1rem'}}>🏪 Market Prices</h3>
            <p style={{color: '#6b7280', marginBottom: '1rem'}}>Check current market prices for your crops</p>
            <button className="btn btn-primary">Market Dashboard</button>
          </div>
        </div>

        <div className="card" style={{marginTop: '2rem', background: '#f9fafb'}}>
          <h3 style={{marginBottom: '1rem', color: '#374151'}}>Current Season Overview</h3>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem'}}>
            <div style={{textAlign: 'center'}}>
              <div style={{fontSize: '2rem', marginBottom: '0.5rem'}}>🌽</div>
              <h4 style={{color: '#374151'}}>Corn</h4>
              <p style={{color: '#6b7280', fontSize: '0.875rem'}}>45 acres planted</p>
            </div>
            <div style={{textAlign: 'center'}}>
              <div style={{fontSize: '2rem', marginBottom: '0.5rem'}}>🥕</div>
              <h4 style={{color: '#374151'}}>Soybeans</h4>
              <p style={{color: '#6b7280', fontSize: '0.875rem'}}>30 acres planted</p>
            </div>
            <div style={{textAlign: 'center'}}>
              <div style={{fontSize: '2rem', marginBottom: '0.5rem'}}>🌾</div>
              <h4 style={{color: '#374151'}}>Wheat</h4>
              <p style={{color: '#6b7280', fontSize: '0.875rem'}}>25 acres planted</p>
            </div>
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
