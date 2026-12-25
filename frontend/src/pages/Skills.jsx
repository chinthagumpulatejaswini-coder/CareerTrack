
import { useEffect, useState } from 'react'
import './Skills.css'

function Skills() {
  const [skills, setSkills] = useState([])
  const [name, setName] = useState('')
  const [level, setLevel] = useState('')
  const [message, setMessage] = useState('')
  const [editingId, setEditingId] = useState(null)

  const token = localStorage.getItem('access_token')

  const fetchSkills = async () => {
    try {
      const response = await fetch(
        'http://127.0.0.1:8000/students/skills',
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.detail || 'Failed to fetch skills')
      }

      setSkills(Array.isArray(data) ? data : data.skills || [])
    } catch (error) {
      setMessage(error.message)
    }
  }

  useEffect(() => {
    fetchSkills()
  }, [])

  const resetForm = () => {
    setEditingId(null)
    setName('')
    setLevel('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const isEditing = editingId !== null

      const response = await fetch(
        isEditing
          ? `http://127.0.0.1:8000/students/skills/${editingId}`
          : 'http://127.0.0.1:8000/students/skills',
        {
          method: isEditing ? 'PUT' : 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ name, level }),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.detail || 'Unable to save skill')
      }

      setMessage(
        isEditing
          ? 'Skill updated successfully!'
          : 'Skill added successfully!'
      )

      resetForm()
      await fetchSkills()
    } catch (error) {
      setMessage(error.message)
    }
  }

  const handleEditSkill = (skill) => {
    setEditingId(skill.id)
    setName(skill.name)
    setLevel(skill.level)
    setMessage('')
  }

  const handleDeleteSkill = async (skillId) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this skill?'
    )

    if (!confirmDelete) return

    try {
      const response = await fetch(
        `http://127.0.0.1:8000/students/skills/${skillId}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.detail || 'Unable to delete skill')
      }

      setMessage('Skill deleted successfully!')

      if (editingId === skillId) {
        resetForm()
      }

      await fetchSkills()
    } catch (error) {
      setMessage(error.message)
    }
  }

  const getLevelClass = (skillLevel) => {
    return skillLevel?.toLowerCase() || 'beginner'
  }

  return (
    <div className="skills-container">
      <div className="skills-page-heading">
        <div>
          <span className="skills-eyebrow">BUILD YOUR PROFILE</span>
          <h1>Skills Management ✨</h1>
          <p>Showcase your technical abilities and track your growth.</p>
        </div>

        <div className="skills-heading-icon">💡</div>
      </div>

      <div className="skills-summary">
        <div className="summary-icon">✧</div>
        <div>
          <span>Total Skills</span>
          <h2>{skills.length}</h2>
        </div>
        <div className="summary-message">
          Every skill brings you one step closer to your dream career.
        </div>
      </div>

      <div className="skills-content-grid">
        <section className="skill-form-card">
          <div className="skills-section-heading">
            <div className="form-heading-icon">＋</div>
            <div>
              <h2>{editingId ? 'Update Skill' : 'Add a New Skill'}</h2>
              <p>
                {editingId
                  ? 'Make changes to your skill.'
                  : 'Add a skill to your professional profile.'}
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="skills-form">
            <label htmlFor="skill-name">Skill Name</label>
            <input
              id="skill-name"
              type="text"
              placeholder="e.g. Python, React, SQL"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <label htmlFor="skill-level">Proficiency Level</label>
            <select
              id="skill-level"
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              required
            >
              <option value="">Select your level</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>

            <button type="submit" className="skill-submit-button">
              {editingId ? 'Save Changes' : '+ Add Skill'}
            </button>

            {editingId && (
              <button
                type="button"
                className="skill-cancel-button"
                onClick={() => {
                  resetForm()
                  setMessage('')
                }}
              >
                Cancel Editing
              </button>
            )}
          </form>

          {message && (
            <div className="skills-message" role="status">
              {message}
            </div>
          )}
        </section>

        <section className="my-skills-section">
          <div className="skills-list-heading">
            <div>
              <h2>My Skills</h2>
              <p>Your growing collection of abilities.</p>
            </div>
            <span className="skills-count">{skills.length} Skills</span>
          </div>

          {skills.length === 0 ? (
            <div className="skills-empty-state">
              <div>🌱</div>
              <h3>No skills added yet</h3>
              <p>Start building your profile by adding your first skill.</p>
            </div>
          ) : (
            <div className="skills-cards-grid">
              {skills.map((skill) => (
                <div className="skill-card" key={skill.id}>
                  <div className="skill-card-top">
                    <div className="skill-card-icon">✧</div>
                    <span className={`skill-level ${getLevelClass(skill.level)}`}>
                      {skill.level}
                    </span>
                  </div>

                  <h3>{skill.name}</h3>
                  <p className="skill-card-caption">Technical Skill</p>

                  <div className="skill-card-actions">
                    <button
                      type="button"
                      className="skill-edit-button"
                      onClick={() => handleEditSkill(skill)}
                    >
                      ✎ Edit
                    </button>

                    <button
                      type="button"
                      className="skill-delete-button"
                      onClick={() => handleDeleteSkill(skill.id)}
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

      <div className="skills-footer">
        💜 Keep learning. Keep growing. Keep achieving!
      </div>
    </div>
  )
}

export default Skills
