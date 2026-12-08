interface SectionBackdropProps {
  variant?: "skyline" | "organic" | "contour";
}

/**
 * Startup-inspired bespoke SmartGali vector background accents:
 * subtle neighbourhood skylines, pin-radar rings, delivery route vectors,
 * and emerald-green curved edge shapes that stay clean behind foreground content.
 */
export function SectionBackdrop({ variant = "contour" }: SectionBackdropProps) {
  if (variant === "skyline") {
    return (
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        {/* Isometric 3D Sunlit Tile Grid + Soft Warm Startup Tint */}
        <div className="isometric-floor-grid absolute inset-0 opacity-60" />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(45% 55% at 8% 12%, rgba(234, 124, 36, 0.06) 0%, transparent 70%), radial-gradient(45% 55% at 92% 88%, rgba(22, 163, 74, 0.06) 0%, transparent 70%)",
          }}
        />

        {/* Top-Left & Top-Right Flowing Contour Ribbons */}
        <svg
          className="absolute -left-10 top-6 h-52 w-52 text-orange-300/45"
          viewBox="0 0 200 200"
          fill="none"
        >
          <path
            d="M0 30 C70 65, 50 135, 130 165"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M-12 52 C58 87, 38 157, 118 187"
            stroke="currentColor"
            strokeWidth="1"
          />
          <path
            d="M-24 74 C46 109, 26 179, 106 209"
            stroke="currentColor"
            strokeWidth="0.8"
          />
        </svg>

        {/* Top-Right Vector Neighbourhood Pin + Dotted Connect Arc */}
        <svg
          className="hidden md:block absolute right-6 top-8 h-36 w-44 text-orange-400/25"
          viewBox="0 0 180 140"
          fill="none"
        >
          <path
            d="M20 110 C55 40, 105 90, 145 36"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeDasharray="5 5"
            strokeLinecap="round"
          />
          <path
            d="M145 14C135.6 14 128 21.6 128 31C128 43.2 145 60 145 60C145 60 162 43.2 162 31C162 21.6 154.4 14 145 14Z"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle cx="145" cy="31" r="6" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="20" cy="110" r="5" fill="currentColor" />
        </svg>

        {/* Bottom Architectural Indian Society & Kirana Skyline Silhouette */}
        <svg
          className="absolute inset-x-0 bottom-0 h-10 sm:h-12 w-full text-orange-200/45"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          fill="currentColor"
        >
          <path d="M0 120V84H64V50H126V92H178V36H242V78H298V26H362V86H426V48H482V94H548V34H612V74H670V44H730V88H792V22H858V78H920V46H980V90H1044V36H1108V72H1168V50H1230V86H1294V30H1360V78H1440V120H0Z" />
        </svg>
      </div>
    );
  }

  if (variant === "organic") {
    return (
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="isometric-floor-grid absolute inset-0 opacity-55" />

        {/* Signature Left & Right Curved SmartGali Emerald Edge Waves */}
        <svg
          className="absolute -left-6 top-1/4 h-52 w-20 text-[var(--brand-green)]/85"
          viewBox="0 0 80 200"
          fill="currentColor"
        >
          <path d="M0 0 C44 26, 30 74, 54 106 C72 130, 38 172, 0 200 Z" />
        </svg>
        <svg
          className="absolute -right-6 top-14 h-56 w-20 text-[var(--brand-green)]/80"
          viewBox="0 0 80 200"
          fill="currentColor"
        >
          <path d="M80 0 C32 34, 48 86, 22 118 C4 140, 38 178, 80 200 Z" />
        </svg>

        {/* Bottom-Right Subtle SmartGali Gali-Network Vector Motif */}
        <svg
          className="hidden lg:block absolute right-14 bottom-4 h-40 w-48 text-slate-400/20"
          viewBox="0 0 200 160"
          fill="none"
        >
          {/* Connected Neighbourhood Nodes */}
          <path
            d="M40 120 L95 75 L155 100 L125 40 L95 75"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeDasharray="4 4"
          />
          <rect x="24" y="106" width="30" height="26" rx="4" stroke="currentColor" strokeWidth="1.8" />
          <path d="M20 108 L39 92 L58 108" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="95" cy="75" r="10" stroke="var(--brand-orange)" strokeWidth="2" />
          <circle cx="155" cy="100" r="8" stroke="var(--brand-green)" strokeWidth="2" />
          <circle cx="125" cy="40" r="7" stroke="currentColor" strokeWidth="1.8" />
        </svg>

        {/* Bottom-Left Soft Orange Ribbon Wave */}
        <svg
          className="absolute left-6 bottom-0 h-28 w-64 text-orange-300/45"
          viewBox="0 0 260 120"
          fill="none"
        >
          <path
            d="M0 110 C65 65, 145 95, 240 40"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M15 120 C80 78, 160 108, 255 54"
            stroke="currentColor"
            strokeWidth="1"
          />
        </svg>
      </div>
    );
  }

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      <div className="isometric-floor-grid absolute inset-0 opacity-50" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(45% 55% at 8% 15%, rgba(234, 124, 36, 0.05) 0%, transparent 70%), radial-gradient(45% 55% at 92% 85%, rgba(22, 163, 74, 0.05) 0%, transparent 70%)",
        }}
      />

      {/* Left Radar Emblem Vector (Matches Startup Chakra-like Watermark Polish) */}
      <svg
        className="hidden md:block absolute -left-12 top-1/2 -translate-y-1/2 h-56 w-56 text-orange-400/20"
        viewBox="0 0 220 220"
        fill="none"
      >
        <circle cx="110" cy="110" r="90" stroke="currentColor" strokeWidth="1.4" strokeDasharray="5 5" />
        <circle cx="110" cy="110" r="66" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="110" cy="110" r="42" stroke="var(--brand-green)" strokeWidth="1.2" opacity="0.6" />
        <path
          d="M110 20V50M110 170V200M20 110H50M170 110H200"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>

      {/* Right Contour Ribbons + Location Pin Shield Motif */}
      <svg
        className="hidden md:block absolute right-8 top-8 h-36 w-36 text-emerald-500/18"
        viewBox="0 0 140 140"
        fill="none"
      >
        <path
          d="M70 16L114 33V65C114 91 95 113 70 122C45 113 26 91 26 65V33L70 16Z"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path
          d="M54 69L66 81L89 56"
          stroke="var(--brand-orange)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
