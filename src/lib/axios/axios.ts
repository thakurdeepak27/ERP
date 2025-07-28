import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: 'http://192.168.1.12:3000/api/',
  headers: {
    'Content-Type': 'application/json',
  }
});

if (typeof window !== 'undefined') {
  axiosInstance.interceptors.request.use(
    (config) => {
      const token = localStorage.getItem('auth-token');
      if (token) {
        const cleanToken = token.replace(/^"(.+)"$/, '$1');
        config.headers['Authorization'] = `Bearer ${cleanToken}`;
      }
      return config;
    },
    (error) => Promise.reject(error)
  );
}

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(error)
);

export default axiosInstance;