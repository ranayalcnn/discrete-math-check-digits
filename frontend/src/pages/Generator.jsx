
import { useState } from 'react'
import { generateNumber } from '../services/api'
import './Generator.css'

const algorithms = [
  { value: 'ISBN10', label: 'ISBN-10', length: '9 digits', description: 'Book identification number' },
  { value: 'UPC', label: 'UPC-A', length: '11 digits', description: 'Product identification number' },
  { value: 'LUHN', label: 'Luhn', length: 'Variable', description: 'Luhn checksum algorithm' },
  { value: 'TCKN', label: 'TCKN', length: '9 digits', description: 'Turkish identity number' },
  { value: 'IBAN', label: 'IBAN', length: 'Country dependent', description: 'International bank account number' },
  { value: 'CUSTOMDIGIT', label: 'CustomDigit', length: '9 digits', description: 'Custom checksum algorithm' },
]

function Generator() {
  const [algorithm, setAlgorithm] = useState('ISBN10')
  const [body, setBody] = useState('')
  const [country, setCountry] = useState('TR')
  const [result, setResult] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const selectedAlgorithm = algorithms.find(
    (item) => item.value === algorithm
  )

  function changeAlgorithm(value) {
    setAlgorithm(value)
    setBody('')
    setResult('')
    setError('')
    setCopied(false)
  }

  async function handleGenerate() {
    if (!body.trim()) {
      setError('Please enter the number body.')
      setResult('')
      return
    }

    setLoading(true)
    setError('')
    setResult('')
    setCopied(false)

    try {
      const data = await generateNumber(
        algorithm,
        body.trim(),
        algorithm === 'IBAN' ? country : null
      )

      setResult(data.generated_number)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(result)
      setCopied(true)
    } catch {
      setError('Could not copy the generated number.')
    }
  }

  return (
    <section className="generator-page">
      <div className="page-intro">
        <span className="eyebrow">CHECK DIGITS TOOLKIT</span>
        <h1>Check Digit <span>Generator.</span></h1>
        <p>
          Generate valid identification numbers using mathematical
          checksum algorithms.
        </p>
      </div>

      <div className="generator-layout">
        <div className="generator-card">
          <div className="generator-card-heading">
            <div>
              <h2>Generate a Number</h2>
              <p>Choose an algorithm and enter the required number body.</p>
            </div>
            <div className="generator-heading-icon">✧</div>
          </div>

          <label htmlFor="generator-algorithm">Generation Algorithm</label>

          <select
            id="generator-algorithm"
            value={algorithm}
            onChange={(e) => changeAlgorithm(e.target.value)}
          >
            {algorithms.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>

          <div className="algorithm-info">
            <div>
              <strong>{selectedAlgorithm.label}</strong>
              <span>{selectedAlgorithm.description}</span>
            </div>
            <small>{selectedAlgorithm.length}</small>
          </div>

          {algorithm === 'IBAN' && (
            <>
              <label htmlFor="generator-country">Country Code</label>
              <select
                id="generator-country"
                value={country}
                onChange={(e) => {
                  setCountry(e.target.value)
                  setResult('')
                  setError('')
                }}
              >
                <option value="TR">Turkey (TR)</option>
                <option value="DE">Germany (DE)</option>
                <option value="GB">United Kingdom (GB)</option>
              </select>
            </>
          )}

          <label htmlFor="generator-body">
            Number Body
          </label>

          <input
            id="generator-body"
            type="text"
            value={body}
            placeholder={
              algorithm === 'IBAN'
                ? 'Enter BBAN...'
                : 'Enter number without check digit...'
            }
            onChange={(e) => {
              setBody(e.target.value)
              setResult('')
              setError('')
              setCopied(false)
            }}
          />

          <p className="input-hint">
            {algorithm === 'ISBN10' && 'Enter the first 9 digits.'}
            {algorithm === 'UPC' && 'Enter the first 11 digits.'}
            {algorithm === 'LUHN' && 'Enter the number without its final check digit.'}
            {algorithm === 'TCKN' && 'Enter the first 9 digits.'}
            {algorithm === 'IBAN' && 'Enter the BBAN part without country code or check digits.'}
            {algorithm === 'CUSTOMDIGIT' && 'Enter the first 9 digits.'}
          </p>

          <button
            className="generate-button"
            onClick={handleGenerate}
            disabled={loading}
          >
            {loading ? 'Generating...' : '✧  Generate Check Digit'}
          </button>

          {error && (
            <div className="generator-error">
              <strong>Generation Error</strong>
              <p>{error}</p>
            </div>
          )}

          {result && (
            <div className="generated-result">
              <div className="generated-result-heading">
                <div>
                  <span className="result-eyebrow">GENERATED RESULT</span>
                  <h3>Successfully Generated!</h3>
                </div>
                <span className="generated-check">✓</span>
              </div>

              <div className="generated-number">
                <strong>{result}</strong>
                <button onClick={handleCopy} title="Copy number">
                  {copied ? '✓ Copied' : 'Copy'}
                </button>
              </div>

              <p className="generated-note">
                Your check digit has been calculated successfully.
              </p>
            </div>
          )}
        </div>

        <aside className="generator-side-card">
          <div className="side-card-icon">✦</div>
          <h3>How it works</h3>
          <p>
            Check digit algorithms use mathematical rules to calculate
            an additional digit or symbol.
          </p>

          <div className="generator-step">
            <span>01</span>
            <div>
              <strong>Select an algorithm</strong>
              <small>Choose one of the available schemes.</small>
            </div>
          </div>

          <div className="generator-step">
            <span>02</span>
            <div>
              <strong>Enter the number body</strong>
              <small>Provide the required input digits.</small>
            </div>
          </div>

          <div className="generator-step">
            <span>03</span>
            <div>
              <strong>Generate the result</strong>
              <small>The backend calculates the check digit.</small>
            </div>
          </div>

          <div className="side-card-footer">
            <span>✧</span>
            Powered by Python checksum algorithms
          </div>
        </aside>
      </div>
    </section>
  )
}

export default Generator
