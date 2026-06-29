import { Card } from "@/components/ui/card";

export default function DashboardLoading() {
  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <Card key={index} className="animate-pulse">
            <div className="h-4 w-24 rounded bg-slate-200" />
            <div className="mt-4 h-9 w-20 rounded bg-slate-200" />
            <div className="mt-3 h-4 w-32 rounded bg-slate-200" />
          </Card>
        ))}
      </section>

      <Card className="animate-pulse">
        <div className="h-6 w-40 rounded bg-slate-200" />
        <div className="mt-6 space-y-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="rounded-2xl border border-slate-200 px-4 py-4"
            >
              <div className="h-4 w-2/3 rounded bg-slate-200" />
              <div className="mt-3 h-4 w-1/2 rounded bg-slate-100" />
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
