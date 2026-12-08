"use client";

interface ModuleVectorArtProps {
  id: string;
  isActive?: boolean;
  className?: string;
}

/**
 * Custom brand-aligned SVG vector illustrations for each SmartGali neighbourhood module.
 */
export function ModuleVectorArt({
  id,
  isActive = false,
  className = "h-16 w-20",
}: ModuleVectorArtProps) {
  switch (id) {
    case "services":
      return (
        <svg
          viewBox="0 0 96 76"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          {/* Ambient backdrop blob */}
          <rect
            x="10"
            y="8"
            width="76"
            height="60"
            rx="20"
            fill={isActive ? "#FFF7ED" : "#ECFDF5"}
          />
          {/* Toolbox / Service Shield Card */}
          <rect
            x="22"
            y="24"
            width="46"
            height="34"
            rx="8"
            fill="#FFFFFF"
            stroke="#0F172A"
            strokeWidth="2.2"
          />
          {/* Toolbox handle */}
          <path
            d="M37 24V20C37 17.8 38.8 16 41 16H49C51.2 16 53 17.8 53 20V24"
            stroke="#0F172A"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          {/* Orange lid accent */}
          <path
            d="M22 32C22 27.6 25.6 24 30 24H60C64.4 24 68 27.6 68 32V35H22V32Z"
            fill="var(--brand-orange)"
          />
          {/* Wrench vector inside */}
          <path
            d="M39.5 41.5L47.5 49.5M47.5 41.5C49.2 39.8 51.8 39.7 53.5 41L50.8 43.7L52.8 45.7L55.5 43C56.8 44.7 56.7 47.3 55 49C53.2 50.8 50.4 50.8 48.6 49.1L40.6 41.1C38.8 42.8 36.2 42.7 34.5 41L37.2 38.3L35.2 36.3L32.5 39C31.2 37.3 31.3 34.7 33 33C34.8 31.2 37.6 31.2 39.4 32.9"
            stroke="#0F172A"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* 4-Digit Safety PIN Verified Shield */}
          <path
            d="M71 14L82 18.2V26.5C82 32.4 77.3 37.6 71 39.4C64.7 37.6 60 32.4 60 26.5V18.2L71 14Z"
            fill="var(--brand-green)"
            stroke="#FFFFFF"
            strokeWidth="2"
          />
          <path
            d="M66.8 26.5L69.8 29.5L75.6 23.6"
            stroke="#FFFFFF"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Sparkles */}
          <circle cx="17" cy="20" r="2.5" fill="var(--brand-orange)" />
          <circle cx="77" cy="52" r="2.2" fill="var(--brand-green)" />
        </svg>
      );

    case "business":
      return (
        <svg
          viewBox="0 0 96 76"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <rect
            x="10"
            y="8"
            width="76"
            height="60"
            rx="20"
            fill={isActive ? "#FFF7ED" : "#ECFDF5"}
          />
          {/* Shop Building Body */}
          <rect
            x="22"
            y="30"
            width="50"
            height="32"
            rx="5"
            fill="#FFFFFF"
            stroke="#0F172A"
            strokeWidth="2.2"
          />
          {/* Store Window */}
          <rect
            x="28"
            y="39"
            width="20"
            height="14"
            rx="3"
            fill="#DCFCE7"
            stroke="#16A34A"
            strokeWidth="1.8"
          />
          {/* Shelves / Products in window */}
          <path
            d="M32 46H44M33 49H43"
            stroke="var(--brand-green)"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          {/* Shop Door */}
          <rect
            x="53"
            y="39"
            width="13"
            height="23"
            rx="2.5"
            fill="#FFEDD5"
            stroke="#0F172A"
            strokeWidth="1.8"
          />
          <circle cx="62.5" cy="51" r="1.3" fill="#0F172A" />
          {/* Striped Market Awning */}
          <path
            d="M18 28L23 18H71L76 28C76 31.3 73.3 34 70 34C67.6 34 65.5 32.5 64.6 30.5C63.7 32.5 61.6 34 59.2 34C56.8 34 54.7 32.5 53.8 30.5C52.9 32.5 50.8 34 48.4 34C46 34 43.9 32.5 43 30.5C42.1 32.5 40 34 37.6 34C35.2 34 33.1 32.5 32.2 30.5C31.3 32.5 29.2 34 26.8 34C21.9 34 18 31.3 18 28Z"
            fill="var(--brand-orange)"
            stroke="#0F172A"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Awning white stripes */}
          <path
            d="M34 19L32 30M47 19V30M60 19L62 30"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          {/* Delivery / Price Tag Floating Pill */}
          <circle
            cx="75"
            cy="20"
            r="9.5"
            fill="var(--brand-green)"
            stroke="#FFFFFF"
            strokeWidth="2"
          />
          <path
            d="M72 17H78M72 20H77.5M74.5 17C76.2 17 77 18.2 76.6 19.6C76.2 20.8 74.8 21.4 72.8 21.5L77 25"
            stroke="#FFFFFF"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "society":
      return (
        <svg
          viewBox="0 0 96 76"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <rect
            x="10"
            y="8"
            width="76"
            height="60"
            rx="20"
            fill={isActive ? "#FFF7ED" : "#ECFDF5"}
          />
          {/* Left Apartment Tower */}
          <rect
            x="20"
            y="22"
            width="24"
            height="38"
            rx="4"
            fill="#FFFFFF"
            stroke="#0F172A"
            strokeWidth="2.1"
          />
          {/* Right Apartment Tower */}
          <rect
            x="44"
            y="15"
            width="26"
            height="45"
            rx="4"
            fill="#F8FAFC"
            stroke="#0F172A"
            strokeWidth="2.1"
          />
          {/* Building Windows */}
          <rect x="25" y="28" width="5" height="5" rx="1" fill="var(--brand-green)" />
          <rect x="34" y="28" width="5" height="5" rx="1" fill="#DCFCE7" />
          <rect x="25" y="37" width="5" height="5" rx="1" fill="#DCFCE7" />
          <rect x="34" y="37" width="5" height="5" rx="1" fill="var(--brand-orange)" />
          <rect x="50" y="22" width="6" height="5" rx="1" fill="var(--brand-orange)" />
          <rect x="59" y="22" width="6" height="5" rx="1" fill="#FFEDD5" />
          <rect x="50" y="31" width="6" height="5" rx="1" fill="#DCFCE7" />
          <rect x="59" y="31" width="6" height="5" rx="1" fill="var(--brand-green)" />
          {/* Automated Boom Barrier Gate */}
          <rect
            x="64"
            y="45"
            width="10"
            height="15"
            rx="2.5"
            fill="var(--brand-orange)"
            stroke="#0F172A"
            strokeWidth="1.9"
          />
          <path
            d="M64 49L28 43"
            stroke="#0F172A"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M60 48.3L53 47.2M46 46L39 44.8"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Live Sync RWA Badge */}
          <circle
            cx="74"
            cy="22"
            r="9"
            fill="var(--brand-green)"
            stroke="#FFFFFF"
            strokeWidth="2"
          />
          <path
            d="M70 22.2L72.8 25L78.2 19.4"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "chat":
      return (
        <svg
          viewBox="0 0 96 76"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <rect
            x="10"
            y="8"
            width="76"
            height="60"
            rx="20"
            fill={isActive ? "#FFF7ED" : "#ECFDF5"}
          />
          {/* Back Green Bubble */}
          <path
            d="M36 17H70C74.4 17 78 20.6 78 25V41C78 45.4 74.4 49 70 49H64L70 56L56 49H36C31.6 49 28 45.4 28 41V25C28 20.6 31.6 17 36 17Z"
            fill="var(--brand-green)"
            stroke="#0F172A"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M42 29H64M42 36H58"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {/* Front White & Orange Bubble */}
          <path
            d="M23 29H53C56.9 29 60 32.1 60 36V49C60 52.9 56.9 56 53 56H33L22 63L25 56H23C19.1 56 16 52.9 16 49V36C16 32.1 19.1 29 23 29Z"
            fill="#FFFFFF"
            stroke="#0F172A"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          {/* Orange Accent Dot + Typing Dots */}
          <circle cx="29" cy="42.5" r="3" fill="var(--brand-orange)" />
          <circle cx="38" cy="42.5" r="3" fill="var(--brand-orange)" opacity="0.7" />
          <circle cx="47" cy="42.5" r="3" fill="var(--brand-green)" />
          {/* Live Online Pulse */}
          <circle cx="77" cy="18" r="4.5" fill="var(--brand-orange)" stroke="#FFFFFF" strokeWidth="1.8" />
        </svg>
      );

    case "feed":
      return (
        <svg
          viewBox="0 0 96 76"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <rect
            x="10"
            y="8"
            width="76"
            height="60"
            rx="20"
            fill={isActive ? "#FFF7ED" : "#ECFDF5"}
          />
          {/* Feed Post Card */}
          <rect
            x="21"
            y="16"
            width="48"
            height="46"
            rx="8"
            fill="#FFFFFF"
            stroke="#0F172A"
            strokeWidth="2.1"
          />
          {/* Author Row */}
          <circle cx="30" cy="25" r="4" fill="var(--brand-orange)" />
          <path
            d="M38 23.5H57M38 27.5H50"
            stroke="#0F172A"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Photo / Update Banner inside Post */}
          <rect
            x="27"
            y="33"
            width="36"
            height="16"
            rx="4"
            fill="#DCFCE7"
            stroke="#16A34A"
            strokeWidth="1.6"
          />
          {/* Megaphone / Mountain glyph inside card */}
          <path
            d="M31 45L38 39L43 43L49 37L58 45"
            stroke="var(--brand-green)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Like & Comment Footer */}
          <path
            d="M31 55.5C31 54.4 31.9 53.5 33 53.5C33.8 53.5 34.5 54 34.8 54.6C35.1 54 35.8 53.5 36.6 53.5C37.7 53.5 38.6 54.4 38.6 55.5C38.6 57.3 34.8 59.3 34.8 59.3C34.8 59.3 31 57.3 31 55.5Z"
            fill="var(--brand-orange)"
          />
          <path
            d="M44 56H59"
            stroke="#94A3B8"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          {/* Pin-Matched Location Pin Overlay */}
          <path
            d="M73 16C68.6 16 65 19.6 65 24C65 29.8 73 38 73 38C73 38 81 29.8 81 24C81 19.6 77.4 16 73 16Z"
            fill="var(--brand-orange)"
            stroke="#0F172A"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <circle cx="73" cy="24" r="3" fill="#FFFFFF" />
        </svg>
      );

    case "events":
      return (
        <svg
          viewBox="0 0 96 76"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <rect
            x="10"
            y="8"
            width="76"
            height="60"
            rx="20"
            fill={isActive ? "#FFF7ED" : "#ECFDF5"}
          />
          {/* Calendar Card */}
          <rect
            x="22"
            y="19"
            width="48"
            height="42"
            rx="8"
            fill="#FFFFFF"
            stroke="#0F172A"
            strokeWidth="2.2"
          />
          {/* Calendar Orange Header */}
          <path
            d="M22 27C22 22.6 25.6 19 30 19H62C66.4 19 70 22.6 70 27V31H22V27Z"
            fill="var(--brand-orange)"
          />
          {/* Calendar Rings */}
          <path
            d="M35 14V22M57 14V22"
            stroke="#0F172A"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          {/* Event Grid Squares */}
          <rect x="29" y="37" width="8" height="7" rx="2" fill="#E2E8F0" />
          <rect x="42" y="37" width="8" height="7" rx="2" fill="var(--brand-green)" />
          <rect x="55" y="37" width="8" height="7" rx="2" fill="#FFEDD5" />
          <rect x="29" y="48" width="8" height="7" rx="2" fill="#DCFCE7" />
          <rect x="42" y="48" width="8" height="7" rx="2" fill="#E2E8F0" />
          <rect x="55" y="48" width="8" height="7" rx="2" fill="var(--brand-orange)" />
          {/* RSVP Check Ticket Badge */}
          <circle
            cx="72"
            cy="52"
            r="10"
            fill="var(--brand-green)"
            stroke="#FFFFFF"
            strokeWidth="2.2"
          />
          <path
            d="M67.8 52.2L70.8 55.2L76.4 49.4"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "parking":
      return (
        <svg
          viewBox="0 0 96 76"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <rect
            x="10"
            y="8"
            width="76"
            height="60"
            rx="20"
            fill={isActive ? "#FFF7ED" : "#ECFDF5"}
          />
          {/* Dashed Parking Bay */}
          <rect
            x="21"
            y="18"
            width="54"
            height="42"
            rx="8"
            fill="#FFFFFF"
            stroke="#94A3B8"
            strokeWidth="1.8"
            strokeDasharray="4 3"
          />
          {/* P Slot Sign Badge */}
          <rect
            x="24"
            y="13"
            width="20"
            height="20"
            rx="6"
            fill="var(--brand-green)"
            stroke="#FFFFFF"
            strokeWidth="2"
          />
          <path
            d="M31 28V18H35.5C37.4 18 38.8 19.3 38.8 21.1C38.8 22.9 37.4 24.2 35.5 24.2H31"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Sleek Hatchback Car */}
          <path
            d="M29 44L34 35C35.2 33 37.3 32 39.6 32H55.5C57.8 32 59.9 33 61.1 35L66 44H29Z"
            fill="#FFEDD5"
            stroke="#0F172A"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <rect
            x="25"
            y="43"
            width="45"
            height="12"
            rx="5"
            fill="var(--brand-orange)"
            stroke="#0F172A"
            strokeWidth="2"
          />
          {/* Headlights & Grille */}
          <circle cx="32" cy="49" r="2.2" fill="#FFFFFF" />
          <circle cx="63" cy="49" r="2.2" fill="#FFFFFF" />
          <path d="M41 49H54" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
          {/* Tires */}
          <rect x="29" y="54" width="8" height="5" rx="2" fill="#0F172A" />
          <rect x="58" y="54" width="8" height="5" rx="2" fill="#0F172A" />
          {/* Sensor Wave */}
          <path
            d="M69 24C71.5 25.5 73 27.8 73 30.5M66 27.5C67.4 28.4 68.3 29.7 68.3 31.2"
            stroke="var(--brand-green)"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );

    case "more":
    default:
      return (
        <svg
          viewBox="0 0 96 76"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <rect
            x="10"
            y="8"
            width="76"
            height="60"
            rx="20"
            fill={isActive ? "#FFF7ED" : "#ECFDF5"}
          />
          {/* Top-Left Mini Module: Polls */}
          <rect
            x="21"
            y="16"
            width="24"
            height="20"
            rx="5"
            fill="#FFFFFF"
            stroke="#0F172A"
            strokeWidth="2"
          />
          <path
            d="M27 31V26M33 31V22M39 31V24"
            stroke="var(--brand-orange)"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          {/* Top-Right Mini Module: Billing / Docs */}
          <rect
            x="51"
            y="16"
            width="24"
            height="20"
            rx="5"
            fill="var(--brand-green)"
            stroke="#0F172A"
            strokeWidth="2"
          />
          <path
            d="M57 23H69M57 28H65"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          {/* Bottom-Left Mini Module: Helpdesk */}
          <rect
            x="21"
            y="41"
            width="24"
            height="20"
            rx="5"
            fill="#FFEDD5"
            stroke="#0F172A"
            strokeWidth="2"
          />
          <circle cx="33" cy="51" r="4.5" fill="var(--brand-orange)" />
          {/* Bottom-Right Mini Module: Unified Plus */}
          <rect
            x="51"
            y="41"
            width="24"
            height="20"
            rx="5"
            fill="#FFFFFF"
            stroke="#0F172A"
            strokeWidth="2"
          />
          <path
            d="M63 46V56M58 51H68"
            stroke="var(--brand-green)"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {/* Center Connector Hub */}
          <circle
            cx="48"
            cy="38.5"
            r="6"
            fill="var(--brand-orange)"
            stroke="#FFFFFF"
            strokeWidth="2"
          />
        </svg>
      );
  }
}
