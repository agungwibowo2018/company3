import { useEffect, useMemo, useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import { About, Highlights, Pillars, Summary, Vision } from "./components/Sections";
import { Contact, Footer } from "./components/Contact";
import { COPY, NAV, type Lang } from "./content";
import { useActiveSection, useReveal } from "./lib";

export default function App() {
  const [lang, setLang] = useState<Lang>("ID");
  const [progress, setProgress] = useState(0);

  const t = COPY[lang];
  const ids = useMemo(() => NAV.map((n) => n.id), []);
  const active = useActiveSection(ids);
  useReveal(lang);

  useEffect(() => {
    document.documentElement.lang = lang === "ID" ? "id" : "en";
    document.title =
      lang === "ID"
        ? "Sorong Coal Enterprise — Profil Perusahaan"
        : "Sorong Coal Enterprise — Company Profile";
  }, [lang]);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const doc = document.documentElement;
        const max = doc.scrollHeight - window.innerHeight;
        setProgress(max > 0 ? window.scrollY / max : 0);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="min-h-screen bg-surface text-on-surface">
      <a
        href="#beranda"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[100] focus:rounded focus:bg-tertiary focus:px-4 focus:py-2 focus:text-on-tertiary"
      >
        {lang === "ID"
          ? "Lompat ke konten utama"
          : "Skip to main content"}
      </a>

      <Header
        t={t}
        lang={lang}
        setLang={setLang}
        active={active}
        progress={progress}
      />

      <main className="w-full">
        <Hero t={t} />
        <Highlights t={t} />
        <Summary t={t} />
        <Pillars t={t} />
        <About t={t} />
        <Vision t={t} lang={lang} />
        <Contact t={t} />
      </main>

      <Footer t={t} />
    </div>
  );
}
