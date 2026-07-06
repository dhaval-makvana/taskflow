import { describe, expect, it } from "vitest";
import { getNotificationsPage, markNotificationRead } from "@/lib/api/fake-api";

describe("notifications api", () => {
  it("returns a paginated notification page", async () => {
    const page = await getNotificationsPage(0);

    expect(page.items).toHaveLength(2);
    expect(page.nextCursor).toBe(2);
  });

  it("marks a notification as read", async () => {
    const notification = await markNotificationRead("notification-1");

    expect(notification?.unread).toBe(false);
  });
});
