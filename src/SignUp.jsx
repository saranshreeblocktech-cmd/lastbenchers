import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './SignUp.css'

function SignUp() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match')
      return
    }

    if (!form.username || !form.email || !form.password) {
      setError('All fields are required')
      return
    }
    
    setLoading(true)
    try {
      const response = await fetch('http://localhost:5000/api/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
      
      const data = await response.json()
      
      if (response.ok) {
        alert('Signup successful! Redirecting...')
        localStorage.setItem('user', JSON.stringify({ username: form.username, email: form.email }))
        navigate('/home')
      } else {
        setError(data.message || 'Signup failed')
      }
    } catch (error) {
      console.error('Error:', error)
      setError('Network error. Check if backend is running on port 5000')
    } finally {
      setLoading(false)
    }
  }

  /* ✨ Soft 3D tilt */
  const handleMove = (e) => {
    const card = e.currentTarget
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const rotateX = (rect.height / 2 - y) / 25
    const rotateY = (x - rect.width / 2) / 25

    card.style.transform = `
      perspective(1200px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
    `
  }

  const reset = (e) => {
    e.currentTarget.style.transform =
      'perspective(1200px) rotateX(0) rotateY(0)'
  }

  return (
    <div className="clay-page">
      <div
        className="clay-card"
        onMouseMove={handleMove}
        onMouseLeave={reset}
      >
        <h1 className="brand">LASTBENCHER</h1>
        <p className="subtitle">Join the calm side</p>

        <form onSubmit={handleSubmit}>
          {error && <div style={{ color: 'red', marginBottom: '10px' }}>{error}</div>}
          <input name="username" placeholder="Username" onChange={handleChange} value={form.username} />
          <input name="email" placeholder="Email" type="email" onChange={handleChange} value={form.email} />
          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            value={form.password}
          />
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            onChange={handleChange}
            value={form.confirmPassword}
          />

          <button disabled={loading}>{loading ? 'Creating Account...' : 'Create Account'}</button>
        </form>

        <span className="link" onClick={() => navigate('/')}>
          Already have an account? Sign in
        </span>
      </div>
    </div>
  )
}

export default SignUp
