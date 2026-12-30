```jsx
import React, { useState } from 'react'
import {
  User,
  Phone,
  CalendarDays,
  Clock,
  Stethoscope,
  CheckCircle
} from 'lucide-react'

function AppointmentForm({ doctors = [], onSubmit }) {
  const [formData, setFormData] = useState({
    patientName: '',
    phone: '',
    doctor: '',
    date: '',
    time: ''
  })

  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((previous) => ({
      ...previous,
      [name]: value
    }))
    setError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!/^[0-9]{10}$/.test(formData.phone)) {
      setError('Please enter a valid 10-digit phone number.')
      return
    }

    if (formData.date < new Date().toISOString().split('T')[0]) {
      setError('Please select today or a future date.')
      return
    }

    if (typeof onSubmit === 'function') {
      onSubmit(formData)
    } else {
      const appointments = JSON.parse(
        localStorage.getItem('appointments') || '[]'
      )

      appointments.push({
        ...formData,
        id: Date.now(),
        createdAt: new Date().toISOString()
      })

      localStorage.setItem('appointments', JSON.stringify(appointments))
      window.dispatchEvent(
        new CustomEvent('app-notification', {
          detail: {
            message: 'Appointment booked successfully!',
            type: 'success'
          }
        })
      )
    }

    setFormData({
      patientName: '',
      phone: '',
      doctor: '',
      date: '',
      time: ''
    })
  }

  return (
    <div className="appointment-card">
      <div className="appointment-card-heading">
        <h2>Book Your Appointment</h2>
        <p>Fill in your details to schedule an appointment.</p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="appointment-field">
          <label>Patient Name</label>
          <div className="appointment-input">
            <User size={19} />
            <input
              type="text"
              name="patientName"
              placeholder="Enter your full name"
              value={formData.patientName}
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
              maxLength={10}
              required
            />
          </div>
        </div>

        <div className="appointment-field">
          <label>Select Doctor</label>
          <div className="appointment-input">
            <Stethoscope size={19} />
            <select
              name="doctor"
              value={formData.doctor}
              onChange={handleChange}
              required
            >
              <option value="">Choose a doctor</option>
              {doctors.map((doctor, index) => (
                <option key={index} value={doctor}>
                  {doctor}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="appointment-field">
          <label>Appointment Date</label>
          <div className="appointment-input">
            <CalendarDays size={19} />
            <input
              type="date"
              name="date"
              min={new Date().toISOString().split('T')[0]}
              value={formData.date}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="appointment-field">
          <label>Appointment Time</label>
          <div className="appointment-input">
            <Clock size={19} />
            <input
              type="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        {error && <p className="doctor-search-message">{error}</p>}

        <button type="submit" className="appointment-submit">
          <CheckCircle size={19} />
          Confirm Appointment
        </button>
      </form>
    </div>
  )
}

export default AppointmentForm
```