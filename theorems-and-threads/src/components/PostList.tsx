"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { PostMeta } from "@/lib/posts";

function formatDate(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function PostList({
  posts,
  commentCounts = {},
}: {
  posts: PostMeta[];
  commentCounts?: Record<string, number>;
}) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = useMemo(() => {
    const unique = Array.from(new Set(posts.map((p) => p.category)));
    return unique.length > 1 ? ["All", ...unique] : [];
  }, [posts]);

  const filtered = useMemo(() => {
    if (selectedCategory === "All") return posts;
    return posts.filter((p) => p.category === selectedCategory);
  }, [posts, selectedCategory]);

  if (posts.length === 0) {
    return (
      <p className="border-t border-line py-10 text-lg text-muted">
        No articles yet. The first one is coming soon.
      </p>
    );
  }

  return (
    <div>
      {categories.length > 0 && (
        <div className="mb-8 flex flex-wrap items-center gap-6 border-b border-line pb-4 font-sans text-xs uppercase tracking-[0.16em]">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`relative pb-1 font-semibold transition-colors ${
                  active ? "text-accent" : "text-muted hover:text-ink"
                }`}
              >
                {cat}
                {active && (
                  <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-accent" />
                )}
              </button>
            );
          })}
        </div>
      )}

      <ul className="divide-y divide-line border-t border-line">
        {filtered.map((post, idx) => {
          const count = commentCounts[post.slug] ?? 0;
          const indexLabel = String(idx + 1).padStart(2, "0");

          return (
            <li key={post.slug}>
              <Link
                href={`/articles/${post.slug}`}
                className="editorial-row group grid gap-4 py-9 sm:grid-cols-12 sm:items-baseline sm:gap-8"
              >
                <div className="flex items-baseline justify-between sm:col-span-3 sm:block">
                  <span className="font-sans text-xs font-semibold tracking-[0.2em] text-accent">
                    {indexLabel} · {post.category.toUpperCase()}
                  </span>
                  <p className="mt-1 font-sans text-xs text-muted">
                    {formatDate(post.date)}
                  </p>
                </div>

                <div className="sm:col-span-7">
                  <h3 className="text-2xl font-medium leading-snug tracking-tight transition-colors group-hover:text-accent sm:text-3xl">
                    {post.title}
                  </h3>
                  {post.summary && (
                    <p className="mt-2.5 text-base leading-relaxed text-muted sm:text-lg">
                      {post.summary}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between font-sans text-xs text-muted sm:col-span-2 sm:flex-col sm:items-end sm:gap-2">
                  <span>
                    {post.readMinutes} min · {count} {count === 1 ? "thread" : "threads"}
                  </span>
                  <span className="font-medium text-ink transition-transform duration-200 group-hover:translate-x-1 group-hover:text-accent">
                    Read ›
                  </span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
