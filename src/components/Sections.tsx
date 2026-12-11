import { useEffect, useState, type CSSProperties } from "react";
import { ArrowUpRight, CheckCircle2, Quote } from "lucide-react";
import { Eyebrow, ICONS, SmartImage, type IconKey } from "../lib";
import { supabase } from "../lib/supabase";
import { FALLBACK, IMAGES, type Copy } from "../content";

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` } as CSSProperties);

/* ------------------------------------------------------------------ */
/* Highlights                                                          */
/* ------------------------------------------------------------------ */
export function Highlights({ t }: { t: Copy }) {
  return (
    <section className="mx-auto w-full max-w-7xl px-gutter py-16 sm:py-20">
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-outline-variant/25 bg-outline-variant/25 sm:grid-cols-2 lg:grid-cols-4">
        {t.highlights.map((h, i) => {
          const Icon = ICONS[h.icon as IconKey];
          return (
            <article
              key={h.title}
              className="reveal group flex flex-col gap-4 bg-surface-container-low p-6 transition-colors duration-300 hover:bg-surface-container"
              style={delay(i * 70)}
            >
              <div className="flex h-11 w-11 items-center justify-center rounded bg-primary-container text-tertiary transition-colors duration-300 group-hover:bg-tertiary-container">
                <Icon size={20} strokeWidth={1.75} />
              </div>
              <div>
                <span className="mono-label block text-outline/80">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 text-headline-sm font-bold text-on-surface">
                  {h.title}
                </h3>
                <p className="mt-2 text-body-md text-on-surface-variant">
                  {h.body}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Logistics summary band                                              */
/* ------------------------------------------------------------------ */
export function Summary({ t }: { t: Copy }) {
  return (
    <section className="strata relative border-y border-outline-variant/20 bg-surface-container-lowest px-gutter py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <div className="reveal flex flex-col gap-5">
          <Eyebrow>{t.summary.tag}</Eyebrow>
          <h2 className="max-w-xl text-headline-lg font-semibold tracking-[-0.01em] text-on-surface">
            {t.summary.title}
          </h2>
          <p className="max-w-xl text-body-lg text-on-surface-variant">
            {t.summary.body}
          </p>
          <ul className="mt-1 flex flex-col gap-3 border-t border-outline-variant/25 pt-5">
            {t.summary.points.map((p) => (
              <li key={p} className="flex items-start gap-3 text-body-md">
                <CheckCircle2
                  size={18}
                  className="mt-0.5 shrink-0 text-tertiary"
                  strokeWidth={2}
                />
                <span className="text-on-surface">{p}</span>
              </li>
            ))}
          </ul>
        </div>

        <div
          className="reveal relative aspect-[4/3] overflow-hidden rounded-xl border border-outline-variant/30 sm:aspect-[3/2] lg:aspect-[4/3]"
          style={delay(120)}
        >
          <SmartImage
            src={IMAGES.terminal}
            fallback={FALLBACK.terminal}
            alt={t.summary.alt}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-surface/70 via-transparent to-transparent" />
          <div className="absolute bottom-0 left-0 flex items-center gap-2 border-t border-r border-outline-variant/40 bg-surface-container-lowest/90 px-4 py-2.5 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-tertiary" />
            <span className="mono-label text-on-surface">
              {t.summary.caption}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* ESG pillars                                                         */
/* ------------------------------------------------------------------ */
export function Pillars({ t }: { t: Copy }) {
  return (
    <section className="mx-auto w-full max-w-7xl px-gutter py-16 sm:py-20">
      <div className="mx-auto mb-10 flex max-w-3xl flex-col items-center gap-4 text-center">
        <Eyebrow>{t.pillars.tag}</Eyebrow>
        <h2 className="text-headline-lg font-semibold tracking-[-0.01em] text-on-surface">
          {t.pillars.title}
        </h2>
        <p className="text-body-lg text-on-surface-variant">
          {t.pillars.lead}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {t.pillars.items.map((p, i) => {
          const Icon = ICONS[p.icon as IconKey];
          return (
            <article
              key={p.title}
              className="reveal group relative flex flex-col gap-4 overflow-hidden rounded-xl border border-outline-variant/25 bg-surface-container p-6 transition-all duration-300 hover:-translate-y-1 hover:border-tertiary/45"
              style={delay(i * 90)}
            >
              <span className="absolute top-0 left-0 h-0.5 w-0 bg-tertiary transition-all duration-500 group-hover:w-full" />
              <div className="flex h-12 w-12 items-center justify-center rounded bg-tertiary-container text-tertiary">
                <Icon size={22} strokeWidth={1.75} />
              </div>
              <h3 className="text-headline-md font-semibold text-on-surface">
                {p.title}
              </h3>
              <p className="text-body-md text-on-surface-variant">{p.body}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* About us + core values                                              */
/* ------------------------------------------------------------------ */
export function About({ t }: { t: Copy }) {
  return (
    <section
      id="tentang-kami"
      className="strata scroll-mt-24 border-y border-outline-variant/20 bg-surface-container-lowest px-gutter py-16 sm:py-20"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-12">
        <div className="reveal mx-auto flex max-w-3xl flex-col items-center gap-4 text-center">
          <span className="mono-label text-tertiary">
            02 — {t.about.kicker}
          </span>
          <h2 className="text-headline-lg font-semibold tracking-[-0.01em] text-on-surface">
            {t.about.title}
          </h2>
          <p className="text-body-lg text-on-surface-variant">{t.about.lead}</p>
        </div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="reveal flex flex-col gap-4">
            <h3 className="text-headline-md font-semibold text-on-surface">
              {t.about.sub}
            </h3>
            <p className="text-body-md text-on-surface-variant">{t.about.p1}</p>
            <p className="text-body-md text-on-surface-variant">{t.about.p2}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {["Good Mining Practice", "Kementerian ESDM", "ISO 45001"].map(
                (chip) => (
                  <span
                    key={chip}
                    className="mono-label rounded border border-outline-variant/40 px-2.5 py-1.5 text-on-surface-variant"
                  >
                    {chip}
                  </span>
                ),
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-outline-variant/25 bg-outline-variant/25 sm:grid-cols-2">
            {t.about.values.map((v, i) => (
              <div
                key={v.title}
                className="reveal group flex flex-col gap-2 bg-surface-container p-5 transition-colors duration-300 hover:bg-surface-container-high"
                style={delay(i * 60)}
              >
                <div className="flex items-center gap-2">
                  <ArrowUpRight
                    size={15}
                    className="text-tertiary transition-transform duration-300 group-hover:rotate-45"
                  />
                  <h4 className="text-headline-sm font-semibold text-tertiary">
                    {v.title}
                  </h4>
                </div>
                <p className="text-body-md text-on-surface-variant">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Vision & mission                                                    */
/* ------------------------------------------------------------------ */
export function Vision({ t, lang }: { t: Copy; lang: "ID" | "EN" }) {
  const [quote, setQuote] = useState(t.vision.quote);
  const [missions, setMissions] = useState<string[]>(t.vision.missions);
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const { data } = await supabase.from("visi_misi").select("type, content, sort_order").eq("lang", lang).order("sort_order", { ascending: true });
      if (cancelled || !data) return;
      const v = (data as any[]).find((r: any) => r.type === "vision");
      const ms = (data as any[]).filter((r: any) => r.type === "mission").map((r: any) => r.content);
      if (v) setQuote(v.content);
      if (ms.length) setMissions(ms);
    })();
    return () => { cancelled = true; };
  }, [lang]);
  return (
    <section
      id="visi-misi"
      className="mx-auto w-full max-w-7xl scroll-mt-24 px-gutter py-16 sm:py-20"
    >
      <div className="flex flex-col gap-12">
        <div className="reveal relative overflow-hidden rounded-xl border border-outline-variant/35 bg-primary-container px-6 py-12 text-center sm:px-12">
          <Quote
            size={220}
            strokeWidth={1}
            className="pointer-events-none absolute -top-16 -right-10 text-tertiary/10"
            aria-hidden
          />
          <span className="mono-label relative text-tertiary">
            03 — {t.vision.label}
          </span>
          <h2 className="relative mx-auto mt-5 max-w-4xl text-[26px] leading-[1.3] font-semibold tracking-[-0.01em] text-on-surface sm:text-[32px] sm:leading-[40px]">
            {quote}
          </h2>
        </div>

        <div className="flex flex-col gap-6">
          <div className="reveal flex items-center gap-4">
            <h3 className="text-headline-md font-semibold text-on-surface">
              {t.vision.missionTitle}
            </h3>
            <span className="h-px flex-1 bg-outline-variant/30" />
          </div>

          <ol className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {missions.map((m, i) => (
              <li
                key={m}
                className="reveal flex flex-col gap-4 rounded-xl border border-outline-variant/25 bg-surface-container-low p-6 transition-colors duration-300 hover:border-tertiary/40"
                style={delay(i * 90)}
              >
                <span className="font-mono text-[34px] leading-none font-semibold text-tertiary tnum">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="text-body-lg font-medium text-on-surface">{m}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
