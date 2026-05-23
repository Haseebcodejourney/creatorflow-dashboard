import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'
import { loadFromStorage, saveToStorage } from '@/lib/storage'

const AUTH_KEY = 'creatorflow_demo_auth'

interface DemoUser {
  email: string
  name: string
}

interface AuthContextValue {
  isAuthenticated: boolean
  user: DemoUser | null
  login: (email: string, password: string) => { ok: boolean; error?: string }
  logout: () => void
}

const defaultUser: DemoUser = {
  email: 'luna@creatorflow.app',
  name: 'Luna Velvet',
}

const AuthContext = createContext<AuthContextValue | null>(null)

const DEMO_EMAIL = 'demo@creatorflow.app'
const DEMO_PASSWORD = 'demo123'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => loadFromStorage<{ loggedIn: boolean; user: DemoUser } | null>(AUTH_KEY, null)?.loggedIn ?? false
  )
  const [user, setUser] = useState<DemoUser | null>(
    () => loadFromStorage<{ loggedIn: boolean; user: DemoUser } | null>(AUTH_KEY, null)?.user ?? null
  )

  const persist = (loggedIn: boolean, u: DemoUser | null) => {
    saveToStorage(AUTH_KEY, { loggedIn, user: u })
  }

  const login = useCallback((email: string, password: string) => {
    const trimmed = email.trim().toLowerCase()
    if (!trimmed || !password) {
      return { ok: false, error: 'Email and password are required' }
    }
    if (trimmed === DEMO_EMAIL && password === DEMO_PASSWORD) {
      const u = { email: trimmed, name: defaultUser.name }
      setIsAuthenticated(true)
      setUser(u)
      persist(true, u)
      return { ok: true }
    }
    if (password.length >= 4) {
      const u = { email: trimmed, name: defaultUser.name }
      setIsAuthenticated(true)
      setUser(u)
      persist(true, u)
      return { ok: true }
    }
    return { ok: false, error: 'Use demo@creatorflow.app / demo123 for the demo account' }
  }, [])

  const logout = useCallback(() => {
    setIsAuthenticated(false)
    setUser(null)
    persist(false, null)
  }, [])

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

export { DEMO_EMAIL, DEMO_PASSWORD }
