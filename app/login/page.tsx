import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,#e0f2fe,transparent_35%),linear-gradient(180deg,#f8fafc_0%,#eef2ff_100%)] px-4 py-12">
      <Card className="w-full max-w-md">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sky-700">
          TaskFlow
        </p>
        <h1 className="mt-4 text-3xl font-semibold text-slate-950">
          Work moves fast here
        </h1>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          The authenticated login experience is landing next. For now, this
          route anchors the auth flow and design system.
        </p>

        <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-4 py-5 text-sm text-slate-600">
          Demo workspace shell and fake API are ready for feature work.
        </div>

        <div className="mt-8">
          <Button asChild href="/dashboard" className="w-full">
            Preview dashboard shell
          </Button>
        </div>
      </Card>
    </main>
  );
}
