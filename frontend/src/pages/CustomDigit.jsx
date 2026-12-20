
import { useEffect, useState } from 'react'
import {
  getCustomDigitStats,
  validateNumber,
  generateNumber,
} from '../services/api'
import './CustomDigit.css'

function StatCard({ label, value, description, icon }) {
  return (
    <article className="cd-stat-card">
      <div className="cd-stat-top">
        <span>{label}</span>
        <span className="cd-stat-icon">{icon}</span>
      </div>
      <strong>{value ?? '—'}</strong>
      <p>{description}</p>
    </article>
  )
}

export default function CustomDigit() {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [number, setNumber] = useState('')
  const [validation, setValidation] = useState(null)
  const [validating, setValidating] = useState(false)

  const [body, setBody] = useState('')
  const [generated, setGenerated] = useState(null)
  const [generating, setGenerating] = useState(false)

  useEffect(() => {
    async function loadStats() {
      try {
        const data = await getCustomDigitStats()
        setStats(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadStats()
  }, [])

  async function handleValidate(event) {
    event.preventDefault()
    setValidation(null)

    if (!/^\d{9}[0-9X]$/.test(number)) {
      setValidation({
        is_valid: false,
        message: 'Enter exactly 10 characters: 9 digits followed by a digit or X.',
      })
      return
    }

    setValidating(true)

    try {
      const result = await validateNumber('CUSTOMDIGIT', number)
      setValidation(result)
    } catch (err) {
      setValidation({
        is_valid: false,
        message: err.message,
      })
    } finally {
      setValidating(false)
    }
  }

  async function handleGenerate(event) {
    event.preventDefault()
    setGenerated(null)

    if (!/^\d{9}$/.test(body)) {
      setGenerated({
        error: 'The input must contain exactly 9 digits.',
      })
      return
    }

    setGenerating(true)

    try {
      const result = await generateNumber('CUSTOMDIGIT', body)
      setGenerated(result)
    } catch (err) {
      setGenerated({ error: err.message })
    } finally {
      setGenerating(false)
    }
  }

  return (
    <section className="customdigit-page">
      <header className="cd-header">
        <div>
          <span className="cd-eyebrow">CHECK DIGITS TOOLKIT / CUSTOM SCHEME</span>
          <h1>Custom<span>Digit.</span></h1>
          <p>
            Explore a custom check-digit algorithm, generate valid numbers,
            and test the reliability of its validation mechanism.
          </p>
        </div>

        <div className="cd-header-symbol">∑</div>
      </header>

      <section className="cd-intro">
        <div>
          <span className="cd-section-label">CUSTOM ALGORITHM</span>
          <h2>A check digit designed from scratch.</h2>
          <p>
            CustomDigit is an independent check-digit scheme developed
            for this project. It uses a weighted sum and modulo 11
            arithmetic to detect input errors.
          </p>
        </div>

        <div className="cd-number-preview">
          <span>NUMBER STRUCTURE</span>
          <div className="cd-digits">
            <strong>123456789</strong>
            <b>X</b>
          </div>
          <small>9-digit body + 1 check character</small>
        </div>
      </section>

      <section className="cd-section">
        <div className="cd-section-heading">
          <div>
            <span className="cd-section-label">DATASET OVERVIEW</span>
            <h2>CustomDigit Dataset</h2>
          </div>
          <span className="cd-live-label">API CONNECTED</span>
        </div>

        {loading ? (
          <p className="cd-message">Loading dataset statistics...</p>
        ) : error ? (
          <p className="cd-error">{error}</p>
        ) : (
          <div className="cd-stats">
            <StatCard
              label="Total Records"
              value={stats?.total}
              description="Records in the custom dataset"
              icon="▤"
            />
            <StatCard
              label="Valid Records"
              value={stats?.valid}
              description="Passed validation"
              icon="✓"
            />
            <StatCard
              label="Invalid Records"
              value={stats?.invalid}
              description="Failed validation"
              icon="×"
            />
          </div>
        )}
      </section>

      <section className="cd-tools-grid">
        <article className="cd-tool-card">
          <div className="cd-tool-heading">
            <span className="cd-tool-icon">✓</span>
            <div>
              <span className="cd-section-label">VALIDATION</span>
              <h2>Check a number</h2>
            </div>
          </div>

          <p className="cd-tool-description">
            Enter a 10-character CustomDigit number to check whether
            its check character is correct.
          </p>

          <form onSubmit={handleValidate}>
            <label htmlFor="cd-validation-input">CustomDigit number</label>
            <input
              id="cd-validation-input"
              value={number}
              onChange={(e) => {
                setNumber(e.target.value.toUpperCase().replace(/\s/g, ''))
                setValidation(null)
              }}
              placeholder="123456789X"
              maxLength={10}
            />

            <button type="submit" disabled={validating}>
              {validating ? 'Checking...' : 'Validate Number'}
            </button>
          </form>

          {validation && (
            <div className={`cd-result ${validation.is_valid ? 'success' : 'failure'}`}>
              <strong>
                {validation.is_valid ? '✓ Valid Number' : '✕ Invalid Number'}
              </strong>
              <p>
                {validation.message ||
                  (validation.is_valid
                    ? 'The check character matches the calculated value.'
                    : 'The number does not satisfy the CustomDigit algorithm.')}
              </p>
            </div>
          )}
        </article>

        <article className="cd-tool-card">
          <div className="cd-tool-heading">
            <span className="cd-tool-icon">＋</span>
            <div>
              <span className="cd-section-label">GENERATION</span>
              <h2>Generate a number</h2>
            </div>
          </div>

          <p className="cd-tool-description">
            Enter a 9-digit body. The algorithm will calculate
            and append the correct check character.
          </p>

          <form onSubmit={handleGenerate}>
            <label htmlFor="cd-generation-input">9-digit body</label>
            <input
              id="cd-generation-input"
              value={body}
              onChange={(e) => {
                setBody(e.target.value.replace(/\D/g, '').slice(0, 9))
                setGenerated(null)
              }}
              placeholder="123456789"
              maxLength={9}
            />

            <button type="submit" disabled={generating}>
              {generating ? 'Generating...' : 'Generate Number'}
            </button>
          </form>

          {generated && (
            <div className={`cd-result ${generated.error ? 'failure' : 'success'}`}>
              <strong>
                {generated.error ? 'Generation Failed' : 'Generated Successfully'}
              </strong>
              {generated.error ? (
                <p>{generated.error}</p>
              ) : (
                <div className="cd-generated-number">
                  <span>{generated.generated_number}</span>
                  <button
                    type="button"
                    className="cd-copy-button"
                    onClick={() => navigator.clipboard.writeText(generated.generated_number)}
                  >
                    Copy
                  </button>
                </div>
              )}
            </div>
          )}
        </article>
      </section>

      <section className="cd-algorithm">
        <div className="cd-section-heading">
          <div>
            <span className="cd-section-label">HOW IT WORKS</span>
            <h2>Algorithm breakdown</h2>
          </div>
        </div>

        <div className="cd-formula-card">
          <h3>01 / Weighted Sum</h3>
          <p>Each digit is multiplied by its corresponding weight.</p>

          <div className="cd-weight-row">
            {['1', '2', '1', '2', '1', '2', '1', '2', '1'].map((weight, i) => (
              <div key={i}>
                <span>{i + 1}</span>
                <strong>{weight}</strong>
              </div>
            ))}
          </div>

          <div className="cd-equation">
            S = d₁ + 2d₂ + d₃ + 2d₄ + ... + d₉
          </div>
        </div>

        <div className="cd-formula-card">
          <h3>02 / Check Character</h3>
          <p>The weighted sum is used to calculate the check character.</p>
          <div className="cd-equation">
            c = (−6S) mod 11
          </div>
          <p className="cd-note">
            If the result is 10, the character X is used instead of a digit.
          </p>
        </div>

        <div className="cd-formula-card">
          <h3>03 / Validation</h3>
          <p>The generated check character is compared with the supplied one.</p>
          <div className="cd-equation">
            S + 2c ≡ 0 (mod 11)
          </div>
          <p className="cd-note">
            A number is valid when the validation condition is satisfied.
          </p>
        </div>
      </section>

      <section className="cd-experiment">
        <div>
          <span className="cd-section-label">EXPERIMENTAL RESULTS</span>
          <h2>Error detection performance</h2>
          <p>
            In the 100-record CustomDigit experiment, the algorithm
            detected all tested single-digit substitutions and adjacent swaps.
          </p>
        </div>

        <div className="cd-experiment-stats">
          <div>
            <strong>100%</strong>
            <span>Single-digit errors detected</span>
          </div>
          <div>
            <strong>100%</strong>
            <span>Adjacent swaps detected</span>
          </div>
        </div>

        <p className="cd-experiment-note">
          Results apply to the tested 100-record dataset and generated
          error cases; they do not establish detection of every possible error.
        </p>
      </section>
    </section>
  )
}
