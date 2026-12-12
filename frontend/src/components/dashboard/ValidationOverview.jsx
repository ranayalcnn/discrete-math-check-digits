
import './ValidationOverview.css'

function ValidationOverview() {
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
          <div className="donut-chart">
            <div className="donut-center">
              <strong>40</strong>
              <span>Total records</span>
            </div>
          </div>
        </div>

        <div className="validation-legend">
          <div className="legend-item">
            <span className="legend-dot valid-dot"></span>
            <div>
              <strong>26 Valid</strong>
              <span>65% of dataset</span>
            </div>
          </div>

          <div className="legend-item">
            <span className="legend-dot invalid-dot"></span>
            <div>
              <strong>14 Invalid</strong>
              <span>35% of dataset</span>
            </div>
          </div>
        </div>
      </div>

      <div className="validation-footer">
        <span>Dataset validation distribution</span>
        <span>40 records</span>
      </div>
    </article>
  )
}

export default ValidationOverview
