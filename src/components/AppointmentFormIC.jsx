
import React, { useState } from 'react'
import {
  User,
  Phone,
  CalendarCheck
} from 'lucide-react'

function AppointmentFormIC({ onSubmit }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: ''
  })

  const [error, setError] = useState('')

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })

    setError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!/^[0-9]{10}$/.test(formData.phone)) {
      setError('Please enter a valid 10-digit phone number.')
      return
    }

    if (onSubmit) {
      onSubmit(formData)
    }

    setFormData({
      name: '',
      phone: ''
    })

    setError('')
  }

  return (
    <div className="appointment-card">
      <div className="appointment-card-heading">
        <CalendarCheck size={30} />

        <div>
          <h2>Patient Information</h2>
          <p>Enter your basic appointment details.</p>
        </div>
      </div>

      {error && (
        <div className="auth-message">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="appointment-field">
          <label>Patient Name</label>

          <div className="appointment-input">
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

        <div className="appointment-field">
          <label>Phone Number</label>

          <div className="appointment-input">
            <Phone size={19} />

            <input
              type="tel"
              name="phone"
              placeholder="Enter 10-digit phone number"
              value={formData.phone}
              onChange={handleChange}
              pattern="[0-9]{10}"
              maxLength={10}
              required
            />
          </div>
        </div>

        <button
          type="submit"
          className="appointment-submit"
        >
          <CalendarCheck size={19} />
          Submit Patient Details
        </button>
      </form>
    </div>
  )
}

export default AppointmentFormIC
