import { ArrowRight, BadgeCheck } from "lucide-react";
import { CountUp, SmartImage } from "../lib";
import { FALLBACK, IMAGES, type Copy } from "../content";

export default function Hero({ t }: { t: Copy }) {
  return (
    <section
      id="beranda"
      className="relative flex min-h-[88vh] items-center overflow-hidden px-gutter pt-24 pb-44 sm:pb-40"
    >
      {/* photographic plate */}
      <div className="grain absolute inset-0 z-0">
        <SmartImage
          src={IMAGES.hero}
          fallback={FALLBACK.hero}
          alt={t.hero.alt}
          eager
          className="h-full w-full object-cover object-center opacity-65 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/58 to-surface/25" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_25%,transparent_8%,#031427_82%)] opacity-75" />
      </div>

      {/* site coordinates */}
      <span className="mono-label absolute top-28 right-6 z-10 hidden text-tertiary/80 lg:block">
        00°53′ S · 131°15′ E
      </span>

      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center gap-6 text-center">
        <span
          className="animate-in-hero inline-flex items-center gap-2 rounded-full border border-outline-variant/40 bg-surface-container-high/80 px-3.5 py-1.5 text-label-sm font-medium text-tertiary backdrop-blur-sm"
          style={{ animationDelay: "60ms" }}
        >
          <BadgeCheck size={14} className="shrink-0" />
          {t.hero.badge}
        </span>

        <h1
          className="animate-in-hero max-w-3xl text-[34px] leading-[1.08] font-extrabold tracking-[-0.02em] text-on-surface sm:text-headline-xl sm:leading-[48px]"
          style={{ animationDelay: "140ms" }}
        >
          {t.hero.title}
        </h1>

        <p
          className="animate-in-hero max-w-2xl text-body-lg text-on-surface-variant"
          style={{ animationDelay: "220ms" }}
        >
          {t.hero.lead}
        </p>

        <div
          className="animate-in-hero mt-2 flex flex-wrap items-center justify-center gap-4"
          style={{ animationDelay: "300ms" }}
        >
          <a
            href="#tentang-kami"
            className="group inline-flex items-center gap-2 rounded bg-tertiary px-6 py-3.5 text-body-md font-semibold text-on-tertiary transition-all hover:bg-tertiary-fixed"
          >
            {t.hero.ctaPrimary}
            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
          <a
            href="#kontak-kami"
            className="inline-flex items-center justify-center rounded border border-outline-variant/60 bg-surface-container-high/70 px-6 py-3.5 text-body-md font-medium text-on-surface backdrop-blur-sm transition-colors hover:border-tertiary/60 hover:bg-surface-variant"
          >
            {t.hero.ctaSecondary}
          </a>
        </div>
      </div>

      {/* operational readout strip */}
      <div className="absolute inset-x-0 bottom-0 z-10 border-t border-outline-variant/35 bg-surface-container-lowest/85 backdrop-blur-md">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 md:grid-cols-4">
          {t.hero.strip.map((s, i) => (
            <div
              key={s.k}
              className={`px-5 py-4 max-md:[&:nth-child(-n+2)]:border-b max-md:[&:nth-child(even)]:border-l border-outline-variant/25 md:px-6 md:py-5 ${
                i > 0 ? "md:border-l" : ""
              }`}
            >
              <dt className="mono-label text-on-surface-variant/75">{s.k}</dt>
              <dd className="mt-1.5 flex items-baseline gap-1.5 font-mono text-[22px] leading-none font-semibold text-tertiary sm:text-[26px]">
                <CountUp value={s.v} decimals={s.dec} />
                <span className="text-label-sm font-medium text-on-surface-variant">
                  {s.u}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
