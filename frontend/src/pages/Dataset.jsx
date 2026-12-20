
import { useEffect, useMemo, useState } from 'react'
import { getDatasetRecords } from '../services/api'
import './Dataset.css'

function DatasetStat({ label, value, color, description }) {
  return (
    <article className={`dataset-stat ${color}`}>
      <span>{label}</span>
      <strong>{value}</strong>
      <small>{description}</small>
    </article>
  )
}

function Dataset() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [algorithm, setAlgorithm] = useState('ALL')
  const [status, setStatus] = useState('ALL')

  useEffect(() => {
    async function loadDataset() {
      try {
        const result = await getDatasetRecords()
        setData(result)
      } catch (err) {
        setError(err.message || 'Could not load dataset')
      } finally {
        setLoading(false)
      }
    }

    loadDataset()
  }, [])

  const filteredRecords = useMemo(() => {
    if (!data) return []

    return data.records.filter((record) => {
      const matchesSearch =
        record.number.toLowerCase().includes(search.toLowerCase()) ||
        record.algorithm_name.toLowerCase().includes(search.toLowerCase())

      const matchesAlgorithm =
        algorithm === 'ALL' || record.algorithm === algorithm

      const matchesStatus =
        status === 'ALL' ||
        (status === 'VALID' && record.is_valid) ||
        (status === 'INVALID' && !record.is_valid)

      return matchesSearch && matchesAlgorithm && matchesStatus
    })
  }, [data, search, algorithm, status])

  const algorithmStats = useMemo(() => {
    if (!data) return []

    const groups = {}

    data.records.forEach((record) => {
      if (!groups[record.algorithm]) {
        groups[record.algorithm] = {
          name: record.algorithm_name,
          total: 0,
          valid: 0,
          invalid: 0,
        }
      }

      groups[record.algorithm].total += 1

      if (record.is_valid) {
        groups[record.algorithm].valid += 1
      } else {
        groups[record.algorithm].invalid += 1
      }
    })

    return Object.entries(groups).map(([key, value]) => ({
      algorithm: key,
      ...value,
    }))
  }, [data])

  if (loading) {
    return <div className="dataset-page">Loading dataset...</div>
  }

  if (error) {
    return (
      <div className="dataset-page">
        <div className="dataset-error">
          {error}
          <p>Make sure the FastAPI backend is running.</p>
        </div>
      </div>
    )
  }

  if (!data) return null

  return (
    <div className="dataset-page">
      <section className="dataset-header">
        <div>
          <span className="eyebrow">DATA MANAGEMENT</span>
          <h1>Dataset <span>Explorer</span></h1>
          <p>
            Explore, search and analyze the main check digit dataset.
          </p>
        </div>

        <div className="dataset-live">
          <span />
          Main Dataset
        </div>
      </section>

      <section className="dataset-stats">
        <DatasetStat
          label="Total Records"
          value={data.total}
          description="Records in the dataset"
          color="purple"
        />

        <DatasetStat
          label="Valid Records"
          value={data.valid}
          description={`${data.total ? (data.valid / data.total * 100).toFixed(1) : 0}% of all records`}
          color="green"
        />

        <DatasetStat
          label="Invalid Records"
          value={data.invalid}
          description={`${data.total ? (data.invalid / data.total * 100).toFixed(1) : 0}% of all records`}
          color="peach"
        />

        <DatasetStat
          label="Algorithms"
          value={algorithmStats.length}
          description="Supported check digit schemes"
          color="blue"
        />
      </section>

      <section className="dataset-card">
        <div className="dataset-section-heading">
          <div>
            <h2>Algorithm Distribution</h2>
            <p>Record counts and validation status by algorithm.</p>
          </div>
        </div>

        <div className="algorithm-grid">
          {algorithmStats.map((item) => (
            <article className="algorithm-item" key={item.algorithm}>
              <div className="algorithm-item-top">
                <strong>{item.name}</strong>
                <span>{item.total} records</span>
              </div>

              <div className="algorithm-progress">
                <div
                  className="algorithm-valid"
                  style={{
                    width: `${item.total ? item.valid / item.total * 100 : 0}%`,
                  }}
                />
              </div>

              <div className="algorithm-legend">
                <span>
                  <i className="valid-dot" />
                  Valid: {item.valid}
                </span>
                <span>
                  <i className="invalid-dot" />
                  Invalid: {item.invalid}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="dataset-card">
        <div className="dataset-section-heading">
          <div>
            <h2>Dataset Records</h2>
            <p>
              Browse and filter individual records.
            </p>
          </div>

          <span className="record-count">
            {filteredRecords.length} records found
          </span>
        </div>

        <div className="dataset-filters">
          <input
            type="text"
            placeholder="Search number or algorithm..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <select
            value={algorithm}
            onChange={(event) => setAlgorithm(event.target.value)}
          >
            <option value="ALL">All Algorithms</option>
            {algorithmStats.map((item) => (
              <option key={item.algorithm} value={item.algorithm}>
                {item.name}
              </option>
            ))}
          </select>

          <select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
          >
            <option value="ALL">All Statuses</option>
            <option value="VALID">Valid</option>
            <option value="INVALID">Invalid</option>
          </select>
        </div>

        <div className="dataset-table-wrapper">
          <table className="dataset-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Algorithm</th>
                <th>Number</th>
                <th>Validation Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredRecords.length > 0 ? (
                filteredRecords.map((record) => (
                  <tr key={record.id}>
                    <td>#{String(record.id).padStart(3, '0')}</td>
                    <td>
                      <span className="algorithm-tag">
                        {record.algorithm_name}
                      </span>
                    </td>
                    <td className="dataset-number">{record.number}</td>
                    <td>
                      <span
                        className={`dataset-status ${
                          record.is_valid ? 'is-valid' : 'is-invalid'
                        }`}
                      >
                        <i />
                        {record.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="dataset-empty">
                    No matching records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <footer className="dataset-footer">
        CheckMate · Main Dataset · {data.total} records
      </footer>
    </div>
  )
}

export default Dataset
