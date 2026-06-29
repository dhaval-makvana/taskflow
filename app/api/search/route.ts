import { NextResponse } from "next/server";
import { searchWorkspace } from "@/lib/api/fake-api";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q") ?? "";

  const results = await searchWorkspace(query);

  return NextResponse.json(results);
}
