
import './AlgorithmLibrary.css'

const algorithms = [
  {
    name: 'ISBN-10',
    description: 'Book identification',
    color: 'lavender',
  },
  {
    name: 'UPC-A',
    description: 'Product identification',
    color: 'blue',
  },
  {
    name: 'Luhn',
    description: 'Payment card validation',
    color: 'mint',
  },
  {
    name: 'TCKN',
    description: 'Turkish ID validation',
    color: 'peach',
  },
  {
    name: 'IBAN',
    description: 'Bank account validation',
    color: 'pink',
  },
  {
    name: 'CustomDigit',
    description: 'Custom check digit scheme',
    color: 'gray',
  },
]

function AlgorithmLibrary() {
  return (
    <section className="dashboard-section algorithm-section">
      <div className="section-heading">
        <div>
          <span className="eyebrow">SUPPORTED SYSTEMS</span>
          <h2>Algorithm library</h2>
        </div>

        <span className="section-note">6 algorithms available</span>
      </div>

      <div className="algorithm-grid">
        {algorithms.map((algorithm) => (
          <article className="algorithm-card" key={algorithm.name}>
            <div className={`algorithm-indicator indicator-${algorithm.color}`}></div>

            <div>
              <h3>{algorithm.name}</h3>
              <p>{algorithm.description}</p>
            </div>

            <span className="algorithm-check">✓</span>
          </article>
        ))}
      </div>
    </section>
  )
}

export default AlgorithmLibrary
