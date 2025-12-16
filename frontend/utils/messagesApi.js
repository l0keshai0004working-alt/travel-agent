// messagesApi.js (UPDATED with Interceptor)

import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

// 1. Create a dedicated API instance
const authAxios = axios.create({
  baseURL: API_BASE_URL,
});

// 2. Add the Request Interceptor
authAxios.interceptors.request.use(
  (config) => {
    // Dynamically retrieve the token from localStorage
    const token = localStorage.getItem("token"); 
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);


// 3. Export the methods using the new authAxios instance
export const messagesApi = {
  // Fetch all messages in a chat
  getMessages: async (chatId) => {
    const res = await authAxios.get(`/api/messages/${chatId}`);
    return res.data; // Array of messages
  },

  // Save a new message (user or bot)
  saveMessage: async (chatId, sender, text) => {
    const res = await authAxios.post(`/api/messages`, {
      chatId, sender, text
    });
    return res.data; // The saved message doc
  }
};