import { NextResponse } from "next/server";
import { getDashboardSummary } from "@/lib/api/fake-api";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const page = Number(searchParams.get("page") ?? "1");

  const data = await getDashboardSummary(page);

  return NextResponse.json(data);
}
