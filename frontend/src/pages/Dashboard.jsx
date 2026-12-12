
import { useEffect, useState } from 'react'
import './Dashboard.css'

import WelcomeHero from '../components/dashboard/WelcomeHero'
import StatsSection from '../components/dashboard/StatsSection'
import ValidationOverview from '../components/dashboard/ValidationOverview'
import QuickActions from '../components/dashboard/QuickActions'
import AlgorithmLibrary from '../components/dashboard/AlgorithmLibrary'

import {
  getDatasetStats,
  getCustomDigitStats,
} from '../services/api'

function Dashboard({ setActivePage }) {
  const [mainStats, setMainStats] = useState(null)
  const [customDigitStats, setCustomDigitStats] = useState(null)

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function fetchDashboardStats() {
      try {
        setLoading(true)
        setError('')

        const [mainData, customData] = await Promise.all([
          getDatasetStats(),
          getCustomDigitStats(),
        ])

        setMainStats(mainData)
        setCustomDigitStats(customData)

      } catch (err) {
        setError(err.message || 'Could not load dashboard statistics')
      } finally {
        setLoading(false)
      }
    }

    fetchDashboardStats()
  }, [])

  return (
    <div className="dashboard-page">

      <WelcomeHero />

      <StatsSection
        mainStats={mainStats}
        customDigitStats={customDigitStats}
        loading={loading}
      />

      {error && (
        <div className="dashboard-error">
          {error}
        </div>
      )}

      <section className="dashboard-main-grid">
        <ValidationOverview
          mainStats={mainStats}
          customDigitStats={customDigitStats}
          loading={loading}
        />

        <QuickActions setActivePage={setActivePage} />
      </section>

      <AlgorithmLibrary />

      <footer className="dashboard-footer">
        <span>CheckMate · Check Digit Toolkit</span>
        <span>Discrete Mathematics in Code</span>
      </footer>

    </div>
  )
}

export default Dashboard
