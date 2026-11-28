const configured = import.meta.env.VITE_API_URL
const fallback = import.meta.env.DEV ? 'http://localhost:5000/api' : ''
const normalized = configured ? configured.trim().replace(/\/+$/, '') : fallback
const API_BASE = normalized ? `${normalized.replace(/\/api$/, '')}/api` : ''

export async function apiRequest(path, options = {}) {
  if (!API_BASE) throw new Error('VITE_API_URL is not configured for this build')

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  })

  if (!response.ok) {
    let detail = `Request failed (${response.status})`
    try {
      const body = await response.json()
      if (body?.error) detail = body.error
    } catch {
      detail = `Request failed (${response.status})`
    }
    throw new Error(detail)
  }

  return response.json()
}
