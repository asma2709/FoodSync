const API_BASE_URL = (
  import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000'
).replace(/\/+$/, '')

function extractErrorMessage(data, fallback) {
  if (!data) return fallback
  if (typeof data.detail === 'string') return data.detail
  if (Array.isArray(data.errors) && data.errors.length > 0) {
    return data.errors.map((err) => err.msg || 'Invalid input').join(', ')
  }
  if (Array.isArray(data.detail) && data.detail.length > 0) {
    return data.detail.map((err) => err.msg || 'Invalid input').join(', ')
  }
  return fallback
}

async function parseJsonSafe(response) {
  try {
    return await response.json()
  } catch {
    return null
  }
}

export async function registerUser({
  fullName,
  email,
  phone,
  password,
  accountType,
  vendorName,
  organizationName,
}) {
  const role = accountType === 'org_admin' ? 'organization_admin' : accountType

  const response = await fetch(`${API_BASE_URL}/api/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      full_name: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      password,
      role,
      vendor_name: vendorName || null,
      organization_name: organizationName || null,
    }),
  })

  const data = await parseJsonSafe(response)
  if (!response.ok) {
    throw new Error(extractErrorMessage(data, 'Registration failed. Please check your details.'))
  }
  return data
}

export async function loginUser({ email, password }) {
  const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: email.trim(),
      password,
    }),
  })

  const data = await parseJsonSafe(response)
  if (!response.ok) {
    throw new Error(extractErrorMessage(data, 'Invalid email or password.'))
  }
  return data
}

export async function fetchCurrentUser(token) {
  const response = await fetch(`${API_BASE_URL}/api/auth/me`, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })

  const data = await parseJsonSafe(response)
  if (!response.ok) {
    throw new Error(extractErrorMessage(data, 'Session expired. Please sign in again.'))
  }
  return data
}
