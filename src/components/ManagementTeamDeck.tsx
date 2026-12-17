import { useCallback, useEffect, useState } from "react";
import { motion, useReducedMotion, type PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { TeamMember } from "../data/team";

interface ManagementTeamDeckProps {
  members: TeamMember[];
  labelPrefix?: string;
}

function getDeckMetrics(width: number) {
  if (width < 640) {
    return { step1: 46, step2: 80, cardW: 230, cardH: 345 };
  }
  if (width < 1024) {
    return { step1: 86, step2: 152, cardW: 268, cardH: 376 };
  }
  return { step1: 118, step2: 204, cardW: 292, cardH: 396 };
}

export function ManagementTeamDeck({
  members,
  labelPrefix = "management team member",
}: ManagementTeamDeckProps) {
  const total = members.length;
  const [activeIndex, setActiveIndex] = useState(() => Math.floor(total / 2));
  const [winWidth, setWinWidth] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth : 1200
  );
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onResize = () => setWinWidth(window.innerWidth);
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const stepPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const stepNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const handleDragEnd = (
    _: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -40 || info.velocity.x < -300) {
      stepNext();
    } else if (info.offset.x > 40 || info.velocity.x > 300) {
      stepPrev();
    }
  };

  if (!total) return null;

  // Accessible fallback when prefers-reduced-motion is active
  if (prefersReduced) {
    return (
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {members.map((m) => (
          <div key={m.name} className="overflow-hidden rounded-2xl tpl-card h-full">
            <img
              src={m.image}
              alt={`${m.name} — ${m.role}`}
              loading="lazy"
              className="h-60 w-full object-cover object-top"
            />
            <div className="p-4">
              <span className="inline-block rounded-full bg-[#E7EFE0] px-2.5 py-0.5 text-[10px] font-semibold text-[#4E6E2A]">
                {m.qualification}
              </span>
              <h3 className="mt-2 text-lg font-bold text-[#182919]">{m.name}</h3>
              <p className="mt-1 text-xs text-[#526052]">{m.role}</p>
            </div>
          </div>
        ))}
      </div>
    );
  }

  const { step1, step2, cardW, cardH } = getDeckMetrics(winWidth);
  const half = Math.floor(total / 2);

  return (
    <div
      className="relative flex flex-col items-center py-2 select-none"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") stepPrev();
        if (e.key === "ArrowRight") stepNext();
      }}
    >
      {/* 3D Layered Deck Stage */}
      <div
        className="relative flex w-full items-center justify-center overflow-visible"
        style={{
          height: cardH + 28,
          perspective: "1200px",
        }}
      >
        {members.map((m, idx) => {
          const offset = ((idx - activeIndex + half + total) % total) - half;
          const abs = Math.abs(offset);
          const sign = Math.sign(offset);
          const isCenter = offset === 0;

          const x =
            offset === 0 ? 0 : sign * (abs === 1 ? step1 : step2 + (abs - 2) * 44);
          const y = abs * 8;
          const scale = Math.max(0.7, 1 - abs * 0.085);
          const rotateY = isCenter ? 0 : sign * -16 * Math.min(abs, 1.35);
          const zIndex = 30 - abs * 6;
          const opacity = Math.max(0.65, 1 - abs * 0.08);

          return (
            <motion.article
              key={m.name}
              drag={isCenter ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.18}
              onDragEnd={isCenter ? handleDragEnd : undefined}
              onClick={() => {
                if (!isCenter) setActiveIndex(idx);
              }}
              initial={false}
              animate={{
                x,
                y,
                scale,
                rotateY,
                opacity,
                zIndex,
              }}
              whileHover={
                isCenter
                  ? { y: -4 }
                  : { y: y - 8, scale: scale + 0.025 }
              }
              transition={{
                type: "spring",
                stiffness: 280,
                damping: 27,
                mass: 0.9,
              }}
              style={{
                position: "absolute",
                width: cardW,
                height: cardH,
                transformStyle: "preserve-3d",
                cursor: isCenter ? "grab" : "pointer",
                boxShadow: isCenter
                  ? "0 24px 52px rgba(24, 41, 25, 0.18)"
                  : "0 12px 28px rgba(24, 41, 25, 0.12)",
              }}
              className={`overflow-hidden rounded-2xl border bg-white ${
                isCenter
                  ? "border-[#B4C791] ring-1 ring-[#4E6E2A]/15"
                  : "border-[#DCE5CA]"
              }`}
            >
              <div className="relative h-[67%] w-full overflow-hidden bg-[#F5F7F0]">
                <img
                  src={m.image}
                  alt={`${m.name} — ${m.role}`}
                  draggable={false}
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
                {!isCenter && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[#182919]/10"
                  />
                )}
              </div>

              <div className="flex h-[33%] flex-col justify-center px-5 py-3.5 text-left">
                <div>
                  <span className="inline-block rounded-full bg-[#E7EFE0] px-2.5 py-0.5 text-[10px] font-semibold text-[#4E6E2A]">
                    {m.qualification}
                  </span>
                </div>
                <h3 className="mt-1.5 text-base sm:text-lg font-bold text-[#182919] leading-snug">
                  {m.name}
                </h3>
                <p className="mt-0.5 text-xs text-[#526052] line-clamp-1">
                  {m.role}
                </p>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Circular Controls & Dots */}
      <div className="mt-6 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={stepPrev}
          aria-label={`Previous ${labelPrefix}`}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE5CA] bg-white text-[#1D3C20] shadow-xs hover:border-[#4E6E2A] hover:bg-[#4E6E2A] hover:text-white transition-colors cursor-pointer"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-2">
          {members.map((m, i) => (
            <button
              key={m.name}
              type="button"
              onClick={() => setActiveIndex(i)}
              aria-label={`Select ${m.name}`}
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
          aria-label={`Next ${labelPrefix}`}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE5CA] bg-white text-[#1D3C20] shadow-xs hover:border-[#4E6E2A] hover:bg-[#4E6E2A] hover:text-white transition-colors cursor-pointer"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
