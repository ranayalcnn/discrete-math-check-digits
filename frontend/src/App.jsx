import { useState } from 'react'

import './App.css'
import './styles/animations.css'

import MainLayout from './layouts/MainLayout'

import Dashboard from './pages/Dashboard'
import Validator from './pages/Validator'
import Generator from './pages/Generator'
import Experiments from './pages/Experiments'

function PlaceholderPage({ title }) {
  return (
    <section className="dashboard">
      <div className="welcome-section">
        <div>
          <span className="eyebrow">CHECK DIGITS TOOLKIT</span>

          <h1>
            {title} <span>Workspace.</span>
          </h1>

          <p>
            This section will be developed in the next stage
            of the project.
          </p>
        </div>

        <div className="welcome-decoration">✳</div>
      </div>
    </section>
  )
}

function App() {
  const [activePage, setActivePage] = useState('Dashboard')

  function renderPage() {
    switch (activePage) {
      case 'Dashboard':
        return <Dashboard setActivePage={setActivePage} />

      case 'Validator':
        return <Validator />

      case 'Generator':
        return <Generator />

      case 'Experiments':
        return <Experiments />

      case 'Dataset':
        return <PlaceholderPage title="Dataset" />

      case 'CustomDigit':
        return <PlaceholderPage title="CustomDigit" />

      default:
        return <Dashboard setActivePage={setActivePage} />
    }
  }

  return (
    <MainLayout
      activePage={activePage}
      setActivePage={setActivePage}
    >
      {renderPage()}
    </MainLayout>
  )
}

export default App