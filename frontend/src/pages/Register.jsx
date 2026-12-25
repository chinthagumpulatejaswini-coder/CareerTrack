
import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Register.css'

function Register() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  
const handleRegister = async (e) => {
  e.preventDefault()

  try {
    const response = await fetch('http://127.0.0.1:8000/auth/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: name,
        email: email,
        password: password,
      }),
    })

    const data = await response.json()

    if (response.ok) {
      alert('Registration successful!')
      console.log(data)
    } else {
      alert(data.detail || 'Registration failed')
    }
  } catch (error) {
    alert('Unable to connect to server')
    console.error(error)
  }
}


  return (
    <div className="register-page">
      <div className="register-card">
        <h1>CareerTrack<span>.</span></h1>
        <h2>Create Your Account</h2>
        <p>Start building your career journey today.</p>

        <form onSubmit={handleRegister}>
          <label>Full Name</label>
          <input
            type="text"
            placeholder="Enter your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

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
            placeholder="Create a password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength={8}
            required
          />

          <button type="submit">Create Account</button>
        </form>

        <p className="login-text">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  )
}

export default Register
