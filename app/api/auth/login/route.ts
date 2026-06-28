import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { loginWithPassword } from "@/lib/api/fake-api";
import { AUTH_COOKIE_NAME } from "@/lib/auth/session";
import { loginSchema } from "@/lib/validations/auth";

export async function POST(request: Request) {
  const payload = await request.json();
  const parsedPayload = loginSchema.safeParse(payload);

  if (!parsedPayload.success) {
    return NextResponse.json(
      {
        message: "Please correct the highlighted fields.",
        fieldErrors: parsedPayload.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  try {
    const response = await loginWithPassword(parsedPayload.data);
    const cookieStore = await cookies();

    cookieStore.set(AUTH_COOKIE_NAME, JSON.stringify(response.session), {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: parsedPayload.data.rememberMe ? 60 * 60 * 24 * 30 : undefined,
    });

    return NextResponse.json(response);
  } catch (error) {
    return NextResponse.json(
      {
        message:
          error instanceof Error ? error.message : "Something went wrong.",
      },
      { status: 401 },
    );
  }
}
