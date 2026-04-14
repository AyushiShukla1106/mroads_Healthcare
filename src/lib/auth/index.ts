export const STATIC_CREDENTIALS = {
  email: "mroads@gmail.com",
  password: "mroadsayushi",
};

export function validateCredentials(email: string, password: string): boolean {
  return (
    email.trim().toLowerCase() === STATIC_CREDENTIALS.email.toLowerCase() &&
    password === STATIC_CREDENTIALS.password
  );
}

export function setAuthCookie(): void {
  if (typeof document !== "undefined") {
    document.cookie = `auth_token=authenticated; path=/; max-age=${60 * 60 * 8}`;
  }
}

export function clearAuthCookie(): void {
  if (typeof document !== "undefined") {
    document.cookie = "auth_token=; path=/; max-age=0";
  }
}

export function isAuthenticated(): boolean {
  if (typeof document !== "undefined") {
    return document.cookie.includes("auth_token=authenticated");
  }
  return false;
}
