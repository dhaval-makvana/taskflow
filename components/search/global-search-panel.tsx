"use client";

import dynamic from "next/dynamic";
import { useQuery } from "@tanstack/react-query";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useDeferredValue, useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import type { SearchResult } from "@/components/search/search-results-list";

type SearchResponse = {
  items: SearchResult[];
};

const SearchResultsList = dynamic(
  () =>
    import("@/components/search/search-results-list").then((mod) => mod.SearchResultsList),
  {
    loading: () => (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-4 py-8 text-center text-sm text-slate-500">
        Loading results...
      </div>
    ),
  },
);

export function GlobalSearchPanel({
  initialQuery,
}: {
  initialQuery: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(initialQuery);
  const deferredQuery = useDeferredValue(query);
  const [debouncedQuery, setDebouncedQuery] = useState(initialQuery);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setDebouncedQuery(deferredQuery);
    }, 250);

    return () => window.clearTimeout(timeoutId);
  }, [deferredQuery]);

  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString());

    if (debouncedQuery) {
      params.set("q", debouncedQuery);
    } else {
      params.delete("q");
    }

    router.replace(`${pathname}?${params.toString()}`);
  }, [debouncedQuery, pathname, router, searchParams]);

  const searchQuery = useQuery({
    queryKey: ["workspace-search", debouncedQuery],
    queryFn: async () => {
      const response = await fetch(
        `/api/search?q=${encodeURIComponent(debouncedQuery)}`,
      );

      if (!response.ok) {
        throw new Error("Search request failed");
      }

      return (await response.json()) as SearchResponse;
    },
    placeholderData: (previousData) => previousData,
  });

  return (
    <div className="space-y-6">
      <Card>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-sky-700">
              Search
            </p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-950">
              Find work across the workspace
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
              Search issues, docs, and projects without leaving the dashboard.
            </p>
          </div>

          <div className="w-full lg:max-w-md">
            <Input
              label="Search"
              placeholder="Try migration, billing, or incident"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>
        </div>
      </Card>

      <Card>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-950">Results</h2>
            <p className="text-sm text-slate-500">
              {searchQuery.isFetching
                ? "Refreshing matches..."
                : `${searchQuery.data?.items.length ?? 0} matches`}
            </p>
          </div>
          <div className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
            Cached for 30s
          </div>
        </div>

        <div className="mt-6 space-y-3">
          <SearchResultsList
            isFetching={searchQuery.isFetching}
            items={searchQuery.data?.items ?? []}
          />
        </div>
      </Card>
    </div>
  );
}
