import katex from "katex";
import Link from "next/link";
import { PostList } from "@/components/PostList";
import {
  EditorialShowcaseStrip,
  Hero3DCanvas,
  HeroTheoremFloat,
} from "@/components/Hero3D";
import { getAllPosts } from "@/lib/posts";
import { getCommentCounts } from "@/lib/comments-store";
import { SITE } from "@/lib/site";

export const dynamic = "force-dynamic";

// Euler's identity rendered on the server as an open floating 3D equation.
const euler = katex.renderToString("e^{i\\pi} + 1 = 0", { displayMode: true });

export default function HomePage() {
  const posts = getAllPosts();
  const commentCounts = getCommentCounts();
  const essayCount = String(posts.length).padStart(2, "0");

  return (
    <>
      {/* Open editorial hero with borderless 3D wireframe polyhedra */}
      <section className="relative overflow-hidden pb-20 pt-14 sm:pb-28 sm:pt-24">
        <Hero3DCanvas />

        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-muted">
            Mathematics · Statistics · Open Questions
          </p>

          <h1 className="mt-5 text-5xl font-normal italic leading-[1.06] tracking-tight sm:text-7xl">
            Theorems &amp; Threads
            <span className="not-italic"> — ideas, proofs &amp; </span>
            curiosities
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
            {SITE.tagline}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-6 font-sans text-sm">
            <a
              href="#articles"
              className="editorial-pill inline-flex items-center gap-2 rounded-full px-6 py-3 font-medium"
            >
              <span>Read Essays</span>
              <span aria-hidden>›</span>
            </a>
            <Link
              href="/about"
              className="editorial-link inline-flex items-center gap-1.5 py-1 font-medium text-ink transition-colors hover:text-accent"
            >
              <span>About {SITE.author}</span>
              <span aria-hidden>›</span>
            </Link>
          </div>

          <HeroTheoremFloat html={euler} />
        </div>
      </section>

      {/* Oversized editorial heading + terracotta parallax showcase strip */}
      <section className="mx-auto max-w-6xl px-6">
        <div className="flex items-baseline justify-between pb-4">
          <h2 className="text-4xl font-normal uppercase tracking-tight sm:text-6xl">
            Essays
          </h2>
          <span className="text-4xl font-normal text-ink/85 sm:text-6xl">
            {essayCount}
          </span>
        </div>
      </section>

      <EditorialShowcaseStrip posts={posts} />

      {/* Unboxed editorial article index */}
      <section id="articles" className="mx-auto max-w-6xl px-6 pb-20 pt-20 sm:pt-24">
        <div className="mb-6 flex items-baseline justify-between">
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-muted">
            Archive &amp; Threads
          </h2>
          <span className="font-sans text-xs text-muted">
            Sorted newest first
          </span>
        </div>
        <PostList posts={posts} commentCounts={commentCounts} />
      </section>

      {/* Deep obsidian editorial band */}
      <section className="border-t border-line bg-[#0e0e10] py-20 text-[#f2eee6] dark:bg-[#111113] sm:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-[#cfa36e]">
              Philosophy
            </p>
            <blockquote className="mt-5 text-2xl font-normal italic leading-relaxed sm:text-4xl">
              &ldquo;There&apos;s nothing wrong with asking questions that have answers,
              but there is something fascinating about the far more numerous class of
              questions that don&apos;t have them.&rdquo;
            </blockquote>
            <p className="mt-4 font-sans text-xs uppercase tracking-[0.2em] text-[#8b8882]">
              — {SITE.author}
            </p>
          </div>

          <div className="md:col-span-5 md:pl-8">
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#8b8882]">
              Join the conversation
            </p>
            <p className="mt-3 text-lg leading-relaxed text-[#f2eee6]/85">
              Every essay ends with an open thread for proofs, counterexamples, and
              shared questions—with full LaTeX math support.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-6 border-b border-[#27272a] pb-4 font-sans text-sm">
              {posts[0] && (
                <Link
                  href={`/articles/${posts[0].slug}#comments`}
                  className="font-medium text-[#cfa36e] transition-colors hover:text-[#f2eee6]"
                >
                  Open latest thread ›
                </Link>
              )}
              {SITE.email && (
                <a
                  href={`mailto:${SITE.email}`}
                  className="text-[#8b8882] transition-colors hover:text-[#f2eee6]"
                >
                  Write directly ›
                </a>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
