export type AdminUser = {
  id: string;
  email: string;
  displayName: string;
  role: "owner" | "admin";
};

export type AdminLoginCredentials = {
  email: string;
  password: string;
};

export type AdminAuthStatus =
  | "loading"
  | "authenticated"
  | "unauthenticated";
