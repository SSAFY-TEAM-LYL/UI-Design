import axios from 'axios'

export const useMockApi = String(import.meta.env.VITE_USE_SERVICE_API || 'false') !== 'true'
export const apiBaseUrl =
  import.meta.env.VITE_API_BASE_URL || import.meta.env.VITE_SERVICE_API_BASE_URL || 'http://localhost:8080/api'

const api = axios.create({
  baseURL: apiBaseUrl,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const unwrapApiResponse = (response) => {
  const body = response.data
  if (body && Object.prototype.hasOwnProperty.call(body, 'data')) {
    return body.data
  }
  return body
}

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('accessToken')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error),
)

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('accessToken')
      const isAuthRequest = error.config?.url?.startsWith('/auth/')
      const shouldRedirect = !error.config?.skipAuthRedirect && !isAuthRequest

      if (shouldRedirect && window.location.pathname !== '/login') {
        window.location.href = '/login'
      }
    }
    return Promise.reject(error)
  },
)

export default api
