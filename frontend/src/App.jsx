import { useState } from 'react'

import './App.css'
import './styles/animations.css'

import MainLayout from './layouts/MainLayout'

import Dashboard from './pages/Dashboard'
import Validator from './pages/Validator'
import Generator from './pages/Generator'
import Experiments from './pages/Experiments'
import Dataset from './pages/Dataset'
import CustomDigit from './pages/CustomDigit'

// Load the theme after page modules so its color overrides take precedence.
import './styles/slate-ice-theme.css'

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
        return <Dataset />

      case 'CustomDigit':
        return <CustomDigit />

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
