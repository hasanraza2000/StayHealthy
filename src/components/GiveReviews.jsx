
import React, { useState } from 'react'
import { Star, MessageSquare, User, Send } from 'lucide-react'

function GiveReviews() {
  const [formData, setFormData] = useState({
    name: '',
    rating: 5,
    review: ''
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleRating = (rating) => {
    setFormData({
      ...formData,
      rating
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    try {
      const reviews = JSON.parse(
        localStorage.getItem('patient-reviews') || '[]'
      )

      const newReview = {
        ...formData,
        id: Date.now(),
        createdAt: new Date().toISOString()
      }

      localStorage.setItem(
        'patient-reviews',
        JSON.stringify([...reviews, newReview])
      )

      setSubmitted(true)

      window.dispatchEvent(
        new CustomEvent('app-notification', {
          detail: {
            message: 'Thank you! Your review has been submitted.',
            type: 'success'
          }
        })
      )
    } catch (error) {
      console.error('Unable to save review:', error)

      window.dispatchEvent(
        new CustomEvent('app-notification', {
          detail: {
            message: 'Unable to submit your review.',
            type: 'error'
          }
        })
      )
    }
  }

  return (
    <div className="appointment-card review-card">
      <div className="appointment-card-heading">
        <MessageSquare size={30} />

        <div>
          <h2>Give Your Review</h2>
          <p>Share your healthcare experience with us.</p>
        </div>
      </div>

      {submitted ? (
        <div className="appointment-success">
          <h3>Thank you for your feedback!</h3>
          <p>Your review has been submitted successfully.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="appointment-field">
            <label>Patient Name</label>

            <div className="appointment-input">
              <User size={19} />

              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="appointment-field">
            <label>Your Rating</label>

            <div className="review-stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => handleRating(star)}
                  aria-label={`Rate ${star} stars`}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    padding: '5px'
                  }}
                >
                  <Star
                    size={30}
                    fill={star <= formData.rating ? '#F5B82E' : 'none'}
                    color="#F5B82E"
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="appointment-field">
            <label>Write Your Review</label>

            <div className="appointment-input">
              <MessageSquare size={19} />

              <textarea
                name="review"
                placeholder="Share your experience..."
                value={formData.review}
                onChange={handleChange}
                required
                rows={4}
              />
            </div>
          </div>

          <button
            type="submit"
            className="appointment-submit"
          >
            <Send size={18} />
            Submit Review
          </button>
        </form>
      )}
    </div>
  )
}

export default GiveReviews
