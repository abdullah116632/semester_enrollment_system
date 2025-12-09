import axios from 'axios';

const instance = axios.create({
  baseURL: 'https://localhost:7099/api', // or your backend URL
});

// Automatically attach token from localStorage
instance.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default instance;
