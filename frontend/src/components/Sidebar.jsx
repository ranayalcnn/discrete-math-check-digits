import './Sidebar.css'

const menuItems = [
  { icon: '⌂', label: 'Dashboard' },
  { icon: '✓', label: 'Validator' },
  { icon: '＋', label: 'Generator' },
  { icon: '◷', label: 'Experiments' },
  { icon: '▤', label: 'Dataset' },
  { icon: '∑', label: 'CustomDigit' },
]

function Sidebar({ activePage, setActivePage }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">
          <span>✓</span>
        </div>

        <div className="brand-text">
          <h2>CheckMate</h2>
          <span>Check Digit Toolkit</span>
        </div>
      </div>

      <div className="sidebar-section-label">WORKSPACE</div>

      <nav className="navigation">
        {menuItems.map((item) => (
          <button
            key={item.label}
            type="button"
            className={`nav-item ${
              activePage === item.label ? 'active' : ''
            }`}
            onClick={() => setActivePage(item.label)}
            aria-current={
              activePage === item.label ? 'page' : undefined
            }
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="project-card">
          <span className="project-card-icon">∑</span>

          <div>
            <strong>Discrete Mathematics</strong>
            <small>Mini Project · P4</small>
          </div>
        </div>

        <div className="profile">
          <div className="avatar">R</div>

          <div className="profile-info">
            <strong>Project Workspace</strong>
            <small>Student Edition</small>
          </div>

          <span className="profile-menu">···</span>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar