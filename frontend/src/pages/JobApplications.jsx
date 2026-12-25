
import { useEffect, useState } from 'react'
import './JobApplications.css'

function JobApplications() {
  const [applications, setApplications] = useState([])
  const [companyName, setCompanyName] = useState('')
  const [jobRole, setJobRole] = useState('')
  const [status, setStatus] = useState('Applied')
  const [applicationDate, setApplicationDate] = useState(
    new Date().toLocaleDateString('en-CA')
  )
  const [interviewDate, setInterviewDate] = useState('')
  const [jobLink, setJobLink] = useState('')
  const [notes, setNotes] = useState('')
  const [message, setMessage] = useState('')
  const [editingId, setEditingId] = useState(null)

  // Search, filter, sorting and details
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('All')
  const [sortOrder, setSortOrder] = useState('newest')
  const [selectedApplication, setSelectedApplication] = useState(null)

  const token = localStorage.getItem('access_token')
  const API_URL = 'http://127.0.0.1:8000/students/job-applications'

  const formatError = (data) => {
    if (Array.isArray(data.detail)) {
      return data.detail.map(item => item.msg).join(', ')
    }
    return data.detail || 'Something went wrong'
  }

  const fetchApplications = async () => {
    try {
      const response = await fetch(API_URL, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(formatError(data))
      }

      setApplications(
        Array.isArray(data) ? data : data.applications || []
      )
    } catch (error) {
      setMessage(error.message)
    }
  }

  useEffect(() => {
    fetchApplications()
  }, [])

  const clearForm = () => {
    setEditingId(null)
    setCompanyName('')
    setJobRole('')
    setStatus('Applied')
    setApplicationDate(new Date().toLocaleDateString('en-CA'))
    setInterviewDate('')
    setJobLink('')
    setNotes('')
  }

  const handleAdd = async (e) => {
    e.preventDefault()

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          company_name: companyName,
          job_role: jobRole,
          application_status: status,
          application_date: applicationDate,
          interview_date: interviewDate || null,
          job_link: jobLink.trim() || null,
          notes: notes || null,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(formatError(data))
      }

      setMessage('Job application added successfully!')
      clearForm()
      await fetchApplications()
    } catch (error) {
      setMessage(error.message)
    }
  }

  const handleEdit = (application) => {
    setEditingId(application.id)
    setCompanyName(application.company_name)
    setJobRole(application.job_role)
    setStatus(application.application_status)
    setApplicationDate(application.application_date)
    setInterviewDate(application.interview_date || '')
    setJobLink(application.job_link || '')
    setNotes(application.notes || '')
    setMessage('Editing application...')
  }

  const handleUpdate = async (e) => {
    e.preventDefault()

    try {
      const response = await fetch(`${API_URL}/${editingId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          company_name: companyName,
          job_role: jobRole,
          application_status: status,
          application_date: applicationDate,
          interview_date: interviewDate || null,
          job_link: jobLink.trim() || null,
          notes: notes || null,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(formatError(data))
      }

      setMessage('Job application updated successfully!')
      clearForm()
      await fetchApplications()
    } catch (error) {
      setMessage(error.message)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this application?')) {
      return
    }

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(formatError(data))
      }

      setMessage('Job application deleted successfully!')

      if (editingId === id) {
        clearForm()
      }

      if (selectedApplication?.id === id) {
        setSelectedApplication(null)
      }

      await fetchApplications()
    } catch (error) {
      setMessage(error.message)
    }
  }

  // Search, filter and sort
  const filteredApplications = applications
    .filter((application) => {
      const company = (application.company_name || '').toLowerCase()
      const role = (application.job_role || '').toLowerCase()
      const search = searchTerm.toLowerCase()

      const matchesSearch =
        company.includes(search) || role.includes(search)

      const matchesStatus =
        filterStatus === 'All' ||
        application.application_status === filterStatus

      return matchesSearch && matchesStatus
    })
    .sort((a, b) => {
      if (sortOrder === 'newest') {
        return new Date(b.application_date) - new Date(a.application_date)
      }

      if (sortOrder === 'oldest') {
        return new Date(a.application_date) - new Date(b.application_date)
      }

      if (sortOrder === 'az') {
        return (a.company_name || '').localeCompare(b.company_name || '')
      }

      if (sortOrder === 'za') {
        return (b.company_name || '').localeCompare(a.company_name || '')
      }

      return 0
    })

  // Application statistics
  const totalApplications = applications.length

  const interviewCount = applications.filter(
    app => app.application_status === 'Interview'
  ).length

  const selectedCount = applications.filter(
    app => app.application_status === 'Selected'
  ).length

  const rejectedCount = applications.filter(
    app => app.application_status === 'Rejected'
  ).length

  return (
    <div className="applications-container">

      {/* Page Heading */}
      <div className="applications-heading">
        <div>
          <span className="applications-eyebrow">CAREER MANAGEMENT</span>
          <h1>Job Applications</h1>
          <p>Manage your applications and track your placement journey.</p>
        </div>
        <div className="applications-heading-icon">💼</div>
      </div>

      {/* Statistics */}
      <div className="application-stats">
        <div className="application-stat-card">
          <div className="stat-icon purple-icon">📁</div>
          <div>
            <p>Total Applications</p>
            <h2>{totalApplications}</h2>
          </div>
        </div>

        <div className="application-stat-card">
          <div className="stat-icon blue-icon">📅</div>
          <div>
            <p>Interviews</p>
            <h2>{interviewCount}</h2>
          </div>
        </div>

        <div className="application-stat-card">
          <div className="stat-icon green-icon">🎉</div>
          <div>
            <p>Selected</p>
            <h2>{selectedCount}</h2>
          </div>
        </div>

        <div className="application-stat-card">
          <div className="stat-icon red-icon">📌</div>
          <div>
            <p>Rejected</p>
            <h2>{rejectedCount}</h2>
          </div>
        </div>
      </div>

      <div className="applications-content">

        {/* Add / Update Form */}
        <section className="application-form-card">
          <div className="section-heading">
            <div>
              <h2>{editingId ? 'Update Application' : 'Add New Application'}</h2>
              <p>Enter the details of your job application.</p>
            </div>
            <span className="form-heading-icon">✍️</span>
          </div>

          <form onSubmit={editingId ? handleUpdate : handleAdd}>
            <div className="application-form-grid">
              <div className="form-group">
                <label>Company Name *</label>
                <input
                  type="text"
                  placeholder="e.g. Amazon"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>Job Role *</label>
                <input
                  type="text"
                  placeholder="e.g. Software Engineer"
                  value={jobRole}
                  onChange={(e) => setJobRole(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>Application Status</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                >
                  <option value="Applied">Applied</option>
                  <option value="Assessment">Assessment</option>
                  <option value="Interview">Interview</option>
                  <option value="Selected">Selected</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>

              <div className="form-group">
                <label>Application Date *</label>
                <input
                  type="date"
                  value={applicationDate}
                  onChange={(e) => setApplicationDate(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>Interview Date</label>
                <input
                  type="date"
                  value={interviewDate}
                  onChange={(e) => setInterviewDate(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label>Job Link</label>
                <input
                  type="url"
                  placeholder="https://company.com/careers"
                  value={jobLink}
                  onChange={(e) => setJobLink(e.target.value)}
                />
              </div>

              <div className="form-group full-width">
                <label>Notes</label>
                <textarea
                  placeholder="Add interview details, assessment updates or other notes..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows="3"
                />
              </div>
            </div>

            <div className="application-form-actions">
              <button type="submit" className="application-submit-btn">
                {editingId ? '✓ Update Application' : '+ Add Application'}
              </button>

              {editingId && (
                <button
                  type="button"
                  className="application-cancel-btn"
                  onClick={() => {
                    clearForm()
                    setMessage('')
                  }}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>

          {message && (
            <p className="application-message">{message}</p>
          )}
        </section>

        {/* My Applications */}
        <section className="my-applications-section">
          <div className="section-heading">
            <div>
              <h2>My Applications</h2>
              <p>Keep track of every opportunity you have applied for.</p>
            </div>
            <span className="application-count">
              {totalApplications} Total
            </span>
          </div>

          {/* Search, Filter and Sorting */}
          <div className="application-filters">
            <div className="application-search">
              <span>🔍</span>
              <input
                type="text"
                placeholder="Search company or job role..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <select
              className="application-filter-select"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="All">All Statuses</option>
              <option value="Applied">Applied</option>
              <option value="Assessment">Assessment</option>
              <option value="Interview">Interview</option>
              <option value="Selected">Selected</option>
              <option value="Rejected">Rejected</option>
            </select>

            <select
              className="application-sort-select"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="az">Company Name (A-Z)</option>
              <option value="za">Company Name (Z-A)</option>
            </select>
          </div>

          {/* Application Cards */}
          {applications.length === 0 ? (
            <div className="applications-empty-state">
              <div className="empty-state-icon">📂</div>
              <h3>No applications yet</h3>
              <p>Your job applications will appear here once you add them.</p>
            </div>
          ) : filteredApplications.length === 0 ? (
            <div className="applications-empty-state">
              <div className="empty-state-icon">🔍</div>
              <h3>No matching applications</h3>
              <p>Try another search term or change the status filter.</p>
            </div>
          ) : (
            <div className="applications-cards-grid">
              {filteredApplications.map((application) => (
                <div className="job-application-card" key={application.id}>
                  <div className="job-card-top">
                    <div className="company-avatar">
                      {application.company_name?.charAt(0).toUpperCase()}
                    </div>

                    <span className={`application-status status-${application.application_status.toLowerCase()}`}>
                      {application.application_status}
                    </span>
                  </div>

                  <h3>{application.company_name}</h3>

                  <p className="job-role-text">
                    {application.job_role}
                  </p>

                  <div className="job-card-details">
                    <p>
                      <span>📅 Applied on</span>
                      <strong>{application.application_date}</strong>
                    </p>

                    <p>
                      <span>🗓️ Interview</span>
                      <strong>{application.interview_date || 'Not scheduled'}</strong>
                    </p>
                  </div>

                  {application.notes && (
                    <div className="job-card-notes">
                      <strong>Notes</strong>
                      <p>{application.notes}</p>
                    </div>
                  )}

                  <div className="job-card-actions">
                    <button
                      type="button"
                      className="view-details-btn"
                      onClick={() => setSelectedApplication(application)}
                    >
                      View Details
                    </button>

                    {application.job_link && (
                      <a
                        href={application.job_link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="view-job-btn"
                      >
                        View Job ↗
                      </a>
                    )}

                    <button
                      type="button"
                      className="edit-application-btn"
                      onClick={() => handleEdit(application)}
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      className="delete-application-btn"
                      onClick={() => handleDelete(application.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      <div className="applications-footer">
        Keep learning, keep applying, and stay consistent. Your next opportunity is waiting! ✨
      </div>

      {/* View Details Popup */}
      {selectedApplication && (
        <div
          className="application-modal-overlay"
          onClick={() => setSelectedApplication(null)}
        >
          <div
            className="application-details-modal"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="application-details-title"
          >
            <div className="application-modal-header">
              <div>
                <span className="applications-eyebrow">APPLICATION DETAILS</span>
                <h2 id="application-details-title">
                  {selectedApplication.company_name}
                </h2>
                <p>{selectedApplication.job_role}</p>
              </div>

              <button
                type="button"
                className="application-modal-close"
                onClick={() => setSelectedApplication(null)}
                aria-label="Close details"
              >
                ×
              </button>
            </div>

            <div className="application-modal-body">
              <div className="application-detail-row">
                <span>Application Status</span>
                <strong className={`application-status status-${selectedApplication.application_status.toLowerCase()}`}>
                  {selectedApplication.application_status}
                </strong>
              </div>

              <div className="application-detail-row">
                <span>Company Name</span>
                <strong>{selectedApplication.company_name}</strong>
              </div>

              <div className="application-detail-row">
                <span>Job Role</span>
                <strong>{selectedApplication.job_role}</strong>
              </div>

              <div className="application-detail-row">
                <span>Application Date</span>
                <strong>{selectedApplication.application_date || 'Not provided'}</strong>
              </div>

              <div className="application-detail-row">
                <span>Interview Date</span>
                <strong>{selectedApplication.interview_date || 'Not scheduled'}</strong>
              </div>

              <div className="application-detail-row">
                <span>Job Link</span>
                {selectedApplication.job_link ? (
                  <a
                    href={selectedApplication.job_link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open Job Posting ↗
                  </a>
                ) : (
                  <strong>Not provided</strong>
                )}
              </div>

              <div className="application-detail-notes">
                <span>Notes</span>
                <p>{selectedApplication.notes || 'No notes added yet.'}</p>
              </div>
            </div>

            <div className="application-modal-footer">
              <button
                type="button"
                className="application-modal-close-btn"
                onClick={() => setSelectedApplication(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default JobApplications
