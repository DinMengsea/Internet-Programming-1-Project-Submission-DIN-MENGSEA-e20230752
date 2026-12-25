
const API_BASE_URL = 'http://localhost:3000'

/**
 * GET request
 */
export async function get<T>(endpoint: string): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`)

  if (!response.ok) {
    const errorDetails = await response.text()

    console.error('API GET Error:', {
      url: `${API_BASE_URL}${endpoint}`,
      status: response.status,
      details: errorDetails,
    })

    throw new Error(`Request failed: ${response.status} - ${errorDetails}`)
  }

  return response.json() as Promise<T>
}

/**
 * POST request
 */
export async function post<T>(
  endpoint: string,
  data: unknown,
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    const errorDetails = await response.text()

    console.error('API POST Error:', {
      url: `${API_BASE_URL}${endpoint}`,
      status: response.status,
      details: errorDetails,
    })

    throw new Error(`Request failed: ${response.status} - ${errorDetails}`)
  }

  return response.json() as Promise<T>
}

/**
 * PUT request
 */
export async function put<T>(
  endpoint: string,
  data: unknown,
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    const errorDetails = await response.text()

    console.error('API PUT Error:', {
      url: `${API_BASE_URL}${endpoint}`,
      status: response.status,
      details: errorDetails,
    })

    throw new Error(`Request failed: ${response.status} - ${errorDetails}`)
  }

  return response.json() as Promise<T>
}

/**
 * PATCH request
 */
export async function patch<T>(
  endpoint: string,
  data: unknown,
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    const errorDetails = await response.text()

    console.error('API PATCH Error:', {
      url: `${API_BASE_URL}${endpoint}`,
      status: response.status,
      details: errorDetails,
    })

    throw new Error(`Request failed: ${response.status} - ${errorDetails}`)
  }

  return response.json() as Promise<T>
}

/**
 * DELETE request
 */
export async function remove(endpoint: string): Promise<void> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    method: 'DELETE',
  })

  if (!response.ok) {
    const errorDetails = await response.text()

    console.error('API DELETE Error:', {
      url: `${API_BASE_URL}${endpoint}`,
      status: response.status,
      details: errorDetails,
    })

    throw new Error(`Request failed: ${response.status} - ${errorDetails}`)
  }
}
