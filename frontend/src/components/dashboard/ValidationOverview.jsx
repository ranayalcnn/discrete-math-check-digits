
import './ValidationOverview.css'

function ValidationOverview({ mainStats, loading }) {
  const total = mainStats?.total ?? 0
  const valid = mainStats?.valid ?? 0
  const invalid = mainStats?.invalid ?? 0

  const validPercentage = total > 0
    ? Math.round((valid / total) * 100)
    : 0

  const invalidPercentage = total > 0
    ? Math.round((invalid / total) * 100)
    : 0

  const chartStyle = {
    background: total > 0
      ? `conic-gradient(
          #7BC9A5 0% ${validPercentage}%,
          #F3A58F ${validPercentage}% 100%
        )`
      : '#EAE8F2',
  }

  return (
    <article className="dashboard-panel validation-panel">
      <div className="panel-heading">
        <div>
          <span className="eyebrow">DATA ANALYSIS</span>
          <h2>Validation overview</h2>
        </div>

        <span className="panel-icon">◉</span>
      </div>

      <div className="validation-content">
        <div className="donut-wrapper">
          <div className="donut-chart" style={chartStyle}>
            <div className="donut-center">
              <strong>{loading ? '...' : total}</strong>
              <span>Total records</span>
            </div>
          </div>
        </div>

        <div className="validation-legend">
          <div className="legend-item">
            <span className="legend-dot valid-dot"></span>
            <div>
              <strong>
                {loading ? '...' : `${valid} Valid`}
              </strong>
              <span>{validPercentage}% of dataset</span>
            </div>
          </div>

          <div className="legend-item">
            <span className="legend-dot invalid-dot"></span>
            <div>
              <strong>
                {loading ? '...' : `${invalid} Invalid`}
              </strong>
              <span>{invalidPercentage}% of dataset</span>
            </div>
          </div>
        </div>
      </div>

      <div className="validation-footer">
        <span>Dataset validation distribution</span>
        <span>{loading ? 'Loading...' : `${total} records`}</span>
      </div>
    </article>
  )
}

export default ValidationOverview
