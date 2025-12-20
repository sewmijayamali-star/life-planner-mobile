import axios from 'axios';

const API_URL = 'https://backend-1-j72j.onrender.com/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = global.authToken;
  if (token) {
    config.headers.Authorization = 'Bearer ' + token;
  }
  return config;
});

export const authAPI = {
  register: (data: any) => api.post('/auth/register', data),
  login: (data: any) => api.post('/auth/login', data),
  getCurrentUser: () => api.get('/auth/me'),
};

export const todosAPI = {
  getAll: () => api.get('/todos'),
  create: (data: any) => api.post('/todos', data),
  update: (id: string, data: any) => api.put('/todos/' + id, data),
  delete: (id: string) => api.delete('/todos/' + id),
};

export default api;