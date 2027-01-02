import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";

import apiClient from "../utils/apiClient";

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext(null);

const toSafeUser = (user) => {
  if (!user || typeof user !== "object") return null;
  const { id, name, email, role } = user;
  if (!id || !name || !email || !role) return null;
  return { id, name, email, role };
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Prevents duplicate /auth/me requests under React.StrictMode / concurrent renders.
  const meRequestRef = useRef(null);
  // Invalidates in-flight restore results after a login or logout.
  const sessionEpochRef = useRef(0);

  const refreshUser = useCallback(async () => {
    if (meRequestRef.current) return meRequestRef.current;

    const epoch = sessionEpochRef.current;
    const request = apiClient
      .get("/auth/me")
      .then(({ data }) => {
        if (epoch === sessionEpochRef.current) {
          setUser(toSafeUser(data?.user));
        }
        return toSafeUser(data?.user);
      })
      .catch(() => {
        if (epoch === sessionEpochRef.current) {
          setUser(null);
        }
        return null;
      })
      .finally(() => {
        meRequestRef.current = null;
        if (epoch === sessionEpochRef.current) {
          setLoading(false);
        }
      });

    meRequestRef.current = request;
    return request;
  }, []);

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  const register = useCallback(async ({ name, email, password }) => {
    // Registration never issues a login cookie; do not change auth state here.
    const { data } = await apiClient.post("/auth/register", {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password
    });
    return data;
  }, []);

  const login = useCallback(async ({ email, password }) => {
    const { data } = await apiClient.post("/auth/login", {
      email: email.trim().toLowerCase(),
      password
    });

    const safeUser = toSafeUser(data?.user);
    sessionEpochRef.current += 1;
    setUser(safeUser);
    setLoading(false);
    return { ...data, user: safeUser };
  }, []);

  const googleLogin = useCallback(async (idToken) => {
    const { data } = await apiClient.post("/auth/google", { idToken });

    const safeUser = toSafeUser(data?.user);
    sessionEpochRef.current += 1;
    setUser(safeUser);
    setLoading(false);
    return { ...data, user: safeUser };
  }, []);

  const logout = useCallback(async () => {
    sessionEpochRef.current += 1;
    try {
      await apiClient.post("/auth/logout");
    } catch {
      // Always clear local state even if the server request fails.
    } finally {
      setUser(null);
      setLoading(false);
    }
  }, []);

  const hasRole = useCallback(
    (allowedRoles) => {
      if (!allowedRoles || allowedRoles.length === 0) return Boolean(user);
      const roles = Array.isArray(allowedRoles) ? allowedRoles : [allowedRoles];
      return Boolean(user) && roles.includes(user.role);
    },
    [user]
  );

  const value = {
    user,
    isAuthenticated: Boolean(user),
    loading,
    register,
    login,
    googleLogin,
    logout,
    refreshUser,
    hasRole
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside an AuthProvider");
  }
  return context;
};

export default AuthProvider;
