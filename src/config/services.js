import axios from "axios";

const axiosApi = axios.create({
  baseURL: "http://localhost:3001", // Change to your API base URL
});

// Add a request interceptor to attach token
axiosApi.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Add a response interceptor to catch 401 errors
axiosApi.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Token invalid or expired
      localStorage.removeItem("token");
      window.location.href = "/signin"; // Redirect to sign-in
    }
    return Promise.reject(error);
  }
);

export default axiosApi;
