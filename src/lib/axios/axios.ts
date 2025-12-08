import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "https://api.erp.leezova.com/api/",
  // baseURL: "http://localhost:5000/api/",

  headers: {
    "Content-Type": "application/json",
    // Authorization: `Bearer ${localStorage.getItem("auth-token")}`,
  },
});

if (typeof window !== "undefined") {
  axiosInstance.interceptors.request.use(
    (config) => {
      const token = localStorage.getItem("auth-token");
      if (token) {
        const cleanToken = token.replace(/^"(.+)"$/, "$1");
        config.headers["Authorization"] = `Bearer ${cleanToken}`;
      }
      return config;
    },
    (error) => Promise.reject(error)
  );
}

// Response interceptor
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(error)
);

export default axiosInstance;
