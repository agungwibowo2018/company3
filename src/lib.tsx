import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  BadgeCheck,
  HardHat,
  HeartHandshake,
  Leaf,
  MapPin,
  ShieldCheck,
  Users,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Reveal-on-scroll                                                    */
/* ------------------------------------------------------------------ */
export function useReveal(dep: unknown = "init") {
  useEffect(() => {
    const nodes = Array.from(
      document.querySelectorAll<HTMLElement>(".reveal:not(.is-in)"),
    );
    if (typeof IntersectionObserver === "undefined") {
      nodes.forEach((n) => n.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.06 },
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, [dep]);
}

/* ------------------------------------------------------------------ */
/* Active section tracking                                             */
/* ------------------------------------------------------------------ */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const els = ids
      .map((id) => document.getElementById(id))
      .filter((e): e is HTMLElement => Boolean(e));
    if (!els.length || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.2, 0.6] },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [ids.join("|")]);
  return active;
}

/* ------------------------------------------------------------------ */
/* Image with graceful fallback to the locally generated plate         */
/* ------------------------------------------------------------------ */
export function SmartImage({
  src,
  fallback,
  alt,
  className,
  eager = false,
}: {
  src: string;
  fallback: string;
  alt: string;
  className?: string;
  eager?: boolean;
}) {
  const [current, setCurrent] = useState(src);
  return (
    <img
      src={current}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      draggable={false}
      onError={() => setCurrent((c) => (c === src ? fallback : c))}
      className={className}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Identity mark — stacked strata monogram (hand-drawn SVG)            */
/* ------------------------------------------------------------------ */
export function LogoMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      role="img"
      aria-label="Sorong Coal Enterprise"
      className={className}
    >
      <defs>
        <linearGradient id="sce-seam" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#68dba9" />
          <stop offset="100%" stopColor="#24a375" />
        </linearGradient>
      </defs>
      <rect
        x="1.25"
        y="1.25"
        width="37.5"
        height="37.5"
        rx="6"
        fill="#00301f"
        stroke="#68dba9"
        strokeOpacity="0.45"
        strokeWidth="1.5"
      />
      {/* upper overburden */}
      <path
        d="M8 13.5 C13 9.5, 18 15, 23 11.5 C27 8.8, 30 11, 32 10 L32 16.5 C27 18.5, 22 15, 17 17.5 C13 19.4, 10 18, 8 19 Z"
        fill="#bcc7de"
        fillOpacity="0.55"
      />
      {/* coal seam */}
      <path
        d="M8 21.5 C13 19.6, 18 23.4, 23 21 C27 19.1, 30 21.2, 32 20.4 L32 25.6 C28 27.4, 23 24.6, 18 26.8 C14 28.6, 10 27, 8 27.8 Z"
        fill="url(#sce-seam)"
      />
      {/* base strata */}
      <path
        d="M8 30 C13 28.6, 18 31.6, 23 29.8 C27 28.4, 30 30, 32 29.4 L32 32.4 L8 32.4 Z"
        fill="#d3e4fe"
        fillOpacity="0.35"
      />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Icon registry for content keys                                      */
/* ------------------------------------------------------------------ */
export const ICONS = {
  pin: MapPin,
  shield: ShieldCheck,
  badge: BadgeCheck,
  users: Users,
  hardhat: HardHat,
  leaf: Leaf,
  hands: HeartHandshake,
} as const;

export type IconKey = keyof typeof ICONS;

/* ------------------------------------------------------------------ */
/* Count-up readout for the hero spec strip                            */
/* ------------------------------------------------------------------ */
export function CountUp({
  value,
  decimals = 0,
  duration = 1400,
}: {
  value: number;
  decimals?: number;
  duration?: number;
}) {
  const [n, setN] = useState(0);
  const raf = useRef(0);

  useEffect(() => {
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setN(value);
      return;
    }
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(value * eased);
      if (p < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [value, duration]);

  const formatted = n.toLocaleString("de-DE", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  return <span className="tnum">{formatted}</span>;
}

/* ------------------------------------------------------------------ */
/* Small shared pieces                                                 */
/* ------------------------------------------------------------------ */
export function Eyebrow({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`mono-label inline-flex w-max items-center gap-2 rounded border border-outline-variant/40 bg-primary-container px-3 py-1.5 text-primary ${className}`}
    >
      {children}
    </span>
  );
}
