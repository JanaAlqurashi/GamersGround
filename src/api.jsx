import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8000", // رابط Laravel
  withCredentials: true, // مهم جدًا لـ Sanctum
});

export async function getCsrfToken() {
  const response = await api.get("http://localhost:8000/sanctum/csrf-cookie");
  return response.data;
}

export async function getUser() {
  const response = await api.get("http://localhost:8000/api/user");
  return response.data;
}

export default api;