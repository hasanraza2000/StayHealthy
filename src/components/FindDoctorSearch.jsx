
import React, { useState } from 'react'
import { Search, Stethoscope } from 'lucide-react'

function FindDoctorSearch({ doctors, value, onChange }) {
  const [searchTerm, setSearchTerm] = useState('')

  const filteredDoctors = doctors.filter((doctor) =>
    doctor.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="doctor-search-container">

      <div className="appointment-input">
        <Search size={19} />

        <input
          type="text"
          placeholder="Search doctor or specialization..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="appointment-input doctor-select-input">
        <Stethoscope size={19} />

        <select
          name="doctor"
          value={value}
          onChange={onChange}
          required
        >
          <option value="">Choose a doctor</option>

          {filteredDoctors.map((doctor, index) => (
            <option key={index} value={doctor}>
              {doctor}
            </option>
          ))}
        </select>
      </div>

      {searchTerm && filteredDoctors.length === 0 && (
        <p className="doctor-search-message">
          No doctors found. Try another name or specialization.
        </p>
      )}

    </div>
  )
}

export default FindDoctorSearch
