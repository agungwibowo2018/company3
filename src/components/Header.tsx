import { useState } from "react";
import { Menu, X } from "lucide-react";
import { LogoMark } from "../lib";
import { NAV, type Copy, type Lang } from "../content";

export default function Header({
  t,
  lang,
  setLang,
  active,
  progress,
}: {
  t: Copy;
  lang: Lang;
  setLang: (l: Lang) => void;
  active: string;
  progress: number;
}) {
  const [open, setOpen] = useState(false);

  const label = (k: keyof Copy["nav"]) => String(t.nav[k]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-outline-variant/25 bg-surface/92 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-gutter py-3.5">
        <a
          href="#beranda"
          className="group flex items-center gap-2.5 text-headline-sm font-bold tracking-tight text-on-surface"
        >
          <LogoMark className="h-8 w-8 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5" />
          <span className="leading-none">
            Sorong Coal
            <span className="hidden sm:inline"> Enterprise</span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Utama">
          {NAV.map((item) => {
            const isActive = active === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? "page" : undefined}
                className={`relative py-1 text-body-md font-medium transition-colors duration-200 ${
                  isActive
                    ? "text-tertiary"
                    : "text-on-surface-variant hover:text-on-surface"
                }`}
              >
                {label(item.key)}
                <span
                  className={`absolute -bottom-0.5 left-0 h-0.5 bg-tertiary transition-all duration-300 ${
                    isActive ? "w-full" : "w-0"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setLang(lang === "ID" ? "EN" : "ID")}
            className="mono-label rounded border border-outline-variant/40 bg-surface-container px-2.5 py-1.5 text-on-surface transition-colors hover:border-tertiary/60 hover:text-tertiary"
            aria-label={
              lang === "ID"
                ? `Ganti bahasa, saat ini ${lang}`
                : `Switch language, currently ${lang}`
            }
          >
            {lang}
            <span className="text-outline">/</span>
            <span className="text-on-surface-variant">
              {lang === "ID" ? "EN" : "ID"}
            </span>
          </button>

          <a
            href="#kontak-kami"
            className="hidden items-center justify-center rounded bg-tertiary px-4 py-2.5 text-body-md font-semibold text-on-tertiary transition-colors hover:bg-tertiary-fixed md:inline-flex"
          >
            {t.nav.cta}
          </a>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="rounded border border-outline-variant/40 bg-surface-container p-2 text-on-surface md:hidden"
            aria-expanded={open}
            aria-label={open ? t.nav.close : t.nav.menu}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          className="border-t border-outline-variant/25 bg-surface-container-low px-gutter py-3 md:hidden"
          aria-label="Seluler"
        >
          <ul className="flex flex-col">
            {NAV.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  className={`block border-b border-outline-variant/20 py-3 text-body-lg font-medium ${
                    active === item.id
                      ? "text-tertiary"
                      : "text-on-surface-variant"
                  }`}
                >
                  {label(item.key)}
                </a>
              </li>
            ))}
            <li className="pt-3">
              <a
                href="#kontak-kami"
                onClick={() => setOpen(false)}
                className="block rounded bg-tertiary px-4 py-3 text-center text-body-md font-semibold text-on-tertiary"
              >
                {t.nav.cta}
              </a>
            </li>
          </ul>
        </nav>
      )}

      {/* reading progress rail */}
      <div
        className="absolute inset-x-0 bottom-0 h-[2px] bg-outline-variant/25"
        aria-hidden
      >
        <div
          className="h-full origin-left bg-tertiary transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>
    </header>
  );
}
