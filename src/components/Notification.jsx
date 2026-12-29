
import React, { useEffect, useState } from 'react'
import { Bell, X } from 'lucide-react'

function Notification() {
  const [notification, setNotification] = useState(null)

  useEffect(() => {
    let timer

    const showNotification = (event) => {
      const data = event.detail

      setNotification({
        message: typeof data === 'string' ? data : data.message,
        type: typeof data === 'string' ? 'success' : data.type || 'success'
      })

      clearTimeout(timer)

      timer = setTimeout(() => {
        setNotification(null)
      }, 4000)
    }

    window.addEventListener('app-notification', showNotification)

    return () => {
      window.removeEventListener('app-notification', showNotification)
      clearTimeout(timer)
    }
  }, [])

  if (!notification) return null

  return (
    <div
      className={`global-notification ${notification.type}`}
      role="status"
    >
      <Bell size={21} />

      <span>{notification.message}</span>

      <button
        type="button"
        onClick={() => setNotification(null)}
        aria-label="Close notification"
      >
        <X size={19} />
      </button>
    </div>
  )
}

export default Notification
