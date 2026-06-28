import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { api, ApiError } from "../lib/api";
import type { AdminUser } from "../lib/types";

interface AuthContextValue {
  admin: AdminUser | null;
  // null = still checking the existing session on first load.
  // Distinguishing this from "false" stops ProtectedRoute from flashing
  // a redirect-to-login before the /me check has even come back.
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [admin, setAdmin] = useState<AdminUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const checkSession = useCallback(async () => {
    try {
      const me = await api.get<AdminUser>("/api/admin/auth/me");
      setAdmin(me);
    } catch {
      setAdmin(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    checkSession();
  }, [checkSession]);

  const login = async (email: string, password: string) => {
    const me = await api.post<AdminUser>("/api/admin/auth/login", { email, password });
    setAdmin(me);
  };

  const logout = async () => {
    try {
      await api.post("/api/admin/auth/logout");
    } catch {
      // Even if the request fails, clear local state so the UI doesn't
      // get stuck showing the admin as logged in.
    }
    setAdmin(null);
  };

  return (
    <AuthContext.Provider value={{ admin, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextValue => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
};

// Re-exported so callers can distinguish "wrong password" from
// "server unreachable" without importing from lib/api directly.
export { ApiError };
