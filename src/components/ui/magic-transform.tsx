import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play, Sparkles, Zap } from "lucide-react";
import type { TeamMember } from "../../data/team";

export interface MagicTransformProps {
  members: TeamMember[];
  badgeLabel?: string;
  axisColor?: string;
  stageHeight?: number;
  particleCount?: number;
}

const RESULT_PALETTES = [
  {
    cardBg: "from-[#E7F5DC] via-[#FFFFFF] to-[#D8EFC8]",
    border: "border-[#74A143]",
    badgeBg: "bg-[#4E6E2A] text-white",
    accentGlow: "rgba(78, 110, 42, 0.24)",
  },
  {
    cardBg: "from-[#DCF3EA] via-[#FFFFFF] to-[#CBEAD9]",
    border: "border-[#2A7B5C]",
    badgeBg: "bg-[#1D5E45] text-white",
    accentGlow: "rgba(42, 123, 92, 0.22)",
  },
  {
    cardBg: "from-[#F5F1D5] via-[#FFFFFF] to-[#EFE5B4]",
    border: "border-[#B58B2A]",
    badgeBg: "bg-[#8F6A16] text-white",
    accentGlow: "rgba(181, 139, 42, 0.22)",
  },
  {
    cardBg: "from-[#E2F2E8] via-[#FFFFFF] to-[#C8E8D6]",
    border: "border-[#3B8258]",
    badgeBg: "bg-[#265D3D] text-white",
    accentGlow: "rgba(59, 130, 88, 0.22)",
  },
  {
    cardBg: "from-[#EAF4D3] via-[#FFFFFF] to-[#D7EBAE]",
    border: "border-[#65922E]",
    badgeBg: "bg-[#466B1A] text-white",
    accentGlow: "rgba(101, 146, 46, 0.24)",
  },
];

interface ParticleSeed {
  id: number;
  yPct: number;
  dx: number;
  dy: number;
  size: number;
  duration: number;
  delay: number;
  color: string;
}

const PARTICLE_COLORS = [
  "#4E6E2A",
  "#84CC16",
  "#10B981",
  "#F59E0B",
  "#B4C791",
  "#22C55E",
];

const CARD_WIDTH = 250;
const CARD_GAP = 20;
const CARD_STEP = CARD_WIDTH + CARD_GAP;

export function MagicTransform({
  members,
  badgeLabel = "Team Profile",
  axisColor = "#4E6E2A",
  stageHeight = 400,
  particleCount = 18,
}: MagicTransformProps) {
  const prefersReduced = useReducedMotion();
  const [isPaused, setIsPaused] = useState(false);
  const [isBoosted, setIsBoosted] = useState(false);
  const [offsetPx, setOffsetPx] = useState(0);
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);

  const total = members.length;
  const trackSpan = total * CARD_STEP;

  const particles = useMemo<ParticleSeed[]>(
    () =>
      Array.from({ length: particleCount }, (_, i) => ({
        id: i,
        yPct: 14 + ((i * 37) % 72),
        dx: (((i % 2 === 0 ? 1 : -1) * (18 + ((i * 23) % 52)))),
        dy: (((i % 3 === 0 ? -1 : 1) * (10 + ((i * 17) % 28)))),
        size: 3 + (i % 4) * 1.4,
        duration: 1.0 + (i % 5) * 0.25,
        delay: (i % 7) * 0.16,
        color: PARTICLE_COLORS[i % PARTICLE_COLORS.length],
      })),
    [particleCount]
  );

  const stepNext = useCallback(() => {
    if (!trackSpan) return;
    setOffsetPx((prev) => (prev + CARD_STEP) % trackSpan);
  }, [trackSpan]);

  const stepPrev = useCallback(() => {
    if (!trackSpan) return;
    setOffsetPx((prev) => (prev - CARD_STEP + trackSpan) % trackSpan);
  }, [trackSpan]);

  useEffect(() => {
    if (prefersReduced || isPaused || !trackSpan) return;

    const pxPerSec = isBoosted ? 165 : 78;

    const tick = (now: number) => {
      if (lastTimeRef.current === null) {
        lastTimeRef.current = now;
      }
      const dt = (now - lastTimeRef.current) / 1000;
      lastTimeRef.current = now;

      setOffsetPx((prev) => (prev + dt * pxPerSec) % trackSpan);
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      lastTimeRef.current = null;
    };
  }, [prefersReduced, isPaused, isBoosted, trackSpan]);

  const activeIndex = total ? Math.floor(offsetPx / CARD_STEP) % total : 0;

  // Tripled sequence for seamless back-to-back ordered movement
  const loopedMembers = useMemo(
    () => [
      ...members.map((m, idx) => ({ member: m, origIdx: idx, copy: 0 })),
      ...members.map((m, idx) => ({ member: m, origIdx: idx, copy: 1 })),
      ...members.map((m, idx) => ({ member: m, origIdx: idx, copy: 2 })),
    ],
    [members]
  );

  if (!total) return null;

  // Reduced-motion fallback: clean horizontal row of colorful cards
  if (prefersReduced) {
    return (
      <div className="flex gap-5 overflow-x-auto pb-2">
        {members.map((m, i) => {
          const pal = RESULT_PALETTES[i % RESULT_PALETTES.length];
          return (
            <div
              key={m.name}
              style={{ width: CARD_WIDTH }}
              className={`shrink-0 overflow-hidden rounded-2xl border-2 ${pal.border} bg-gradient-to-br ${pal.cardBg} shadow-sm`}
            >
              <img
                src={m.image}
                alt={`${m.name} — ${m.role}`}
                loading="lazy"
                className="h-52 w-full object-cover object-top"
              />
              <div className="p-4">
                <span
                  className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold ${pal.badgeBg}`}
                >
                  {m.qualification}
                </span>
                <h3 className="mt-2 text-base font-bold text-[#182919]">
                  {m.name}
                </h3>
                <p className="mt-1 text-xs text-[#4E5B4E]">{m.role}</p>
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div
      role="region"
      aria-label={`${badgeLabel} continuous colorful card showcase`}
      tabIndex={0}
      onClick={() => setIsBoosted((b) => !b)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setIsBoosted((b) => !b);
        } else if (e.key === "ArrowRight") {
          stepNext();
        } else if (e.key === "ArrowLeft") {
          stepPrev();
        }
      }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      style={{ minHeight: stageHeight }}
      className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#DCE5CA] bg-gradient-to-r from-[#F5F7F0] via-[#FFFFFF] to-[#EEF5E6] p-4 sm:p-6 shadow-[0_14px_40px_rgba(24,41,25,0.06)] cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4E6E2A]"
    >
      {/* Top Stage Bar */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 border border-[#DCE5CA] px-3 py-1 text-[11px] font-semibold text-[#4E6E2A] shadow-2xs">
          <Sparkles className="h-3 w-3" />
          <span>{badgeLabel}</span>
        </span>

        <div
          className="flex items-center gap-1.5"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={() => setIsBoosted((b) => !b)}
            aria-label="Toggle movement speed"
            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
              isBoosted
                ? "border-[#4E6E2A] bg-[#4E6E2A] text-white"
                : "border-[#DCE5CA] bg-white text-[#4E5B4E] hover:bg-[#E7EFE0]"
            }`}
          >
            <Zap className="h-3 w-3" />
            <span>{isBoosted ? "Fast" : "Normal"}</span>
          </button>

          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            aria-label={isPaused ? "Resume animation" : "Pause animation"}
            className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#DCE5CA] bg-white text-[#1D3C20] hover:bg-[#E7EFE0] transition-colors cursor-pointer"
          >
            {isPaused ? (
              <Play className="h-3.5 w-3.5" />
            ) : (
              <Pause className="h-3.5 w-3.5" />
            )}
          </button>
        </div>
      </div>

      {/* Back-to-Back Ordered Colorful Cards Stream */}
      <div className="relative my-4 flex flex-1 items-center overflow-hidden">
        {/* Soft Left & Right Edge Fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-20 w-10 sm:w-16 bg-gradient-to-r from-[#F5F7F0] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-20 w-10 sm:w-16 bg-gradient-to-l from-[#EEF5E6] to-transparent"
        />

        {/* Ambient Center Glow & Particles */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 z-0 flex items-center justify-center"
        >
          <div
            className="h-56 w-56 rounded-full blur-3xl opacity-20"
            style={{ backgroundColor: axisColor }}
          />
          {particles.map((pt) => (
            <motion.span
              key={pt.id}
              initial={{ x: 0, opacity: 0, scale: 0.4 }}
              animate={{
                x: [0, pt.dx],
                y: [0, pt.dy],
                opacity: [0, 0.75, 0],
                scale: [0.4, 1.05, 0.2],
              }}
              transition={{
                duration: pt.duration,
                delay: pt.delay,
                repeat: Infinity,
                ease: "easeOut",
              }}
              style={{
                position: "absolute",
                top: `${pt.yPct}%`,
                left: "50%",
                width: pt.size,
                height: pt.size,
                borderRadius: "9999px",
                backgroundColor: pt.color,
                boxShadow: `0 0 8px ${pt.color}`,
              }}
            />
          ))}
        </div>

        {/* Continuous Back-to-Back Track */}
        <div
          style={{
            transform: `translate3d(${-offsetPx}px, 0, 0)`,
            willChange: "transform",
          }}
          className="relative z-10 flex items-stretch py-2"
        >
          {loopedMembers.map(({ member, origIdx, copy }) => {
            const pal = RESULT_PALETTES[origIdx % RESULT_PALETTES.length];
            return (
              <div
                key={`${member.name}-${copy}-${origIdx}`}
                style={{
                  width: CARD_WIDTH,
                  marginRight: CARD_GAP,
                  boxShadow: `0 14px 32px ${pal.accentGlow}`,
                }}
                className={`shrink-0 overflow-hidden rounded-2xl border-2 ${pal.border} bg-gradient-to-br ${pal.cardBg} transition-transform duration-300 hover:-translate-y-1.5`}
              >
                <div className="relative h-48 overflow-hidden bg-[#EAEFD9]">
                  <img
                    src={member.image}
                    alt={`${member.name} — ${member.role}`}
                    draggable={false}
                    className="h-full w-full object-cover object-top"
                  />
                  <span
                    className={`absolute right-2.5 top-2.5 rounded-full px-2.5 py-0.5 text-[10px] font-bold shadow-xs ${pal.badgeBg}`}
                  >
                    0{origIdx + 1}
                  </span>
                </div>

                <div className="p-4 text-left">
                  <span
                    className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold ${pal.badgeBg}`}
                  >
                    {member.qualification}
                  </span>
                  <h3 className="mt-1.5 text-base font-extrabold text-[#182919] leading-snug">
                    {member.name}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-[#4E5B4E] line-clamp-2">
                    {member.role}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Controls & Order Indicators */}
      <div
        className="relative z-20 flex items-center justify-between gap-3 pt-2 border-t border-[#E4EBE0]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={stepPrev}
          aria-label="Previous team member"
          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#DCE5CA] bg-white text-[#1D3C20] hover:bg-[#4E6E2A] hover:text-white transition-colors cursor-pointer"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {members.map((m, i) => (
            <button
              key={m.name}
              type="button"
              onClick={() => setOffsetPx(i * CARD_STEP)}
              aria-label={`Jump to ${m.name}`}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                i === activeIndex
                  ? "w-6 bg-[#4E6E2A]"
                  : "w-2 bg-[#DCE5CA] hover:bg-[#B4C791]"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={stepNext}
          aria-label="Next team member"
          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#DCE5CA] bg-white text-[#1D3C20] hover:bg-[#4E6E2A] hover:text-white transition-colors cursor-pointer"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
