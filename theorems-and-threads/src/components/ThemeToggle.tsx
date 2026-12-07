"use client";

import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [dark, setDark] = useState<boolean | null>(null);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {}
  }

  return (
    <button
      onClick={toggle}
      aria-label="Switch between light and dark mode"
      title={dark ? "Switch to light mode" : "Switch to dark mode"}
      className="flex h-8 w-8 items-center justify-center text-base text-muted transition-colors hover:text-ink"
    >
      <span
        className="inline-block transition-transform duration-300"
        style={{ transform: dark ? "rotate(180deg)" : "rotate(0deg)" }}
      >
        {dark === null ? "·" : dark ? "☀" : "☾"}
      </span>
    </button>
  );
}
