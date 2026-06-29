"use client";

import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type DashboardResponse = {
  stats: Array<{
    label: string;
    value: string;
    change: string;
  }>;
  widgets: Array<{
    id: string;
    label: string;
    value: string;
    tone: "sky" | "amber" | "emerald";
  }>;
  activity: Array<{
    id: string;
    title: string;
    meta: string;
    time: string;
  }>;
  nextPage: number | null;
};

const toneStyles = {
  sky: "bg-sky-50 text-sky-700",
  amber: "bg-amber-50 text-amber-700",
  emerald: "bg-emerald-50 text-emerald-700",
};

export function DashboardOverview() {
  const [page, setPage] = useState(1);
  const dashboardQuery = useQuery({
    queryKey: ["dashboard-overview", page],
    queryFn: async () => {
      const response = await fetch(`/api/dashboard?page=${page}`);

      if (!response.ok) {
        throw new Error("Unable to load dashboard summary");
      }

      return (await response.json()) as DashboardResponse;
    },
    placeholderData: (previousData) => previousData,
  });

  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-3">
        {dashboardQuery.data?.stats.map((item) => (
          <Card key={item.label}>
            <p className="text-sm text-slate-500">{item.label}</p>
            <p className="mt-3 text-3xl font-semibold text-slate-950">
              {item.value}
            </p>
            <p className="mt-2 text-sm text-slate-600">{item.change}</p>
          </Card>
        ))}
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        {dashboardQuery.data?.widgets.map((widget) => (
          <Card key={widget.id}>
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-medium text-slate-500">{widget.label}</p>
              <span
                className={`rounded-full px-2.5 py-1 text-xs font-semibold ${toneStyles[widget.tone]}`}
              >
                Live
              </span>
            </div>
            <p className="mt-5 text-2xl font-semibold text-slate-950">
              {widget.value}
            </p>
          </Card>
        ))}
      </section>

      <Card>
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-slate-950">
              Team activity
            </h2>
            <p className="text-sm text-slate-500">
              Recent updates across engineering and support.
            </p>
          </div>
          <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-medium text-sky-700">
            {dashboardQuery.isFetching ? "Updating..." : "Live demo data"}
          </span>
        </div>

        <ul className="mt-6 space-y-4">
          {dashboardQuery.data?.activity.map((item) => (
            <li
              key={item.id}
              className="flex items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3"
            >
              <div>
                <p className="font-medium text-slate-900">{item.title}</p>
                <p className="mt-1 text-sm text-slate-500">{item.meta}</p>
              </div>
              <span className="shrink-0 text-xs font-medium uppercase tracking-wide text-slate-400">
                {item.time}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex items-center justify-between gap-3">
          <p className="text-sm text-slate-500">Page {page}</p>
          <div className="flex gap-3">
            <Button
              type="button"
              className="bg-white text-slate-900 ring-1 ring-slate-200 hover:bg-slate-50"
              disabled={page === 1}
              onClick={() => setPage((current) => current - 1)}
            >
              Previous
            </Button>
            <Button
              type="button"
              disabled={!dashboardQuery.data?.nextPage}
              onClick={() => setPage((current) => current + 1)}
            >
              Next page
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
