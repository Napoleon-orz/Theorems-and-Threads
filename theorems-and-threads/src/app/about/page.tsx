import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "About" };

const PILLARS = [
  {
    num: "01",
    title: "Rigorous proofs & lemmas",
    body: "Unexpected discoveries in non-Euclidean geometry, high-dimensional probability, spectral theory, and pure algebra—fully rendered with LaTeX precision.",
  },
  {
    num: "02",
    title: "Stochastic & statistical musings",
    body: "Algorithmic Kolmogorov complexity, Monte Carlo error limits, stochastic resonance, and the fuzzy boundary between determinism and true randomness.",
  },
  {
    num: "03",
    title: "Philosophical inquiries",
    body: "Epistemology, synthetic foundations of logic, structural category theory, and discussions touching on the broader relationships between mathematics and reality.",
  },
  {
    num: "04",
    title: "Tossing around ideas",
    body: "Curiosities, sparks noticed while reading, and informal thinking out loud on topics that deserve further exploration or remain beautiful mysteries.",
  },
];

const STAGES = [
  {
    stage: "Stage A",
    title: "Spark & sketch",
    body: "A tidbit noticed while reading or an odd statistical property.",
  },
  {
    stage: "Stage B",
    title: "Thinking out loud",
    body: "Tossing ideas around, numerical simulation, and informal notes.",
  },
  {
    stage: "Stage C",
    title: "Long-form post or perpetual puzzle",
    body: "Some evolve into longer posts; others remain open questions.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 pb-16 pt-12 sm:pt-16">
      <header className="border-b border-line pb-12">
        <div className="flex items-baseline justify-between">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-accent">
            Author · {SITE.author}
          </p>
          <span className="font-sans text-xs uppercase tracking-[0.2em] text-muted">
            Mathematics &amp; Statistics
          </span>
        </div>

        <h1 className="mt-5 text-5xl font-normal italic leading-[1.08] tracking-tight sm:text-6xl">
          Theorems &amp; Threads
        </h1>
        <p className="mt-5 max-w-2xl text-xl leading-relaxed text-muted">
          An open, think-out-loud blog of ideas, observations, mathematical tidbits, and questions that resist
          simple answers.
        </p>
      </header>

      <div className="prose prose-lg mt-12 max-w-3xl">
        <blockquote>
          <p>
            Hi! I&apos;m {SITE.author}, a mathematics/statistics geek with an interest in uncovering the mysteries
            of the universe—well, at least the ones that can be uncovered with math and science.
          </p>
        </blockquote>

        <p>
          I started this blog to do some thinking out loud about the various ideas, tidbits, and discussions that
          occur to me from time to time, or that I come across in my reading. Sometimes it will be math, sometimes
          it will be something else entirely. Occasionally I&apos;ll start tossing around ideas and realize that I
          need to write a post about it. Other times it will be simple musings about different ideas.
        </p>
        <p>
          I hope to eventually turn this into a collection of interesting posts, observations, and ideas. You might
          stumble across a post that has a particularly interesting mathematical proof, or an observation about
          philosophy, or something else entirely. I&apos;m interested in anything that touches on math, statistics,
          and their relationships to everything else, so expect posts about both more &lsquo;philosophical&rsquo;
          topics, and the more down to earth.
        </p>
        <p>
          This is not meant to be a formal repository for my work or thoughts, but rather a place to do some
          thinking out loud, have ideas, think about them, and then eventually write about them somewhere. Some
          ideas will evolve into longer posts, some will languish, waiting for further development, and others will
          be abandoned as I move on to new interests.
        </p>
        <p>
          If you&apos;re interested, feel free to follow along, read, and comment. If you&apos;re looking for a
          compendium of my works, you may be disappointed, as this is rather a think-out-loud blog. However, I hope
          that you&apos;ll enjoy reading what I write, and if you&apos;re looking for ideas, observations, and
          musings on a large variety of topics, you may find some interesting things here.
        </p>

        <h2>Core philosophy</h2>
        <blockquote>
          <p>
            <strong>
              After all, there&apos;s nothing wrong with asking questions that have answers, but there is something
              fascinating about the far more numerous class of questions that don&apos;t have them.
            </strong>
          </p>
          <p>— {SITE.author}</p>
        </blockquote>
      </div>

      {/* Unboxed numbered editorial anatomy */}
      <section className="mt-16 border-t border-line pt-12">
        <div className="flex items-baseline justify-between">
          <h2 className="text-3xl font-normal tracking-tight sm:text-4xl">
            The anatomy of Theorems &amp; Threads
          </h2>
          <span className="font-sans text-xs uppercase tracking-[0.2em] text-muted">04 Pillars</span>
        </div>

        <ul className="mt-8 divide-y divide-line border-t border-line">
          {PILLARS.map((pillar) => (
            <li
              key={pillar.num}
              className="grid gap-3 py-7 sm:grid-cols-12 sm:items-baseline sm:gap-8"
            >
              <span className="font-sans text-xs font-semibold tracking-[0.2em] text-accent sm:col-span-2">
                {pillar.num}
              </span>
              <h3 className="text-xl font-medium sm:col-span-4">{pillar.title}</h3>
              <p className="text-base leading-relaxed text-muted sm:col-span-6">{pillar.body}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Open 3-column lifecycle */}
      <section className="mt-16 border-t border-line pt-12">
        <h2 className="text-3xl font-normal tracking-tight sm:text-4xl">
          The idea lifecycle
        </h2>
        <div className="mt-8 grid gap-8 sm:grid-cols-3">
          {STAGES.map((item) => (
            <div key={item.stage} className="border-t border-line pt-5">
              <span className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-sage">
                {item.stage}
              </span>
              <h3 className="mt-2.5 text-xl font-medium">{item.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-muted">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="prose prose-lg mt-16 max-w-3xl">
        <h2>Under the hood</h2>
        <p>
          Built with Next.js 14, TypeScript, Tailwind CSS, and KaTeX. All essays are stored locally without
          commercial databases, subscriptions, or tracking scripts.
        </p>
      </div>

      <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8 font-sans text-sm">
        <Link
          href="/"
          className="editorial-pill inline-flex items-center gap-2 rounded-full px-6 py-3 font-medium"
        >
          <span>Explore {SITE.author}&apos;s essays</span>
          <span aria-hidden>›</span>
        </Link>
        <Link href="/" className="editorial-link text-muted transition-colors hover:text-ink">
          Return to homepage
        </Link>
      </div>
    </div>
  );
}
