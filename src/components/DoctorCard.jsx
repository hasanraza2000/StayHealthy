```jsx
import React from 'react'
import {
  User,
  Star,
  Stethoscope,
  CalendarDays,
  XCircle
} from 'lucide-react'

function DoctorCard({ doctor, appointment, onCancel }) {
  const doctorName =
    typeof doctor === 'string' ? doctor : doctor?.name || 'Doctor'

  const specialization =
    typeof doctor === 'object' ? doctor?.specialization : ''

  const image =
    typeof doctor === 'object' ? doctor?.image : ''

  const rating =
    typeof doctor === 'object' ? doctor?.rating : null

  const handleCancel = () => {
    if (typeof onCancel === 'function') {
      onCancel(appointment?.id)
    }
  }

  return (
    <div className="appointment-card doctor-card">
      {image ? (
        <img
          src={image}
          alt={doctorName}
          className="doctor-card-image"
        />
      ) : (
        <div className="doctor-card-placeholder">
          <User size={42} />
        </div>
      )}

      <h3>{doctorName}</h3>

      {specialization && (
        <p>
          <Stethoscope size={16} /> {specialization}
        </p>
      )}

      {rating && (
        <p>
          <Star size={16} fill="currentColor" /> {rating}
        </p>
      )}

      {appointment && (
        <div className="doctor-appointment-details">
          <p><strong>Patient:</strong> {appointment.patientName}</p>
          <p><strong>Phone:</strong> {appointment.phone}</p>
          <p>
            <CalendarDays size={16} />
            {appointment.date} at {appointment.time}
          </p>

          <button
            type="button"
            className="appointment-cancel-btn"
            onClick={handleCancel}
          >
            <XCircle size={18} />
            Cancel Appointment
          </button>
        </div>
      )}
    </div>
  )
}

export default DoctorCard
```