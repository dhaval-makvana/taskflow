import { NextResponse } from "next/server";
import { createUploadTicket } from "@/lib/api/fake-api";

export async function POST(request: Request) {
  const payload = (await request.json()) as { fileName?: string; size?: number };

  if (!payload.fileName || !payload.size) {
    return NextResponse.json(
      { message: "A file name and size are required." },
      { status: 400 },
    );
  }

  const ticket = await createUploadTicket(payload.fileName, payload.size);

  return NextResponse.json(ticket, { status: 201 });
}
