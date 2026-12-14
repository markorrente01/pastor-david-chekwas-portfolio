import type {
  AdminLoginCredentials,
  AdminUser,
} from "../types/auth.types";

const MOCK_SESSION_KEY = "david-chekwas-admin-session";

const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL ?? ""
).replace(/\/+$/, "");

const isMockAuth =
  import.meta.env.VITE_ADMIN_AUTH_MODE === "mock";

const demoEmail =
  import.meta.env.VITE_ADMIN_DEMO_EMAIL ?? "";

const demoPassword =
  import.meta.env.VITE_ADMIN_DEMO_PASSWORD ?? "";

const demoUser: AdminUser = {
  id: "demo-owner",
  email: demoEmail,
  displayName: "David Chekwas",
  role: "owner",
};

type ApiUser = {
  id?: string | number;
  email?: string;
  display_name?: string;
  displayName?: string;
  name?: string;
  role?: string;
};

type ApiResponse = {
  user?: ApiUser;
  detail?: string;
  message?: string;
};

function normalizeUser(payload: unknown): AdminUser {
  const response = payload as ApiResponse;
  const user = response.user ?? (payload as ApiUser);

  if (!user?.email) {
    throw new Error("The authentication server returned an invalid user.");
  }

  return {
    id: String(user.id ?? user.email),
    email: user.email,
    displayName:
      user.display_name ??
      user.displayName ??
      user.name ??
      user.email,
    role: user.role === "owner" ? "owner" : "admin",
  };
}

async function apiRequest(
  endpoint: string,
  options: RequestInit = {},
): Promise<unknown> {
  if (!API_BASE_URL) {
    throw new Error(
      "The API URL is not configured. Set VITE_API_BASE_URL in your environment.",
    );
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    credentials: "include",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  const payload: unknown = await response.json().catch(() => null);

  if (!response.ok) {
    const errorPayload = payload as ApiResponse | null;

    throw new Error(
      errorPayload?.detail ??
      errorPayload?.message ??
      "Authentication failed. Please try again.",
    );
  }

  return payload;
}

export async function loginAdmin(
  credentials: AdminLoginCredentials,
): Promise<AdminUser> {
  if (isMockAuth) {
    if (!demoEmail || !demoPassword) {
      throw new Error(
        "Demo credentials are not configured in your environment.",
      );
    }

    if (
      credentials.email.toLowerCase() !== demoEmail.toLowerCase() ||
      credentials.password !== demoPassword
    ) {
      throw new Error("Invalid email or password.");
    }

    sessionStorage.setItem(MOCK_SESSION_KEY, "authenticated");
    return demoUser;
  }

  const payload = await apiRequest("/auth/admin/login/", {
    method: "POST",
    body: JSON.stringify(credentials),
  });

  return normalizeUser(payload);
}

export async function getCurrentAdmin(): Promise<AdminUser | null> {
  if (isMockAuth) {
    return sessionStorage.getItem(MOCK_SESSION_KEY) === "authenticated"
      ? demoUser
      : null;
  }

  try {
    const payload = await apiRequest("/auth/admin/me/");
    return normalizeUser(payload);
  } catch {
    return null;
  }
}

export async function logoutAdmin(): Promise<void> {
  if (isMockAuth) {
    sessionStorage.removeItem(MOCK_SESSION_KEY);
    return;
  }

  try {
    await apiRequest("/auth/admin/logout/", {
      method: "POST",
    });
  } finally {
    // The server is responsible for invalidating its session.
  }
}
