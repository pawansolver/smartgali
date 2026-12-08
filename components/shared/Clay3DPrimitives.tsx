"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Box, Smartphone, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface IsometricSunlitBackdropProps {
  tone?: "warm" | "orange" | "green";
  className?: string;
}

/**
 * Pastel sunlit isometric tile & diagonal afternoon light beam studio backdrop,
 * matching the warm tactile 3D diorama aesthetic across SmartGali sections.
 */
export function IsometricSunlitBackdrop({
  tone = "warm",
  className,
}: IsometricSunlitBackdropProps) {
  const accentGlow =
    tone === "green"
      ? "rgba(22, 163, 74, 0.08)"
      : tone === "orange"
        ? "rgba(234, 124, 36, 0.09)"
        : "rgba(234, 124, 36, 0.06)";

  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden select-none",
        className
      )}
      aria-hidden="true"
    >
      {/* Subtle Isometric Architectural Tile Mesh */}
      <div className="isometric-floor-grid absolute inset-0 opacity-75" />

      {/* Warm Afternoon Sunlight Glows */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(52% 62% at 80% 18%, ${accentGlow} 0%, transparent 72%), radial-gradient(45% 55% at 15% 84%, rgba(22, 163, 74, 0.06) 0%, transparent 70%)`,
        }}
      />

      {/* Diagonal Sunbeams Across Isometric Floor */}
      <div
        className="absolute -top-28 right-[8%] h-[155%] w-40 rotate-[24deg] opacity-60 blur-2xl"
        style={{
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.85) 0%, rgba(255,237,213,0.28) 52%, transparent 92%)",
        }}
      />
      <div
        className="hidden md:block absolute -top-20 right-[26%] h-[145%] w-24 rotate-[24deg] opacity-50 blur-xl"
        style={{
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0.18) 60%, transparent 92%)",
        }}
      />
    </div>
  );
}

export interface DioramaFloatingProp {
  title: string;
  subtitle: string;
  tag: string;
  coinLabel?: string;
  conveyorLabel?: string;
}

interface Diorama3DStageProps {
  src: string;
  alt: string;
  floatingProp?: DioramaFloatingProp;
  accent?: "orange" | "green";
  children?: ReactNode;
  className?: string;
}

/**
 * Interactive 3D Claymorphic Isometric Diorama Stage:
 * displays a clean, unobstructed Blender/Pixar-style sunlit 3D scene with smooth parallax tilt.
 */
export function Diorama3DStage({
  src,
  alt,
  children,
  className,
}: Diorama3DStageProps) {
  const prefersReduced = useReducedMotion();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-y * 6).toFixed(2)),
      ry: Number((x * 8).toFixed(2)),
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn("relative mx-auto w-full max-w-[500px]", className)}
      style={{ perspective: "1200px" }}
    >
      {/* Main Tilting 3D Clay Diorama Frame */}
      <div
        className="relative transition-transform duration-300 ease-out"
        style={{
          transform: prefersReduced
            ? undefined
            : `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transformStyle: "preserve-3d",
        }}
      >
        {/* Seamless Soft-Edged Matte Clay Container */}
        <motion.div
          animate={
            prefersReduced
              ? undefined
              : {
                  y: [0, -5, 0],
                }
          }
          transition={{
            duration: 5.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.85rem] bg-[#F5F2EB] shadow-[0_22px_50px_-16px_rgba(15,23,42,0.14),0_8px_20px_-8px_rgba(234,124,36,0.1)]"
        >
          <Image
            src={src}
            alt={alt}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 520px"
            className="object-contain select-none"
          />

          {/* Soft Radial Edge Blend */}
          <div
            className="pointer-events-none absolute inset-0 rounded-[1.85rem]"
            style={{
              boxShadow: "inset 0 0 28px 10px rgba(245, 242, 235, 0.72)",
            }}
            aria-hidden="true"
          />
        </motion.div>
      </div>

      {/* Optional Slot Underneath Diorama */}
      {children ? <div className="relative z-20 mt-3">{children}</div> : null}
    </div>
  );
}

interface ClayQuickActionOption {
  id: string;
  label: string;
  href: string;
}

interface ClayQuickActionBarProps {
  prefixLabel: string;
  placeholder: string;
  options: ClayQuickActionOption[];
  ctaAriaLabel?: string;
}

/**
 * Tactile 3D Pill Action Bar modeled cleanly on the video's iconic capsule input:
 * lets visitors pick a gali need (Services, Shops, Society, How It Works) or type a locality
 * and jump smoothly with a tactile 3D gradient orb button.
 */
export function ClayQuickActionBar({
  prefixLabel,
  placeholder,
  options,
  ctaAriaLabel = "Explore selected SmartGali module",
}: ClayQuickActionBarProps) {
  const router = useRouter();
  const [selectedId, setSelectedId] = useState(options[0]?.id || "services");
  const [query, setQuery] = useState("");
  const currentOption =
    options.find((o) => o.id === selectedId) || options[0];

  const handleGo = () => {
    if (!currentOption) return;
    router.push(currentOption.href);
  };

  return (
    <div className="space-y-2.5">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleGo();
        }}
        className="clay-pill flex flex-wrap sm:flex-nowrap items-center gap-2 rounded-2xl sm:rounded-full border border-white/95 bg-white p-1.5 pl-3.5 shadow-[0_18px_40px_-14px_rgba(15,23,42,0.14),0_4px_12px_-2px_rgba(234,124,36,0.08),inset_0_2px_0_rgba(255,255,255,1),inset_0_-3px_0_rgba(15,23,42,0.05)]"
      >
        <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-2.5 py-1 text-xs font-extrabold text-[#C2410C] shrink-0 border border-orange-200/60">
          <Sparkles className="h-3.5 w-3.5 text-[var(--brand-orange)]" />
          {prefixLabel}
        </span>

        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          aria-label={placeholder}
          className="min-w-[140px] flex-1 bg-transparent px-2 py-2 text-sm font-medium text-[#0F172A] placeholder:text-slate-400 focus:outline-none"
        />

        <button
          type="submit"
          aria-label={ctaAriaLabel}
          className="clay-cta-orb ml-auto inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-[#fb923c] via-[#ea7c24] to-[#c2410c] text-white shadow-[0_8px_18px_-4px_rgba(234,124,36,0.55),inset_0_2px_2px_rgba(255,255,255,0.55)] transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer"
        >
          <ArrowRight className="h-4 w-4 stroke-[2.5]" />
        </button>
      </form>

      {/* Tactile 3D Quick-Module Selector Chips */}
      <div className="flex flex-wrap items-center gap-1.5">
        {options.map((opt) => {
          const active = opt.id === selectedId;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => setSelectedId(opt.id)}
              className={cn(
                "rounded-full px-3 py-1 text-xs font-bold transition-all cursor-pointer",
                active
                  ? "bg-[var(--brand-orange)] text-white shadow-[0_6px_14px_-4px_rgba(234,124,36,0.45)]"
                  : "border border-white/90 bg-white/95 text-slate-700 shadow-[0_4px_10px_-4px_rgba(15,23,42,0.12)] hover:bg-white hover:text-[#0F172A]"
              )}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

interface DioramaSceneOption {
  id: string;
  label: string;
  src: string;
  alt: string;
}

interface Solution3DHeroStageProps {
  dioramaSrc: string;
  dioramaAlt: string;
  dioramaScenes?: DioramaSceneOption[];
  accent?: "orange" | "green";
  floatingTitle: string;
  floatingDesc: string;
  floatingTag: string;
  coinLabel: string;
  conveyorLabel: string;
  leftPhoneSrc: string;
  leftPhoneAlt: string;
  rightPhoneSrc: string;
  rightPhoneAlt: string;
}

/**
 * Shared 3D Sunlit Clay Diorama <-> Dual App Screens Showcase Stage
 * used across Services, Business, Society, and How It Works pages.
 */
export function Solution3DHeroStage({
  dioramaSrc,
  dioramaAlt,
  dioramaScenes,
  accent = "orange",
  floatingTitle,
  floatingDesc,
  floatingTag,
  coinLabel,
  conveyorLabel,
  leftPhoneSrc,
  leftPhoneAlt,
  rightPhoneSrc,
  rightPhoneAlt,
}: Solution3DHeroStageProps) {
  const [viewMode, setViewMode] = useState<"3d" | "screens">("3d");
  const [sceneIndex, setSceneIndex] = useState(0);

  const activeScene = dioramaScenes?.[sceneIndex];
  const currentDioramaSrc = activeScene?.src || dioramaSrc;
  const currentDioramaAlt = activeScene?.alt || dioramaAlt;

  const badgeGradient =
    accent === "green"
      ? "bg-[var(--brand-green)] shadow-[0_14px_32px_-8px_rgba(22,163,74,0.4)]"
      : "bg-[var(--brand-orange)] shadow-[0_14px_32px_-8px_rgba(234,124,36,0.45)]";

  return (
    <div className="mt-6 space-y-3">
      <div className="relative overflow-hidden rounded-[2.2rem] border border-white/95 bg-gradient-to-br from-[#F7F4ED] via-[#FBF9F5] to-[#F2EEE5] px-4 pt-5 pb-6 sm:px-8 sm:pt-6 sm:pb-7 shadow-[0_24px_60px_-18px_rgba(15,23,42,0.14),inset_0_2px_0_rgba(255,255,255,0.95)]">
        <IsometricSunlitBackdrop tone={accent} />

        {/* Scene / View Toggle Controls */}
        <div className="relative z-20 mb-4 flex flex-wrap items-center justify-between gap-2">
          {viewMode === "3d" && dioramaScenes && dioramaScenes.length > 0 ? (
            <div className="clay-pill inline-flex flex-wrap items-center gap-1 rounded-full border border-white/95 bg-white/95 p-1">
              {dioramaScenes.map((sc, idx) => (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => setSceneIndex(idx)}
                  className={cn(
                    "rounded-full px-3 py-1 text-xs font-bold transition-all cursor-pointer",
                    idx === sceneIndex
                      ? "bg-[var(--brand-orange)] text-white shadow-xs"
                      : "text-slate-600 hover:bg-stone-100 hover:text-[#0F172A]"
                  )}
                >
                  {sc.label}
                </button>
              ))}
            </div>
          ) : (
            <span className="hidden sm:inline-block" />
          )}

          <div className="clay-pill inline-flex items-center gap-1 rounded-full border border-white/95 bg-white/95 p-1 mx-auto sm:mx-0">
            <button
              type="button"
              onClick={() => setViewMode("3d")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-all cursor-pointer",
                viewMode === "3d"
                  ? "bg-[#0F172A] text-white shadow-sm"
                  : "text-slate-600 hover:bg-stone-100 hover:text-[#0F172A]"
              )}
            >
              <Box className="h-3.5 w-3.5" />
              <span>3D Isometric Scene</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("screens")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-all cursor-pointer",
                viewMode === "screens"
                  ? "bg-[#0F172A] text-white shadow-sm"
                  : "text-slate-600 hover:bg-stone-100 hover:text-[#0F172A]"
              )}
            >
              <Smartphone className="h-3.5 w-3.5" />
              <span>App Screens</span>
            </button>
          </div>
        </div>

        <div className="relative z-10">
          {viewMode === "3d" ? (
            <Diorama3DStage
              src={currentDioramaSrc}
              alt={currentDioramaAlt}
              accent={accent}
              className="max-w-[490px]"
              floatingProp={{
                title: floatingTitle,
                subtitle: floatingDesc,
                tag: floatingTag,
                coinLabel,
                conveyorLabel,
              }}
            />
          ) : (
            <div className="relative mx-auto flex max-w-4xl flex-col sm:flex-row items-center sm:items-end justify-center gap-6 sm:gap-12 py-2">
              <div className="relative flex flex-col items-center">
                <div className="w-[210px] sm:w-[244px] overflow-hidden rounded-[2rem] bg-white shadow-[0_22px_50px_-14px_rgba(15,23,42,0.25)] transition-transform duration-300 hover:-translate-y-1">
                  <Image
                    src={leftPhoneSrc}
                    alt={leftPhoneAlt}
                    width={380}
                    height={760}
                    priority
                    className="h-auto w-full object-contain"
                  />
                </div>

                <div
                  className={cn(
                    "hidden sm:flex items-center gap-3 rounded-2xl px-4 py-3 text-white sm:absolute sm:-left-14 sm:top-20 sm:w-[262px]",
                    badgeGradient
                  )}
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white p-1.5">
                    <Image
                      src="/images/logo-mark.png"
                      alt="SmartGali"
                      width={28}
                      height={28}
                      className="h-full w-full object-contain"
                    />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-xs font-extrabold">
                      {floatingTitle}
                    </div>
                    <div className="truncate text-[10px] text-white/90">
                      {floatingDesc}
                    </div>
                  </div>
                  <span className="shrink-0 rounded-lg bg-white px-2 py-1 text-[10px] font-bold text-[#0F172A]">
                    {floatingTag}
                  </span>
                </div>
              </div>

              <div className="w-[220px] sm:w-[260px] sm:-translate-y-4 overflow-hidden rounded-[2.1rem] bg-white shadow-[0_26px_58px_-14px_rgba(15,23,42,0.28)] transition-transform duration-300 hover:-translate-y-5">
                <Image
                  src={rightPhoneSrc}
                  alt={rightPhoneAlt}
                  width={400}
                  height={800}
                  priority
                  className="h-auto w-full object-contain"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
