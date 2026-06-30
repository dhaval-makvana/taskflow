import { NextResponse } from "next/server";
import { createComment, getComments } from "@/lib/api/fake-api";

export async function GET() {
  const comments = await getComments();

  return NextResponse.json({ comments });
}

export async function POST(request: Request) {
  const payload = (await request.json()) as { body?: string };

  if (!payload.body?.trim()) {
    return NextResponse.json(
      { message: "Comment body is required." },
      { status: 400 },
    );
  }

  const comment = await createComment(payload.body);

  return NextResponse.json({ comment }, { status: 201 });
}
