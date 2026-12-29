
import React, { useState } from 'react'
import {
  User,
  Mail,
  Phone,
  Edit,
  Save,
  X
} from 'lucide-react'

function ProfileCard() {
  const savedUser = JSON.parse(
    localStorage.getItem('user') || sessionStorage.getItem('user') || 'null'
  )

  const [profile, setProfile] = useState({
    name: savedUser?.name || '',
    email: savedUser?.email || '',
    phone: savedUser?.phone || ''
  })

  const [formData, setFormData] = useState(profile)
  const [editing, setEditing] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSave = (e) => {
    e.preventDefault()

    setProfile(formData)
    localStorage.setItem('profile', JSON.stringify(formData))

    const sessionUser = sessionStorage.getItem('user')

    if (sessionUser) {
      const updatedUser = {
        ...JSON.parse(sessionUser),
        ...formData
      }

      sessionStorage.setItem('user', JSON.stringify(updatedUser))
    }

    setEditing(false)

    window.dispatchEvent(
      new CustomEvent('app-notification', {
        detail: {
          message: 'Profile updated successfully!',
          type: 'success'
        }
      })
    )
  }

  const handleCancel = () => {
    setFormData(profile)
    setEditing(false)
  }

  return (
    <div className="appointment-card profile-card">
      <div className="appointment-card-heading">
        <User size={30} />

        <div>
          <h2>My Profile</h2>
          <p>Manage your personal information.</p>
        </div>
      </div>

      {editing ? (
        <form onSubmit={handleSave}>
          <div className="appointment-field">
            <label>Full Name</label>

            <div className="appointment-input">
              <User size={19} />

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                required
              />
            </div>
          </div>

          <div className="appointment-field">
            <label>Email Address</label>

            <div className="appointment-input">
              <Mail size={19} />

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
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
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter 10-digit phone number"
                pattern="[0-9]{10}"
                maxLength={10}
              />
            </div>
          </div>

          <div className="profile-actions">
            <button
              type="submit"
              className="appointment-submit"
            >
              <Save size={18} />
              Save Changes
            </button>

            <button
              type="button"
              className="appointment-cancel-btn"
              onClick={handleCancel}
            >
              <X size={18} />
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <div className="profile-details">
          <p>
            <User size={18} />
            <strong>Name:</strong> {profile.name || 'Not provided'}
          </p>

          <p>
            <Mail size={18} />
            <strong>Email:</strong> {profile.email || 'Not provided'}
          </p>

          <p>
            <Phone size={18} />
            <strong>Phone:</strong> {profile.phone || 'Not provided'}
          </p>

          <button
            type="button"
            className="appointment-submit"
            onClick={() => setEditing(true)}
          >
            <Edit size={18} />
            Edit Profile
          </button>
        </div>
      )}
    </div>
  )
}

export default ProfileCard
