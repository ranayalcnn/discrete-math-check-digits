
function StatCard({ title, value, description, color, delay }) {
  return (
    <article
      className={`stat-card stat-${color} animate-fade-up ${delay}`}
    >
      <span className="stat-title">{title}</span>

      <div className="stat-value">{value}</div>

      <p className="stat-description">
        {description}
      </p>
    </article>
  )
}

export default StatCard
