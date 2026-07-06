import { describe, expect, it } from "vitest";
import {
  canManageWorkspace,
  getRoleCapabilities,
  isAdminRole,
} from "@/lib/auth/permissions";

describe("permissions helpers", () => {
  it("identifies admin-only access", () => {
    expect(isAdminRole("Admin")).toBe(true);
    expect(isAdminRole("Manager")).toBe(false);
  });

  it("returns capabilities for members", () => {
    const capabilities = getRoleCapabilities("Member");

    expect(canManageWorkspace("Member")).toBe(false);
    expect(capabilities[0]).toContain("View assigned work");
  });
});
