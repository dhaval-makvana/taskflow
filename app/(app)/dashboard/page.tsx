import { Card } from "@/components/ui/card";
import { getDashboardSummary } from "@/lib/api/fake-api";

export default async function DashboardPage() {
  const summary = await getDashboardSummary();

  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-3">
        {summary.stats.map((item) => (
          <Card key={item.label}>
            <p className="text-sm text-slate-500">{item.label}</p>
            <p className="mt-3 text-3xl font-semibold text-slate-950">
              {item.value}
            </p>
            <p className="mt-2 text-sm text-slate-600">{item.change}</p>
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
            Live demo data
          </span>
        </div>

        <ul className="mt-6 space-y-4">
          {summary.activity.map((item) => (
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
      </Card>
    </div>
  );
}
