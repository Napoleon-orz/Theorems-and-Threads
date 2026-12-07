import { NextRequest, NextResponse } from "next/server";
import {
  addComment,
  getCommentsForSlug,
  isValidSlug,
  toggleCommentLike,
} from "@/lib/comments-store";

export async function GET(request: NextRequest) {
  const slug = request.nextUrl.searchParams.get("slug") ?? "";
  if (!isValidSlug(slug)) {
    return NextResponse.json({ error: "Invalid slug." }, { status: 400 });
  }
  const comments = getCommentsForSlug(slug);
  return NextResponse.json({ comments });
}

export async function POST(request: NextRequest) {
  try {
    const payload = await request.json();
    const slug = typeof payload?.slug === "string" ? payload.slug : "";
    const author = typeof payload?.author === "string" ? payload.author : "";
    const body = typeof payload?.body === "string" ? payload.body : "";
    const parentId = typeof payload?.parentId === "string" ? payload.parentId : null;

    const result = addComment({ slug, parentId, author, body });
    return NextResponse.json(result, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Could not post comment.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const payload = await request.json();
    const slug = typeof payload?.slug === "string" ? payload.slug : "";
    const id = typeof payload?.id === "string" ? payload.id : "";
    const action = payload?.action === "unlike" ? -1 : 1;

    if (!isValidSlug(slug) || !id) {
      return NextResponse.json({ error: "Invalid request." }, { status: 400 });
    }

    const result = toggleCommentLike(slug, id, action);
    return NextResponse.json(result);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Could not update reaction.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
