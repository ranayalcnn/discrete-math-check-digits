
import { useEffect, useState } from 'react'
import { getExperimentResults } from '../services/api'
import './Experiments.css'

function StatCard({ title, value, description, accent }) {
  return (
    <article className={`experiment-stat ${accent}`}>
      <span>{title}</span>
      <strong>{value}</strong>
      <small>{description}</small>
    </article>
  )
}

function DetectionChart({ title, description, results, metric }) {
  return (
    <section className="experiment-card">
      <div className="experiment-card-heading">
        <div>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
      </div>

      <div className="detection-chart">
        {results.map((item) => {
          const rate = item[metric].rate

          return (
            <div className="chart-row" key={item.algorithm}>
              <div className="chart-label">
                <span>{item.name}</span>
                <strong>{rate.toFixed(2)}%</strong>
              </div>

              <div className="chart-track">
                <div
                  className="chart-fill"
                  style={{ width: `${rate}%` }}
                />
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

function Experiments() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [activeType, setActiveType] = useState('adjacent_swap')

  useEffect(() => {
    async function loadResults() {
      try {
        const result = await getExperimentResults()
        setData(result)
      } catch (err) {
        setError(err.message || 'Could not load experiments')
      } finally {
        setLoading(false)
      }
    }

    loadResults()
  }, [])

  if (loading) {
    return <div className="experiments-page">Loading experiments...</div>
  }

  if (error) {
    return (
      <div className="experiments-page">
        <div className="experiment-error">
          {error}
          <p>Make sure the FastAPI backend is running.</p>
        </div>
      </div>
    )
  }

  if (!data || !data.results.length) {
    return (
      <div className="experiments-page">
        No experiment results available.
      </div>
    )
  }

  const { summary, results } = data

  const examples = results.flatMap((item) =>
    item[activeType].undetected_examples.map((example, index) => ({
      ...example,
      algorithm: item.name,
      id: `${item.algorithm}-${index}`,
    }))
  )

  return (
    <div className="experiments-page">
      <section className="experiments-header">
        <div>
          <span className="eyebrow">ERROR DETECTION ANALYSIS</span>
          <h1>Experiments <span>& Analysis</span></h1>
          <p>
            Evaluate how effectively check digit algorithms detect
            common typing errors.
          </p>
        </div>

        <div className="experiment-status">
          <span />
          Live dataset results
        </div>
      </section>

      <section className="experiment-stats">
        <StatCard
          title="Total Errors Tested"
          value={summary.overall.total.toLocaleString()}
          description="Generated error cases"
          accent="purple"
        />

        <StatCard
          title="Detected Errors"
          value={summary.overall.detected.toLocaleString()}
          description="Successfully rejected errors"
          accent="green"
        />

        <StatCard
          title="Single-Digit Detection"
          value={`${summary.single_digit.rate.toFixed(2)}%`}
          description={`${summary.single_digit.detected} errors detected`}
          accent="blue"
        />

        <StatCard
          title="Adjacent-Swap Detection"
          value={`${summary.adjacent_swap.rate.toFixed(2)}%`}
          description={`${summary.adjacent_swap.detected} errors detected`}
          accent="peach"
        />
      </section>

      <div className="experiment-charts">
        <DetectionChart
          title="Single-Digit Errors"
          description="Detection rate for replacing one digit."
          results={results}
          metric="single_digit"
        />

        <DetectionChart
          title="Adjacent Swaps"
          description="Detection rate for swapping neighboring digits."
          results={results}
          metric="adjacent_swap"
        />
      </div>

      <section className="experiment-card">
        <div className="experiment-card-heading">
          <div>
            <h2>Algorithm Comparison</h2>
            <p>Detailed results for each check digit scheme.</p>
          </div>
        </div>

        <div className="experiment-table-wrapper">
          <table className="experiment-table">
            <thead>
              <tr>
                <th>Algorithm</th>
                <th>Valid Numbers</th>
                <th>Single-Digit</th>
                <th>Adjacent Swaps</th>
              </tr>
            </thead>

            <tbody>
              {results.map((item) => (
                <tr key={item.algorithm}>
                  <td>{item.name}</td>
                  <td>{item.valid_numbers}</td>
                  <td>
                    <strong>{item.single_digit.rate.toFixed(2)}%</strong>
                    <small>
                      {item.single_digit.detected}/{item.single_digit.total}
                    </small>
                  </td>
                  <td>
                    <strong>{item.adjacent_swap.rate.toFixed(2)}%</strong>
                    <small>
                      {item.adjacent_swap.detected}/{item.adjacent_swap.total}
                    </small>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="experiment-card">
        <div className="experiment-card-heading">
          <div>
            <h2>Undetected Errors</h2>
            <p>
              Examples of modified numbers that were still accepted
              by their validators.
            </p>
          </div>
        </div>

        <div className="experiment-tabs">
          <button
            className={activeType === 'adjacent_swap' ? 'active' : ''}
            onClick={() => setActiveType('adjacent_swap')}
          >
            Adjacent Swaps
          </button>

          <button
            className={activeType === 'single_digit' ? 'active' : ''}
            onClick={() => setActiveType('single_digit')}
          >
            Single-Digit Errors
          </button>
        </div>

        {examples.length > 0 ? (
          <div className="experiment-table-wrapper">
            <table className="experiment-table">
              <thead>
                <tr>
                  <th>Algorithm</th>
                  <th>Original Number</th>
                  <th>Modified Number</th>
                </tr>
              </thead>

              <tbody>
                {examples.map((item) => (
                  <tr key={item.id}>
                    <td>{item.algorithm}</td>
                    <td className="number-cell">{item.original}</td>
                    <td className="number-cell">{item.modified}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="no-undetected">
            <span>✓</span>
            <strong>No undetected errors found</strong>
            <p>
              All generated errors in this experiment were detected.
            </p>
          </div>
        )}
      </section>

      <footer className="experiments-footer">
        CheckMate · Experimental Analysis · Based on the main dataset
      </footer>
    </div>
  )
}

export default Experiments
