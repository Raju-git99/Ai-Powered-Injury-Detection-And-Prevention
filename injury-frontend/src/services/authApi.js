import axios from "axios";

const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000"
).replace(/\/+$/, "");

const authAPI = axios.create({
  baseURL: API_BASE_URL,
  timeout: 120000,
});

export const registerUser = (data) =>
  authAPI.post("/users/register/", data);

export const loginUser = (data) =>
  authAPI.post("/users/login/", data);

export const logoutUser = () => {
  localStorage.removeItem("access");
  localStorage.removeItem("refresh");
};


export default authAPI;
