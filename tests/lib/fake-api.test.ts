import { describe, expect, it } from "vitest";
import { getDashboardSummary } from "@/lib/api/fake-api";

describe("getDashboardSummary", () => {
  it("returns dashboard stats and activity feed items", async () => {
    const summary = await getDashboardSummary();

    expect(summary.stats).toHaveLength(3);
    expect(summary.activity[0]).toMatchObject({
      id: "activity-1",
      title: expect.stringContaining("Payments API migration"),
    });
  });
});
