/** Simulasi autentikasi berbasis localStorage (frontend only) */

export const USERS_KEY = "nexezy-users";
export const USER_KEY = "nexezy-user";

export const DEMO_USER = {
  name: "Demo User",
  email: "demo@nexezy.id",
  password: "demo123",
};

export const ADMIN_USER = {
  name: "Admin Nexezy",
  email: "admin@nexezy.id",
  password: "admin123",
};

export function getUsers() {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(USERS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function registerUser(user) {
  const users = getUsers();
  users.push(user);
  window.localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function getStoredUser() {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function setStoredUser(user) {
  window.localStorage.setItem(USER_KEY, JSON.stringify(user));
  notifyAuthChange();
}

export function clearStoredUser() {
  window.localStorage.removeItem(USER_KEY);
  notifyAuthChange();
}

export function notifyAuthChange() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("nexezy-auth-change"));
  }
}

/** Cek kredensial login: akun admin, akun demo, atau akun terdaftar */
export function authenticate(email, password) {
  const normalized = email.trim().toLowerCase();

  if (
    normalized === ADMIN_USER.email.toLowerCase() &&
    password === ADMIN_USER.password
  ) {
    return {
      name: ADMIN_USER.name,
      email: ADMIN_USER.email,
      role: "admin",
    };
  }

  if (
    normalized === DEMO_USER.email.toLowerCase() &&
    password === DEMO_USER.password
  ) {
    return { name: DEMO_USER.name, email: DEMO_USER.email };
  }

  const user = getUsers().find(
    (u) => u.email.toLowerCase() === normalized && u.password === password
  );
  return user
    ? { name: user.name, email: user.email }
    : null;
}

/** Cek apakah user yang sedang login adalah admin */
export function isAdminUser(user) {
  return (
    !!user &&
    (user.role === "admin" ||
      user.email === ADMIN_USER.email.toLowerCase())
  );
}

export function isEmailRegistered(email) {
  const normalized = email.trim().toLowerCase();
  if (normalized === DEMO_USER.email.toLowerCase()) return true;
  return getUsers().some((u) => u.email.toLowerCase() === normalized);
}
