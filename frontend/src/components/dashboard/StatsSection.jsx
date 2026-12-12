
import './StatsSection.css'
import StatCard from './StatCard'

const stats = [
  {
    title: 'Total Numbers',
    value: '40',
    description: 'Numbers in dataset',
    icon: '▦',
    color: 'lavender',
  },
  {
    title: 'Valid Numbers',
    value: '26',
    description: '65% of all records',
    icon: '✓',
    color: 'mint',
  },
  {
    title: 'Invalid Numbers',
    value: '14',
    description: '35% of all records',
    icon: '!',
    color: 'peach',
  },
  {
    title: 'Algorithms',
    value: '6',
    description: 'Supported algorithms',
    icon: '⌘',
    color: 'blue',
  },
]

function StatsSection() {
  return (
    <section className="dashboard-section">
      <div className="section-heading">
        <div>
          <span className="eyebrow">OVERVIEW</span>
          <h2>Project statistics</h2>
        </div>

        <span className="section-note">Dataset summary</span>
      </div>

      <div className="dashboard-stats">
        {stats.map((stat, index) => (
          <StatCard
            key={stat.title}
            {...stat}
            delay={`delay-${index + 1}`}
          />
        ))}
      </div>
    </section>
  )
}

export default StatsSection
    