"use client";

import { SITE } from "@/lib/site";

export function Footer() {
  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <footer id="footer" className="mx-auto w-full max-w-6xl px-6 pb-12 pt-6 font-sans text-xs text-muted">
      <div className="flex flex-col gap-5 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-baseline gap-3">
          <span className="font-serif text-base font-medium text-ink">{SITE.name}</span>
          <span>
            © {new Date().getFullYear()} {SITE.author}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {SITE.email && (
            <a href={`mailto:${SITE.email}`} className="editorial-link transition-colors hover:text-ink">
              {SITE.email}
            </a>
          )}
          {SITE.phone && (
            <a href={`tel:${SITE.phone}`} className="editorial-link transition-colors hover:text-ink">
              {SITE.phoneDisplay}
            </a>
          )}
          <a href="/feed.xml" className="editorial-link transition-colors hover:text-ink">
            RSS
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="editorial-link text-ink transition-colors hover:text-accent"
          >
            Top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
