
import Sidebar from '../components/Sidebar'
import Topbar from '../components/Topbar'
import './MainLayout.css'

function MainLayout({ activePage, setActivePage, children }) {
  return (
    <div className="app-container">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <main className="main-content">
        <Topbar activePage={activePage} />

        <div className="page-content">
          <div className="page-inner">
            {children}
          </div>
        </div>
      </main>
    </div>
  )
}

export default MainLayout
