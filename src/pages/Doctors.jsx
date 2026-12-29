
import React from 'react'
import { Link } from 'react-router-dom'
import {
  Star,
  MapPin,
  CalendarCheck,
  Stethoscope
} from 'lucide-react'

const doctors = [
  {
    id: 1,
    name: 'Dr. Sarah Johnson',
    specialty: 'Cardiologist',
    experience: '10 Years Experience',
    fee: '₹800',
    rating: '4.9',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=500',
  },
  {
    id: 2,
    name: 'Dr. Michael Smith',
    specialty: 'Neurologist',
    experience: '8 Years Experience',
    fee: '₹700',
    rating: '4.8',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=500',
  },
  {
    id: 3,
    name: 'Dr. Emily Davis',
    specialty: 'Dermatologist',
    experience: '7 Years Experience',
    fee: '₹600',
    rating: '4.9',
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=500',
  },
  {
    id: 4,
    name: 'Dr. James Wilson',
    specialty: 'Orthopedic',
    experience: '12 Years Experience',
    fee: '₹900',
    rating: '4.7',
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=500',
  },
  {
    id: 5,
    name: 'Dr. Olivia Brown',
    specialty: 'Pediatrician',
    experience: '9 Years Experience',
    fee: '₹650',
    rating: '4.8',
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=500',
  },
  {
    id: 6,
    name: 'Dr. David Miller',
    specialty: 'General Physician',
    experience: '11 Years Experience',
    fee: '₹500',
    rating: '4.9',
    image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=500',
  }
]

function Doctors() {
  return (
    <div className="doctors-page">

      <section className="doctors-hero">
        <span>OUR MEDICAL EXPERTS</span>
        <h1>Meet Our Expert Doctors</h1>
        <p>
          Find experienced healthcare professionals
          and book your appointment with ease.
        </p>
      </section>

      <section className="doctors-container">

        <div className="doctors-heading">
          <div>
            <h2>Available Doctors</h2>
            <p>Choose the right specialist for your health.</p>
          </div>
          <Stethoscope size={35} />
        </div>

        <div className="doctors-grid">

          {doctors.map((doctor) => (
            <div className="doctor-card" key={doctor.id}>

              <div className="doctor-photo">
                <img src={doctor.image} alt={doctor.name} />
                <span className="available-label">
                  Available
                </span>
              </div>

              <div className="doctor-info">

                <div className="doctor-rating">
                  <Star size={16} fill="#f5b82e" color="#f5b82e" />
                  {doctor.rating}
                </div>

                <h3>{doctor.name}</h3>
                <p className="doctor-specialty">
                  {doctor.specialty}
                </p>

                <p className="doctor-experience">
                  <MapPin size={15} />
                  {doctor.experience}
                </p>

                <div className="doctor-bottom">
                  <div>
                    <small>Consultation Fee</small>
                    <strong>{doctor.fee}</strong>
                  </div>

                  <Link
                    to="/appointments"
                    className="doctor-book-btn"
                  >
                    <CalendarCheck size={16} />
                    Book Now
                  </Link>
                </div>

              </div>
            </div>
          ))}

        </div>
      </section>

    </div>
  )
}

export default Doctors
