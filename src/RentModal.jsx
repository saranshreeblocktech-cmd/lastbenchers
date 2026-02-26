import './Rent.css'
import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

function Rent() {
  const navigate = useNavigate()
  const { state } = useLocation()
  const video = state?.video

  const [duration, setDuration] = useState('')
  const [payment, setPayment] = useState('')

  const [cardNumber, setCardNumber] = useState('')
  const [expiry, setExpiry] = useState('')
  const [cvv, setCvv] = useState('')

  const handleConfirmPay = () => {
    const recent = JSON.parse(localStorage.getItem('recentVideos')) || []

    const updatedRecent = [
      { ...video, duration, paidAt: new Date().toISOString() },
      ...recent.filter(v => v.id !== video.id),
    ]

    localStorage.setItem('recentVideos', JSON.stringify(updatedRecent.slice(0, 5)))
    navigate('/recent')
  }

  return (
    <div className="rent-page">
      <div className="rent-card">

        {/* VIDEO INFO */}
        {video && (
          <div className="rent-video-info">
            <h3>{video.title}</h3>
            <p>{video.description}</p>
          </div>
        )}

        {/* DURATION */}
        <h5 className="section-title">Choose Rental Period</h5>
        <div className="duration-grid">
          {['1 Day', '1 Week', '1 Month', '6 Months', '1 Year'].map(d => (
            <button
              key={d}
              className={`duration-btn ${duration === d ? 'active' : ''}`}
              onClick={() => setDuration(d)}
            >
              {d}
            </button>
          ))}
        </div>

        {/* PAYMENT */}
        <h5 className="section-title mt-4">Payment Method</h5>
        <div className="payment-methods">
          <button
            className={`pay-btn ${payment === 'GPay' ? 'active' : ''}`}
            onClick={() => setPayment('GPay')}
          >
            GPay
          </button>

          <button
            className={`pay-btn ${payment === 'Card' ? 'active' : ''}`}
            onClick={() => setPayment('Card')}
          >
            Card
          </button>
        </div>

        {/* GPay */}
        {payment === 'GPay' && (
          <div className="qr-box">
            <p>Scan & Pay</p>
            <img
              src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=GPayPayment"
              alt="QR"
            />
          </div>
        )}

        {/* CARD */}
        {payment === 'Card' && (
          <div className="card-form">
            <input
              placeholder="Card Number"
              maxLength="16"
              value={cardNumber}
              onChange={e => setCardNumber(e.target.value)}
            />
            <div className="card-row">
              <input
                placeholder="MM/YY"
                value={expiry}
                onChange={e => setExpiry(e.target.value)}
              />
              <input
                type="password"
                placeholder="CVV"
                maxLength="3"
                value={cvv}
                onChange={e => setCvv(e.target.value)}
              />
            </div>
          </div>
        )}

        {/* ACTIONS */}
        <div className="rent-actions">
          <button className="back-btn" onClick={() => navigate(-1)}>
            Back
          </button>

          <button
            className="confirm-btn"
            disabled={
              !duration ||
              !payment ||
              (payment === 'Card' && (!cardNumber || !expiry || !cvv))
            }
            onClick={handleConfirmPay}
          >
            Confirm & Pay
          </button>
        </div>
      </div>
    </div>
  )
}

export default Rent
