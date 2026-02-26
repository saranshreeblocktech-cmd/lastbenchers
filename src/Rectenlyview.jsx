import './Dashboard.css'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './App.css'

function Dashboard() {
  const [paidVideo, setPaidVideo] = useState(null)
  const [recentVideos, setRecentVideos] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    setPaidVideo(JSON.parse(localStorage.getItem('paidVideo')))
    setRecentVideos(JSON.parse(localStorage.getItem('recentVideos')) || [])
  }, [])

  return (
    <div className="dashboard-page">

      {/* HEADER */}
      <div className="dashboard-header">
        <h2>Your Dashboard</h2>
        <p>Continue watching & explore your rented content</p>
      </div>

      {/* MAIN PAID VIDEO */}
      {paidVideo && (
        <div className="paid-video-card">
          <div className="paid-video-left">
            <div className="paid-thumb">
              <iframe
                src={paidVideo.url}
                title={paidVideo.title}
                allowFullScreen
              />
            </div>
          </div>

          <div className="paid-video-right">
            <span className="badge-paid">PAID</span>
            <h3>{paidVideo.title}</h3>
            <p>{paidVideo.description}</p>
            <p className="duration">⏱ {paidVideo.duration}</p>

            <button
              className="play-btn"
              onClick={() =>
                navigate('/play', { state: { video: paidVideo } })
              }
            >
              ▶ Play Now
            </button>
          </div>
        </div>
      )}

      {/* RECENT */}
      <h4 className="section-title">Recently Viewed</h4>

      {recentVideos.length === 0 ? (
        <p className="empty-text">No recently watched videos</p>
      ) : (
        <div className="recent-grid">
          {recentVideos.map(video => (
            <div key={video.id} className="recent-card">
              <img src={video.thumbnail} alt={video.title} />

              <div className="recent-info">
                <h6>{video.title}</h6>
                <small>{video.duration}</small>

                <button
                  onClick={() =>
                    navigate('/play', { state: { video } })
                  }
                >
                  ▶ Play
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Dashboard
