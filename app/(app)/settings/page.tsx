import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Card } from "@/components/ui/card";
import { isAdminRole } from "@/lib/auth/permissions";
import { AUTH_COOKIE_NAME, parseSessionCookie } from "@/lib/auth/session";

export default async function SettingsPage() {
  const cookieStore = await cookies();
  const session = parseSessionCookie(cookieStore.get(AUTH_COOKIE_NAME)?.value);

  if (!session || !isAdminRole(session.role)) {
    redirect("/dashboard");
  }

  return (
    <Card>
      <p className="text-sm font-medium uppercase tracking-[0.24em] text-sky-700">
        Settings
      </p>
      <h1 className="mt-2 text-3xl font-semibold text-slate-950">
        Workspace controls
      </h1>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500">
        This area is currently limited to admins while we finalize role-based
        workflows for release approvals, retention controls, and audit exports.
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <p className="font-medium text-slate-950">Release approvals</p>
          <p className="mt-2 text-sm text-slate-500">
            Require Admin sign-off before customer-visible rollouts.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <p className="font-medium text-slate-950">Audit access</p>
          <p className="mt-2 text-sm text-slate-500">
            Limit exports to approved workspace operators.
          </p>
        </div>
      </div>
    </Card>
  );
}
