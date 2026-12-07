import axios from 'axios';

const RAW_API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';
const NORMALIZED_BASE_URL = `${RAW_API_URL.replace(/\/+$/, '').replace(/\/api$/, '')}/api`;

// Création d'une instance Axios
const api = axios.create({
  baseURL: NORMALIZED_BASE_URL,
  timeout: 10000, // 10 secondes
});

// Intercepteur pour ajouter le token automatiquement
api.interceptors.request.use(
  (config) => {
    // On récupère le token depuis localStorage
    const token = localStorage.getItem('token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;

