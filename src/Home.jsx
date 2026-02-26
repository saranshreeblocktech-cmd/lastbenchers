import './Home.css'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import './App.css'
function Home() {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user')) || {}
  const username = user.username || 'User'
  const userEmail = user.email || ''
  const [showMenu, setShowMenu] = useState(false)

  const handleLogout = () => {
    localStorage.removeItem('user')
    navigate('/')
  }

  return (
    <>
      {/* NAVBAR */}
      <nav className="lb-navbar">
        <div className="lb-nav-inner">
          <div className="lb-logo">🎬 STREAMHUB</div>

          <ul className="lb-menu">
            <li onClick={() => navigate('/home')}>Home</li>
            <li onClick={() => navigate('/dashboard')}>Courses</li>
            <li>About</li>
            <li>Community</li>
          </ul>

          <div className="lb-actions">
            <button className="btn-outline" onClick={() => navigate('/dashboard')}>
              Browse Courses
            </button>
            <button className="btn-fill" onClick={() => setShowMenu(!showMenu)}>
              {username}
            </button>
          </div>
        </div>
      </nav>

      {/* 🔥 USER MENU DROPDOWN */}
      {showMenu && (
        <div className="user-menu-dropdown">
          <div className="profile-section">
            <div className="profile-avatar-lg">{username.charAt(0).toUpperCase()}</div>
            <div className="profile-info">
              <div className="profile-name">{username}</div>
              <div className="profile-email">{userEmail}</div>
            </div>
          </div>

          <div className="menu-divider"></div>

          <div className="menu-links">
            <div className="menu-link" onClick={() => {
              navigate('/dashboard')
              setShowMenu(false)
            }}>
              📊 My Dashboard
            </div>
            <div className="menu-link" onClick={() => {
              navigate('/dashboard')
              setShowMenu(false)
            }}>
              🎓 My Courses
            </div>
            <div className="menu-link">⚙️ Settings</div>
          </div>

          <div className="menu-divider"></div>

          <div className="logout-link" onClick={handleLogout}>
            🚪 Logout
          </div>
        </div>
      )}

      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="hero-background">
          <div className="hero-shape-1"></div>
          <div className="hero-shape-2"></div>
        </div>

        <div className="hero-content">
          <h1 className="hero-title">
            Welcome to <span>StreamHub</span>
          </h1>
          <p className="hero-subtitle">
            Learn premium video courses from industry experts. Stream, rent, or own your favorite courses.
          </p>

          <div className="hero-buttons">
            <button 
              className="btn-primary"
              onClick={() => navigate('/dashboard')}
            >
              ▶ Explore Courses
            </button>
            <button className="btn-secondary">Learn More</button>
          </div>

          {/* FEATURE CARDS */}
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🎥</div>
              <h3>Premium Content</h3>
              <p>High-quality video courses from experts</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💰</div>
              <h3>Affordable Pricing</h3>
              <p>Pay only what you use with our rental system</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3>Stream Anywhere</h3>
              <p>Watch on any device, anytime, anywhere</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🏆</div>
              <h3>Expert Instructors</h3>
              <p>Learn from industry professionals</p>
            </div>
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="stats-section">
        <div className="stat-item">
          <div className="stat-number">500+</div>
          <div className="stat-label">Courses</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">50K+</div>
          <div className="stat-label">Students</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">4.9★</div>
          <div className="stat-label">Rating</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">24/7</div>
          <div className="stat-label">Support</div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="cta-section">
        <h2>Ready to Start Learning?</h2>
        <p>Join thousands of students learning new skills</p>
        <button 
          className="cta-btn"
          onClick={() => navigate('/dashboard')}
        >
          Browse All Courses →
        </button>
      </section>
    </>
  )
}

export default Home
