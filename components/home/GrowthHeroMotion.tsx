"use client";

import { motion, useReducedMotion } from "framer-motion";
import { TrendingUp } from "lucide-react";

interface GrowthHeroMotionProps {
  badgeLabel?: string;
  captionLabel?: string;
}

const BARS = [
  { x: 142, baseHeight: 38, delay: 0.0 },
  { x: 186, baseHeight: 62, delay: 0.14 },
  { x: 230, baseHeight: 92, delay: 0.28 },
  { x: 274, baseHeight: 132, delay: 0.42 },
  { x: 318, baseHeight: 82, delay: 0.56 },
];

/**
 * Watermark-free, 60fps crisp vector-3D animation inspired by SmartGali Business Growth:
 * rendered in official SmartGali Brand Orange (#ea7c24) inside a sunlit tactile clay frame.
 */
export function GrowthHeroMotion({
  badgeLabel = "Local Business & Neighbourhood Growth",
  captionLabel = "Helping every gali shop, expert & society scale faster",
}: GrowthHeroMotionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      {/* Sunlit 3D Tactile Clay Card Container */}
      <div className="relative overflow-hidden rounded-[2.2rem] border border-white/95 bg-gradient-to-br from-[#FFFFFF] via-[#FFFDFB] to-[#FFF5EB] p-5 sm:p-7 shadow-[0_28px_64px_-16px_rgba(15,23,42,0.16),0_12px_28px_-10px_rgba(234,124,36,0.18),inset_0_2px_0_rgba(255,255,255,1),inset_0_-4px_0_rgba(234,124,36,0.1)]">
        {/* Subtle Warm Sunbeam Glow */}
        <div
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-orange-200/35 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-emerald-200/20 blur-3xl"
          aria-hidden="true"
        />

        {/* Top Pill Header */}
        <div className="relative z-10 flex items-center justify-between gap-2 pb-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-orange-200/70 bg-orange-50/90 px-3 py-1 text-[11px] font-extrabold text-[#C2410C] shadow-2xs">
            <TrendingUp className="h-3.5 w-3.5 text-[var(--brand-orange)]" />
            <span>{badgeLabel}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-[var(--brand-green)] border border-emerald-200/70">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand-green)] animate-pulse" />
            SmartGali 3D
          </span>
        </div>

        {/* Center 3D Coin Medallion + Animated Orange Growth Scene */}
        <div className="relative z-10 mx-auto my-2 flex aspect-[4/3] max-h-[340px] w-full items-center justify-center">
          {/* Soft Circular 3D Clay Coin Halo Behind Figure */}
          <div
            className="pointer-events-none absolute h-[270px] w-[270px] sm:h-[310px] sm:w-[310px] rounded-full border-[6px] border-white bg-gradient-to-br from-[#FFF4E8] via-[#FFFFFF] to-[#FFE7CE] shadow-[0_24px_48px_-14px_rgba(234,124,36,0.28),inset_0_4px_12px_rgba(255,255,255,0.95),inset_0_-6px_14px_rgba(234,124,36,0.16)]"
            aria-hidden="true"
          />

          <svg
            viewBox="0 0 400 360"
            className="relative z-10 h-full w-full max-w-[380px] drop-shadow-[0_14px_24px_rgba(234,124,36,0.24)]"
            role="img"
            aria-label="Animated orange business growth graphic showing rising bars, upward arrow, and flying founder figure"
          >
            <defs>
              <linearGradient
                id="sgOrangeMain"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#FB923C" />
                <stop offset="55%" stopColor="#EA7C24" />
                <stop offset="100%" stopColor="#C2410C" />
              </linearGradient>
              <linearGradient
                id="sgOrangeBars"
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#F97316" />
                <stop offset="100%" stopColor="#D96B16" />
              </linearGradient>
            </defs>

            {/* 5 Animated Rising Chart Bars */}
            {BARS.map((bar) => {
              const yBottom = 326;
              return (
                <motion.rect
                  key={bar.x}
                  x={bar.x}
                  width="30"
                  rx="4"
                  fill="url(#sgOrangeBars)"
                  initial={{
                    y: yBottom - bar.baseHeight,
                    height: bar.baseHeight,
                  }}
                  animate={
                    prefersReduced
                      ? { y: yBottom - bar.baseHeight, height: bar.baseHeight }
                      : {
                          y: [
                            yBottom - bar.baseHeight * 0.35,
                            yBottom - bar.baseHeight,
                            yBottom - bar.baseHeight * 0.92,
                            yBottom - bar.baseHeight * 0.35,
                          ],
                          height: [
                            bar.baseHeight * 0.35,
                            bar.baseHeight,
                            bar.baseHeight * 0.92,
                            bar.baseHeight * 0.35,
                          ],
                        }
                  }
                  transition={{
                    duration: 3.2,
                    delay: bar.delay,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              );
            })}

            {/* Sweeping Upward Diagonal Growth Arrow */}
            <motion.g
              animate={
                prefersReduced
                  ? undefined
                  : {
                      scale: [0.97, 1.02, 0.97],
                      translateX: [0, 3, 0],
                      translateY: [0, -3, 0],
                    }
              }
              transition={{
                duration: 3.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{ transformOrigin: "215px 195px" }}
            >
              <path
                d="M90 326 C145 258, 214 176, 294 86 L264 66 L362 32 L346 130 L318 108 C236 202, 162 276, 98 326 Z"
                fill="url(#sgOrangeMain)"
              />
            </motion.g>

            {/* Flying Hero Silhouette with Business Tie & Flowing Cape (100% Clean, No Watermark) */}
            <motion.g
              animate={
                prefersReduced
                  ? undefined
                  : {
                      translateX: [0, 7, 0],
                      translateY: [0, -8, 0],
                    }
              }
              transition={{
                duration: 2.8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              {/* Head */}
              <circle cx="191" cy="54" r="19" fill="url(#sgOrangeMain)" />

              {/* Body, Outstretched Forward Arm & Trailing Legs */}
              <path
                d="M196 78 C207 78, 232 62, 260 44 C269 38, 281 46, 273 56 C256 76, 224 98, 206 106 L160 156 C153 163, 141 159, 145 148 L156 122 L120 152 C112 159, 100 151, 108 140 L158 88 C170 77, 184 78, 196 78 Z"
                fill="url(#sgOrangeMain)"
              />

              {/* Crisp White Collar & Tie Accent */}
              <path
                d="M174 87 L193 84 L182 95 Z"
                fill="#FFFFFF"
                opacity="0.95"
              />
              <path
                d="M181 95 L165 110 L159 109 L175 93 Z"
                fill="#FFFFFF"
                opacity="0.92"
              />

              {/* Animated Flowing Cape */}
              <motion.path
                d="M168 83 C136 74, 94 74, 46 112 C62 117, 74 128, 92 126 C114 122, 134 108, 158 96 Z"
                fill="url(#sgOrangeMain)"
                animate={
                  prefersReduced
                    ? undefined
                    : {
                        d: [
                          "M168 83 C136 74, 94 74, 46 112 C62 117, 74 128, 92 126 C114 122, 134 108, 158 96 Z",
                          "M168 83 C134 66, 92 84, 42 104 C58 118, 76 130, 96 122 C118 114, 136 106, 158 96 Z",
                          "M168 83 C136 74, 94 74, 46 112 C62 117, 74 128, 92 126 C114 122, 134 108, 158 96 Z",
                        ],
                      }
                }
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </motion.g>
          </svg>
        </div>

        {/* Bottom Subtle 3D Status Pill */}
        <div className="relative z-10 mt-1 flex items-center justify-center">
          <div className="rounded-full border border-orange-200/60 bg-white/95 px-4 py-1.5 text-center text-xs font-semibold text-slate-600 shadow-xs">
            {captionLabel}
          </div>
        </div>
      </div>
    </div>
  );
}
