import axios from "axios";

const API_URL = "http://localhost:7777/api";

const api = axios.create({
  baseURL: API_URL,
});

// Añadir token a las peticiones
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authService = {
  register: (data) => api.post("/auth/register", data),
  login: (email, password) => api.post("/auth/login", { email, password }),
  getMe: () => api.get("/auth/me"),
};

export const productService = {
  getAllProducts: () => api.get("/productos"),
  getProductById: (id) => api.get(`/productos/${id}`),
  getProductsByCategory: (categoria) => api.get(`/productos/categoria/${categoria}`),
  searchProducts: (q) => api.get("/productos/search", { params: { q } }),
  createProduct: (data) => api.post("/productos", data),
  updateProduct: (id, data) => api.put(`/productos/${id}`, data),
  deleteProduct: (id) => api.delete(`/productos/${id}`),
  updateQuantity: (id, cantidad) => api.patch(`/productos/${id}/cantidad`, { cantidad }),
};

export default api;
