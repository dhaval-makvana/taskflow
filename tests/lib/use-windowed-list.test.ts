import { describe, expect, it } from "vitest";
import { getWindowedListState } from "@/lib/hooks/use-windowed-list";

describe("getWindowedListState", () => {
  it("returns a visible window and spacer sizes", () => {
    const state = getWindowedListState(100, 40, 200, 160, 1);

    expect(state.startIndex).toBe(3);
    expect(state.endIndex).toBe(10);
    expect(state.offsetTop).toBe(120);
  });
});
