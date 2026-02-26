import { Routes, Route } from 'react-router-dom'
import SignIn from './SignIn'
import SignUp from './SignUp'
import Home from './Home'
import Dashboard from './Dashboard'
import VideoPlayer from './VideoPlayer'

function App() {
  return (
    <Routes>
      <Route path="/" element={<SignIn />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/home" element={<Home />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/play" element={<VideoPlayer />} />
    </Routes>
  )
}

export default App
