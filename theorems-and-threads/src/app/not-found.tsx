import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-24 text-center">
      <p className="text-7xl text-accent">∄</p>
      <h1 className="mt-6 text-4xl font-normal italic tracking-tight sm:text-5xl">
        This page does not exist.
      </h1>
      <p className="mt-4 text-lg text-muted">
        There is no such page; the proof is left to the reader.
      </p>
      <Link
        href="/"
        className="editorial-pill mt-9 inline-flex items-center gap-2 rounded-full px-6 py-3 font-sans text-sm font-medium"
      >
        <span>← Back to the articles</span>
      </Link>
    </div>
  );
}
