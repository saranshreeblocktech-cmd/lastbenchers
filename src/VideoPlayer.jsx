import { useLocation, useNavigate } from 'react-router-dom'
import './VideoPlayer.css'

function VideoPlayer() {
  const { state } = useLocation()
  const navigate = useNavigate()
  const video = state?.video
  const isPaidVideo = state?.isPaid || false

  if (!video) {
    return (
      <div className="video-not-found">
        <h3>❌ No video found</h3>
        <button onClick={() => navigate('/dashboard')}>Back to Dashboard</button>
      </div>
    )
  }

  return (
    <div className="video-player-container">
      {/* HEADER */}
      <div className="video-header">
        <button className="back-btn" onClick={() => navigate('/dashboard')}>
          ← Back
        </button>
        <div className="video-title-section">
          <h1 className="video-title">{video.title}</h1>
          {isPaidVideo ? (
            <span className="access-badge paid">✓ PAID - Full Access</span>
          ) : (
            <span className="access-badge preview">👁️ PREVIEW - Limited</span>
          )}
        </div>
        <div className="video-meta">
          <span className="duration">⏱️ {video.duration}</span>
          <span className="rating">⭐ {video.rating}</span>
          <span className="price">{video.price}</span>
        </div>
      </div>

      {/* VIDEO PLAYER */}
      <div className="video-wrapper">
        <div className="video-container">
          <div className={`video-frame ${isPaidVideo ? 'paid' : 'preview'}`}>
            {!isPaidVideo && (
              <div className="preview-overlay">
                <div className="preview-content">
                  <h2>🔒 Preview Locked</h2>
                  <p>Rent or buy to watch the full video</p>
                  <button className="unlock-btn" onClick={() => navigate('/dashboard')}>
                    Unlock Now →
                  </button>
                </div>
              </div>
            )}
            <iframe
              src={video.url}
              title={video.title}
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              className={`video-iframe ${!isPaidVideo ? 'blurred' : ''}`}
            />
          </div>
        </div>
      </div>

      {/* VIDEO INFO */}
      <div className="video-info-section">
        <div className="info-card">
          <h3>📝 Course Description</h3>
          <p>{video.description}</p>
        </div>

        <div className="info-card">
          <h3>🎓 What You'll Learn</h3>
          <ul>
            <li>Fundamental concepts and best practices</li>
            <li>Real-world project examples</li>
            <li>Advanced techniques and tips</li>
            <li>Industry standards and workflows</li>
          </ul>
        </div>

        <div className="info-card">
          <h3>⭐ Course Stats</h3>
          <div className="stats-grid">
            <div className="stat">
              <span className="stat-value">4.9</span>
              <span className="stat-label">Rating</span>
            </div>
            <div className="stat">
              <span className="stat-value">12.5K</span>
              <span className="stat-label">Students</span>
            </div>
            <div className="stat">
              <span className="stat-value">{video.duration}</span>
              <span className="stat-label">Duration</span>
            </div>
            <div className="stat">
              <span className="stat-value">{video.price}</span>
              <span className="stat-label">Price</span>
            </div>
          </div>
        </div>
      </div>

      {/* ACTION BUTTONS */}
      <div className="video-actions">
        {isPaidVideo ? (
          <>
            <button className="action-btn paid-btn">
              ✓ Video Unlocked
            </button>
            <button className="action-btn back-btn-action" onClick={() => navigate('/dashboard')}>
              ← Back to Dashboard
            </button>
          </>
        ) : (
          <>
            <button className="action-btn rent-btn" onClick={() => navigate('/dashboard')}>
              🎯 Rent This Course
            </button>
            <button className="action-btn back-btn-action" onClick={() => navigate('/dashboard')}>
              ← Back to Dashboard
            </button>
          </>
        )}
      </div>
    </div>
  )
}

export default VideoPlayer
