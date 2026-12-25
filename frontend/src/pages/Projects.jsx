
import { useEffect, useState } from 'react'
import './Projects.css'

function Projects() {
  const [projects, setProjects] = useState([])
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [technologies, setTechnologies] = useState('')
  const [githubUrl, setGithubUrl] = useState('')
  const [liveUrl, setLiveUrl] = useState('')
  const [message, setMessage] = useState('')
  const [editingId, setEditingId] = useState(null)

  const token = localStorage.getItem('access_token')

  const fetchProjects = async () => {
    try {
      const response = await fetch(
        'http://127.0.0.1:8000/students/projects',
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.detail || 'Failed to fetch projects')
      }

      setProjects(Array.isArray(data) ? data : data.projects || [])
    } catch (error) {
      setMessage(error.message)
    }
  }

  useEffect(() => {
    fetchProjects()
  }, [])

  const clearForm = () => {
    setEditingId(null)
    setTitle('')
    setDescription('')
    setTechnologies('')
    setGithubUrl('')
    setLiveUrl('')
  }

  const handleAddProject = async (e) => {
    e.preventDefault()

    try {
      const response = await fetch(
        'http://127.0.0.1:8000/students/projects',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            title,
            description,
            technologies,
            github_url: githubUrl.trim() || null,
            live_url: liveUrl.trim() || null,
          }),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.detail || 'Unable to add project')
      }

      setMessage('Project added successfully!')
      clearForm()
      await fetchProjects()
    } catch (error) {
      setMessage(error.message)
    }
  }

  const handleEditProject = (project) => {
    setEditingId(project.id)
    setTitle(project.title)
    setDescription(project.description || '')
    setTechnologies(project.technologies || '')
    setGithubUrl(project.github_url || '')
    setLiveUrl(project.live_url || '')
    setMessage('Editing project...')
  }

  const handleUpdateProject = async (e) => {
    e.preventDefault()

    try {
      const response = await fetch(
        `http://127.0.0.1:8000/students/projects/${editingId}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            title,
            description,
            technologies,
            github_url: githubUrl.trim() || null,
            live_url: liveUrl.trim() || null,
          }),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.detail || 'Unable to update project')
      }

      setMessage('Project updated successfully!')
      clearForm()
      await fetchProjects()
    } catch (error) {
      setMessage(error.message)
    }
  }

  const handleDeleteProject = async (projectId) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this project?'
    )

    if (!confirmDelete) return

    try {
      const response = await fetch(
        `http://127.0.0.1:8000/students/projects/${projectId}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.detail || 'Unable to delete project')
      }

      setMessage('Project deleted successfully!')

      if (editingId === projectId) {
        clearForm()
      }

      await fetchProjects()
    } catch (error) {
      setMessage(error.message)
    }
  }

  return (
    <div className="projects-container">

      <div className="projects-page-heading">
        <div>
          <span className="projects-eyebrow">SHOWCASE YOUR WORK</span>
          <h1>My Projects <span>🚀</span></h1>
          <p>Build your portfolio and highlight what you have created.</p>
        </div>
        <div className="projects-heading-icon">💻</div>
      </div>

      <div className="projects-summary">
        <div className="projects-summary-icon">▣</div>
        <div>
          <span>Total Projects</span>
          <h2>{projects.length}</h2>
        </div>
        <p>Every project is another step towards your dream career.</p>
      </div>

      <div className="projects-content-grid">

        <section className="project-form-card">
          <div className="project-section-heading">
            <div className="project-form-icon">
              {editingId ? '✎' : '+'}
            </div>
            <div>
              <h2>{editingId ? 'Update Project' : 'Add New Project'}</h2>
              <p>
                {editingId
                  ? 'Update your project details.'
                  : 'Add your latest work to your portfolio.'}
              </p>
            </div>
          </div>

          <form
            className="project-form"
            onSubmit={editingId ? handleUpdateProject : handleAddProject}
          >
            <label htmlFor="project-title">Project Title</label>
            <input
              id="project-title"
              type="text"
              placeholder="e.g. CareerTrack"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />

            <label htmlFor="project-description">Project Description</label>
            <textarea
              id="project-description"
              placeholder="Describe what your project does..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              rows="4"
            />

            <label htmlFor="project-technologies">Technologies Used</label>
            <input
              id="project-technologies"
              type="text"
              placeholder="e.g. Python, React, FastAPI"
              value={technologies}
              onChange={(e) => setTechnologies(e.target.value)}
              required
            />

            <label htmlFor="github-url">GitHub Repository URL</label>
            <input
              id="github-url"
              type="url"
              placeholder="https://github.com/username/project"
              value={githubUrl}
              onChange={(e) => setGithubUrl(e.target.value)}
            />

            <label htmlFor="live-url">Live Demo URL</label>
            <input
              id="live-url"
              type="url"
              placeholder="https://your-project.com"
              value={liveUrl}
              onChange={(e) => setLiveUrl(e.target.value)}
            />

            <button type="submit" className="project-submit-button">
              {editingId ? 'Save Changes' : '+ Add Project'}
            </button>

            {editingId && (
              <button
                type="button"
                className="project-cancel-button"
                onClick={() => {
                  clearForm()
                  setMessage('')
                }}
              >
                Cancel Editing
              </button>
            )}
          </form>

          {message && (
            <div className="project-message" role="status">
              {message}
            </div>
          )}
        </section>

        <section className="my-projects-section">
          <div className="my-projects-heading">
            <div>
              <h2>My Portfolio</h2>
              <p>Your collection of completed projects.</p>
            </div>
            <span className="project-count">{projects.length} Projects</span>
          </div>

          {projects.length === 0 ? (
            <div className="projects-empty-state">
              <div>🌱</div>
              <h3>Your portfolio starts here!</h3>
              <p>
                You haven't added any projects yet. Add your first project
                and showcase your skills.
              </p>
            </div>
          ) : (
            <div className="projects-cards-grid">
              {projects.map((project) => {
                const techList = (project.technologies || '')
                  .split(',')
                  .map((tech) => tech.trim())
                  .filter(Boolean)

                return (
                  <article className="project-card" key={project.id}>
                    <div className="project-card-top">
                      <div className="project-card-icon">💻</div>
                      <span className="project-label">MY PROJECT</span>
                    </div>

                    <h3>{project.title}</h3>

                    <p className="project-description">
                      {project.description}
                    </p>

                    <div className="project-technologies">
                      <span className="technology-heading">
                        TECHNOLOGIES
                      </span>
                      <div className="technology-tags">
                        {techList.map((tech, index) => (
                          <span className="technology-tag" key={index}>
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="project-links">
                      {project.github_url && (
                        <a
                          href={project.github_url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          ↗ GitHub
                        </a>
                      )}

                      {project.live_url && (
                        <a
                          href={project.live_url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          ↗ Live Demo
                        </a>
                      )}
                    </div>

                    <div className="project-card-actions">
                      <button
                        type="button"
                        className="project-edit-button"
                        onClick={() => handleEditProject(project)}
                      >
                        ✎ Edit
                      </button>

                      <button
                        type="button"
                        className="project-delete-button"
                        onClick={() => handleDeleteProject(project.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </article>
                )
              })}
            </div>
          )}
        </section>
      </div>

      <div className="projects-footer">
        💜 Keep building. Keep creating. Keep achieving!
      </div>
    </div>
  )
}

export default Projects
