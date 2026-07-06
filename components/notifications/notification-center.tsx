"use client";

import {
  useInfiniteQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";
import { NotificationRow } from "@/components/notifications/notification-row";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useWindowedList } from "@/lib/hooks/use-windowed-list";

type Notification = {
  id: string;
  title: string;
  body: string;
  unread: boolean;
  createdAt: string;
};

type NotificationsResponse = {
  items: Notification[];
  nextCursor: number | null;
};

export function NotificationCenter() {
  const queryClient = useQueryClient();
  const [scrollTop, setScrollTop] = useState(0);
  const notificationsQuery = useInfiniteQuery({
    queryKey: ["notifications"],
    initialPageParam: 0,
    queryFn: async ({ pageParam }) => {
      const response = await fetch(`/api/notifications?cursor=${pageParam}`);

      if (!response.ok) {
        throw new Error("Unable to load notifications");
      }

      return (await response.json()) as NotificationsResponse;
    },
    getNextPageParam: (lastPage) => lastPage.nextCursor,
  });

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
    }, 8000);

    return () => window.clearInterval(intervalId);
  }, [queryClient]);

  const markReadMutation = useMutation({
    mutationFn: async (id: string) => {
      const response = await fetch("/api/notifications", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id }),
      });

      if (!response.ok) {
        throw new Error("Unable to update notification");
      }

      return (await response.json()) as { notification: Notification };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
    },
  });

  const items = useMemo(
    () => notificationsQuery.data?.pages.flatMap((page) => page.items) ?? [],
    [notificationsQuery.data],
  );
  const unreadCount = items.filter((item) => item.unread).length;
  const windowed = useWindowedList({
    items,
    itemHeight: 136,
    containerHeight: 420,
    scrollTop,
  });

  return (
    <div className="space-y-6">
      <Card>
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-sky-700">
              Notifications
            </p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-950">
              Stay ahead of team updates
            </h1>
          </div>

          <div className="rounded-full bg-slate-950 px-4 py-2 text-sm font-medium text-white">
            {unreadCount} unread
          </div>
        </div>
      </Card>

      <Card>
        <div
          className="max-h-[420px] space-y-4 overflow-y-auto pr-1"
          onScroll={(event) => setScrollTop(event.currentTarget.scrollTop)}
        >
          <div style={{ height: windowed.offsetTop }} />
          {windowed.visibleItems.map((item) => (
            <NotificationRow
              key={item.id}
              item={item}
              onMarkRead={(id) => markReadMutation.mutate(id)}
            />
          ))}
          <div style={{ height: windowed.offsetBottom }} />
        </div>

        <div className="mt-6 flex justify-center">
          <Button
            type="button"
            disabled={!notificationsQuery.hasNextPage || notificationsQuery.isFetchingNextPage}
            onClick={() => notificationsQuery.fetchNextPage()}
          >
            {notificationsQuery.isFetchingNextPage ? "Loading..." : "Load more"}
          </Button>
        </div>
      </Card>
    </div>
  );
}
