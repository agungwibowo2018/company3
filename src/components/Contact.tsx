import {
  useEffect,
  useState,
  type CSSProperties,
  type FormEvent,
} from "react";
import {
  CheckCircle2,
  Headphones,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { LogoMark, SmartImage } from "../lib";
import { supabase } from "../lib/supabase";
import { FALLBACK, IMAGES, type Copy } from "../content";

const EMAILS = [
  { icon: Mail, value: "info@sorongcoal.co.id" },
  { icon: Headphones, value: "commercial@sorongcoal.co.id" },
  { icon: Phone, value: "+62 951 3328 999" },
];

export function Contact({ t }: { t: Copy }) {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (!sent) return;
    const id = window.setTimeout(() => setSent(false), 5000);
    return () => window.clearTimeout(id);
  }, [sent]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSending(true);
    const form = e.target as HTMLFormElement;
    const fd = new FormData(form);
    await supabase.from("contact_messages").insert({
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      subject: String(fd.get("subject") ?? ""),
      message: String(fd.get("message") ?? ""),
    });
    setSending(false);
    setSent(true);
    form.reset();
  }

  const field =
    "w-full rounded border border-outline-variant/45 bg-surface-container-high px-3.5 py-2.5 text-body-md text-on-surface placeholder:text-outline/70 transition-colors focus:border-tertiary focus:ring-1 focus:ring-tertiary/70 focus:outline-none";

  return (
    <section
      id="kontak-kami"
      className="strata scroll-mt-24 border-t border-outline-variant/20 bg-surface-container-lowest px-gutter py-16 sm:py-20"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-12">
        <div className="reveal mx-auto flex max-w-3xl flex-col items-center gap-4 text-center">
          <span className="mono-label text-tertiary">
            04 — {t.contact.kicker}
          </span>
          <h2 className="text-headline-lg font-semibold tracking-[-0.01em] text-on-surface">
            {t.contact.title}
          </h2>
          <p className="text-body-lg text-on-surface-variant">
            {t.contact.lead}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* ---- office + map ---- */}
          <div className="reveal flex flex-col gap-6">
            <div className="rounded-xl border border-outline-variant/25 bg-surface-container p-6">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-tertiary" />
                <h3 className="text-headline-sm font-semibold text-on-surface">
                  {t.contact.officeTitle}
                </h3>
              </div>
              <p className="mt-3 text-body-md text-on-surface-variant">
                {t.contact.address}
              </p>
              <ul className="mt-5 flex flex-col gap-3 border-t border-outline-variant/25 pt-4">
                {EMAILS.map(({ icon: Icon, value }) => (
                  <li key={value}>
                    <a
                      href={
                        value.startsWith("+")
                          ? `tel:${value.replace(/\s/g, "")}`
                          : `mailto:${value}`
                      }
                      className="flex items-center gap-3 text-body-md text-on-surface transition-colors hover:text-tertiary"
                    >
                      <Icon size={17} className="shrink-0 text-tertiary" />
                      <span className="break-all">{value}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative h-64 overflow-hidden rounded-xl border border-outline-variant/25">
              <SmartImage
                src={IMAGES.map}
                fallback={FALLBACK.map}
                alt={t.contact.mapLabel}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-surface/45" />
              {/* crosshair marker */}
              <span className="absolute top-1/2 left-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-tertiary/80" />
              <span className="absolute top-1/2 left-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-tertiary shadow-[0_0_12px_2px_rgba(104,219,169,0.7)]" />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 border-t border-outline-variant/40 bg-surface-container-lowest/90 px-4 py-2.5 backdrop-blur-sm">
                <span className="mono-label text-on-surface">
                  {t.contact.mapLabel}
                </span>
                <span className="mono-label text-tertiary">98412</span>
              </div>
            </div>
          </div>

          {/* ---- form ---- */}
          <div
            className="reveal rounded-xl border border-outline-variant/25 bg-surface-container p-6"
            style={{ "--reveal-delay": "100ms" } as CSSProperties}
          >
            <form onSubmit={onSubmit} className="flex flex-col gap-4">
              <h3 className="text-headline-sm font-semibold text-on-surface">
                {t.contact.formTitle}
              </h3>

              <label className="flex flex-col gap-1.5">
                <span className="text-body-md font-medium text-on-surface">
                  {t.contact.fields.name}
                </span>
                <input required type="text" name="name" className={field} />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-body-md font-medium text-on-surface">
                  {t.contact.fields.email}
                </span>
                <input required type="email" name="email" className={field} />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-body-md font-medium text-on-surface">
                  {t.contact.fields.subject}
                </span>
                <input required type="text" name="subject" className={field} />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-body-md font-medium text-on-surface">
                  {t.contact.fields.message}
                </span>
                <textarea required rows={4} name="message" className={field} />
              </label>

              <button
                type="submit"
                disabled={sending}
                className="mt-1 inline-flex items-center justify-center gap-2 rounded bg-tertiary px-6 py-3.5 text-body-md font-semibold text-on-tertiary transition-colors hover:bg-tertiary-fixed disabled:opacity-60"
              >
                <Send size={16} />
                {sending ? t.contact.sending : t.contact.submit}
              </button>
            </form>

            <div
              role="status"
              aria-live="polite"
              className={`mt-4 flex items-start gap-2.5 rounded border border-tertiary/40 bg-tertiary-container px-4 py-3 text-body-md text-on-tertiary-container transition-all duration-300 ${
                sent
                  ? "translate-y-0 opacity-100"
                  : "pointer-events-none -translate-y-1 opacity-0"
              }`}
            >
              <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
              {t.contact.success}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer({ t }: { t: Copy }) {
  return (
    <footer className="w-full border-t border-outline-variant/25 bg-surface">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-gutter py-12">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <a
            href="#beranda"
            className="flex items-center gap-2.5 text-headline-sm font-bold text-on-surface"
          >
            <LogoMark className="h-8 w-8" />
            Sorong Coal Enterprise
          </a>
          <nav className="flex flex-wrap gap-x-7 gap-y-3">
            {t.footer.links.map((l) => (
              <a
                key={l}
                href="#"
                className="text-body-sm text-on-surface-variant transition-colors hover:text-tertiary"
              >
                {l}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex flex-col justify-between gap-3 border-t border-outline-variant/20 pt-6 text-body-sm text-on-surface-variant md:flex-row md:items-center">
          <p>{t.footer.rights}</p>
          <p className="mono-label text-outline">{t.footer.site}</p>
        </div>
      </div>
    </footer>
  );
}

