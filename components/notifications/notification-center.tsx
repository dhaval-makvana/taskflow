"use client";

import {
  useInfiniteQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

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

  const items = notificationsQuery.data?.pages.flatMap((page) => page.items) ?? [];
  const unreadCount = items.filter((item) => item.unread).length;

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
        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              className={`rounded-2xl border px-4 py-4 ${
                item.unread
                  ? "border-sky-200 bg-sky-50/70"
                  : "border-slate-200 bg-slate-50"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-medium text-slate-950">{item.title}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {item.body}
                  </p>
                  <p className="mt-3 text-xs font-medium uppercase tracking-wide text-slate-400">
                    {item.createdAt}
                  </p>
                </div>

                <Button
                  type="button"
                  className="bg-white text-slate-900 ring-1 ring-slate-200 hover:bg-slate-50"
                  onClick={() => markReadMutation.mutate(item.id)}
                >
                  {item.unread ? "Mark read" : "Viewed"}
                </Button>
              </div>
            </div>
          ))}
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
