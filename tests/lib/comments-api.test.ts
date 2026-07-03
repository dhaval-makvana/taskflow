import { describe, expect, it } from "vitest";
import { createComment, getComments } from "@/lib/api/fake-api";

describe("comments api", () => {
  it("returns seeded comments", async () => {
    const comments = await getComments();

    expect(comments).toHaveLength(2);
  });

  it("creates a comment payload", async () => {
    const comment = await createComment("Testing optimistic updates");

    expect(comment.body).toBe("Testing optimistic updates");
    expect(comment.author).toBe("Sarah Kim");
  });
});
