import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { AUTH_COOKIE_NAME, parseSessionCookie } from "@/lib/auth/session";

export default async function HomePage() {
  const cookieStore = await cookies();
  const session = parseSessionCookie(cookieStore.get(AUTH_COOKIE_NAME)?.value);

  redirect(session ? "/dashboard" : "/login");
}
