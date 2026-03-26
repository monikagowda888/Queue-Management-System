import axios from "axios";

const BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

const api = axios.create({ baseURL: BASE });

// Attach JWT automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ── Auth / Users ──────────────────────────────────────────
export const registerUser  = (data) => api.post("/api/users/register", data);
export const loginUser     = (data) => api.post("/api/users/login", data);
export const getUserProfile = (id)  => api.get(`/api/users/${id}`);

// ── Queues ────────────────────────────────────────────────
export const bookToken        = (data) => api.post("/api/queues/book", data);
export const getUserQueues    = (userId) => api.get(`/api/queues/user/${userId}`);
export const getQueueStatus   = (tokenCode) => api.get(`/api/queues/status/${tokenCode}`);
export const getAllQueues      = (params) => api.get("/api/queues", { params });
export const updateQueueStatus = (id, status) => api.patch(`/api/queues/${id}/status`, { status });
export const cancelToken      = (id) => api.delete(`/api/queues/${id}`);

// ── Slots ─────────────────────────────────────────────────
export const getSlotByQueue = (queueId) => api.get(`/api/slots/queue/${queueId}`);
export const getAllSlots     = (params)  => api.get("/api/slots", { params });

// ── Notifications ─────────────────────────────────────────
export const getUserNotifications = (userId) =>
  api.get(`/api/notifications/user/${userId}`);

export default api;
