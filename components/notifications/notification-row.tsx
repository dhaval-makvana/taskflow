"use client";

import { memo } from "react";
import { Button } from "@/components/ui/button";

type Notification = {
  id: string;
  title: string;
  body: string;
  unread: boolean;
  createdAt: string;
};

export const NotificationRow = memo(function NotificationRow({
  item,
  onMarkRead,
}: {
  item: Notification;
  onMarkRead: (id: string) => void;
}) {
  return (
    <div
      className={`rounded-2xl border px-4 py-4 ${
        item.unread ? "border-sky-200 bg-sky-50/70" : "border-slate-200 bg-slate-50"
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-medium text-slate-950">{item.title}</p>
          <p className="mt-2 text-sm leading-6 text-slate-600">{item.body}</p>
          <p className="mt-3 text-xs font-medium uppercase tracking-wide text-slate-400">
            {item.createdAt}
          </p>
        </div>

        <Button
          type="button"
          className="bg-white text-slate-900 ring-1 ring-slate-200 hover:bg-slate-50"
          onClick={() => onMarkRead(item.id)}
        >
          {item.unread ? "Mark read" : "Viewed"}
        </Button>
      </div>
    </div>
  );
});
