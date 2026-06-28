import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/auth/login-form";
import { Card } from "@/components/ui/card";
import { AUTH_COOKIE_NAME, parseSessionCookie } from "@/lib/auth/session";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const cookieStore = await cookies();
  const session = parseSessionCookie(cookieStore.get(AUTH_COOKIE_NAME)?.value);
  const { next } = await searchParams;
  const nextPath = next ?? "/dashboard";

  if (session) {
    redirect(nextPath);
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,#e0f2fe,transparent_35%),linear-gradient(180deg,#f8fafc_0%,#eef2ff_100%)] px-4 py-12">
      <Card className="w-full max-w-md">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sky-700">
          TaskFlow
        </p>
        <h1 className="mt-4 text-3xl font-semibold text-slate-950">
          Sign in to your workspace
        </h1>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          Use your team credentials to access dashboards, activity, and project
          workflows.
        </p>

        <div className="mt-8">
          <LoginForm nextPath={nextPath} />
        </div>
      </Card>
    </main>
  );
}
