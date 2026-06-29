import { describe, expect, it } from "vitest";
import { searchWorkspace } from "@/lib/api/fake-api";

describe("searchWorkspace", () => {
  it("returns default results for an empty query", async () => {
    const response = await searchWorkspace("");

    expect(response.items).toHaveLength(3);
  });

  it("filters workspace matches by title and owner", async () => {
    const response = await searchWorkspace("alex");

    expect(response.items).toHaveLength(1);
    expect(response.items[0]?.title).toContain("Search relevance tuning");
  });
});
