const API_BASE_URL = "https://to-do-app-production-4c3a.up.railway.app/api";

const STORAGE_KEY = "todo-list-user";

function isBrowser() {
  return typeof window !== "undefined";
}

export function getCurrentUser() {
  if (!isBrowser()) return null;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveUser(user) {
  if (isBrowser()) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  }

  return user;
}

export async function login({ email, password }) {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email,
      password,
    }),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Login failed.");
  }

  const user = {
    ...result.data.user,
    token: result.data.token,
  };

  return saveUser(user);
}

export async function register({ name, email, password }) {
  const response = await fetch(`${API_BASE_URL}/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name,
      email,
      password,
    }),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Registration failed.");
  }

  const user = {
    ...result.data.user,
    token: result.data.token,
  };

  return saveUser(user);
}

export async function logout() {
  if (isBrowser()) {
    window.localStorage.removeItem(STORAGE_KEY);
  }

  return true;
}

export async function requestPasswordReset(email) {
  throw new Error("Password reset is not available yet.");
}
