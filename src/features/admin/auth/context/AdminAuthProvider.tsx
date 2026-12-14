import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { ReactNode } from "react";

import {
  getCurrentAdmin,
  loginAdmin,
  logoutAdmin,
} from "../api/auth.api";

import type {
  AdminLoginCredentials,
  AdminUser,
  AdminAuthStatus,
} from "../types/auth.types";

import {
  AdminAuthContext,
} from "./AdminAuthContext";

interface AdminAuthProviderProps {
  children: ReactNode;
}

export function AdminAuthProvider({
  children,
}: AdminAuthProviderProps) {
  const [user, setUser] = useState<AdminUser | null>(null);
  const [status, setStatus] = useState<AdminAuthStatus>("loading");

  useEffect(() => {
    let active = true;

    void getCurrentAdmin()
      .then((currentUser) => {
        if (!active) return;

        setUser(currentUser);
        setStatus(
          currentUser ? "authenticated" : "unauthenticated",
        );
      })
      .catch(() => {
        if (!active) return;

        setUser(null);
        setStatus("unauthenticated");
      });

    return () => {
      active = false;
    };
  }, []);

  const login = useCallback(
    async (credentials: AdminLoginCredentials) => {
      const authenticatedUser = await loginAdmin(credentials);

      setUser(authenticatedUser);
      setStatus("authenticated");
    },
    [],
  );

  const logout = useCallback(async () => {
    try {
      await logoutAdmin();
    } finally {
      setUser(null);
      setStatus("unauthenticated");
    }
  }, []);

  const value = useMemo(
    () => ({
      user,
      status,
      login,
      logout,
    }),
    [user, status, login, logout],
  );

  return (
    <AdminAuthContext.Provider value={value}>
      {children}
    </AdminAuthContext.Provider>
  );
}
