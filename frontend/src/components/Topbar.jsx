
import './Topbar.css'

function Topbar({ activePage }) {
  return (
    <header className="topbar">
      <div className="breadcrumb">
        Workspace / <strong>{activePage}</strong>
      </div>

      <div className="topbar-right">
        <span className="status-dot"></span>
        <span>System Overview</span>
        <div className="top-avatar">R</div>
      </div>
    </header>
  )
}

export default Topbar
