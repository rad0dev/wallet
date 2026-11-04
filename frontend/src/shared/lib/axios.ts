import axios, { isAxiosError } from 'axios'

interface RefreshResult {
  accessToken: string
  user: { id: string; email: string; name: string }
}

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
})

let accessToken: string | null = null
let refreshPromise: Promise<RefreshResult> | null = null
let onAuthFailure: (() => void) | null = null

export function getApiErrorMessage(error: unknown) {
  return (
    (isAxiosError<{ error?: string }>(error) && error.response?.data.error) ||
    'Something went wrong'
  )
}

export function setAccessToken(token: string | null) {
  accessToken = token
}

export function setOnAuthFailure(callback: () => void) {
  onAuthFailure = callback
}

export function refreshSession(): Promise<RefreshResult> {
  refreshPromise ??= axios
    .post(
      `${import.meta.env.VITE_API_URL}/auth/refreshToken`,
      {},
      { withCredentials: true }
    )
    .then(({ data }) => {
      setAccessToken(data.accessToken)
      return data
    })
    .finally(() => {
      refreshPromise = null
    })

  return refreshPromise
}

api.interceptors.request.use((config) => {
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true

      try {
        const result = await refreshSession()
        setAccessToken(result.accessToken)
        originalRequest.headers.Authorization = `Bearer ${result.accessToken}`
        return api(originalRequest)
      } catch {
        setAccessToken(null)
        onAuthFailure?.()
      }
    }

    return Promise.reject(error)
  }
)
