import axios from 'axios';
import { redirect } from 'react-router-dom';

const apiClient = axios.create({
  baseURL: 'https://exmaple/api/v1/', // ubah dengan base URL API
  timeout: 10000, // (opsional)
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor untuk validasi token (opsional)
apiClient.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
apiClient.interceptors.response.use(
  res => {
    return res;
  },
  err => {
    if (err.response?.status == 401) {
      console.error(err);
      redirect('/login'); //ubah dengan path login
      localStorage.clear();
      return Promise.reject(err);
    }
  }
);

export default apiClient;
