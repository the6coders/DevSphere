/**
 * Configured Axios instance.
 *
 * All API calls use this instance — do NOT import raw axios in service files.
 *
 * To switch from mock to a real backend:
 *   1. Set VITE_API_BASE_URL in your .env file
 *   2. Remove the mock imports from src/api/*.js and replace with:
 *      const response = await api.get(ENDPOINTS.POSTS.LIST);
 *      return response;
 */
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? "/api",
  timeout: 10_000,
  headers: {
    "Content-Type": "application/json",
  },
});

// ── Request interceptor: attach JWT Bearer token ────────────────────────────
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ── Response interceptor: unwrap data + normalise errors ───────────────────
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const status  = error.response?.status;
    const message = error.response?.data?.message ?? error.message ?? "Network error";

    // Auto-clear token on 401
    if (status === 401) {
      localStorage.removeItem("token");
    }

    const normalised   = new Error(message);
    normalised.status  = status;
    normalised.data    = error.response?.data ?? null;
    return Promise.reject(normalised);
  }
);

export default api;
