import axios from "axios";

const API = axios.create({
  baseURL: "https://your-backend-url.onrender.com/api",
});

// Attach token automatically if exists
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});

// Auth endpoints
export const registerUser = (data) => API.post("/auth/register", data);
export const loginUser = (data) => API.post("/auth/login", data);

// Todo endpoints
export const getTodos = () => API.get("/todos");
export const createTodo = (data) => API.post("/todos", data);
export const deleteTodo = (id) => API.delete(`/todos/${id}`);
export const toggleTodo = (id) => API.put(`/todos/${id}`);
