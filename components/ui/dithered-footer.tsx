"use client";

import Link from "next/link";
import {
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
  type PointerEvent,
  type ReactNode,
} from "react";
import { ArrowUp } from "lucide-react";

export type FooterLink = { label: string; href: string; external?: boolean };
export type FooterColumn = { title: string; links: FooterLink[] };
export type FooterSocial = { label: string; href: string; icon: ReactNode };

export type DitheredFooterProps = {
  brand?: string;
  /** Optional custom brand wordmark/logo node rendered above tagline. */
  brandNode?: ReactNode;
  /** Where the wordmark links to. */
  brandHref?: string;
  tagline?: string;
  columns?: FooterColumn[];
  socials?: FooterSocial[];
  legal?: FooterLink[];
  copyright?: ReactNode;
  /** Link to your real status page, shown with a green dot. Off unless you pass one. */
  status?: FooterLink | null;
  /** Colour of the dot field. It is the footer's only colour, so it carries the brand. */
  accent?: string;
  /** Optional extra controls rendered alongside footer top meta (e.g. language switcher). */
  controlsSlot?: ReactNode;
  /** Optional CTA row rendered directly below tagline (e.g. Get Demo + Google Play). */
  ctaSlot?: ReactNode;
  subscribeHeading?: string;
  subscribePlaceholder?: string;
  subscribeButtonLabel?: string;
  subscribingLabel?: string;
  subscribeSuccessMessage?: string;
  subscribeErrorMessage?: string;
  backToTopLabel?: string;
  showBackToTop?: boolean;
  /** Called with the email address. Resolve to show the success message. */
  onSubscribe?: (email: string) => void | Promise<void>;
};

// Stochastic dither: vertical noise, sparse at the top and dense at the bottom,
// thresholded to on/off in one inline SVG filter. Used as a mask, so the dots
// take whatever accent colour you pass.
const DITHER =
  "url('data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27360%27%20height%3D%27240%27%3E%3Cdefs%3E%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%270%27%20y2%3D%271%27%3E%3Cstop%20offset%3D%270.04%27%20stop-color%3D%27%23000%27%2F%3E%3Cstop%20offset%3D%270.96%27%20stop-color%3D%27%23fff%27%2F%3E%3C%2FlinearGradient%3E%3Cfilter%20id%3D%27f%27%20x%3D%270%27%20y%3D%270%27%20width%3D%27100%25%27%20height%3D%27100%25%27%20color-interpolation-filters%3D%27sRGB%27%3E%3CfeTurbulence%20type%3D%27fractalNoise%27%20baseFrequency%3D%270.45%27%20numOctaves%3D%272%27%20seed%3D%277%27%20stitchTiles%3D%27stitch%27%20result%3D%27n%27%2F%3E%3CfeColorMatrix%20in%3D%27n%27%20type%3D%27matrix%27%20values%3D%271%200%200%200%200%201%200%200%200%200%201%200%200%200%200%200%200%200%200%201%27%20result%3D%27ng%27%2F%3E%3CfeComposite%20in%3D%27SourceGraphic%27%20in2%3D%27ng%27%20operator%3D%27arithmetic%27%20k2%3D%270.5%27%20k3%3D%270.5%27%20result%3D%27s%27%2F%3E%3CfeComponentTransfer%20in%3D%27s%27%20result%3D%27t%27%3E%3CfeFuncR%20type%3D%27discrete%27%20tableValues%3D%270%201%27%2F%3E%3C%2FfeComponentTransfer%3E%3CfeColorMatrix%20in%3D%27t%27%20type%3D%27matrix%27%20values%3D%270%200%200%200%201%200%200%200%200%200.5%200%200%200%200%200%201%200%200%200%200%27%2F%3E%3C%2Ffilter%3E%3C%2Fdefs%3E%3Crect%20width%3D%27100%25%27%20height%3D%27100%25%27%20fill%3D%27url%28%23g%29%27%20filter%3D%27url%28%23f%29%27%2F%3E%3C%2Fsvg%3E')";

const GRID = "radial-gradient(circle, #000 0.9px, transparent 1.3px)";

// Scoped by the df- prefix. Masks and motion live here rather than in utility
// classes, so the component renders the same on Tailwind v3 and v4.
const STYLES = `
.df-field { position: absolute; inset: 0; }
.df-field.df-lit {
  -webkit-mask-image: radial-gradient(circle 190px at var(--df-x, 50%) var(--df-y, 50%), #000 35%, rgb(0 0 0 / .22) 100%);
  mask-image: radial-gradient(circle 190px at var(--df-x, 50%) var(--df-y, 50%), #000 35%, rgb(0 0 0 / .22) 100%);
}
.df-dots {
  position: absolute; top: 0; bottom: 0; left: 0;
  width: calc(100% + 360px);
  background: var(--df-accent);
  -webkit-mask-image: ${GRID}, ${DITHER};
  mask-image: ${GRID}, ${DITHER};
  -webkit-mask-size: 4px 4px, 360px 240px;
  mask-size: 4px 4px, 360px 240px;
  -webkit-mask-repeat: repeat, repeat-x;
  mask-repeat: repeat, repeat-x;
  -webkit-mask-position: 0 0, left bottom;
  mask-position: 0 0, left bottom;
  -webkit-mask-composite: source-in;
  mask-composite: intersect;
}
@media (prefers-reduced-motion: no-preference) {
  .df-dots { animation: df-drift 40s linear infinite; }
  @supports (animation-timeline: view()) {
    .df-band { view-timeline: --df-band; }
    .df-mark { animation: df-rise linear both; animation-timeline: --df-band; animation-range: entry 20% entry 100%; }
  }
}
@keyframes df-drift { to { translate: -360px 0; } }
@keyframes df-rise { from { translate: 0 30%; } }
`;

const toLinks = (labels: string[]): FooterLink[] =>
  labels.map((label) => ({
    label,
    href: "/" + label.toLowerCase().replace(/\s+/g, "-"),
  }));

const DEFAULT_COLUMNS: FooterColumn[] = [
  {
    title: "Navigation",
    links: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "How It Works", href: "/how-it-works" },
    ],
  },
  {
    title: "Modules",
    links: [
      { label: "Services", href: "/solutions/service-partners" },
      { label: "Business", href: "/solutions/businesses" },
      { label: "Society", href: "/solutions/societies" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Request a Demo", href: "/contact" },
      { label: "Platform Overview", href: "/platform" },
    ],
  },
];

const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--df-accent)]";
const coarse =
  "[@media(pointer:coarse)]:inline-flex [@media(pointer:coarse)]:min-h-11 [@media(pointer:coarse)]:items-center";

export default function DitheredFooter({
  brand = "SmartGali",
  brandNode,
  brandHref = "/",
  tagline = "Neighbourhood living simplified. Local shops, verified services & peaceful societies.",
  columns = DEFAULT_COLUMNS,
  socials = [],
  legal = toLinks(["Privacy Policy", "Terms & Conditions"]),
  copyright = `© ${new Date().getFullYear()} SmartGali`,
  status = null,
  accent = "#ea7c24",
  controlsSlot,
  ctaSlot,
  subscribeHeading = "Get product updates by email",
  subscribePlaceholder = "you@example.com",
  subscribeButtonLabel = "Subscribe",
  subscribingLabel = "Subscribing…",
  subscribeSuccessMessage = "Thanks. You're on the list.",
  subscribeErrorMessage = "That didn't go through. Please try again.",
  backToTopLabel = "Back to top",
  showBackToTop = true,
  onSubscribe,
}: DitheredFooterProps) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">(
    "idle"
  );
  const field = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setState("sending");
    try {
      await onSubscribe?.(email);
      setState("done");
      setEmail("");
    } catch {
      setState("error");
    }
  };

  // Spotlight: dots under a mouse pointer stay at full strength and the rest dim.
  // Touch and pen get the plain field; there is no hover to follow.
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !field.current) return;
    const el = field.current;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      el.style.setProperty("--df-x", `${x}px`);
      el.style.setProperty("--df-y", `${y}px`);
      el.classList.add("df-lit");
    });
  };
  const onLeave = () => {
    cancelAnimationFrame(frame.current);
    field.current?.classList.remove("df-lit");
  };

  const toTop = () =>
    window.scrollTo({
      top: 0,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });

  return (
    <footer
      className="overflow-hidden border-t border-border bg-white text-foreground"
      style={{ "--df-accent": accent } as CSSProperties}
    >
      <style>{STYLES}</style>

      <div className="mx-auto max-w-7xl px-6 pb-5 pt-6 sm:px-8">
        <div className="grid grid-cols-2 gap-x-6 gap-y-5 sm:gap-x-10 md:grid-cols-[minmax(0,1.45fr)_repeat(3,minmax(0,1fr))]">
          <div className="col-span-2 md:col-span-1">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Link
                href={brandHref}
                className={`inline-block rounded-sm text-base font-semibold tracking-tight ${focus}`}
              >
                {brandNode ?? brand}
              </Link>
              {controlsSlot ? <div>{controlsSlot}</div> : null}
            </div>
            <p className="mt-1.5 max-w-sm text-xs sm:text-sm leading-snug text-muted-foreground">
              {tagline}
            </p>
          </div>

          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <p className="text-xs font-extrabold uppercase tracking-wider text-foreground">
                {col.title}
              </p>
              <ul className="mt-2 space-y-1.5 [@media(pointer:coarse)]:space-y-0">
                {col.links.map((l) => (
                  <li key={l.label}>
                    {l.external ? (
                      <a
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`rounded-sm text-sm text-muted-foreground transition-colors hover:text-[var(--df-accent)] ${focus} ${coarse}`}
                      >
                        {l.label}
                      </a>
                    ) : (
                      <Link
                        href={l.href}
                        className={`rounded-sm text-sm text-muted-foreground transition-colors hover:text-[var(--df-accent)] ${focus} ${coarse}`}
                      >
                        {l.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Horizontal Action Bar: Get Demo / Play Store (Left) aligned on same level as Subscribe Form (Right) */}
        <div className="mt-5 flex flex-col gap-4 border-t border-stone-200/75 pt-4 md:flex-row md:items-end md:justify-between">
          {ctaSlot ? <div className="shrink-0">{ctaSlot}</div> : <div />}

          <form className="w-full md:max-w-[390px] md:ml-auto" onSubmit={submit}>
            <label htmlFor="df-email" className="block text-xs font-semibold text-foreground">
              {subscribeHeading}
            </label>
            <div className="mt-1.5 flex gap-2">
              <input
                id="df-email"
                type="email"
                required
                autoComplete="email"
                placeholder={subscribePlaceholder}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setState("idle");
                }}
                className="h-9 min-w-0 flex-1 rounded-md border border-input bg-white px-3 text-xs sm:text-sm text-foreground placeholder:text-slate-400 transition-colors focus:border-[var(--df-accent)] focus:outline focus:outline-2 focus:outline-offset-0 focus:outline-[var(--df-accent)] [@media(pointer:coarse)]:h-10"
              />
              <button
                type="submit"
                disabled={state === "sending"}
                className={`h-9 shrink-0 rounded-md bg-foreground px-4 text-xs sm:text-sm font-semibold text-white transition hover:opacity-90 active:scale-[0.97] disabled:opacity-60 cursor-pointer ${focus} [@media(pointer:coarse)]:h-10`}
              >
                {state === "sending" ? subscribingLabel : subscribeButtonLabel}
              </button>
            </div>
            {(state === "done" || state === "error") && (
              <p
                role="status"
                className="mt-1.5 text-xs font-medium text-muted-foreground"
              >
                {state === "done" ? subscribeSuccessMessage : subscribeErrorMessage}
              </p>
            )}
          </form>
        </div>
      </div>

      {/* Compact Animated Orange Dithered Band + White Brand Wordmark Cutout */}
      <div
        aria-hidden="true"
        className="df-band relative h-24 sm:h-28 overflow-hidden bg-white"
        onPointerMove={onMove}
        onPointerLeave={onLeave}
      >
        <div ref={field} className="df-field">
          <div className="df-dots" />
        </div>
        <p className="df-mark pointer-events-none absolute -bottom-[0.06em] left-3 select-none text-[clamp(3.25rem,11.5vw,7.5rem)] font-bold leading-[0.8] tracking-[-0.06em] text-white sm:left-6">
          {brand}
        </p>
      </div>

      <div className="border-t border-border bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-4 text-xs sm:text-[13px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <div className="font-medium text-slate-500">{copyright}</div>
            {status && (
              <Link
                href={status.href}
                className={`inline-flex items-center gap-2 rounded-sm transition-colors hover:text-foreground ${focus} ${coarse}`}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full bg-emerald-500"
                  aria-hidden="true"
                />
                {status.label}
              </Link>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 sm:pr-14">
            {legal.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                className={`rounded-sm font-medium text-slate-600 transition-colors hover:text-[var(--df-accent)] ${focus} ${coarse}`}
              >
                {l.label}
              </Link>
            ))}
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className={`grid h-9 w-9 place-items-center rounded-md transition-colors hover:bg-slate-100 hover:text-foreground ${focus} [@media(pointer:coarse)]:h-11 [@media(pointer:coarse)]:w-11`}
              >
                {s.icon}
              </a>
            ))}
            {showBackToTop && (
              <>
                {(legal.length > 0 || socials.length > 0) && (
                  <span className="mx-1 h-4 w-px bg-border" aria-hidden="true" />
                )}
                <button
                  type="button"
                  onClick={toTop}
                  className={`inline-flex items-center gap-1.5 rounded-sm px-2 py-1 text-sm font-medium transition-colors hover:text-foreground cursor-pointer ${focus} ${coarse}`}
                >
                  <span>{backToTopLabel}</span>
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}

export { DitheredFooter };
