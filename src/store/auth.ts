import { useState, useEffect, useCallback } from 'react'

export interface User {
  username: string
  email: string
  joined: string
  plan: string
  avatar: string
}

const AUTH_KEY = 'gacho_user'
const AUTH_EVENT = 'gacho_auth_change'

function readUser(): User | null {
  try { return JSON.parse(localStorage.getItem(AUTH_KEY) || 'null') }
  catch { return null }
}

export function loginUser(username: string, _password: string): User {
  // Demo: accept any credentials
  const user: User = {
    username,
    email: `${username.toLowerCase()}@gacho.gg`,
    joined: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
    plan: 'Free',
    avatar: username.slice(0, 2).toUpperCase(),
  }
  localStorage.setItem(AUTH_KEY, JSON.stringify(user))
  window.dispatchEvent(new Event(AUTH_EVENT))
  return user
}

export function logoutUser() {
  localStorage.removeItem(AUTH_KEY)
  window.dispatchEvent(new Event(AUTH_EVENT))
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(readUser)

  const refresh = useCallback(() => setUser(readUser()), [])

  useEffect(() => {
    window.addEventListener(AUTH_EVENT, refresh)
    return () => window.removeEventListener(AUTH_EVENT, refresh)
  }, [refresh])

  return { user, isLoggedIn: !!user }
}
