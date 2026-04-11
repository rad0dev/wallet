import axios from 'axios'

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
})

let accessToken: string | null = null
let refreshPromise: Promise<string> | null = null
let onAuthFailure: (() => void) | null = null

export function setAccessToken(token: string | null) {
  accessToken = token
}

export function setOnAuthFailure(callback: () => void) {
  onAuthFailure = callback
}

function refreshAccessToken() {
  refreshPromise ??= axios
    .post(
      `${import.meta.env.VITE_API_URL}/auth/refreshToken`,
      {},
      { withCredentials: true }
    )
    .then(({ data }) => data.accessToken)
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
        const token = await refreshAccessToken()
        setAccessToken(token)
        originalRequest.headers.Authorization = `Bearer ${token}`
        return api(originalRequest)
      } catch {
        setAccessToken(null)
        onAuthFailure?.()
      }
    }

    return Promise.reject(error)
  }
)
