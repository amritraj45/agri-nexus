import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from './useAuth'

export default function Register(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [role, setRole] = useState('user')
  const [loading, setLoading] = useState(false)
  const { register } = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState(null)

  async function submit(e){
    e.preventDefault()
    if (loading) return

    if (password !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }

    setError(null)
    setLoading(true)
    
    try{
      await register(email, password, {role})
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
        <h2 style={{textAlign: 'center', marginBottom: '2rem', color: '#374151'}}>Create Account</h2>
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
              placeholder="Choose a strong password"
              minLength="6"
            />
          </div>
          <div className="form-group">
            <label>Confirm Password</label>
            <input 
              type="password" 
              className="form-input"
              value={confirmPassword} 
              onChange={e=>setConfirmPassword(e.target.value)}
              required
              placeholder="Confirm your password"
            />
          </div>
          <div className="form-group">
            <label>Account Type</label>
            <select className="form-select" value={role} onChange={e=>setRole(e.target.value)}>
              <option value="user">Standard User</option>
              <option value="farmer">Farmer</option>
            </select>
          </div>
          <button type="submit" className="btn btn-primary" style={{width: '100%'}} disabled={loading}>
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>
        {error && <div className="error-message">{error}</div>}
        <div style={{textAlign: 'center', marginTop: '1.5rem'}}>
          <span style={{color: '#6b7280'}}>Already have an account? </span>
          <Link to="/login" style={{color: '#667eea', textDecoration: 'none', fontWeight: '600'}}>
            Sign in here
          </Link>
        </div>
      </div>
    </div>
  )
}
