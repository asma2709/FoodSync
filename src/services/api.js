const API_BASE_URL = (import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000').replace(/\/$/, '')
export const TOKEN_STORAGE_KEY = 'foodsync_access_token'

export function getStoredToken() {
  try {
    return localStorage.getItem(TOKEN_STORAGE_KEY) || ''
  } catch {
    return ''
  }
}

export function setStoredToken(token) {
  try {
    if (token) {
      localStorage.setItem(TOKEN_STORAGE_KEY, token)
    } else {
      localStorage.removeItem(TOKEN_STORAGE_KEY)
    }
  } catch {
    // Ignore storage errors
  }
}

async function request(path, { method = 'GET', body, token } = {}) {
  const headers = { 'Content-Type': 'application/json' }
  const authToken = token ?? getStoredToken()
  if (authToken) {
    headers.Authorization = `Bearer ${authToken}`
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  })

  const data = await response.json().catch(() => ({}))
  if (!response.ok) {
    const message =
      typeof data.detail === 'string'
        ? data.detail
        : Array.isArray(data.errors) && data.errors[0]?.msg
          ? data.errors[0].msg
          : `Request failed with status ${response.status}`
    const error = new Error(message)
    error.status = response.status
    throw error
  }
  return data
}

function toQuery(params = {}) {
  const sp = new URLSearchParams()
  Object.entries(params).forEach(([key, val]) => {
    if (val !== undefined && val !== null && val !== '') {
      sp.set(key, String(val))
    }
  })
  const str = sp.toString()
  return str ? `?${str}` : ''
}

export const authApi = {
  login: (email, password) =>
    request('/api/auth/login', { method: 'POST', body: { email, password } }),
  register: (payload) =>
    request('/api/auth/register', { method: 'POST', body: payload }),
  me: () => request('/api/auth/me'),
}

export const vendorsApi = {
  list: (params) => request(`/api/vendors${toQuery(params)}`),
  getMine: () => request('/api/vendors/me'),
  updateMine: (payload) => request('/api/vendors/me', { method: 'PUT', body: payload }),
}

export const foodsApi = {
  browse: (params) => request(`/api/foods${toQuery(params)}`),
  categories: () => request('/api/foods/categories'),
  getVendorMenu: (params) => request(`/api/foods/vendor/me${toQuery(params)}`),
  create: (payload) => request('/api/foods', { method: 'POST', body: payload }),
  update: (id, payload) => request(`/api/foods/${id}`, { method: 'PUT', body: payload }),
  toggleAvailability: (id, payload = {}) =>
    request(`/api/foods/${id}/availability`, { method: 'PATCH', body: payload }),
  remove: (id) => request(`/api/foods/${id}`, { method: 'DELETE' }),
}

export const ordersApi = {
  create: (payload) => request('/api/orders', { method: 'POST', body: payload }),
  getMyOrders: () => request('/api/orders/my'),
  getVendorOrders: (params) => request(`/api/orders/vendor${toQuery(params)}`),
  getById: (id) => request(`/api/orders/${id}`),
  updateStatus: (id, status) =>
    request(`/api/orders/${id}/status`, { method: 'PATCH', body: { status } }),
}

export const aiApi = {
  recommend: (payload) =>
    request('/api/ai/recommendations', { method: 'POST', body: payload }),
}
