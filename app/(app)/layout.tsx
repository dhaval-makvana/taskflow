import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { canManageWorkspace } from "@/lib/auth/permissions";
import { AUTH_COOKIE_NAME, parseSessionCookie } from "@/lib/auth/session";

const navItems = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/search", label: "Search" },
  { href: "/comments", label: "Comments" },
  { href: "/uploads", label: "Uploads" },
  { href: "/notifications", label: "Notifications" },
];

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const session = parseSessionCookie(cookieStore.get(AUTH_COOKIE_NAME)?.value);

  if (!session) {
    redirect("/login?next=/dashboard");
  }

  const allowedNavItems = canManageWorkspace(session.role)
    ? [...navItems, { href: "/settings", label: "Settings" }]
    : navItems;

  return (
    <div className="min-h-screen bg-[var(--color-canvas)] text-slate-900">
      <div className="mx-auto flex min-h-screen max-w-7xl">
        <aside className="hidden w-64 shrink-0 border-r border-slate-200 bg-white/70 px-6 py-8 backdrop-blur lg:block">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sky-700">
              TaskFlow
            </p>
            <h1 className="mt-3 text-2xl font-semibold text-slate-950">
              {session.workspace}
            </h1>
          </div>

          <nav aria-label="Primary" className="mt-10 space-y-2">
            {allowedNavItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="flex rounded-xl px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-950"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </aside>

        <div className="flex min-h-screen flex-1 flex-col">
          <header className="border-b border-slate-200 bg-white/80 px-5 py-4 backdrop-blur lg:px-8">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm text-slate-500">Welcome back</p>
                <p className="text-lg font-semibold text-slate-950">
                  {session.name}
                </p>
              </div>
              <div className="rounded-full bg-slate-900 px-3 py-1 text-xs font-medium text-white">
                {session.role}
              </div>
            </div>
          </header>

          <main className="flex-1 px-5 py-6 lg:px-8 lg:py-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
