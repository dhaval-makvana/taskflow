import { describe, expect, it } from "vitest";
import { getDashboardSummary } from "@/lib/api/fake-api";

describe("getDashboardSummary", () => {
  it("returns dashboard widgets and the requested activity page", async () => {
    const pageTwo = await getDashboardSummary(2);

    expect(pageTwo.widgets).toHaveLength(3);
    expect(pageTwo.activity[0]?.id).toBe("activity-4");
    expect(pageTwo.nextPage).toBeNull();
  });
});
