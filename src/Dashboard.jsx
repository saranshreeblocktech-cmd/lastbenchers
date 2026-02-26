import './Dashboard.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

function Dashboard() {
  const navigate = useNavigate()
  const [selectedVideo, setSelectedVideo] = useState(null)
  const [showRentModal, setShowRentModal] = useState(false)
  const [filteredVideos, setFilteredVideos] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedDuration, setSelectedDuration] = useState('')
  const [selectedPayment, setSelectedPayment] = useState('')
  const [paidVideos, setPaidVideos] = useState([])

  const [videos] = useState([
    {
      id: 1,
      title: 'Learn React Basics',
      description: 'Complete guide to React fundamentals',
      url: 'https://www.youtube.com/embed/ysz5S6PUM-U',
      thumbnail: 'https://via.placeholder.com/300x200?text=React+Basics',
      duration: '3h 10m',
      price: '$4.99',
      rating: 4.8
    },
    {
      id: 2,
      title: 'JavaScript Advanced',
      description: 'Master advanced JavaScript concepts',
      url: 'https://www.youtube.com/embed/jS4aFq5-91M',
      thumbnail: 'https://via.placeholder.com/300x200?text=JavaScript',
      duration: '1h 10m',
      price: '$3.99',
      rating: 4.9
    },
    {
      id: 3,
      title: 'CSS Tips and Tricks',
      description: 'Modern CSS techniques and best practices',
      url: 'https://www.youtube.com/embed/u044iM4c4e8',
      thumbnail: 'https://via.placeholder.com/300x200?text=CSS+Tips',
      duration: '4h 00m',
      price: '$5.99',
      rating: 4.7
    },
    {
      id: 4,
      title: 'Web Development Roadmap',
      description: 'Complete roadmap for web developers',
      url: 'https://www.youtube.com/embed/VfGW0Qy2PR0',
      thumbnail: 'https://via.placeholder.com/300x200?text=Roadmap',
      duration: '5h 40m',
      price: '$6.99',
      rating: 5.0
    },
    {
      id: 5,
      title: 'Node.js Masterclass',
      description: 'Build scalable backend applications',
      url: 'https://www.youtube.com/embed/fBNz5xF-Kx4',
      thumbnail: 'https://via.placeholder.com/300x200?text=Node.js',
      duration: '6h 20m',
      price: '$7.99',
      rating: 4.9
    },
    {
      id: 6,
      title: 'Database Design',
      description: 'SQL and NoSQL database design patterns',
      url: 'https://www.youtube.com/embed/ztHopE5Wnpc',
      thumbnail: 'https://via.placeholder.com/300x200?text=Database',
      duration: '4h 50m',
      price: '$5.99',
      rating: 4.8
    },
  ])

  // Load paid videos from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('paidVideos')) || []
    setPaidVideos(saved)
  }, [])

  useEffect(() => {
    const filtered = videos.filter(v =>
      v.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.description.toLowerCase().includes(searchTerm.toLowerCase())
    )
    setFilteredVideos(filtered)
  }, [searchTerm, videos])

  const isPaid = (videoId) => {
    return paidVideos.some(v => v.id === videoId)
  }

  const handleRent = (video) => {
    setSelectedVideo(video)
    setShowRentModal(true)
    setSelectedDuration('')
    setSelectedPayment('')
  }

  const handlePlayNow = (video) => {
    // Check if video is paid
    if (isPaid(video.id)) {
      navigate('/play', { state: { video, isPaid: true } })
    } else {
      // Show preview
      navigate('/play', { state: { video, isPaid: false } })
    }
  }

  const handleConfirmPayment = async () => {
    if (!selectedDuration || !selectedPayment) {
      alert('⚠️ Please select BOTH duration and payment method')
      return
    }

    try {
      // Send to backend
      const response = await fetch('http://localhost:5000/api/payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          videoId: selectedVideo.id,
          duration: selectedDuration,
          paymentMethod: selectedPayment,
          amount: selectedVideo.price,
          userId: JSON.parse(localStorage.getItem('user'))?.id
        })
      })

      if (response.ok) {
        const data = await response.json()
        console.log('Payment successful:', data)
        
        // Add to paid videos
        const updatedPaid = [...paidVideos, {
          id: selectedVideo.id,
          title: selectedVideo.title,
          paidAt: new Date().toISOString(),
          duration: selectedDuration,
          paymentMethod: selectedPayment
        }]
        
        localStorage.setItem('paidVideos', JSON.stringify(updatedPaid))
        setPaidVideos(updatedPaid)
        
        alert('✅ Payment Successful!\n\nTransaction ID: ' + data.transactionId + '\n\nVideo is now available to watch.')
        setShowRentModal(false)
        setSelectedVideo(null)
        setSelectedDuration('')
        setSelectedPayment('')
      } else {
        alert('❌ Payment failed. Please try again.')
      }
    } catch (error) {
      console.warn('Backend not responding, saving locally...')
      // Fallback: save locally without backend
      const updatedPaid = [...paidVideos, {
        id: selectedVideo.id,
        title: selectedVideo.title,
        paidAt: new Date().toISOString(),
        duration: selectedDuration,
        paymentMethod: selectedPayment
      }]
      
      localStorage.setItem('paidVideos', JSON.stringify(updatedPaid))
      setPaidVideos(updatedPaid)
      
      alert('✅ Payment Successful!\n\nVideo is now available to watch.')
      setShowRentModal(false)
      setSelectedVideo(null)
      setSelectedDuration('')
      setSelectedPayment('')
    }
  }

  const handleCard3D = (e) => {
    const card = e.currentTarget
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const rotateX = (rect.height / 2 - y) / 20
    const rotateY = (x - rect.width / 2) / 20

    card.style.transform = `
      perspective(1200px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      scale(1.05)
    `
    card.style.boxShadow = '0 20px 40px rgba(100, 200, 255, 0.5)'
  }

  const handleCardReset = (e) => {
    e.currentTarget.style.transform = 'perspective(1200px) rotateX(0) rotateY(0) scale(1)'
    e.currentTarget.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)'
  }

  return (
    <div className="dashboard-container">
      {/* NAVBAR */}
      <nav className="dashboard-navbar">
        <div className="navbar-content">
          <h1 className="navbar-brand">🎬 STREAMHUB</h1>
          <div className="search-bar">
            <input
              type="text"
              placeholder="Search videos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
          <button className="btn-logout" onClick={() => {
            localStorage.removeItem('user')
            localStorage.removeItem('paidVideos')
            navigate('/')
          }}>Logout</button>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="hero-content">
          <h2>Welcome to StreamHub</h2>
          <p>Stream Premium Video Courses</p>
          <p className="paid-count">You have access to {paidVideos.length} paid video(s)</p>
        </div>
      </section>

      {/* VIDEOS GRID */}
      <section className="videos-section">
        <div className="videos-grid">
          {filteredVideos.map(video => {
            const videoPaid = isPaid(video.id)
            return (
              <div
                key={video.id}
                className={`video-card-3d ${videoPaid ? 'paid' : 'unpaid'}`}
                onMouseMove={handleCard3D}
                onMouseLeave={handleCardReset}
              >
                <div className="card-inner">
                  <img src={video.thumbnail} alt={video.title} className="card-thumbnail" />
                  
                  {/* PAID/UNPAID BADGE */}
                  <div className={`video-badge ${videoPaid ? 'paid-badge' : 'unpaid-badge'}`}>
                    {videoPaid ? '✓ PAID' : 'UNLOCK'}
                  </div>

                  <div className="card-overlay">
                    <div className="card-info">
                      <h3>{video.title}</h3>
                      <p>{video.description}</p>
                      <div className="card-meta">
                        <span className="duration">⏱️ {video.duration}</span>
                        <span className="rating">⭐ {video.rating}</span>
                      </div>
                      <div className="card-price">{video.price}</div>
                    </div>

                    <div className="card-buttons">
                      {videoPaid ? (
                        <>
                          <button
                            className="btn-play btn-access"
                            onClick={() => handlePlayNow(video)}
                          >
                            ▶ Watch Now
                          </button>
                          <button
                            className="btn-rent btn-access"
                            onClick={() => handlePlayNow(video)}
                          >
                            🎓 Access
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            className="btn-play"
                            onClick={() => handlePlayNow(video)}
                          >
                            👁 Preview
                          </button>
                          <button
                            className="btn-rent"
                            onClick={() => handleRent(video)}
                          >
                            🎯 Rent
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* RENT MODAL */}
      {showRentModal && (
        <div className="modal-overlay" onClick={() => setShowRentModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Rent Video</h2>
              <button className="close-btn" onClick={() => setShowRentModal(false)}>✕</button>
            </div>

            {selectedVideo && (
              <>
                <div className="modal-video-info">
                  <img src={selectedVideo.thumbnail} alt={selectedVideo.title} />
                  <div>
                    <h3>{selectedVideo.title}</h3>
                    <p>{selectedVideo.description}</p>
                    <p className="price">Price: {selectedVideo.price}</p>
                  </div>
                </div>

                <div className="modal-section">
                  <h4>📅 Rental Period</h4>
                  <div className="duration-buttons">
                    {[
                      { name: '1 Day', value: '1day' },
                      { name: '1 Week', value: '1week' },
                      { name: '1 Month', value: '1month' },
                      { name: '6 Months', value: '6months' },
                      { name: '1 Year', value: '1year' }
                    ].map(d => (
                      <button
                        key={d.value}
                        className={`duration-btn ${selectedDuration === d.value ? 'active' : ''}`}
                        onClick={() => setSelectedDuration(d.value)}
                      >
                        {d.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="modal-section">
                  <h4>💳 Payment Method</h4>
                  <div className="payment-buttons">
                    {['GPay', 'Card', 'PayPal'].map(method => (
                      <button
                        key={method}
                        className={`payment-btn ${selectedPayment === method ? 'active' : ''}`}
                        onClick={() => setSelectedPayment(method)}
                      >
                        {method === 'GPay' ? '💰' : method === 'Card' ? '💳' : '🏦'} {method}
                      </button>
                    ))}
                  </div>
                </div>

                {selectedPayment === 'GPay' && (
                  <div className="payment-info">
                    <p>📱 Scan QR code to pay</p>
                    <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=GPayPayment" alt="QR" />
                  </div>
                )}

                {selectedPayment === 'Card' && (
                  <div className="payment-info">
                    <p>💳 Demo card: 4111 1111 1111 1111 (any expiry & CVV)</p>
                  </div>
                )}

                <div className="modal-footer">
                  <button className="btn-cancel" onClick={() => setShowRentModal(false)}>Cancel</button>
                  <button className="btn-confirm" onClick={handleConfirmPayment}>
                    Confirm Rental
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default Dashboard
