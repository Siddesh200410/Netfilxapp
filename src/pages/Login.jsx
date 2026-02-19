import { useState } from 'react'
import { validateLogin } from '../utils/auth.js'

function Login({ onLogin, onSwitchToSignup, signupSuccessMessage }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    setError('')
    if (!email.trim() || !password) {
      setError('Please enter email and password.')
      return
    }
    const result = validateLogin(email.trim(), password)
    if (!result.ok) {
      setError('Invalid email or password. Sign up if you don\'t have an account.')
      return
    }
    onLogin(result.user)
  }

  return (
    <div className="auth-page">
      <div className="auth-overlay" />
      <div className="auth-content">
        <div className="auth-logo">Netflix</div>
        <div className="auth-card">
          <h1 className="auth-title">Sign In</h1>
          {signupSuccessMessage && (
            <p className="auth-message auth-message-success">{signupSuccessMessage}</p>
          )}
          {error && <p className="auth-message auth-message-error">{error}</p>}
          <form className="auth-form" onSubmit={handleSubmit}>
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
                placeholder="Your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </label>
            <button type="submit" className="primary-button">
              Login
            </button>
          </form>
          <p className="auth-switch">
            New to Netflix?{' '}
            <button type="button" className="link-button" onClick={onSwitchToSignup}>
              Sign up now
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login
