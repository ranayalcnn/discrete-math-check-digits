
import './StatsSection.css'
import StatCard from './StatCard'

function StatsSection({
  mainStats,
  customDigitStats,
  loading,
}) {
  const validPercentage = mainStats?.total
    ? Math.round((mainStats.valid / mainStats.total) * 100)
    : 0

  const invalidPercentage = mainStats?.total
    ? Math.round((mainStats.invalid / mainStats.total) * 100)
    : 0

  const stats = [
    {
      title: 'Total Numbers',
      value: loading ? '...' : mainStats?.total ?? 0,
      description: 'Records in main dataset',
      icon: '▦',
      color: 'lavender',
    },
    {
      title: 'Valid Numbers',
      value: loading ? '...' : mainStats?.valid ?? 0,
      description: `${validPercentage}% of main dataset`,
      icon: '✓',
      color: 'mint',
    },
    {
      title: 'Invalid Numbers',
      value: loading ? '...' : mainStats?.invalid ?? 0,
      description: `${invalidPercentage}% of main dataset`,
      icon: '!',
      color: 'peach',
    },
    {
      title: 'CustomDigit Records',
      value: loading ? '...' : customDigitStats?.total ?? 0,
      description: 'Records in separate dataset',
      icon: '⌘',
      color: 'blue',
    },
    {
      title: 'Algorithms',
      value: loading ? '...' : (mainStats?.algorithms ?? 0) + 1,
      description: '5 main + CustomDigit',
      icon: '⌘',
      color: 'lavender',
    },
  ]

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
