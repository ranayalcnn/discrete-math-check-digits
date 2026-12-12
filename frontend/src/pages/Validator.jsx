
import { useState } from 'react'
import { validateNumber } from '../services/api'
import './Validator.css'

function Validator() {
  const [algorithm, setAlgorithm] = useState('LUHN')
  const [number, setNumber] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const descriptions = {
    ISBN10: 'ISBN-10 validation using modulo 11.',
    UPC: 'UPC-A validation using weighted modulo 10.',
    LUHN: 'Luhn checksum validation.',
    TCKN: '11-digit Turkish identity number validation.',
    IBAN: 'IBAN validation using modulo 97.',
    CUSTOMDIGIT: 'Custom check-digit validation using modulo 11.',
  }

  async function handleValidate() {
    if (!number.trim()) {
      setError('Please enter a number.')
      setResult(null)
      return
    }

    setLoading(true)
    setError('')
    setResult(null)

    try {
      const data = await validateNumber(algorithm, number.trim())
      setResult(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="validator-page">
      <div className="page-intro">
        <span className="eyebrow">CHECK DIGITS TOOLKIT</span>
        <h1>Number <span>Validator</span></h1>
        <p>Verify check digits using mathematical validation algorithms.</p>
      </div>

      <div className="validator-card">
        <div className="validator-card-heading">
          <div>
            <h2>Validate a Number</h2>
            <p>Select an algorithm and enter the number you want to check.</p>
          </div>
          <div className="validator-heading-icon">✓</div>
        </div>

        <label htmlFor="algorithm">Validation Algorithm</label>
        <select
          id="algorithm"
          value={algorithm}
          disabled={loading}
          onChange={(e) => {
            setAlgorithm(e.target.value)
            setResult(null)
            setError('')
          }}
        >
          <option value="ISBN10">ISBN-10</option>
          <option value="UPC">UPC-A</option>
          <option value="LUHN">Luhn</option>
          <option value="TCKN">Turkish Identity Number</option>
          <option value="IBAN">IBAN</option>
          <option value="CUSTOMDIGIT">CustomDigit</option>
        </select>

        <div className="algorithm-hint">
          {descriptions[algorithm]}
        </div>

        <label htmlFor="number">Number to Validate</label>
        <input
          id="number"
          type="text"
          placeholder="Enter your number..."
          value={number}
          disabled={loading}
          onChange={(e) => {
            setNumber(e.target.value)
            setResult(null)
            setError('')
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleValidate()
          }}
        />

        <button
          type="button"
          className="validate-button"
          onClick={handleValidate}
          disabled={loading}
        >
          {loading ? 'Checking...' : '✓  Validate Number'}
        </button>

        {error && (
          <div className="validation-result invalid-result" role="alert">
            <strong>Validation Error</strong>
            <p>{error}</p>
          </div>
        )}

        {result && (
          <div
            className={`validation-result ${
              result.is_valid ? 'valid-result' : 'invalid-result'
            }`}
            role="status"
          >
            <div className="result-top">
              <span className="result-symbol">
                {result.is_valid ? '✓' : '✕'}
              </span>
              <div>
                <strong>{result.status}</strong>
                <p>{result.algorithm_name} validation result</p>
              </div>
            </div>
            <div className="result-number">
              <span>Submitted number</span>
              <strong>{result.number}</strong>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Validator
