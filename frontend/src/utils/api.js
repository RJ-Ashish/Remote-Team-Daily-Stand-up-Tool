import axios from 'axios';

const api = axios.create({
  baseURL: '/api'
});

// Request interceptor
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth
export const authAPI = {
  login: (data) => api.post('/auth/login', data),
  register: (data) => api.post('/auth/register', data),
  me: () => api.get('/auth/me')
};

// Teams
export const teamAPI = {
  create: (data) => api.post('/teams/create', data),
  join: (data) => api.post('/teams/join', data),
  members: () => api.get('/teams/members'),
  leave: () => api.post('/teams/leave')
};

// Updates
export const updateAPI = {
  submit: (data) => api.post('/updates', data),
  myUpdates: () => api.get('/updates/my'),
  todayUpdate: () => api.get('/updates/today'),
  teamFeed: (days = 7) => api.get(`/updates/team?days=${days}`),
  blockers: () => api.get('/updates/blockers'),
  stats: () => api.get('/updates/stats')
};

export default api;
