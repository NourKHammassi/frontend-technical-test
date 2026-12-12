import axios from 'axios'

// Single shared instance so the base URL lives in one place.
export const apiClient = axios.create({
  baseURL: 'http://localhost:3005',
  timeout: 10000, // don't hang forever on a dead/slow server
})