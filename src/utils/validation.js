const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_REGEX = /^[+]?[\d\s()-]{7,18}$/

export function validateEmail(email) {
  if (!email || !email.trim()) return 'Email address is required.'
  if (!EMAIL_REGEX.test(email.trim())) return 'Enter a valid email address.'
  return ''
}

export function validatePassword(password, minLength = 8) {
  if (!password) return 'Password is required.'
  if (password.length < minLength) {
    return `Password must be at least ${minLength} characters.`
  }
  return ''
}

export function validatePhone(phone) {
  if (!phone || !phone.trim()) return 'Phone number is required.'
  if (!PHONE_REGEX.test(phone.trim())) return 'Enter a valid phone number (7–18 digits).'
  return ''
}

export function validateRequired(value, label) {
  if (!value || !String(value).trim()) return `${label} is required.`
  return ''
}
