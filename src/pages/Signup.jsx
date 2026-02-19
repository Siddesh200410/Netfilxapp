import { useState } from 'react'
import { registerUser } from '../utils/auth.js'

function Signup({ onSignupSuccess, onSwitchToLogin }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    setError('')
    if (!name.trim() || !email.trim() || !password) {
      setError('Please fill in name, email and password.')
      return
    }
    const registered = registerUser(name.trim(), email.trim(), password)
    if (!registered) {
      setError('This email is already registered. Please sign in.')
      return
    }
    onSignupSuccess()
  }

  return (
    <div className="auth-page">
      <div className="auth-overlay" />
      <div className="auth-content">
        <div className="auth-logo">Netflix</div>
        <div className="auth-card">
          <h1 className="auth-title">Sign Up</h1>
          {error && <p className="auth-message auth-message-error">{error}</p>}
          <form className="auth-form" onSubmit={handleSubmit}>
            <label className="auth-label">
              <span>Name</span>
              <input
                type="text"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>
            <label className="auth-label">
              <span>Email</span>
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>
            <label className="auth-label">
              <span>Password</span>
              <input
                type="password"
                placeholder="Create a password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </label>
            <button type="submit" className="primary-button">
              Sign Up
            </button>
          </form>
          <p className="auth-switch">
            Already have an account?{' '}
            <button type="button" className="link-button" onClick={onSwitchToLogin}>
              Sign in
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Signup
