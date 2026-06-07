import { useNavigate } from '@tanstack/react-router'
import {
  createContext,
  type ReactNode,
  useContext,
  useEffect,
  useState,
} from 'react'

import {
  api,
  refreshSession,
  setAccessToken,
  setOnAuthFailure,
} from '@/shared/lib/axios'

interface User {
  id: string
  email: string
  name: string
}

export interface AuthContextValue {
  user: User | null
  accessToken: string | null
  login: (email: string, password: string) => Promise<void>
  register: (email: string, password: string, name: string) => Promise<void>
  logout: () => Promise<void>
  isLoading: boolean
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate()
  const [user, setUser] = useState<User | null>(null)
  const [accessToken, setToken] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    setOnAuthFailure(() => {
      setToken(null)
      setUser(null)
      navigate({ to: '/login' })
    })

    refreshSession()
      .then(({ accessToken, user }) => {
        setAccessToken(accessToken)
        setToken(accessToken)
        setUser(user)
      })
      .catch(() => {})
      .finally(() => setIsLoading(false))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  async function login(email: string, password: string) {
    const { data } = await api.post('/auth/login', { email, password })
    setAccessToken(data.accessToken)
    setToken(data.accessToken)
    setUser(data.user)
  }

  async function register(email: string, password: string, name: string) {
    const { data } = await api.post('/auth/register', { email, password, name })
    setAccessToken(data.accessToken)
    setToken(data.accessToken)
    setUser(data.user)
  }

  async function logout() {
    await api.post('/auth/logout')
    setToken(null)
    setUser(null)
    navigate({ to: '/' })
  }

  return (
    <AuthContext.Provider
      value={{ user, accessToken, login, register, logout, isLoading }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}
