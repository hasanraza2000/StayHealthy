import React from 'react'
import {
  Link,
  Routes,
  Route,
  Navigate
} from 'react-router-dom'

import {
  ArrowRight,
  CalendarCheck,
  Clock,
  HeartPulse,
  ShieldCheck,
  Stethoscope,
  Users,
  Star
} from 'lucide-react'

import Navbar from './components/Navbar'
import Notification from './components/Notification'
import Doctors from './pages/Doctors'
import Appointments from './pages/Appointments'
import Sign_Up from './pages/Sign_Up'
import Login from './pages/Login'
import './App.css'

// PROTECTED ROUTE
function ProtectedRoute({ children }) {
  const token = sessionStorage.getItem('auth-token')

  if (!token) {
    return <Navigate to="/login" replace />
  }

  return children
}

function Home() {
  return (
    <main>
      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="hero-content">
          <div className="hero-label">
            <HeartPulse size={17} />
            YOUR HEALTH, OUR PRIORITY
          </div>

          <h1>
            Your Health,<br />
            Our <span>Responsibility.</span>
          </h1>

          <h2>Medical Appointment Booking Website</h2>

          <p className="hero-description">
            Find experienced doctors, book medical appointments
            easily and take the first step towards a healthier life.
            Quality healthcare is now just a click away.
          </p>

          <div className="hero-actions">
            <Link to="/doctors" className="primary-btn">
              Book Appointment <ArrowRight size={19} />
            </Link>

            <Link to="/about" className="secondary-btn">
              Learn More
            </Link>
          </div>

          <div className="hero-stats">
            <div>
              <Users size={25} />
              <strong>Expert</strong>
              <span>Doctors</span>
            </div>

            <div>
              <CalendarCheck size={25} />
              <strong>Easy</strong>
              <span>Booking</span>
            </div>

            <div>
              <Clock size={25} />
              <strong>24/7</strong>
              <span>Access</span>
            </div>
          </div>
        </div>

        <div className="hero-image-container">
          <img
            className="hero-doctor-image"
            src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=1000"
            alt="Professional healthcare doctor"
          />

          <div className="doctor-badge">
            <div className="badge-icon">
              <ShieldCheck size={27} />
            </div>

            <div>
              <strong>Trusted Healthcare</strong>
              <p>Your health matters to us</p>
            </div>
          </div>

          <div className="floating-rating">
            <Star size={19} fill="#F5B82E" color="#F5B82E" />
            <strong>Quality Care</strong>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="services" id="appointments">
        <div className="section-heading">
          <span>OUR SERVICES</span>
          <h2>Healthcare Made Simple</h2>
          <p>
            Everything you need for a healthier and happier life.
          </p>
        </div>

        <div className="service-grid">
          <div className="service-card">
            <div className="service-icon blue">
              <Stethoscope size={32} />
            </div>

            <h3>Find Doctors</h3>

            <p>
              Discover experienced doctors across different
              medical specialties.
            </p>

            <Link to="/doctors">
              Explore Doctors <ArrowRight size={16} />
            </Link>
          </div>

          <div className="service-card">
            <div className="service-icon green">
              <CalendarCheck size={32} />
            </div>

            <h3>Book Appointments</h3>

            <p>
              Schedule your medical appointments quickly
              and conveniently.
            </p>

            <Link to="/appointments">
              Book Now <ArrowRight size={16} />
            </Link>
          </div>

          <div className="service-card">
            <div className="service-icon purple">
              <HeartPulse size={32} />
            </div>

            <h3>Quality Healthcare</h3>

            <p>
              Make your health and well-being a priority
              with StayHealthy.
            </p>

            <Link to="/about">
              Learn More <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="about-section" id="about">
        <div>
          <span>ABOUT STAYHEALTHY</span>

          <h2>Your health deserves the best care.</h2>

          <p>
            StayHealthy is a medical appointment booking platform
            designed to make healthcare more accessible.
            Connect with doctors, manage appointments and
            take control of your healthcare journey.
          </p>

          <Link to="/signup" className="primary-btn">
            Get Started <ArrowRight size={18} />
          </Link>
        </div>

        <div className="about-icon">
          <HeartPulse size={100} />
        </div>
      </section>
    </main>
  )
}

function About() {
  return (
    <main className="about-section" id="about">
      <div>
        <span>ABOUT STAYHEALTHY</span>

        <h2>Your health deserves the best care.</h2>

        <p>
          StayHealthy helps users explore healthcare services
          and connect with medical professionals.
        </p>

        <Link to="/doctors" className="primary-btn">
          Explore Doctors <ArrowRight size={18} />
        </Link>
      </div>

      <div className="about-icon">
        <HeartPulse size={100} />
      </div>
    </main>
  )
}

function App() {
  return (
    <div className="website">
      <Navbar />

      <Notification />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/doctors" element={<Doctors />} />

        <Route
          path="/appointments"
          element={
            <ProtectedRoute>
              <Appointments />
            </ProtectedRoute>
          }
        />

        <Route path="/about" element={<About />} />

        <Route path="/signup" element={<Sign_Up />} />

        <Route path="/login" element={<Login />} />
      </Routes>

      <footer className="footer">
        <h2>
          <HeartPulse size={25} /> StayHealthy
        </h2>

        <p>Medical Appointment Booking Website</p>
        <p>© 2026 StayHealthy. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App