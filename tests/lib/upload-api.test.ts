import { describe, expect, it } from "vitest";
import { createUploadTicket } from "@/lib/api/fake-api";

describe("createUploadTicket", () => {
  it("returns a fake upload target for a selected file", async () => {
    const ticket = await createUploadTicket("Roadmap Spec.pdf", 1024);

    expect(ticket.id).toContain("roadmap");
    expect(ticket.uploadUrl).toContain("Roadmap%20Spec.pdf");
  });
});
