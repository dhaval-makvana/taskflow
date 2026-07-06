import { canManageWorkspace, getRoleCapabilities } from "@/lib/auth/permissions";
import { Card } from "@/components/ui/card";
import type { AuthSession } from "@/lib/auth/session";

export function PermissionSummary({ role }: { role: AuthSession["role"] }) {
  const capabilities = getRoleCapabilities(role);

  return (
    <Card>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-sky-700">
            Permissions
          </p>
          <h2 className="mt-2 text-xl font-semibold text-slate-950">
            Signed in as {role}
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Access in TaskFlow changes based on workspace role and rollout
            ownership.
          </p>
        </div>
        <div className="rounded-full bg-slate-950 px-4 py-2 text-sm font-medium text-white">
          {canManageWorkspace(role) ? "Can manage workspace" : "Limited access"}
        </div>
      </div>

      <div className="mt-6 grid gap-3 md:grid-cols-3">
        {capabilities.map((capability) => (
          <div
            key={capability}
            className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm text-slate-600"
          >
            {capability}
          </div>
        ))}
      </div>
    </Card>
  );
}
