"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkMath from "remark-math";
import remarkGfm from "remark-gfm";
import rehypeKatex from "rehype-katex";
import { COMMENTS } from "@/lib/site";
import type { CommentItem, CommentSort } from "@/lib/comments-types";

const AUTHOR_STORAGE_KEY = "tt-comment-author";
const LIKED_STORAGE_KEY = "tt-comment-likes";

function localCommentsKey(slug: string) {
  return `tt-comments-${slug}`;
}

function formatRelativeTime(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  const diffSec = Math.floor((Date.now() - date.getTime()) / 1000);
  if (diffSec < 60) return "just now";
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  const diffDays = Math.floor(diffHr / 24);
  if (diffDays < 30) return `${diffDays}d ago`;
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

const EARTHY_AVATAR_TONES: [string, string][] = [
  ["#c76b54", "#9a4530"],
  ["#778e73", "#4f654c"],
  ["#c29258", "#8f6532"],
  ["#8c6f78", "#614750"],
  ["#85745f", "#5b4d3c"],
  ["#6f837b", "#495c54"],
  ["#b8786e", "#874e45"],
];

function Avatar3D({ name }: { name: string }) {
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("") || "?";

  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const [lightTone, darkTone] =
    EARTHY_AVATAR_TONES[Math.abs(hash) % EARTHY_AVATAR_TONES.length];

  return (
    <div
      aria-hidden
      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-sans text-[11px] font-bold text-[#faf7f2] shadow-[inset_0_2px_4px_rgba(255,248,236,0.35),0_4px_10px_-2px_rgba(42,30,20,0.32)]"
      style={{
        background: `radial-gradient(circle at 30% 25%, ${lightTone}, ${darkTone})`,
      }}
    >
      {initials}
    </div>
  );
}

type ComposerProps = {
  placeholder: string;
  submitLabel: string;
  defaultAuthor: string;
  compact?: boolean;
  onCancel?: () => void;
  onSubmit: (author: string, body: string) => Promise<boolean>;
};

function CommentComposer({
  placeholder,
  submitLabel,
  defaultAuthor,
  compact = false,
  onCancel,
  onSubmit,
}: ComposerProps) {
  const [author, setAuthor] = useState(defaultAuthor);
  const [body, setBody] = useState("");
  const [tab, setTab] = useState<"write" | "preview">("write");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!author && defaultAuthor) setAuthor(defaultAuthor);
  }, [defaultAuthor, author]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!author.trim()) {
      setError("Please enter your name.");
      return;
    }
    if (!body.trim()) {
      setError("Please write a thought before posting.");
      return;
    }

    setSubmitting(true);
    try {
      const ok = await onSubmit(author.trim(), body.trim());
      if (ok) {
        setBody("");
        setTab("write");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not post comment.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className={compact ? "py-3" : "pb-8 pt-2"}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <label className="flex-1">
          <span className="sr-only">Your name</span>
          <input
            type="text"
            maxLength={60}
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="Your name or handle"
            className="editorial-input w-full py-2.5 font-sans text-sm text-ink placeholder:text-muted/70"
          />
        </label>

        <div className="flex items-center gap-5 border-b border-line pb-2 font-sans text-xs uppercase tracking-[0.16em]">
          <button
            type="button"
            onClick={() => setTab("write")}
            className={`font-semibold transition-colors ${
              tab === "write" ? "text-accent" : "text-muted hover:text-ink"
            }`}
          >
            Write
          </button>
          <button
            type="button"
            onClick={() => setTab("preview")}
            className={`font-semibold transition-colors ${
              tab === "preview" ? "text-accent" : "text-muted hover:text-ink"
            }`}
          >
            Preview
          </button>
        </div>
      </div>

      <div className="mt-4">
        {tab === "write" ? (
          <textarea
            rows={compact ? 2 : 3}
            maxLength={3000}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder={placeholder}
            className="editorial-input w-full resize-y py-2.5 font-sans text-sm leading-relaxed text-ink placeholder:text-muted/70"
          />
        ) : (
          <div className="min-h-[76px] border-b border-line py-3 text-base">
            {body.trim() ? (
              <div className="prose prose-sm max-w-none">
                <ReactMarkdown remarkPlugins={[remarkMath, remarkGfm]} rehypePlugins={[rehypeKatex]}>
                  {body}
                </ReactMarkdown>
              </div>
            ) : (
              <p className="font-sans text-sm italic text-muted">
                Nothing to preview yet.
              </p>
            )}
          </div>
        )}
      </div>

      {error && (
        <p className="mt-2 font-sans text-xs font-medium text-accent" role="alert">
          {error}
        </p>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <span className="font-sans text-xs text-muted">
          Markdown &amp; LaTeX supported (e.g.{" "}
          <code className="bg-card px-1.5 py-0.5 text-[11px]">$e^{"{i\\pi}"}+1=0$</code>)
        </span>
        <div className="flex items-center gap-4">
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="font-sans text-xs font-medium text-muted transition-colors hover:text-ink"
            >
              Cancel
            </button>
          )}
          <button
            type="submit"
            disabled={submitting}
            className="editorial-pill rounded-full px-5 py-2 font-sans text-xs font-medium disabled:opacity-60"
          >
            {submitting ? "Posting…" : submitLabel}
          </button>
        </div>
      </div>
    </form>
  );
}

function GiscusComments({ slug }: { slug: string }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    function currentTheme() {
      return document.documentElement.classList.contains("dark") ? "dark" : "light";
    }

    container.innerHTML = "";
    const script = document.createElement("script");
    script.src = "https://giscus.app/client.js";
    script.async = true;
    script.crossOrigin = "anonymous";
    script.setAttribute("data-repo", COMMENTS.repo);
    script.setAttribute("data-repo-id", COMMENTS.repoId);
    script.setAttribute("data-category", COMMENTS.category);
    script.setAttribute("data-category-id", COMMENTS.categoryId);
    script.setAttribute("data-mapping", "specific");
    script.setAttribute("data-term", slug);
    script.setAttribute("data-strict", "0");
    script.setAttribute("data-reactions-enabled", "1");
    script.setAttribute("data-emit-metadata", "0");
    script.setAttribute("data-input-position", "top");
    script.setAttribute("data-theme", currentTheme());
    script.setAttribute("data-lang", "en");
    container.appendChild(script);

    const observer = new MutationObserver(() => {
      const iframe = container.querySelector<HTMLIFrameElement>("iframe.giscus-frame");
      iframe?.contentWindow?.postMessage(
        { giscus: { setConfig: { theme: currentTheme() } } },
        "https://giscus.app"
      );
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    return () => observer.disconnect();
  }, [slug]);

  return <div ref={containerRef} className="pt-4" />;
}

export function CommentsSection({ slug }: { slug: string }) {
  const useGiscus = Boolean(COMMENTS.repo && COMMENTS.repoId && COMMENTS.categoryId);

  const [comments, setComments] = useState<CommentItem[]>([]);
  const [loading, setLoading] = useState(!useGiscus);
  const [sort, setSort] = useState<CommentSort>("newest");
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [defaultAuthor, setDefaultAuthor] = useState("");
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});
  const [localOnlyNotice, setLocalOnlyNotice] = useState(false);

  useEffect(() => {
    try {
      setDefaultAuthor(localStorage.getItem(AUTHOR_STORAGE_KEY) ?? "");
      const savedLikes = JSON.parse(localStorage.getItem(LIKED_STORAGE_KEY) ?? "{}");
      if (savedLikes && typeof savedLikes === "object") {
        setLikedIds(savedLikes);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    if (useGiscus) return;
    let active = true;

    async function load() {
      setLoading(true);
      let serverComments: CommentItem[] = [];
      try {
        const res = await fetch(`/api/comments?slug=${encodeURIComponent(slug)}`);
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data.comments)) serverComments = data.comments;
        }
      } catch {
        // Fallback to localStorage only
      }

      let localComments: CommentItem[] = [];
      try {
        const raw = localStorage.getItem(localCommentsKey(slug));
        const parsed = raw ? JSON.parse(raw) : [];
        if (Array.isArray(parsed)) localComments = parsed;
      } catch {
        // ignore
      }

      if (!active) return;

      const seen = new Set(serverComments.map((c) => c.id));
      const merged = [...serverComments];
      for (const item of localComments) {
        if (!seen.has(item.id)) merged.push(item);
      }

      setComments(merged);
      setLoading(false);
    }

    load();
    return () => {
      active = false;
    };
  }, [slug, useGiscus]);

  async function postComment(author: string, body: string, parentId: string | null): Promise<boolean> {
    try {
      localStorage.setItem(AUTHOR_STORAGE_KEY, author);
      setDefaultAuthor(author);
    } catch {
      // ignore
    }

    const res = await fetch("/api/comments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug, parentId, author, body }),
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data?.error || "Could not post comment.");
    }

    const created: CommentItem = data.comment;
    setComments((prev) => [...prev, created]);

    if (!data.persisted) {
      setLocalOnlyNotice(true);
      try {
        const raw = localStorage.getItem(localCommentsKey(slug));
        const prevLocal: CommentItem[] = raw ? JSON.parse(raw) : [];
        localStorage.setItem(localCommentsKey(slug), JSON.stringify([...prevLocal, created]));
      } catch {
        // ignore
      }
    }

    if (parentId) setReplyingTo(null);
    return true;
  }

  async function toggleLike(id: string) {
    const alreadyLiked = Boolean(likedIds[id]);
    const action = alreadyLiked ? "unlike" : "like";

    const nextLiked = { ...likedIds, [id]: !alreadyLiked };
    setLikedIds(nextLiked);
    try {
      localStorage.setItem(LIKED_STORAGE_KEY, JSON.stringify(nextLiked));
    } catch {
      // ignore
    }

    setComments((prev) =>
      prev.map((c) =>
        c.id === id
          ? { ...c, likes: Math.max(0, c.likes + (alreadyLiked ? -1 : 1)) }
          : c
      )
    );

    try {
      await fetch("/api/comments", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, id, action }),
      });
    } catch {
      // Optimistic state stays intact
    }
  }

  const { roots, repliesByParent } = useMemo(() => {
    const replyMap = new Map<string, CommentItem[]>();
    const rootList: CommentItem[] = [];

    for (const comment of comments) {
      if (comment.parentId) {
        const list = replyMap.get(comment.parentId) ?? [];
        list.push(comment);
        replyMap.set(comment.parentId, list);
      } else {
        rootList.push(comment);
      }
    }

    const sortedRoots = [...rootList].sort((a, b) => {
      if (sort === "top") {
        const diff = (b.likes ?? 0) - (a.likes ?? 0);
        if (diff !== 0) return diff;
      }
      if (sort === "oldest") {
        return a.createdAt.localeCompare(b.createdAt);
      }
      return b.createdAt.localeCompare(a.createdAt);
    });

    replyMap.forEach((list, key) => {
      replyMap.set(
        key,
        [...list].sort((a, b) => a.createdAt.localeCompare(b.createdAt))
      );
    });

    return { roots: sortedRoots, repliesByParent: replyMap };
  }, [comments, sort]);

  function renderThread(comment: CommentItem, depth = 0) {
    const replies = repliesByParent.get(comment.id) ?? [];
    const isLiked = Boolean(likedIds[comment.id]);

    return (
      <div
        key={comment.id}
        className={
          depth > 0
            ? "mt-5 border-l border-line pl-5 sm:pl-7"
            : "border-b border-line py-7 last:border-b-0"
        }
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <Avatar3D name={comment.author} />
            <div>
              <p className="font-sans text-sm font-semibold text-ink">{comment.author}</p>
              <time
                dateTime={comment.createdAt}
                title={new Date(comment.createdAt).toLocaleString()}
                className="font-sans text-xs text-muted"
              >
                {formatRelativeTime(comment.createdAt)}
              </time>
            </div>
          </div>

          <div className="flex items-center gap-4 font-sans text-xs">
            <button
              type="button"
              onClick={() => toggleLike(comment.id)}
              aria-pressed={isLiked}
              className={`inline-flex items-center gap-1 transition-colors ${
                isLiked ? "font-semibold text-accent" : "text-muted hover:text-ink"
              }`}
            >
              <span aria-hidden>▲</span>
              <span>{comment.likes}</span>
            </button>

            {depth < 2 && (
              <button
                type="button"
                onClick={() => setReplyingTo(replyingTo === comment.id ? null : comment.id)}
                className="editorial-link text-muted transition-colors hover:text-ink"
              >
                Reply
              </button>
            )}
          </div>
        </div>

        <div className="prose prose-sm sm:prose-base mt-3 max-w-none pl-11 text-ink">
          <ReactMarkdown remarkPlugins={[remarkMath, remarkGfm]} rehypePlugins={[rehypeKatex]}>
            {comment.body}
          </ReactMarkdown>
        </div>

        {replyingTo === comment.id && (
          <div className="mt-4 border-l border-accent/50 pl-5 sm:pl-7">
            <CommentComposer
              compact
              defaultAuthor={defaultAuthor}
              placeholder={`Reply to ${comment.author}…`}
              submitLabel="Post reply ›"
              onCancel={() => setReplyingTo(null)}
              onSubmit={(author, body) => postComment(author, body, comment.id)}
            />
          </div>
        )}

        {replies.length > 0 && (
          <div>
            {replies.map((reply) => renderThread(reply, depth + 1))}
          </div>
        )}
      </div>
    );
  }

  return (
    <section id="comments" className="mt-14 pt-6">
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-4 border-b border-line pb-4">
        <div className="flex items-baseline gap-3">
          <h2 className="text-3xl font-normal tracking-tight sm:text-4xl">
            Threads &amp; Comments
          </h2>
          {!useGiscus && (
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              {String(comments.length).padStart(2, "0")}
            </span>
          )}
        </div>

        {!useGiscus && comments.length > 1 && (
          <div className="flex items-center gap-5 font-sans text-xs uppercase tracking-[0.16em]">
            {(
              [
                ["newest", "Newest"],
                ["top", "Top"],
                ["oldest", "Oldest"],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                onClick={() => setSort(value)}
                className={`font-semibold transition-colors ${
                  sort === value ? "text-accent" : "text-muted hover:text-ink"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </div>

      {useGiscus ? (
        <GiscusComments slug={slug} />
      ) : (
        <div>
          <CommentComposer
            defaultAuthor={defaultAuthor}
            placeholder="Share a proof, counterexample, question, or thread of thought…"
            submitLabel="Post thread ›"
            onSubmit={(author, body) => postComment(author, body, null)}
          />

          {localOnlyNotice && (
            <p className="pb-4 font-sans text-xs text-muted">
              Note: Server storage is read-only here, so your new comment is saved in this browser&apos;s local storage.
            </p>
          )}

          {loading ? (
            <p className="border-t border-line py-8 font-sans text-sm text-muted">
              Loading threads…
            </p>
          ) : roots.length === 0 ? (
            <div className="border-t border-line py-10 text-center">
              <p className="text-xl text-accent" aria-hidden>
                ∅
              </p>
              <p className="mt-2 font-sans text-sm text-muted">
                No threads yet. Start the conversation above.
              </p>
            </div>
          ) : (
            <div className="border-t border-line">
              {roots.map((root) => renderThread(root, 0))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
