
function StatCard({ title, value, description, icon, color, delay }) {
  return (
    <article
      className={`stat-card stat-${color} animate-fade-up ${delay}`}
    >
      <div className="stat-card-top">
        <span className="stat-title">{title}</span>
        <span className="stat-icon">{icon}</span>
      </div>

      <div className="stat-value">{value}</div>

      <div className="stat-description">
        {description}
      </div>
    </article>
  )
}

export default StatCard
