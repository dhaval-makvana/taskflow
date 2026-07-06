"use client";

export type SearchResult = {
  id: string;
  title: string;
  type: "Issue" | "Project" | "Document";
  owner: string;
  status: string;
  updatedAt: string;
};

export function SearchResultsList({
  isFetching,
  items,
}: {
  isFetching: boolean;
  items: SearchResult[];
}) {
  if (!isFetching && !items.length) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-4 py-8 text-center text-sm text-slate-500">
        No matching work items found.
      </div>
    );
  }

  return items.map((item) => (
    <div
      key={item.id}
      className="rounded-2xl border border-slate-200 px-4 py-4 transition hover:border-sky-200 hover:bg-sky-50/40"
    >
      <div className="flex flex-wrap items-center gap-3">
        <p className="font-medium text-slate-950">{item.title}</p>
        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
          {item.type}
        </span>
        <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
          {item.status}
        </span>
      </div>

      <div className="mt-2 flex flex-wrap gap-4 text-sm text-slate-500">
        <span>Owner: {item.owner}</span>
        <span>Updated {item.updatedAt}</span>
      </div>
    </div>
  ));
}
