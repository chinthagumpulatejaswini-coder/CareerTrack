import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import './Dashboard.css'

function Dashboard() {
  const [dashboard, setDashboard] = useState(null)
  const [profile, setProfile] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    const token = localStorage.getItem('access_token')

    const fetchDashboard = async () => {
      try {
        const response = await fetch(
          'http://127.0.0.1:8000/students/dashboard',
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        )

        if (!response.ok) {
          throw new Error('Unable to fetch dashboard')
        }

        const data = await response.json()
        setDashboard(data)
      } catch (err) {
        setError(err.message)
      }
    }

    const fetchProfile = async () => {
      try {
        const response = await fetch(
          'http://127.0.0.1:8000/students/profile',
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        )

        if (!response.ok) {
          throw new Error('Unable to fetch profile')
        }

        const data = await response.json()
        setProfile(data)
      } catch (err) {
        console.error('Profile loading error:', err)
      }
    }

    fetchDashboard()
    fetchProfile()
  }, [])

  if (error) {
    return (
      <div className="dashboard-message error-message">
        {error}
      </div>
    )
  }

  if (!dashboard) {
    return (
      <div className="dashboard-message">
        Loading your dashboard...
      </div>
    )
  }

  const statuses = [
    { name: 'Applied', color: '#6477e8', icon: '📨' },
    { name: 'Assessment', color: '#e6a23c', icon: '📝' },
    { name: 'Interview', color: '#9b6de3', icon: '🎤' },
    { name: 'Selected', color: '#27ae80', icon: '🎉' },
    { name: 'Rejected', color: '#e16b75', icon: '✕' },
  ]

  const totalApplications = dashboard.total_job_applications || 0
  const chartData = [
  {
    name: 'Applied',
    value: dashboard.application_status_summary?.Applied || 0,
    color: '#8B5CF6',
  },
  {
    name: 'Assessment',
    value: dashboard.application_status_summary?.Assessment || 0,
    color: '#F59E0B',
  },
  {
    name: 'Interview',
    value: dashboard.application_status_summary?.Interview || 0,
    color: '#3B82F6',
  },
  {
    name: 'Selected',
    value: dashboard.application_status_summary?.Selected || 0,
    color: '#10B981',
  },
  {
    name: 'Rejected',
    value: dashboard.application_status_summary?.Rejected || 0,
    color: '#EF4444',
  },
]

const hasApplications = chartData.some(item => item.value > 0)
  const interviewRate = dashboard.interview_rate || 0
  const selectionRate = dashboard.selection_rate || 0

  const completedFields = profile
    ? [
        profile.name,
        profile.phone,
        profile.college,
        profile.degree,
        profile.graduation_year,
        profile.bio,
      ].filter(value => String(value || '').trim() !== '').length
    : 0

  const completionPercentage = Math.round(
    (completedFields / 6) * 100
  )

  return (
    <div className="dashboard-container">

      {/* Welcome Banner */}
      <div className="welcome-banner">
        <div>
          <span className="welcome-label">YOUR CAREER JOURNEY</span>

          <h1>Welcome back, {dashboard.student.name}! 👋</h1>

          <p>{dashboard.student.email}</p>

          <p className="welcome-description">
            Keep learning, building and moving closer to your dream career.
          </p>

          <Link to="/projects" className="welcome-button">
            Explore Projects →
          </Link>
        </div>

        <div className="welcome-decoration">🚀</div>
      </div>

      {/* Dashboard Overview */}
      <div className="dashboard-heading">
        <div>
          <h2>Dashboard Overview</h2>
          <p>Here's a summary of your career progress.</p>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="stats-grid">

        <div className="stat-card skills-card">
          <div className="stat-icon">✧</div>
          <p>Total Skills</p>
          <h2>{dashboard.total_skills}</h2>
          <Link to="/skills">Manage Skills →</Link>
        </div>

        <div className="stat-card projects-card">
          <div className="stat-icon">▣</div>
          <p>Total Projects</p>
          <h2>{dashboard.total_projects}</h2>
          <Link to="/projects">View Projects →</Link>
        </div>

        <div className="stat-card applications-card">
          <div className="stat-icon">▤</div>
          <p>Total Applications</p>
          <h2>{totalApplications}</h2>
          <Link to="/job-applications">Track Applications →</Link>
        </div>

      </div>

      {/* Career Analytics */}
      <div className="career-analytics-grid">

        <div className="career-analytics-card interview-analytics">
          <div className="analytics-icon">🎤</div>

          <div>
            <p>Interview Rate</p>
            <h2>{interviewRate}%</h2>
            <span>Applications reaching interview stage</span>
          </div>
        </div>

        <div className="career-analytics-card selection-analytics">
          <div className="analytics-icon">🏆</div>

          <div>
            <p>Selection Rate</p>
            <h2>{selectionRate}%</h2>
            <span>Applications resulting in selection</span>
          </div>
        </div>

      </div>

      {/* Profile Completion */}
      <section className="dashboard-profile-card">

        <div className="dashboard-profile-header">
          <div>
            <h2>Your Profile Progress</h2>
            <p>Complete your profile to improve your career readiness.</p>
          </div>

          <strong>
            {profile ? `${completionPercentage}%` : '...'}
          </strong>
        </div>

        <div className="dashboard-profile-track">
          <div
            className="dashboard-profile-fill"
            style={{
              width: `${completionPercentage}%`,
            }}
          />
        </div>

        <div className="dashboard-profile-footer">
          <span>
            {profile
              ? completedFields === 6
                ? 'Excellent! Your profile is complete.'
                : `${completedFields} of 6 fields completed.`
              : 'Loading profile progress...'}
          </span>

          <Link to="/profile">View Profile →</Link>
        </div>

      </section>
      {/* Application Status Chart */}
<section className="chart-section">
  <div className="chart-card">
    <div className="chart-header">
      <div>
        <h2>Application Analytics</h2>
        <p>Visual breakdown of your job applications</p>
      </div>
    </div>

    {hasApplications ? (
      <div className="chart-container">
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={75}
              outerRadius={110}
              paddingAngle={4}
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>

            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    ) : (
      <div className="chart-empty">
        <h3>No application data yet</h3>
        <p>Add your first job application to see your analytics chart here.</p>
      </div>
    )}
  </div>
</section>

      {/* Application Status and Quick Actions */}
      <div className="dashboard-sections">

        <section className="status-section">

          <div className="section-heading">
            <div>
              <h2>Application Status</h2>
              <p>Track your placement journey.</p>
            </div>

            <span className="total-badge">
              {totalApplications} Total
            </span>
          </div>

          <div className="status-list">

            {statuses.map((status) => {
              const count =
                dashboard.application_status_summary?.[status.name] || 0

              const percentage =
                totalApplications > 0
                  ? (count / totalApplications) * 100
                  : 0

              return (
                <div className="status-item" key={status.name}>

                  <div className="status-top">
                    <div className="status-name">
                      <span>{status.icon}</span>
                      <strong>{status.name}</strong>
                    </div>

                    <strong>{count}</strong>
                  </div>

                  <div className="progress-track">
                    <div
                      className="progress-fill"
                      style={{
                        width: `${percentage}%`,
                        backgroundColor: status.color,
                      }}
                    />
                  </div>

                </div>
              )
            })}

          </div>
        </section>

        {/* Quick Actions */}
        <section className="quick-actions">

          <h2>Quick Actions</h2>
          <p>Keep your career profile updated.</p>

          <Link to="/skills" className="action-link">
            <span className="action-icon">✧</span>

            <span>
              <strong>Add Skills</strong>
              <small>Update your technical skills</small>
            </span>

            <span className="action-arrow">→</span>
          </Link>

          <Link to="/projects" className="action-link">
            <span className="action-icon">▣</span>

            <span>
              <strong>Add Project</strong>
              <small>Showcase your work</small>
            </span>

            <span className="action-arrow">→</span>
          </Link>

          <Link to="/job-applications" className="action-link">
            <span className="action-icon">▤</span>

            <span>
              <strong>Track Job</strong>
              <small>Manage your applications</small>
            </span>

            <span className="action-arrow">→</span>
          </Link>

        </section>

      </div>

      {/* Footer */}
      <div className="dashboard-footer">
        <span>💜 Keep growing. Your next opportunity is waiting!</span>
        <span>CareerTrack © 2026</span>
      </div>

    </div>
  )
}

export default Dashboard
