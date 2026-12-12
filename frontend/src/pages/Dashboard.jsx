
import './Dashboard.css'

import WelcomeHero from '../components/dashboard/WelcomeHero'
import StatsSection from '../components/dashboard/StatsSection'
import ValidationOverview from '../components/dashboard/ValidationOverview'
import QuickActions from '../components/dashboard/QuickActions'
import AlgorithmLibrary from '../components/dashboard/AlgorithmLibrary'

function Dashboard({ setActivePage }) {
  return (
    <div className="dashboard-page">

      <WelcomeHero />

      <StatsSection />

      <section className="dashboard-main-grid">
        <ValidationOverview />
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
