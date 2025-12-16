// chatsApi.js (UPDATED with Interceptor)

import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

// 1. Create a dedicated API instance
const authAxios = axios.create({
  baseURL: API_BASE_URL,
});

// 2. Add the Request Interceptor
// This runs before every request made by authAxios
authAxios.interceptors.request.use(
  (config) => {
    // Dynamically retrieve the token from localStorage
    const token = localStorage.getItem("token"); 

    if (token) {
      // Inject the Authorization header
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);


// 3. Export the methods using the new authAxios instance
export const chatsApi = {
  createChat: async (title) => {
    const res = await authAxios.post(`/api/chats`, { title });
    // The server returns { chatId, title, createdAt }
    return res.data; 
  },
  listChats: async () => {
    const res = await authAxios.get(`/api/chats`);
    // The server returns an array of chat objects
    return res.data; 
  },
};