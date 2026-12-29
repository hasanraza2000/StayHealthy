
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

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const users = JSON.parse(
      localStorage.getItem('users') || '[]'
    )

    const loggedInUser = users.find(
      (user) =>
        user.email === formData.email &&
        user.password === formData.password
    )

    if (!loggedInUser) {
      setMessage('Invalid email or password!')
      return
    }

    sessionStorage.setItem('auth-token', 'demo-token')
    sessionStorage.setItem('user', JSON.stringify(loggedInUser))

    setMessage('Login successful!')

    setTimeout(() => {
      navigate('/')
    }, 1000)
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

          <button type="submit" className="auth-submit">
            Login
          </button>
        </form>

        <p className="auth-footer">
          Don't have an account? <Link to="/signup">Sign Up</Link>
        </p>
      </div>
    </div>
  )
}

export default Login
