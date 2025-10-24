import axios from 'axios';
import { toast } from 'react-hot-toast';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://y8a1kr1ku9.execute-api.us-east-1.amazonaws.com/dev';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.message || 'Ocorreu um erro inesperado.';
    const errorCode = error.response?.data?.error_code || 'UNKNOWN_ERROR';

    if (error.response?.status === 401) {

      localStorage.removeItem('token');
      toast.error('Sessão expirada. Por favor, faça login novamente.');
      window.location.href = '/login';
    } else {
      toast.error(`${errorCode}: ${message}`);
    }
    return Promise.reject(error);
  }
);

export default api;
