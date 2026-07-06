import { cookies } from "next/headers";
import { DashboardOverview } from "@/components/dashboard/dashboard-overview";
import { PermissionSummary } from "@/components/permissions/permission-summary";
import { AUTH_COOKIE_NAME, parseSessionCookie } from "@/lib/auth/session";

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const session = parseSessionCookie(cookieStore.get(AUTH_COOKIE_NAME)?.value);

  return (
    <div className="space-y-6">
      {session ? <PermissionSummary role={session.role} /> : null}
      <DashboardOverview />
    </div>
  );
}
