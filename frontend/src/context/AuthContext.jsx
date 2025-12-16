// AuthContext.jsx (CLEANED UP)

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import axios from "axios"; // axios is still needed here for import, even if defaults are removed

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setTokenState] = useState(() => localStorage.getItem("token"));
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem("user");
    return raw ? JSON.parse(raw) : null;
  });

  const setToken = (newToken, newUser) => {
    if (newToken) {
      setTokenState(newToken);
      // Removed: axios.defaults.headers.common["Authorization"] = `Bearer ${newToken}`;
      localStorage.setItem("token", newToken);
    } else {
      setTokenState(null);
      // Removed: delete axios.defaults.headers.common["Authorization"];
      localStorage.removeItem("token");
    }

    if (newUser) {
      setUser(newUser);
      localStorage.setItem("user", JSON.stringify(newUser));
      console.log("New user created")
    } else if (!newToken) {
      setUser(null);
      localStorage.removeItem("user");
      console.log("what happned here")
    }
  };

  // Removed the entire useEffect that set global axios defaults
  // The logic is now handled by the interceptor in chatsApi.js/messagesApi.js

  const value = useMemo(
    () => ({
      token,
      user,
      isAuthenticated: !!token,
      login: (newToken, newUser) => setToken(newToken, newUser),
      logout: () => setToken(null, null),
    }),
    [token, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);