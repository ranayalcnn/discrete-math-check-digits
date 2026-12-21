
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
          #368568 0% ${validPercentage}%,
          #D47769 ${validPercentage}% 100%
        )`
      : '#EEEAF4',
  }

  return (
    <article className="dashboard-panel validation-panel">
      <div className="panel-heading">
        <div>
          <span className="eyebrow">DATA ANALYSIS</span>
          <h2>Validation overview</h2>
          <p className="panel-description">
            Distribution of valid and invalid dataset records.
          </p>
        </div>
      </div>

      <div className="validation-content">
        <div className="donut-wrapper">
          <div
            className="donut-chart"
            style={chartStyle}
            role="img"
            aria-label={
              `Dataset contains ${valid} valid records (${validPercentage}%) ` +
              `and ${invalid} invalid records (${invalidPercentage}%).`
            }
          >
            <div className="donut-center">
              <strong>{loading ? '...' : total}</strong>
              <span>Total records</span>
            </div>
          </div>
        </div>

        <div className="validation-legend">
          <div className="legend-item">
            <span className="legend-dot valid-dot" />
            <div>
              <strong>
                {loading ? '...' : valid}
              </strong>
              <span>Valid records · {validPercentage}%</span>
            </div>
          </div>

          <div className="legend-item">
            <span className="legend-dot invalid-dot" />
            <div>
              <strong>
                {loading ? '...' : invalid}
              </strong>
              <span>Invalid records · {invalidPercentage}%</span>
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
