
const API_BASE_URL = 'http://127.0.0.1:8000/api'

// Validate a number
export async function validateNumber(algorithm, number) {
  const response = await fetch(`${API_BASE_URL}/validate`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      algorithm,
      number,
    }),
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.detail || 'Validation failed')
  }

  return data
}

// Get supported algorithms
export async function getAlgorithms() {
  const response = await fetch(`${API_BASE_URL}/algorithms`)

  if (!response.ok) {
    throw new Error('Could not load algorithms')
  }

  return response.json()
}

// Generate a number
export async function generateNumber(algorithm, body, country = null) {
  const response = await fetch(`${API_BASE_URL}/generate`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      algorithm,
      body,
      country,
    }),
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.detail || 'Generation failed')
  }

  return data
}

// Get main dataset statistics
export async function getDatasetStats() {
  const response = await fetch(`${API_BASE_URL}/dataset/stats`)

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.detail || 'Could not load dataset statistics')
  }

  return data
}

// Get CustomDigit dataset statistics
export async function getCustomDigitStats() {
  const response = await fetch(`${API_BASE_URL}/dataset/customdigit/stats`)

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.detail || 'Could not load CustomDigit statistics')
  }

  return data
}


export async function getExperimentResults() {
  const response = await fetch(`${API_BASE_URL}/experiments`)
  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.detail || 'Could not load experiment results')
  }

  return data
}

// Get main dataset records
export async function getDatasetRecords() {
  const response = await fetch(`${API_BASE_URL}/dataset/records`)
  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.detail || 'Could not load dataset records')
  }

  return data
}