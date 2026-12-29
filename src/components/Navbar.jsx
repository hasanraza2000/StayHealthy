
import React, { useState, useEffect } from 'react'
import {
  Link,
  useNavigate,
  useLocation
} from 'react-router-dom'

import {
  HeartPulse,
  Menu,
  X
} from 'lucide-react'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [token, setToken] = useState(
    sessionStorage.getItem('auth-token')
  )

  const navigate = useNavigate()
  const location = useLocation()

  // Update Navbar when the route changes
  useEffect(() => {
    setToken(sessionStorage.getItem('auth-token'))
  }, [location.pathname])

  // Close mobile menu
  const closeMenu = () => {
    setMenuOpen(false)
  }

  // Logout functionality
  const logout = () => {
    sessionStorage.removeItem('auth-token')
    sessionStorage.removeItem('user')

    setToken(null)
    setMenuOpen(false)

    navigate('/login')
  }

  return (
    <header className="navbar">

      {/* LOGO */}
      <Link to="/" className="logo" onClick={closeMenu}>
        <span className="logo-icon">
          <HeartPulse size={27} />
        </span>

        <span>StayHealthy</span>
      </Link>

      {/* MOBILE MENU BUTTON */}
      <button
        className="mobile-menu"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        {menuOpen ? <X /> : <Menu />}
      </button>

      {/* NAVIGATION LINKS */}
      <nav className={`nav-links ${menuOpen ? 'active' : ''}`}>

        <Link to="/" onClick={closeMenu}>
          Home
        </Link>

        <Link to="/appointments" onClick={closeMenu}>
          Appointments
        </Link>

        <Link to="/about" onClick={closeMenu}>
          About
        </Link>

      </nav>

      {/* AUTHENTICATION BUTTONS */}
      <div className="nav-buttons">

        {token ? (
          <button
            type="button"
            className="logout-btn"
            onClick={logout}
          >
            Logout
          </button>
        ) : (
          <>
            <Link
              to="/login"
              className="login-btn"
              onClick={closeMenu}
            >
              Login
            </Link>

            <Link
              to="/signup"
              className="signup-btn"
              onClick={closeMenu}
            >
              Sign Up
            </Link>
          </>
        )}

      </div>

    </header>
  )
}

export default Navbar
