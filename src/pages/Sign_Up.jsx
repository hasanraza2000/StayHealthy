
import React, { useState } from 'react'
import { User, Mail, Lock, UserPlus } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'

function Sign_Up() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    role: '',
    name: '',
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

    const existingUser = users.find(
      (user) => user.email === formData.email
    )

    if (existingUser) {
      setMessage('Email already registered!')
      return
    }

    const updatedUsers = [...users, formData]

    localStorage.setItem('users', JSON.stringify(updatedUsers))

    setMessage('Account created successfully!')

    setTimeout(() => {
      navigate('/login')
    }, 1500)
  }

  return (
    <div className="auth-page">
      <div className="auth-card">

        <div className="auth-heading">
          <UserPlus size={40} />
          <h1>Create Your Account</h1>
          <p>Join StayHealthy today</p>
        </div>

        {message && (
          <div className="auth-message">
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>

          <div className="auth-field">
            <label>Select Role</label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              required
            >
              <option value="">Choose your role</option>
              <option value="Patient">Patient</option>
              <option value="Doctor">Doctor</option>
            </select>
          </div>

          <div className="auth-field">
            <label>Full Name</label>
            <div className="auth-input">
              <User size={19} />
              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
          </div>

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
                placeholder="Create a password"
                value={formData.password}
                onChange={handleChange}
                minLength={6}
                required
              />
            </div>
          </div>

          <button type="submit" className="auth-submit">
            Create Account
          </button>

        </form>

        <p className="auth-footer">
          Already have an account?{' '}
          <Link to="/login">Login</Link>
        </p>

      </div>
    </div>
  )
}

export default Sign_Up
