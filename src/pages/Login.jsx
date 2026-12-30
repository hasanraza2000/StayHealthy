
import React, { useState } from 'react'
import { Mail, Lock, LogIn } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'

function Login() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })

  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage('')
    setLoading(true)

    try {
      const hostname = window.location.hostname

      const API_URL = hostname.endsWith('.app.github.dev')
        ? `${window.location.protocol}//${hostname.replace(/-\d+\.app\.github\.dev$/, '-5000.app.github.dev')}`
        : 'http://localhost:5000'

      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Invalid email or password!')
      }

      sessionStorage.setItem('auth-token', data.token)
      sessionStorage.setItem('user', JSON.stringify(data.user))

      setMessage('Login successful!')

      setTimeout(() => {
        navigate('/')
      }, 1000)

    } catch (error) {
      setMessage(error.message || 'Unable to connect to server.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">

        <div className="auth-heading">
          <LogIn size={40} />
          <h1>Welcome Back!</h1>
          <p>Login to your StayHealthy account</p>
        </div>

        {message && (
          <div className="auth-message">{message}</div>
        )}

        <form onSubmit={handleSubmit}>

          <div className="auth-field">
            <label>Email Address</label>
            <div className="auth-input">
              <Mail size={19} />
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="auth-field">
            <label>Password</label>
            <div className="auth-input">
              <Lock size={19} />
              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="auth-submit"
            disabled={loading}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>

        </form>

        <p className="auth-footer">
          Don't have an account?{' '}
          <Link to="/signup">Sign Up</Link>
        </p>

      </div>
    </div>
  )
}

export default Login
