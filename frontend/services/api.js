import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

// 🔴 Replace with your computer's local IP address
const BASE_URL = "http://10.147.248.8:5000/api";

const api = axios.create({
  baseURL: BASE_URL,
});

// Attach token to every request automatically
api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;