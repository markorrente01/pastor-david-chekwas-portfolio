import { createContext } from "react";
import type {
  AdminLoginCredentials,
  AdminUser,
  AdminAuthStatus,
} from "../types/auth.types";

export interface AdminAuthContextValue {
  user: AdminUser | null;
  status: AdminAuthStatus;
  login: (credentials: AdminLoginCredentials) => Promise<void>;
  logout: () => Promise<void>;
}

export const AdminAuthContext =
  createContext<AdminAuthContextValue | null>(null);
