import { createContext, useEffect, useMemo, useState } from "react";
import { getProfileApi, loginApi, registerApi, updateProfileApi } from "../api/authApi";

export const AuthContext = createContext(null);
const safeParse = (value, fallback = null) => {
  try {
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem("user");
    return safeParse(raw, null);
  });
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [adminView, setAdminView] = useState(() => localStorage.getItem("adminView") !== "false");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (token) localStorage.setItem("token", token);
    else localStorage.removeItem("token");
  }, [token]);

  useEffect(() => {
    if (user) localStorage.setItem("user", JSON.stringify(user));
    else localStorage.removeItem("user");
  }, [user]);

  useEffect(() => {
    if (user?.role === "admin") localStorage.setItem("adminView", String(adminView));
    else localStorage.removeItem("adminView");
  }, [adminView, user]);

  const register = async (payload) => {
    setLoading(true);
    try {
      const { data } = await registerApi(payload);
      setToken(data.token);
      setUser(data.user);
      setAdminView(data.user?.role === "admin");
      return data;
    } finally {
      setLoading(false);
    }
  };

  const login = async (payload) => {
    setLoading(true);
    try {
      const { data } = await loginApi(payload);
      setToken(data.token);
      setUser(data.user);
      setAdminView(data.user?.role === "admin");
      return data;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    setAdminView(true);
  };

  const refreshProfile = async () => {
    if (!token) return;
    const { data } = await getProfileApi();
    setUser(data);
  };

  const updateProfile = async (payload) => {
    const { data } = await updateProfileApi(payload);
    setUser(data.user);
    return data;
  };

  const value = useMemo(
    () => ({
      user,
      token,
      loading,
      isAuthenticated: Boolean(token && user),
      isAdmin: user?.role === "admin",
      isAdminView: user?.role === "admin" && adminView,
      register,
      login,
      logout,
      refreshProfile,
      updateProfile,
      toggleAdminView: () => setAdminView((prev) => !prev)
    }),
    [user, token, loading, adminView]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
