export const AUTH_COOKIE_NAME = "taskflow_session";

export type AuthSession = {
  userId: string;
  name: string;
  email: string;
  role: "Admin" | "Manager" | "Member";
  workspace: string;
};

export function parseSessionCookie(value?: string): AuthSession | null {
  if (!value) {
    return null;
  }

  try {
    return JSON.parse(value) as AuthSession;
  } catch {
    return null;
  }
}
