import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ;

export const authApi = {
  register: async (username, email, password) => {        
    const res = await axios.post(`${API_BASE_URL}/api/auth/register`, {
      username,
      email,
      password,
    });
    return res.data; // { id, username, email }
  },

  login: async (email, password) => {
    const res = await axios.post(`${API_BASE_URL}/api/auth/login`, {
      email,
      password,
    });
    // expected: { token, user }
    return res.data;
  },
};
