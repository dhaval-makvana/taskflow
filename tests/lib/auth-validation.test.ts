import { describe, expect, it } from "vitest";
import { loginSchema } from "@/lib/validations/auth";

describe("loginSchema", () => {
  it("accepts a valid login payload", () => {
    const parsed = loginSchema.safeParse({
      email: "sarah@taskflow.dev",
      password: "taskflow123",
      rememberMe: true,
    });

    expect(parsed.success).toBe(true);
  });

  it("rejects short passwords", () => {
    const parsed = loginSchema.safeParse({
      email: "sarah@taskflow.dev",
      password: "short",
      rememberMe: false,
    });

    expect(parsed.success).toBe(false);
  });
});
