import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from 'react'
import { api, setAccessToken, setOnAuthFailure } from '@/shared/lib/axios'
import { useNavigate } from '@tanstack/react-router'

interface User {
  id: string
  email: string
  name: string
}

interface AuthContextValue {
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

    api
      .post('/auth/refreshToken')
      .then(({ data }) => {
        setToken(data.accessToken)
        setAccessToken(data.accessToken)
        setUser(data.user)
      })
      .catch(() => {})
      .finally(() => setIsLoading(false))
  }, [])

  async function login(email: string, password: string) {
    const { data } = await api.post('/auth/login', { email, password })
    setToken(data.accessToken)
    setAccessToken(data.accessToken)
    setUser(data.user)
  }

  async function register(email: string, password: string, name: string) {
    const { data } = await api.post('/auth/register', { email, password, name })
    setToken(data.accessToken)
    setAccessToken(data.accessToken)
    setUser(data.user)
  }

  async function logout() {
    await api.post('/auth/logout')
    setToken(null)
    setAccessToken(null)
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
