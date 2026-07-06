import { NextResponse } from "next/server";
import { getNotificationsPage, markNotificationRead } from "@/lib/api/fake-api";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const cursor = Number(searchParams.get("cursor") ?? "0");

  const page = await getNotificationsPage(cursor);

  return NextResponse.json(page);
}

export async function POST(request: Request) {
  const payload = (await request.json()) as { id?: string };

  if (!payload.id) {
    return NextResponse.json({ message: "Notification id is required." }, { status: 400 });
  }

  const updated = await markNotificationRead(payload.id);

  return NextResponse.json({ notification: updated });
}
