import { createContext, useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const username = localStorage.getItem("username");
    if (token && username) setUser({ token, username });
    setLoading(false);
  }, []);

  async function login(username, password) {
    const { data } = await api.post("/login", { username, password });
    localStorage.setItem("token", data.token);
    localStorage.setItem("username", data.username);
    setUser({ token: data.token, username: data.username });
    navigate("/encrypt");
  }

  async function register(username, password) {
    await api.post("/register", { username, password });
    navigate("/login");
  }

  function logout() {
    localStorage.clear();
    setUser(null);
    navigate("/login");
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);