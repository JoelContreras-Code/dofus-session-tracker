import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api'
})

export const getSessions = () => api.get('/sessions')
export const createSession = (data) => api.post('/sessions', data)
export const getMetrics = () => api.get('/metrics')
export const createActivity = (data) => api.post('/activities', data)

export default api
