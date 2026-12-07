import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkMath from "remark-math";
import remarkGfm from "remark-gfm";
import rehypeKatex from "rehype-katex";
import { formatDate, getAllPosts, getPost } from "@/lib/posts";
import { ReadingProgress } from "@/components/ReadingProgress";
import { CommentsSection } from "@/components/CommentsSection";

type Props = { params: { slug: string } };

// Tell Next.js which article pages exist so it can build them ahead of time.
export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const post = getPost(params.slug);
  if (!post) return {};
  return { title: post.title, description: post.summary };
}

export default function ArticlePage({ params }: Props) {
  const post = getPost(params.slug);
  if (!post) notFound();

  return (
    <>
      <ReadingProgress />

      <article className="mx-auto max-w-3xl px-6 pb-16 pt-10 sm:pt-14">
        <div className="flex flex-wrap items-center justify-between gap-4 font-sans text-xs">
          <Link
            href="/"
            className="editorial-link inline-flex items-center gap-1.5 text-muted transition-colors hover:text-ink"
          >
            <span aria-hidden>←</span>
            <span>All articles</span>
          </Link>

          <a
            href="#comments"
            className="editorial-link inline-flex items-center gap-1.5 text-accent transition-colors hover:text-ink"
          >
            <span>Jump to threads</span>
            <span aria-hidden>↓</span>
          </a>
        </div>

        <header className="mb-12 mt-10 border-b border-line pb-10">
          <div className="flex flex-wrap items-center gap-3 font-sans text-xs uppercase tracking-[0.18em]">
            <span className="font-semibold text-sage">{post.category}</span>
            <span className="text-muted">·</span>
            <span className="text-muted">{formatDate(post.date)}</span>
            <span className="text-muted">·</span>
            <span className="text-muted">{post.readMinutes} min read</span>
          </div>

          <h1 className="mt-5 text-4xl font-normal leading-[1.1] tracking-tight sm:text-6xl">
            {post.title}
          </h1>
          {post.summary && (
            <p className="mt-5 text-xl italic leading-relaxed text-muted">
              {post.summary}
            </p>
          )}
        </header>

        <div className="prose prose-lg max-w-none">
          <ReactMarkdown remarkPlugins={[remarkMath, remarkGfm]} rehypePlugins={[rehypeKatex]}>
            {post.content}
          </ReactMarkdown>
        </div>

        {/* Q.E.D. - the traditional end-of-proof mark */}
        <div className="mt-14 flex items-center justify-end gap-3 border-t border-line pt-6" aria-hidden>
          <span className="font-sans text-[11px] uppercase tracking-[0.24em] text-muted">
            Q.E.D.
          </span>
          <span className="text-xl text-accent">∎</span>
        </div>

        <CommentsSection slug={post.slug} />
      </article>
    </>
  );
}
