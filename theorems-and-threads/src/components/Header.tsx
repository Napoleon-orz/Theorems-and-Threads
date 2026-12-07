"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE } from "@/lib/site";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isAbout = pathname === "/about";

  return (
    <header className="sticky top-0 z-40 w-full bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link href="/" className="group flex items-baseline gap-1.5 text-xl font-medium tracking-tight">
          <span>{SITE.name}</span>
          <sup className="font-sans text-[10px] font-semibold uppercase tracking-widest text-accent">
            ∑
          </sup>
        </Link>

        <nav className="flex items-center gap-6 font-sans text-xs font-medium tracking-wide sm:gap-8 sm:text-[13px]">
          <Link
            href="/"
            className={`editorial-link py-1 transition-colors ${
              isHome ? "text-ink" : "text-muted hover:text-ink"
            }`}
          >
            Home
          </Link>
          <Link
            href="/#articles"
            className="editorial-link py-1 text-muted transition-colors hover:text-ink"
          >
            Articles
          </Link>
          <Link
            href="/about"
            className={`editorial-link py-1 transition-colors ${
              isAbout ? "text-ink" : "text-muted hover:text-ink"
            }`}
          >
            About
          </Link>
          <a
            href="#footer"
            className="editorial-link hidden py-1 text-muted transition-colors hover:text-ink sm:inline-block"
          >
            Contact
          </a>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
