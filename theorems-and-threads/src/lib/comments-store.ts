import fs from "fs";
import path from "path";
import crypto from "crypto";
import type { CommentItem } from "./comments-types";

const COMMENTS_DIR = path.join(process.cwd(), "data", "comments");
const SAFE_SLUG_RE = /^[a-zA-Z0-9_-]+$/;

export function isValidSlug(slug: string): boolean {
  return SAFE_SLUG_RE.test(slug) && slug.length <= 120;
}

function getSlugFile(slug: string): string {
  if (!isValidSlug(slug)) {
    throw new Error("Invalid article slug.");
  }
  return path.join(COMMENTS_DIR, `${slug}.json`);
}

export function getCommentsForSlug(slug: string): CommentItem[] {
  if (!isValidSlug(slug)) return [];
  const file = getSlugFile(slug);
  if (!fs.existsSync(file)) return [];
  try {
    const raw = fs.readFileSync(file, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function getCommentCounts(): Record<string, number> {
  const counts: Record<string, number> = {};
  if (!fs.existsSync(COMMENTS_DIR)) return counts;
  try {
    for (const file of fs.readdirSync(COMMENTS_DIR)) {
      if (!file.endsWith(".json")) continue;
      const slug = file.replace(/\.json$/, "");
      if (!isValidSlug(slug)) continue;
      counts[slug] = getCommentsForSlug(slug).length;
    }
  } catch {
    // Ignore read errors when directory isn't accessible
  }
  return counts;
}

function writeCommentsForSlug(slug: string, comments: CommentItem[]): boolean {
  try {
    fs.mkdirSync(COMMENTS_DIR, { recursive: true });
    fs.writeFileSync(getSlugFile(slug), JSON.stringify(comments, null, 2), "utf8");
    return true;
  } catch {
    // Read-only / serverless environments (e.g. Vercel) cannot persist to local disk.
    return false;
  }
}

export function addComment(input: {
  slug: string;
  parentId: string | null;
  author: string;
  body: string;
}): { comment: CommentItem; persisted: boolean } {
  const slug = input.slug.trim();
  const author = input.author.trim().slice(0, 60);
  const body = input.body.trim().slice(0, 3000);
  const parentId = input.parentId ? input.parentId.trim() : null;

  if (!isValidSlug(slug)) {
    throw new Error("Invalid article slug.");
  }
  if (!author) {
    throw new Error("Please enter your name.");
  }
  if (!body) {
    throw new Error("Please write a comment before posting.");
  }

  const existing = getCommentsForSlug(slug);
  if (parentId && !existing.some((c) => c.id === parentId)) {
    // Allow replying to a client-only/local comment without failing hard,
    // or keep parentId as provided.
  }

  const comment: CommentItem = {
    id: crypto.randomUUID(),
    slug,
    parentId,
    author,
    body,
    createdAt: new Date().toISOString(),
    likes: 0,
  };

  const persisted = writeCommentsForSlug(slug, [...existing, comment]);
  return { comment, persisted };
}

export function toggleCommentLike(
  slug: string,
  id: string,
  delta: 1 | -1
): { likes: number | null; persisted: boolean } {
  if (!isValidSlug(slug)) {
    throw new Error("Invalid article slug.");
  }
  const existing = getCommentsForSlug(slug);
  const index = existing.findIndex((c) => c.id === id);
  if (index === -1) {
    return { likes: null, persisted: false };
  }

  const updated = existing.map((c) =>
    c.id === id ? { ...c, likes: Math.max(0, (c.likes ?? 0) + delta) } : c
  );
  const persisted = writeCommentsForSlug(slug, updated);
  return { likes: updated[index].likes, persisted };
}
