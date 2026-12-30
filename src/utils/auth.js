export const TOKEN_STORAGE_KEY = 'hiretrack_token'
export const USER_STORAGE_KEY = 'hiretrack_user'

export function getStoredToken() {
  try {
    return window.localStorage.getItem(TOKEN_STORAGE_KEY)
  } catch {
    return null
  }
}

export function getStoredUser() {
  try {
    const raw = window.localStorage.getItem(USER_STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    return parsed && typeof parsed === 'object' ? parsed : null
  } catch {
    return null
  }
}

export function saveAuthSession(token, user) {
  try {
    if (token) window.localStorage.setItem(TOKEN_STORAGE_KEY, token)
    if (user) window.localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user))
  } catch {
    // Ignore storage quota or blocked storage errors in demo mode.
  }
}

export function clearAuthSession() {
  try {
    window.localStorage.removeItem(TOKEN_STORAGE_KEY)
    window.localStorage.removeItem(USER_STORAGE_KEY)
  } catch {
    // Ignore unavailable storage errors.
  }
}

export function hasRole(user, allowedRoles = []) {
  if (!user || !user.role || !Array.isArray(allowedRoles) || allowedRoles.length === 0) {
    return false
  }
  return allowedRoles.includes(user.role)
}
