import axios from "axios"

/**
 * Base URL for backend API calls.
 * Set the VITE_API_URL variable in the .env file.
 */
export const BASE_URL = import.meta.env.VITE_API_URL

/**
 * Shared axios instance for backend API calls.
 * All requests are sent relative to BASE_URL.
 */
const api = axios.create({
  baseURL: BASE_URL,
})

export { api }
export default api
