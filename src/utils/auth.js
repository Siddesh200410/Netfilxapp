const STORAGE_KEY = 'netflix_registered_users'

/**
 * Get all registered users from localStorage.
 * @returns {Array<{ name: string, email: string, password: string }>}
 */
export function getRegisteredUsers() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

/**
 * Register a new user (store in localStorage).
 * @param {string} name
 * @param {string} email
 * @param {string} password
 * @returns {boolean} true if registered (email was new)
 */
export function registerUser(name, email, password) {
  const users = getRegisteredUsers()
  if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
    return false
  }
  users.push({ name, email: email.trim(), password })
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users))
  return true
}

/**
 * Validate login against registered users.
 * @param {string} email
 * @param {string} password
 * @returns {{ ok: boolean, user?: { name: string, email: string } }}
 */
export function validateLogin(email, password) {
  const users = getRegisteredUsers()
  const user = users.find(
    (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
  )
  if (!user) return { ok: false }
  return { ok: true, user: { name: user.name, email: user.email } }
}
