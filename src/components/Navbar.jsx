function Navbar({ user, onLogout }) {
  const displayName = user?.name || user?.email || 'Profile'

  return (
    <header className="navbar">
      <div className="navbar-left">
        <div className="navbar-logo">Netflix</div>
      </div>
      <div className="navbar-right">
        <span className="navbar-user">{displayName}</span>
        <button type="button" className="secondary-button" onClick={onLogout}>
          Logout
        </button>
        <div className="navbar-avatar" aria-hidden="true">
          {displayName.charAt(0).toUpperCase()}
        </div>
      </div>
    </header>
  )
}

export default Navbar

