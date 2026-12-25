import { Link } from 'react-router-dom'
import { useState } from 'react'
import './Login.css'
import { useNavigate } from 'react-router-dom'

function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')


const handleLogin = async (e) => {
  e.preventDefault()

  try {
    const response = await fetch('http://127.0.0.1:8000/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: email,
        password: password,
      }),
    })

    const data = await response.json()

    if (response.ok) {
      localStorage.setItem('access_token', data.access_token)
      alert('Login successful! Welcome to CareerTrack.')
      navigate('/dashboard')
    } else {
      alert(data.detail || 'Invalid email or password')
    }
  } catch (error) {
    alert('Unable to connect to server')
    console.error(error)
  }
}
 

  return (
    <div className="login-page">
      <div className="login-card">
        <h1>CareerTrack<span>.</span></h1>
        <h2>Welcome Back!</h2>
        <p>Login to continue your career journey.</p>

        <form onSubmit={handleLogin}>
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">Login</button>
        </form>

        <p className="signup-text">
          Don't have an account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  )
}

export default Login
