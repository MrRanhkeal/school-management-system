import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { authAPI } from "../api/index.js";
import config from "../../config.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser]       = useState(null);
  const [token, setToken]     = useState(() => localStorage.getItem(config.auth.tokenKey));
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  // Restore user from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(config.auth.userKey);
    if (stored) {
      try { setUser(JSON.parse(stored)); } catch { /* ignore */ }
    }
    setLoading(false);
  }, []);

  const login = useCallback(async (credentials) => {
    setError(null);
    try {
      const { data } = await authAPI.login(credentials);
      const { token: newToken, user: newUser } = data;
      localStorage.setItem(config.auth.tokenKey, newToken);
      localStorage.setItem(config.auth.userKey, JSON.stringify(newUser));
      setToken(newToken);
      setUser(newUser);
      return { success: true };
    } catch (err) {
      const msg = err.response?.data?.message || "Login failed. Please try again.";
      setError(msg);
      return { success: false, message: msg };
    }
  }, []);

  const register = useCallback(async (userData) => {
    setError(null);
    try {
      const { data } = await authAPI.register(userData);
      const { token: newToken, user: newUser } = data;
      localStorage.setItem(config.auth.tokenKey, newToken);
      localStorage.setItem(config.auth.userKey, JSON.stringify(newUser));
      setToken(newToken);
      setUser(newUser);
      return { success: true };
    } catch (err) {
      const msg = err.response?.data?.message || "Registration failed. Please try again.";
      setError(msg);
      return { success: false, message: msg };
    }
  }, []);

  const logout = useCallback(async () => {
    try { await authAPI.logout(); } catch { /* ignore */ }
    localStorage.removeItem(config.auth.tokenKey);
    localStorage.removeItem(config.auth.userKey);
    setToken(null);
    setUser(null);
  }, []);

  const hasRole = useCallback((role) => user?.role === role, [user]);

  const isAuthenticated = Boolean(token && user);

  return (
    <AuthContext.Provider
      value={{ user, token, loading, error, isAuthenticated, login, register, logout, hasRole, setError }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
}

export default AuthContext;


// import React, {
//   createContext,
//   useContext,
//   useState,
//   useEffect,
//   useCallback,
// } from "react";
// import { authAPI } from "../api/index.js";
// import config from "../../config.js";

// const AuthContext = createContext(null);

// export function AuthProvider({ children }) {
//   const [user, setUser] = useState(null);
//   const [token, setToken] = useState(() =>
//     localStorage.getItem(config.auth.tokenKey)
//   );
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   // ── Restore session ─────────────────────────────
//   useEffect(() => {
//     try {
//       const storedUser = localStorage.getItem(config.auth.userKey);
//       const storedToken = localStorage.getItem(config.auth.tokenKey);

//       if (storedUser && storedToken) {
//         setUser(JSON.parse(storedUser));
//         setToken(storedToken);
//       } else {
//         setUser(null);
//         setToken(null);
//       }
//     } catch (err) {
//       console.warn("Auth restore failed:", err);
//       setUser(null);
//       setToken(null);
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   // ── Login ─────────────────────────────
//   const login = useCallback(async (credentials) => {
//     setError(null);

//     try {
//       const { data } = await authAPI.login(credentials);

//       const { success, token: newToken, user: newUser, message } = data;

//       if (!success) {
//         setError(message || "Login failed.");
//         return { success: false, message };
//       }

//       // Save
//       localStorage.setItem(config.auth.tokenKey, newToken);
//       localStorage.setItem(
//         config.auth.userKey,
//         JSON.stringify(newUser)
//       );

//       setToken(newToken);
//       setUser(newUser);

//       return { success: true, user: newUser };
//     } catch (err) {
//       const msg =
//         err.response?.data?.message ||
//         "Login failed. Please try again.";

//       setError(msg);
//       return { success: false, message: msg };
//     }
//   }, []);

//   // ── Register ─────────────────────────────
//   const register = useCallback(async (userData) => {
//     setError(null);

//     try {
//       const { data } = await authAPI.register(userData);

//       const { success, token: newToken, user: newUser, message } = data;

//       if (!success) {
//         setError(message || "Registration failed please try again.");
//         return { success: false, message };
//       }

//       // Save
//       localStorage.setItem(config.auth.tokenKey, newToken);
//       localStorage.setItem(
//         config.auth.userKey,
//         JSON.stringify(newUser)
//       );

//       setToken(newToken);
//       setUser(newUser);

//       return { success: true, user: newUser };
//     } catch (err) {
//       const msg =
//         err.response?.data?.message ||
//         "Registration failed. Please try again.";

//       setError(msg);
//       return { success: false, message: msg };
//     }
//   }, []);

//   // ── Logout ─────────────────────────────
//   const logout = useCallback(async () => {
//     try {
//       await authAPI.logout?.();
//     } catch {
//       // ignore
//     }

//     localStorage.removeItem(config.auth.tokenKey);
//     localStorage.removeItem(config.auth.userKey);

//     setToken(null);
//     setUser(null);
//     setError(null);
//   }, []);

//   // ── Helpers ─────────────────────────────
//   const hasRole = useCallback(
//     (role) => user?.role === role,
//     [user]
//   );

//   const isAuthenticated = Boolean(token && user);

//   return (
//     <AuthContext.Provider
//       value={{
//         user,
//         token,
//         loading,
//         error,
//         isAuthenticated,
//         login,
//         register,
//         logout,
//         hasRole,
//         setError,
//       }}
//     >
//       {children}
//     </AuthContext.Provider>
//   );
// }

// // ── Hook ─────────────────────────────
// export function useAuth() {
//   const ctx = useContext(AuthContext);
//   if (!ctx) {
//     throw new Error("useAuth must be used within AuthProvider");
//   }
//   return ctx;
// }

// export default AuthContext;