import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from './useAuth'

export default function Login(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState(null)

  async function submit(e){
    e.preventDefault()
    if (loading) return
    
    setError(null)
    setLoading(true)
    
    try{
      await login(email, password)
      navigate('/dashboard')
    }catch(err){
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-container">
      <div className="card">
        <h2 style={{textAlign: 'center', marginBottom: '2rem', color: '#374151'}}>Welcome Back</h2>
        <form onSubmit={submit}>
          <div className="form-group">
            <label>Email Address</label>
            <input 
              type="email"
              className="form-input"
              value={email} 
              onChange={e=>setEmail(e.target.value)}
              required
              placeholder="Enter your email"
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input 
              type="password" 
              className="form-input"
              value={password} 
              onChange={e=>setPassword(e.target.value)}
              required
              placeholder="Enter your password"
            />
          </div>
          <button type="submit" className="btn btn-primary" style={{width: '100%'}} disabled={loading}>
            {loading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>
        {error && <div className="error-message">{error}</div>}
        <div style={{textAlign: 'center', marginTop: '1.5rem'}}>
          <span style={{color: '#6b7280'}}>Don't have an account? </span>
          <Link to="/register" style={{color: '#667eea', textDecoration: 'none', fontWeight: '600'}}>
            Sign up here
          </Link>
        </div>
      </div>
    </div>
  )
}
