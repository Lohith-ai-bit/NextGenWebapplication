import axios from 'axios';

const API = axios.create({ baseURL: '/api', timeout: 10000 });

API.interceptors.request.use(cfg => {
  const token = localStorage.getItem('da_token');
  if (token) cfg.headers.Authorization = `Bearer ${token}`;
  return cfg;
});

API.interceptors.response.use(
  r => r,
  err => {
    if (err.response?.status === 401) {
      localStorage.removeItem('da_token');
      localStorage.removeItem('da_user');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

export default API;
