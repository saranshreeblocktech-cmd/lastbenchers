import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import Vapi from "@vapi-ai/web"
import './SignIn.css'

function SignIn() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [listening, setListening] = useState(false)

  const navigate = useNavigate()
  const vapiRef = useRef(null)

  // 🔥 Initialize Vapi
  if (!vapiRef.current) {
    vapiRef.current = new Vapi("YOUR_PUBLIC_API_KEY")
  }

  const handleVoiceClick = async () => {
    try {
      setListening(true)

      await vapiRef.current.start("45b0440e-d2ce-4899-9838-828dd2310977")

      vapiRef.current.on("message", (message) => {
        console.log("AI:", message)

        // Example: Voice command handling
        if (message?.text?.toLowerCase().includes("login")) {
          document.querySelector(".btn-signin").click()
        }
      })

      vapiRef.current.on("call-end", () => {
        setListening(false)
      })

    } catch (err) {
      console.error(err)
      setListening(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!email || !password) {
      setError('Please fill in all fields')
      return
    }

    setLoading(true)

    try {
      const response = await fetch('http://localhost:5000/api/signin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      })

      const data = await response.json()

      if (response.ok) {
        localStorage.setItem('user', JSON.stringify(data.user))
        navigate('/home')
      } else {
        setError(data.message || 'Sign in failed')
      }

    } catch (error) {
      setError('Backend not running on port 5000')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="signin-container">
      <div className="signin-card">
        <h1>LASTBENCHER</h1>
        <h2>Sign In</h2>

        <form onSubmit={handleSubmit} className="signin-form">
          {error && <div style={{ color: 'red' }}>{error}</div>}

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter email"
          />

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
          />

          <button
            type="submit"
            className="btn-signin"
            disabled={loading} 
          >
            {loading ? "SIGNING..." : "SIGN IN"}
          </button>
        </form>
      </div>

      {/* 🎤 AI Voice Button */}
      <img
        src="https://img.freepik.com/premium-vector/artificial-intelligence-logo-artificial-intelligence-machine-learning-concept-symbol-ai-neural-networks-another-modern-technologies-concepts-technology-sci-fi-concept_208588-5.jpg?w=1380"
        alt="AI"
        className={`ailogo ${listening ? "listening" : ""}`}
        onClick={handleVoiceClick}
      />
    </div>
  )
}

export default SignIn
