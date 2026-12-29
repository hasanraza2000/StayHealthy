
import React, { useEffect, useState } from 'react'
import {
  CalendarCheck,
  Clock,
  User,
  Phone,
  XCircle,
  Stethoscope
} from 'lucide-react'

import FindDoctorSearch from '../components/FindDoctorSearch'

const doctors = [
  'Dr. Sarah Johnson - Cardiologist',
  'Dr. Michael Smith - Neurologist',
  'Dr. Emily Davis - Dermatologist',
  'Dr. James Wilson - Orthopedic',
  'Dr. Olivia Brown - Pediatrician',
  'Dr. David Miller - General Physician'
]

// Global notification helper
const showNotification = (message, type = 'success') => {
  window.dispatchEvent(
    new CustomEvent('app-notification', {
      detail: {
        message,
        type
      }
    })
  )
}

function Appointments() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    doctor: '',
    date: '',
    time: ''
  })

  const [success, setSuccess] = useState(false)
  const [appointments, setAppointments] = useState([])

  // Load saved appointments
  useEffect(() => {
    try {
      const savedAppointments = JSON.parse(
        localStorage.getItem('appointments') || '[]'
      )

      setAppointments(
        Array.isArray(savedAppointments) ? savedAppointments : []
      )
    } catch (error) {
      console.error('Unable to load appointments:', error)
      setAppointments([])
      showNotification(
        'Unable to load appointments.',
        'error'
      )
    }
  }, [])

  // Handle form changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })

    setSuccess(false)
  }

  // Book appointment
  const handleSubmit = (e) => {
    e.preventDefault()

    const appointment = {
      ...formData,
      id: Date.now(),
      createdAt: new Date().toISOString()
    }

    try {
      const updatedAppointments = [
        ...appointments,
        appointment
      ]

      localStorage.setItem(
        'appointments',
        JSON.stringify(updatedAppointments)
      )

      setAppointments(updatedAppointments)
      setSuccess(true)

      setFormData({
        name: '',
        phone: '',
        doctor: '',
        date: '',
        time: ''
      })

      showNotification(
        'Appointment booked successfully!',
        'success'
      )
    } catch (error) {
      console.error('Unable to save appointment:', error)
      setSuccess(false)

      showNotification(
        'Unable to save appointment. Please try again.',
        'error'
      )
    }
  }

  // Cancel appointment
  const handleCancel = (id) => {
    const confirmCancel = window.confirm(
      'Are you sure you want to cancel this appointment?'
    )

    if (!confirmCancel) return

    try {
      const updatedAppointments = appointments.filter(
        (appointment) => appointment.id !== id
      )

      localStorage.setItem(
        'appointments',
        JSON.stringify(updatedAppointments)
      )

      setAppointments(updatedAppointments)
      setSuccess(false)

      showNotification(
        'Appointment cancelled successfully!',
        'success'
      )
    } catch (error) {
      console.error('Unable to cancel appointment:', error)

      showNotification(
        'Unable to cancel appointment. Please try again.',
        'error'
      )
    }
  }

  return (
    <div className="appointment-page">

      <div className="appointment-heading">
        <span>BOOK YOUR VISIT</span>
        <h1>Book Your Appointment</h1>
        <p>
          Choose your preferred doctor and schedule
          your medical appointment easily.
        </p>
      </div>

      {/* Appointment Form */}

      <div className="appointment-card">

        <div className="appointment-card-heading">
          <CalendarCheck size={30} />

          <div>
            <h2>Appointment Details</h2>
            <p>Fill in your information below.</p>
          </div>
        </div>

        {success && (
          <div className="appointment-success">
            <strong>Appointment booked successfully!</strong>
            <p>Your appointment details have been saved.</p>
          </div>
        )}

        <form onSubmit={handleSubmit}>

          {/* Patient Name */}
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

          {/* Phone Number */}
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
                maxLength="10"
                required
              />
            </div>
          </div>

          {/* Doctor Search */}
          <div className="appointment-field">
            <label>Find Doctor</label>

            <FindDoctorSearch
              doctors={doctors}
              value={formData.doctor}
              onChange={handleChange}
            />
          </div>

          {/* Date and Time */}
          <div className="appointment-row">

            <div className="appointment-field">
              <label>Appointment Date</label>

              <div className="appointment-input">
                <CalendarCheck size={19} />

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

          </div>

          <button
            type="submit"
            className="appointment-submit"
          >
            <CalendarCheck size={19} />
            Confirm Appointment
          </button>

        </form>
      </div>

      {/* Saved Appointments Section */}

      <div className="appointment-card saved-appointments">

        <div className="appointment-card-heading">
          <CalendarCheck size={30} />

          <div>
            <h2>My Booked Appointments</h2>
            <p>
              Total appointments: {appointments.length}
            </p>
          </div>
        </div>

        {appointments.length === 0 ? (
          <p className="no-appointments">
            You have not booked any appointments yet.
          </p>
        ) : (
          <div className="saved-appointments-list">

            {appointments.map((appointment) => (
              <div
                className="saved-appointment-item"
                key={appointment.id}
              >
                <h3>{appointment.name}</h3>

                <p>
                  <Phone size={16} />
                  {appointment.phone}
                </p>

                <p>
                  <Stethoscope size={16} />
                  {appointment.doctor}
                </p>

                <p>
                  <CalendarCheck size={16} />
                  {appointment.date}
                </p>

                <p>
                  <Clock size={16} />
                  {appointment.time}
                </p>

                <button
                  type="button"
                  className="appointment-cancel-btn"
                  onClick={() => handleCancel(appointment.id)}
                >
                  <XCircle size={17} />
                  Cancel Appointment
                </button>

              </div>
            ))}

          </div>
        )}

      </div>

    </div>
  )
}

export default Appointments
