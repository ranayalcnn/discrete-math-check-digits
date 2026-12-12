
import './Sidebar.css'

const menuItems = [
  { icon: '⌂', label: 'Dashboard' },
  { icon: '✓', label: 'Validator' },
  { icon: '✧', label: 'Generator' },
  { icon: '◷', label: 'Experiments' },
  { icon: '▤', label: 'Dataset' },
  { icon: '⌘', label: 'CustomDigit' },
]

function Sidebar({ activePage, setActivePage }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">✓</div>

        <div>
          <h2>CheckMate</h2>
          <span>Discrete Mathematics</span>
        </div>
      </div>

      <div className="menu-label">WORKSPACE</div>

      <nav className="navigation">
        {menuItems.map((item) => (
          <button
            key={item.label}
            className={`nav-item ${
              activePage === item.label ? 'active' : ''
            }`}
            onClick={() => setActivePage(item.label)}
          >
            <span className="nav-icon">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="project-card">
          <span>✦</span>
          <p>
            Discrete Math
            <br />
            in Code Project
          </p>
          <small>Check Digits · P4</small>
        </div>

        <div className="profile">
          <div className="avatar">R</div>

          <div>
            <strong>Project Workspace</strong>
            <small>Student Edition</small>
          </div>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
