
import { NavLink, useNavigate } from 'react-router-dom'
import './Layout.css'

function Layout({ children }) {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('access_token')
    navigate('/login')
  }

  const menuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: '⌂' },
    { name: 'Skills', path: '/skills', icon: '✧' },
    { name: 'Projects', path: '/projects', icon: '▣' },
    { name: 'Job Applications', path: '/job-applications', icon: '▤' },
    { name: 'Profile', path: '/profile', icon: '◉' }
  ]

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">C</div>
          <span>CareerTrack</span>
        </div>

        <p className="menu-heading">MAIN MENU</p>

        <nav className="sidebar-nav">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                isActive ? 'nav-link active' : 'nav-link'
              }
            >
              <span className="nav-icon">{item.icon}</span>
              <span>{item.name}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="user-info">
            <div className="user-avatar">T</div>
            <div>
              <strong>Tejaswini</strong>
              <small>Student Account</small>
            </div>
          </div>

          <button className="logout-button" onClick={handleLogout}>
            ↪ Logout
          </button>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <span className="topbar-label">STUDENT PORTAL</span>
            <h2>CareerTrack</h2>
          </div>
          <div className="topbar-avatar">T</div>
        </header>

        <section className="page-content">
          {children}
        </section>
      </main>
    </div>
  )
}

export default Layout
