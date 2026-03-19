export type UserRole = "client" | "provider";

export const CLIENT_COOKIE_NAME = "craftr_client";
export const PROVIDER_COOKIE_NAME = "craftr_provider";
export const COOKIE_ACTIVE_VALUE = "1";

export function parseRole(value?: string | null): UserRole | null {
  if (value === "client" || value === "provider") return value;
  return null;
}

export function getRoleFromCookieMap(cookieMap: Record<string, string>): UserRole | null {
  if (cookieMap[CLIENT_COOKIE_NAME] === COOKIE_ACTIVE_VALUE) return "client";
  if (cookieMap[PROVIDER_COOKIE_NAME] === COOKIE_ACTIVE_VALUE) return "provider";
  return null;
}

export function getRoleHomePath(role: UserRole): string {
  return role === "provider" ? "/provider" : "/browse";
}
