
import { useEffect, useState } from 'react'
import './Profile.css'

const API_URL = 'http://127.0.0.1:8000/students/profile'

function Profile() {
  const [profile, setProfile] = useState({
    name: '',
    email: '',
    phone: '',
    college: '',
    degree: '',
    graduation_year: '',
    bio: ''
  })

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')

  const token = localStorage.getItem('access_token')

const completedFields = [
  profile.name,
  profile.phone,
  profile.college,
  profile.degree,
  profile.graduation_year,
  profile.bio
].filter(value => String(value || '').trim() !== '').length

const completionPercentage = Math.round(
  (completedFields / 6) * 100
)


  useEffect(() => {
    fetchProfile()
  }, [])

  const fetchProfile = async () => {
    try {
      const response = await fetch(API_URL, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      if (!response.ok) {
        throw new Error('Unable to load profile')
      }

      const data = await response.json()

      setProfile({
        name: data.name || '',
        email: data.email || '',
        phone: data.phone || '',
        college: data.college || '',
        degree: data.degree || '',
        graduation_year: data.graduation_year || '',
        bio: data.bio || ''
      })
    } catch (error) {
      setMessage(error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value
    })
  }

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    setMessage('')

    try {
      const response = await fetch(API_URL, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          name: profile.name,
          phone: profile.phone || null,
          college: profile.college || null,
          degree: profile.degree || null,
          graduation_year: profile.graduation_year
            ? Number(profile.graduation_year)
            : null,
          bio: profile.bio || null
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.detail || 'Unable to update profile')
      }

      setMessage('Profile updated successfully!')
      await fetchProfile()
    } catch (error) {
      setMessage(error.message)
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return <div className="profile-loading">Loading profile...</div>
  }

  return (
    <div className="profile-container">
      <div className="profile-heading">
        <div>
          <span className="profile-tag">MY ACCOUNT</span>
          <h1>Student Profile</h1>
          <p>Manage your personal and academic information.</p>
        </div>
      </div>

<div className="profile-completion-card">
  <div className="completion-header">
    <div>
      <h2>Profile Completion</h2>
      <p>Complete your profile to improve your career readiness.</p>
    </div>

    <strong>{completionPercentage}%</strong>
  </div>

  <div className="completion-progress">
    <div
      className="completion-progress-fill"
      style={{ width: `${completionPercentage}%` }}
    ></div>
  </div>

  <p className="completion-status">
    {completedFields === 6
      ? 'Excellent! Your profile is complete.'
      : `${completedFields} of 6 profile fields completed.`}
  </p>
</div>


      <div className="profile-layout">
        <div className="profile-summary-card">
          <div className="profile-avatar">
            {profile.name
              ? profile.name.charAt(0).toUpperCase()
              : 'S'}
          </div>

          <h2>{profile.name || 'Student Name'}</h2>
          <p>{profile.email}</p>

          <div className="profile-summary-line"></div>

          <div className="profile-summary-info">
            <span>College</span>
            <strong>{profile.college || 'Not added'}</strong>
          </div>

          <div className="profile-summary-info">
            <span>Graduation Year</span>
            <strong>{profile.graduation_year || 'Not added'}</strong>
          </div>

          <div className="profile-summary-info">
            <span>Degree</span>
            <strong>{profile.degree || 'Not added'}</strong>
          </div>
        </div>

        <div className="profile-form-card">
          <div className="profile-form-heading">
            <h2>Personal Information</h2>
            <p>Update your profile details below.</p>
          </div>

          <form onSubmit={handleSave}>
            <div className="profile-fields-grid">
              <div className="profile-field">
                <label>Full Name</label>
                <input
                  name="name"
                  value={profile.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div className="profile-field">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={profile.email}
                  readOnly
                />
              </div>

              <div className="profile-field">
                <label>Phone Number</label>
                <input
                  name="phone"
                  value={profile.phone}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                />
              </div>

              <div className="profile-field">
                <label>College Name</label>
                <input
                  name="college"
                  value={profile.college}
                  onChange={handleChange}
                  placeholder="Enter college name"
                />
              </div>

              <div className="profile-field">
                <label>Degree</label>
                <input
                  name="degree"
                  value={profile.degree}
                  onChange={handleChange}
                  placeholder="Example: B.Tech CSE"
                />
              </div>

              <div className="profile-field">
                <label>Graduation Year</label>
                <input
                  type="number"
                  name="graduation_year"
                  value={profile.graduation_year}
                  onChange={handleChange}
                  placeholder="Example: 2027"
                />
              </div>
            </div>

            <div className="profile-field profile-bio-field">
              <label>About Me</label>
              <textarea
                name="bio"
                value={profile.bio}
                onChange={handleChange}
                placeholder="Write something about yourself..."
                rows="4"
              />
            </div>

            {message && (
              <p className="profile-message">{message}</p>
            )}

            <button
              type="submit"
              className="profile-save-btn"
              disabled={saving}
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Profile
