import { useState } from 'react'
import './App.css'
import Login from './pages/Login.jsx'
import Signup from './pages/Signup.jsx'
import Home from './pages/Home.jsx'

function App() {
  const [currentPage, setCurrentPage] = useState('login')
  const [user, setUser] = useState(null)
  const [signupSuccessMessage, setSignupSuccessMessage] = useState('')

  const handleLogin = (userData) => {
    setUser(userData)
    setSignupSuccessMessage('')
    setCurrentPage('home')
  }

  const handleSignupSuccess = () => {
    setSignupSuccessMessage('Account created. Please sign in.')
    setCurrentPage('login')
  }

  const goToSignup = () => {
    setSignupSuccessMessage('')
    setCurrentPage('signup')
  }
  const goToLogin = () => {
    setSignupSuccessMessage('')
    setCurrentPage('login')
  }
  const handleLogout = () => {
    setUser(null)
    setCurrentPage('login')
  }

  return (
    <div className="app-root">
      {currentPage === 'login' && (
        <Login
          onLogin={handleLogin}
          onSwitchToSignup={goToSignup}
          signupSuccessMessage={signupSuccessMessage}
        />
      )}
      {currentPage === 'signup' && (
        <Signup onSignupSuccess={handleSignupSuccess} onSwitchToLogin={goToLogin} />
      )}
      {currentPage === 'home' && (
        <Home user={user} onLogout={handleLogout} />
      )}
    </div>
  )
}

export default App
