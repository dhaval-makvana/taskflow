import type { AuthSession } from "@/lib/auth/session";

export function isAdminRole(role: AuthSession["role"]) {
  return role === "Admin";
}

export function canManageWorkspace(role: AuthSession["role"]) {
  return role === "Admin" || role === "Manager";
}

export function getRoleCapabilities(role: AuthSession["role"]) {
  if (role === "Admin") {
    return [
      "Manage release approvals",
      "Access workspace settings",
      "Export audit activity",
    ];
  }

  if (role === "Manager") {
    return [
      "Coordinate team rollouts",
      "View delivery dashboards",
      "Comment on incident follow-ups",
    ];
  }

  return [
    "View assigned work",
    "Comment on shared updates",
    "Upload supporting artifacts",
  ];
}
