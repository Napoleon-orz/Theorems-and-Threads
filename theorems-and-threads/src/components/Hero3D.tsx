"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import type { PostMeta } from "@/lib/posts";

type Vec3 = [number, number, number];

const PHI = (1 + Math.sqrt(5)) / 2;

function normalize([x, y, z]: Vec3): Vec3 {
  const len = Math.hypot(x, y, z) || 1;
  return [x / len, y / len, z / len];
}

const ICO_VERTS: Vec3[] = (
  [
    [-1, PHI, 0],
    [1, PHI, 0],
    [-1, -PHI, 0],
    [1, -PHI, 0],
    [0, -1, PHI],
    [0, 1, PHI],
    [0, -1, -PHI],
    [0, 1, -PHI],
    [PHI, 0, -1],
    [PHI, 0, 1],
    [-PHI, 0, -1],
    [-PHI, 0, 1],
  ] as Vec3[]
).map(normalize);

const ICO_EDGES: [number, number][] = [];
for (let i = 0; i < ICO_VERTS.length; i++) {
  for (let j = i + 1; j < ICO_VERTS.length; j++) {
    const d = Math.hypot(
      ICO_VERTS[i][0] - ICO_VERTS[j][0],
      ICO_VERTS[i][1] - ICO_VERTS[j][1],
      ICO_VERTS[i][2] - ICO_VERTS[j][2]
    );
    if (d < 1.15) ICO_EDGES.push([i, j]);
  }
}

const OCT_VERTS: Vec3[] = [
  [0.52, 0, 0],
  [-0.52, 0, 0],
  [0, 0.52, 0],
  [0, -0.52, 0],
  [0, 0, 0.52],
  [0, 0, -0.52],
];

const OCT_EDGES: [number, number][] = [
  [0, 2], [0, 3], [0, 4], [0, 5],
  [1, 2], [1, 3], [1, 4], [1, 5],
  [2, 4], [4, 3], [3, 5], [5, 2],
];

function rotatePoint([x, y, z]: Vec3, rx: number, ry: number, rz: number): Vec3 {
  const cx = Math.cos(rx), sx = Math.sin(rx);
  const y1 = y * cx - z * sx;
  const z1 = y * sx + z * cx;

  const cy = Math.cos(ry), sy = Math.sin(ry);
  const x2 = x * cy + z1 * sy;
  const z2 = -x * sy + z1 * cy;

  const cz = Math.cos(rz), sz = Math.sin(rz);
  const x3 = x2 * cz - y1 * sz;
  const y3 = x2 * sz + y1 * cz;
  return [x3, y3, z2];
}

/**
 * Borderless floating 3D polyhedral constellations that react gently
 * to pointer movement and scroll depth.
 */
export function Hero3DCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let pointerX = 0;
    let pointerY = 0;
    let targetX = 0;
    let targetY = 0;
    let scrollFactor = 0;
    let animId = 0;
    let angle = 0.4;

    function getThemeColors() {
      const style = getComputedStyle(document.documentElement);
      const isDark = document.documentElement.classList.contains("dark");
      return {
        accent: style.getPropertyValue("--accent").trim() || (isDark ? "#cfa36e" : "#b3523b"),
        sage: style.getPropertyValue("--sage").trim() || (isDark ? "#8b9d88" : "#5a7158"),
        isDark,
      };
    }

    let colors = getThemeColors();
    const observer = new MutationObserver(() => {
      colors = getThemeColors();
      if (reducedMotion) draw();
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    function resize() {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function onPointerMove(e: PointerEvent) {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      targetX = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      targetY = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
    }

    function onPointerLeave() {
      targetX = 0;
      targetY = 0;
    }

    function onScroll() {
      scrollFactor = Math.min(2, window.scrollY / 400);
    }

    function draw() {
      if (!canvas || !ctx) return;
      const w = canvas.getBoundingClientRect().width;
      const h = canvas.getBoundingClientRect().height;
      ctx.clearRect(0, 0, w, h);

      pointerX += (targetX - pointerX) * 0.06;
      pointerY += (targetY - pointerY) * 0.06;

      const radius = Math.min(w, h) * 0.34;
      const fov = 3.2;

      const clusters =
        w >= 768
          ? [
              { cx: w * 0.11, cy: h * 0.5, scale: radius * 0.88, phase: 0.2 },
              { cx: w * 0.89, cy: h * 0.44, scale: radius * 0.78, phase: 1.9 },
            ]
          : [{ cx: w * 0.82, cy: h * 0.24, scale: radius * 0.75, phase: 0.4 }];

      for (const cluster of clusters) {
        const rx = angle * 0.5 + pointerY * 0.45 + scrollFactor * 0.6 + cluster.phase;
        const ry = angle * 0.75 + pointerX * 0.6 + scrollFactor * 0.4 + cluster.phase;
        const rz = angle * 0.22;

        const project = (v: Vec3) => {
          const [x, y, z] = rotatePoint(v, rx, ry, rz);
          const scale = fov / (fov - z);
          return {
            x: cluster.cx + x * cluster.scale * scale,
            y: cluster.cy + y * cluster.scale * scale,
            z,
          };
        };

        const icoProj = ICO_VERTS.map(project);
        const octProj = OCT_VERTS.map((v) => {
          const [x, y, z] = rotatePoint(v, -rx * 1.15, -ry * 0.85, rz);
          const scale = fov / (fov - z);
          return {
            x: cluster.cx + x * cluster.scale * scale,
            y: cluster.cy + y * cluster.scale * scale,
            z,
          };
        });

        const sortedEdges = ICO_EDGES.map(([a, b]) => ({
          a: icoProj[a],
          b: icoProj[b],
          depth: (icoProj[a].z + icoProj[b].z) * 0.5,
        })).sort((e1, e2) => e1.depth - e2.depth);

        for (const edge of sortedEdges) {
          const alpha = 0.07 + ((edge.depth + 1) * 0.5) * 0.22;
          ctx.beginPath();
          ctx.moveTo(edge.a.x, edge.a.y);
          ctx.lineTo(edge.b.x, edge.b.y);
          ctx.strokeStyle = colors.accent;
          ctx.globalAlpha = Math.max(0.04, Math.min(0.32, alpha));
          ctx.lineWidth = edge.depth > 0 ? 1.25 : 0.75;
          ctx.stroke();
        }

        for (const [ia, ib] of OCT_EDGES) {
          const a = octProj[ia];
          const b = octProj[ib];
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = colors.sage;
          ctx.globalAlpha = colors.isDark ? 0.24 : 0.2;
          ctx.lineWidth = 0.95;
          ctx.stroke();
        }

        for (const pt of icoProj) {
          const r = 1.4 + ((pt.z + 1) * 0.5) * 1.8;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, r, 0, Math.PI * 2);
          ctx.fillStyle = colors.accent;
          ctx.globalAlpha = 0.14 + ((pt.z + 1) * 0.5) * 0.34;
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
    }

    function tick() {
      angle += 0.004;
      draw();
      animId = requestAnimationFrame(tick);
    }

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });
    const parent = canvas.parentElement;
    parent?.addEventListener("pointermove", onPointerMove);
    parent?.addEventListener("pointerleave", onPointerLeave);

    if (reducedMotion) {
      draw();
    } else {
      animId = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      parent?.removeEventListener("pointermove", onPointerMove);
      parent?.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}

/**
 * Unboxed Euler identity floating in 3D perspective space.
 */
export function HeroTheoremFloat({ html }: { html: string }) {
  const ref = useRef<HTMLDivElement>(null);

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType === "touch") return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const py = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    el.style.setProperty("--rx", `${(-py * 10).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${(px * 12).toFixed(2)}deg`);
    el.style.setProperty("--tz", "12px");
  }

  function onPointerLeave() {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--tz", "0px");
  }

  return (
    <div
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="float-3d mx-auto mt-10 inline-block cursor-default px-6 py-2 text-center"
    >
      <div
        className="text-xl text-accent sm:text-2xl [&_.katex-display]:my-0 [&_.katex-display]:py-1"
        aria-hidden
        dangerouslySetInnerHTML={{ __html: html }}
      />
      <p className="mt-1 font-sans text-[10px] font-medium uppercase tracking-[0.24em] text-muted">
        Euler&apos;s Identity
      </p>
    </div>
  );
}

type ShowcaseItem = {
  slug: string;
  index: string;
  category: string;
  title: string;
  excerpt: string;
  formula?: string;
};

/**
 * Editorial terracotta-framed horizontal showcase band inspired by magazine spreads:
 * supports touch swipe on mobile, click-drag & arrow controls on desktop,
 * and gentle scroll-linked horizontal gliding.
 */
export function EditorialShowcaseStrip({ posts }: { posts: PostMeta[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const dragState = useRef({
    active: false,
    startX: 0,
    startScrollLeft: 0,
    moved: false,
    manualPauseUntil: 0,
  });

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    function onScroll() {
      const track = trackRef.current;
      if (!track) return;
      if (dragState.current.active || Date.now() < dragState.current.manualPauseUntil) {
        return;
      }
      const maxScroll = track.scrollWidth - track.clientWidth;
      if (maxScroll <= 0) return;

      const rect = track.getBoundingClientRect();
      const viewportH = window.innerHeight || 800;
      const progress = (viewportH - rect.top) / (viewportH + rect.height);
      const clamped = Math.max(0, Math.min(1, progress));
      track.scrollLeft = clamped * maxScroll * 0.65;
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function slideBy(direction: -1 | 1) {
    const track = trackRef.current;
    if (!track) return;
    dragState.current.manualPauseUntil = Date.now() + 4000;
    const step = Math.max(260, track.clientWidth * 0.65);
    track.scrollBy({ left: direction * step, behavior: "smooth" });
  }

  function onPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType === "touch") {
      dragState.current.manualPauseUntil = Date.now() + 4000;
      return;
    }
    const track = trackRef.current;
    if (!track) return;
    dragState.current = {
      active: true,
      startX: e.clientX,
      startScrollLeft: track.scrollLeft,
      moved: false,
      manualPauseUntil: Date.now() + 4000,
    };
  }

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!dragState.current.active) return;
    const track = trackRef.current;
    if (!track) return;
    const dx = e.clientX - dragState.current.startX;
    if (Math.abs(dx) > 6) dragState.current.moved = true;
    track.scrollLeft = dragState.current.startScrollLeft - dx;
  }

  function onPointerUpOrLeave() {
    dragState.current.active = false;
  }

  function onCardClick(e: React.MouseEvent) {
    if (dragState.current.moved) {
      e.preventDefault();
      dragState.current.moved = false;
    }
  }

  const items: ShowcaseItem[] = [
    ...posts.map((post, idx) => ({
      slug: post.slug,
      index: String(idx + 1).padStart(2, "0"),
      category: post.category,
      title: post.title,
      excerpt: post.summary,
    })),
    {
      slug: posts[0]?.slug ?? "",
      index: "∑",
      category: "Inquiry",
      title: "Questions Without Answers",
      excerpt: "Where formal proofs meet open philosophical curiosity.",
      formula: "e^{i\\pi} + 1 = 0",
    },
    {
      slug: posts[1]?.slug ?? posts[0]?.slug ?? "",
      index: "τ",
      category: "Spacetime",
      title: "Proper Time & Closed Loops",
      excerpt: "Exploring time dilation, world lines, and allegory.",
      formula: "P_t \\neq X_t",
    },
    {
      slug: posts[0]?.slug ?? "",
      index: "∞",
      category: "Notebook",
      title: "Between Rigor & Wonder",
      excerpt: "Testing ideas informally where unfinished questions are welcome.",
      formula: "\\text{Inquiry}",
    },
    {
      slug: posts[1]?.slug ?? posts[0]?.slug ?? "",
      index: "∎",
      category: "Threads",
      title: "Open Reader Discussions",
      excerpt: "Share counterexamples, proofs, and LaTeX reflections below each essay.",
      formula: "Q.E.D.",
    },
  ];

  if (posts.length === 0) return null;

  return (
    <div className="perspective-stage bg-accent py-5 sm:py-6">
      <div
        ref={trackRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUpOrLeave}
        onPointerLeave={onPointerUpOrLeave}
        onTouchStart={() => {
          dragState.current.manualPauseUntil = Date.now() + 4000;
        }}
        className="showcase-strip no-scrollbar flex cursor-grab touch-pan-x snap-x snap-mandatory gap-3 overflow-x-auto px-4 active:cursor-grabbing sm:gap-4 sm:px-6"
      >
        {items.map((item, i) => (
          <Link
            key={`${item.index}-${i}`}
            href={item.slug ? `/articles/${item.slug}` : "/about"}
            onClick={onCardClick}
            draggable={false}
            className="showcase-slice group flex w-[76vw] shrink-0 snap-start select-none flex-col justify-between bg-paper p-5 text-ink sm:w-[300px] sm:p-6 lg:w-[330px]"
          >
            <div>
              <div className="flex items-center justify-between font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
                <span>{item.category}</span>
                <span className="text-accent">{item.index}</span>
              </div>
              <h3 className="mt-5 font-serif text-xl font-medium italic leading-snug transition-colors group-hover:text-accent sm:text-2xl">
                {item.title}
              </h3>
              <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">
                {item.excerpt}
              </p>
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-line pt-3 font-sans text-[11px] font-medium text-muted group-hover:text-ink">
              <span>{item.formula ? "Read theory" : "Open essay"}</span>
              <span className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden>
                ›
              </span>
            </div>
          </Link>
        ))}
      </div>

      <div className="mx-auto mt-3 flex max-w-6xl items-center justify-between px-4 font-sans text-[11px] uppercase tracking-[0.18em] text-paper/90 sm:px-6">
        <span>Swipe or drag to explore</span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => slideBy(-1)}
            aria-label="Slide essays left"
            className="flex h-7 w-7 items-center justify-center rounded-full border border-paper/35 text-sm transition-colors hover:bg-paper hover:text-ink"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={() => slideBy(1)}
            aria-label="Slide essays right"
            className="flex h-7 w-7 items-center justify-center rounded-full border border-paper/35 text-sm transition-colors hover:bg-paper hover:text-ink"
          >
            ›
          </button>
        </div>
      </div>
    </div>
  );
}
