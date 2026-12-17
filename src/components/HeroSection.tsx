import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  AnimatePresence,
} from "framer-motion";
import {
  ArrowRight,
  Leaf,
  Compass,
  Sprout,
  Layers,
  MessageCircle,
} from "lucide-react";
import { FadeIn } from "./FadeIn";
import { Magnet } from "./Magnet";

interface HeroSectionProps {
  onOpenQuote: (defaultService?: string) => void;
}

interface PetalParticle {
  id: number;
  angle: number;
  distance: number;
  size: number;
  color: string;
  rotate: number;
}

const PETAL_COLORS = ["#4E6E2A", "#7A9E49", "#B4C791", "#1D3C20", "#8FB060"];

function PetalBurstCTA({
  to,
  children,
  className,
}: {
  to: string;
  children: React.ReactNode;
  className: string;
}) {
  const [petals, setPetals] = useState<PetalParticle[]>([]);
  const burstCounter = useRef(0);
  const prefersReduced = useReducedMotion();

  const triggerBurst = () => {
    if (prefersReduced) return;
    const batchId = ++burstCounter.current;
    const next: PetalParticle[] = Array.from({ length: 8 }, (_, idx) => ({
      id: batchId * 100 + idx,
      angle: (idx * 45 + (batchId % 2) * 22) * (Math.PI / 180),
      distance: 34 + (idx % 3) * 14,
      size: 8 + (idx % 3) * 2,
      color: PETAL_COLORS[idx % PETAL_COLORS.length],
      rotate: idx * 42 - 60,
    }));
    setPetals(next);
  };

  return (
    <div
      className="relative inline-flex"
      onMouseEnter={triggerBurst}
      onClick={triggerBurst}
    >
      {/* Botanical Petal-Burst Particles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-visible"
      >
        <AnimatePresence>
          {petals.map((p) => (
            <motion.span
              key={p.id}
              initial={{ x: 0, y: 0, scale: 0.3, opacity: 0.95, rotate: 0 }}
              animate={{
                x: Math.cos(p.angle) * p.distance * 1.4,
                y: Math.sin(p.angle) * p.distance,
                scale: 1,
                opacity: 0,
                rotate: p.rotate + 90,
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              onAnimationComplete={() => {
                setPetals((prev) => prev.filter((item) => item.id !== p.id));
              }}
              className="absolute"
            >
              <svg
                width={p.size}
                height={p.size}
                viewBox="0 0 16 16"
                fill={p.color}
              >
                <path d="M8 1C11.5 3.5 14 7.5 8 15C2 7.5 4.5 3.5 8 1Z" />
              </svg>
            </motion.span>
          ))}
        </AnimatePresence>
      </div>

      <Link to={to} className={`relative z-10 ${className}`}>
        {children}
      </Link>
    </div>
  );
}

export function HeroSection({ onOpenQuote }: HeroSectionProps) {
  const heroBoxRef = useRef<HTMLDivElement | null>(null);
  const pointerActiveRef = useRef(false);
  const prefersReduced = useReducedMotion();

  const rawX = useMotionValue(720);
  const rawY = useMotionValue(260);
  const spotX = useSpring(rawX, { stiffness: 140, damping: 24, mass: 0.6 });
  const spotY = useSpring(rawY, { stiffness: 140, damping: 24, mass: 0.6 });

  // Cursor-driven + autonomous self-moving radial spotlight mask
  const spotlightMask = useMotionTemplate`radial-gradient(circle 280px at ${spotX}px ${spotY}px, rgba(0,0,0,1) 0%, rgba(0,0,0,0.88) 42%, rgba(0,0,0,0.28) 72%, rgba(0,0,0,0) 100%)`;
  const spotlightGlow = useMotionTemplate`radial-gradient(circle 310px at ${spotX}px ${spotY}px, rgba(180,199,145,0.26) 0%, rgba(78,110,42,0.08) 50%, transparent 80%)`;

  useEffect(() => {
    const container = heroBoxRef.current;
    if (!container || prefersReduced) return;

    const initCenter = () => {
      const rect = container.getBoundingClientRect();
      rawX.set(rect.width * 0.72);
      rawY.set(rect.height * 0.45);
    };
    initCenter();

    let rafId = 0;
    const startTime = performance.now();

    const orbit = (now: number) => {
      if (!pointerActiveRef.current) {
        const rect = container.getBoundingClientRect();
        const elapsed = (now - startTime) * 0.00075;
        const cx = rect.width * (0.7 + Math.cos(elapsed) * 0.14);
        const cy = rect.height * (0.46 + Math.sin(elapsed * 1.35) * 0.16);
        rawX.set(cx);
        rawY.set(cy);
      }
      rafId = requestAnimationFrame(orbit);
    };

    rafId = requestAnimationFrame(orbit);
    window.addEventListener("resize", initCenter);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", initCenter);
    };
  }, [prefersReduced, rawX, rawY]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const rect = heroBoxRef.current?.getBoundingClientRect();
    if (!rect) return;
    pointerActiveRef.current = true;
    rawX.set(e.clientX - rect.left);
    rawY.set(e.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    pointerActiveRef.current = false;
  };

  return (
    <section aria-label="Unigrow Hero" className="relative bg-[#F5F7F0]">
      {/* Spotlight Reveal Hero Container */}
      <div
        ref={heroBoxRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative overflow-hidden bg-[#F5F7F0] pb-16 sm:pb-24 lg:pb-28"
      >
        {/* Right / Background Dual-Layer Spotlight Reveal Photography */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          {/* Base Muted Botanical Layer */}
          <div className="absolute inset-y-0 right-0 w-full lg:w-[68%]">
            <img
              src="/assets/images/services/gardening-hero.jpg"
              alt=""
              className="h-full w-full object-cover object-center opacity-20 saturate-50"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, #F5F7F0 0%, rgba(245,247,240,0.92) 34%, rgba(245,247,240,0.35) 75%, rgba(245,247,240,0.18) 100%)",
              }}
            />
          </div>

          {/* Cursor-Driven + Self-Moving Full-Color Spotlight Reveal Layer */}
          <motion.div
            className="hidden lg:block absolute inset-0"
            style={
              prefersReduced
                ? { opacity: 0.85 }
                : {
                    WebkitMaskImage: spotlightMask,
                    maskImage: spotlightMask,
                  }
            }
          >
            <div className="absolute inset-y-0 right-0 w-[68%]">
              <img
                src="/assets/images/services/gardening-hero.jpg"
                alt="Lush landscaped garden courtyard designed by Unigrow Landscapes"
                className="h-full w-full object-cover object-center"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(245,247,240,0.95) 0%, rgba(245,247,240,0.45) 34%, transparent 65%)",
                }}
              />
            </div>
          </motion.div>

          {/* Soft Sage Halo Following Spotlight */}
          {!prefersReduced && (
            <motion.div
              className="hidden lg:block absolute inset-0"
              style={{ background: spotlightGlow }}
            />
          )}

          {/* Subtle Decorative Botanical Leaf Sprig on Right */}
          <svg
            viewBox="0 0 90 120"
            className="hidden lg:block absolute right-[4%] bottom-[16%] h-28 w-20 text-[#4E6E2A]/20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
          >
            <path d="M48 112 C44 80 46 46 58 14" />
            <path d="M46 84 C28 76 22 58 32 46 C44 54 48 70 46 84 Z" />
            <path d="M49 58 C66 52 76 38 68 24 C54 30 48 44 49 58 Z" />
            <path d="M47 42 C32 34 30 18 40 10 C50 18 52 32 47 42 Z" />
          </svg>
        </div>

        {/* Content Container */}
        <div className="relative z-20 mx-auto max-w-[1240px] px-4 pt-10 pb-6 sm:px-6 sm:pt-14 lg:pt-20 lg:pb-14">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left Staggered Copy Column */}
            <div className="lg:col-span-7 max-w-xl">
              <div className="overflow-hidden">
                <FadeIn immediate delay={0.12} y={42}>
                  <h1 className="text-[36px] sm:text-[46px] lg:text-[52px] font-extrabold leading-[1.12] tracking-tight text-[#182919]">
                    Everything You Need
                    <br />
                    for a Beautiful
                  </h1>
                </FadeIn>
              </div>

              <div className="overflow-hidden">
                <FadeIn immediate delay={0.24} y={32}>
                  <p className="font-script mt-1 text-[52px] sm:text-[64px] lg:text-[70px] font-bold leading-[0.95] text-[#4E6E2A]">
                    Green Space
                  </p>
                </FadeIn>
              </div>

              <FadeIn immediate delay={0.32} y={18}>
                {/* Delicate Centered-Left Leaf Divider */}
                <div className="my-5 flex items-center gap-3 max-w-[220px]">
                  <span className="h-px flex-1 bg-[#CFD9C4]" />
                  <Leaf className="h-4 w-4 text-[#4E6E2A]" strokeWidth={1.75} />
                  <span className="h-px flex-1 bg-[#CFD9C4]" />
                </div>
              </FadeIn>

              <FadeIn immediate delay={0.4} y={20}>
                <p className="text-[15px] sm:text-base leading-relaxed text-[#4E5B4E] max-w-md">
                  Expert landscaping, quality garden supplies, and horticultural care
                  across Coimbatore, Dharmapuri, and beyond to help your outdoor space
                  thrive all year round.
                </p>
              </FadeIn>

              {/* Dual CTA Buttons: Petal-Burst Primary + Magnetic Secondary */}
              <FadeIn
                immediate
                delay={0.52}
                y={20}
                className="mt-7 flex flex-wrap items-center gap-3.5"
              >
                <Magnet padding={90} strength={10}>
                  <PetalBurstCTA
                    to="/products"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#4E6E2A] hover:bg-[#3F5A21] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors"
                  >
                    <span>Explore Products</span>
                    <Leaf className="h-4 w-4" />
                  </PetalBurstCTA>
                </Magnet>

                <Magnet padding={90} strength={10}>
                  <Link
                    to="/services"
                    className="inline-flex items-center gap-2 rounded-lg border border-[#D4DFCA] bg-white hover:bg-[#EAEFD9]/60 px-5 py-3 text-sm font-semibold text-[#182919] shadow-xs transition-colors"
                  >
                    <span>Browse Services</span>
                    <ArrowRight className="h-4 w-4 text-[#4E6E2A]" />
                  </Link>
                </Magnet>
              </FadeIn>
            </div>

            {/* Right Framed Spotlight Preview Card (Visible on Mobile/Tablet + Subtle Desktop Accent) */}
            <FadeIn immediate delay={0.42} y={28} className="lg:col-span-5 lg:hidden">
              <div className="overflow-hidden rounded-2xl border-4 border-[#B4C791] shadow-lg">
                <img
                  src="/assets/images/services/gardening-hero.jpg"
                  alt="Lush landscaped garden courtyard designed by Unigrow Landscapes"
                  className="h-64 sm:h-80 w-full object-cover"
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </div>

      {/* Overlapping Deep Forest Green 4-Column Feature Bar */}
      <FadeIn
        immediate
        delay={0.6}
        y={24}
        className="relative z-30 mx-auto -mt-12 sm:-mt-16 max-w-[1240px] px-4 sm:px-6"
      >
        <div className="rounded-2xl bg-[#1D3C20] px-3 py-5 sm:px-6 sm:py-6 text-white shadow-[0_18px_42px_rgba(24,41,25,0.18)]">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-white/15">
            <Link
              to="/services/landscape-design-services"
              className="group flex items-start gap-3.5 px-2 sm:px-4 rounded-xl transition-colors"
            >
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#4E6E2A]/70 text-white group-hover:bg-[#4E6E2A] transition-colors">
                <Compass className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-sm font-bold text-white group-hover:text-[#CDE0B4] transition-colors">
                  Landscape Design
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#C6D5C4]">
                  Custom 2D/3D garden masterplans and turnkey installations.
                </p>
              </div>
            </Link>

            <Link
              to="/products"
              className="group flex items-start gap-3.5 px-2 sm:px-4 rounded-xl transition-colors"
            >
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#4E6E2A]/70 text-white group-hover:bg-[#4E6E2A] transition-colors">
                <Sprout className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-sm font-bold text-white group-hover:text-[#CDE0B4] transition-colors">
                  Unigrow Garden Shop
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#C6D5C4]">
                  Live plants, cocopeat, organic manures, pots &amp; tools.
                </p>
              </div>
            </Link>

            <Link
              to="/projects"
              className="group flex items-start gap-3.5 px-2 sm:px-4 rounded-xl transition-colors"
            >
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#4E6E2A]/70 text-white group-hover:bg-[#4E6E2A] transition-colors">
                <Layers className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-sm font-bold text-white group-hover:text-[#CDE0B4] transition-colors">
                  1,350+ Projects
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#C6D5C4]">
                  Explore residential villas, water features &amp; campuses.
                </p>
              </div>
            </Link>

            <button
              type="button"
              onClick={() => onOpenQuote()}
              className="group flex items-start gap-3.5 px-2 sm:px-4 text-left rounded-xl transition-colors cursor-pointer"
            >
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#4E6E2A]/70 text-white group-hover:bg-[#4E6E2A] transition-colors">
                <MessageCircle className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-sm font-bold text-white group-hover:text-[#CDE0B4] transition-colors">
                  Expert Support
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#C6D5C4]">
                  Get guidance from our horticulture &amp; site specialists.
                </p>
              </div>
            </button>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
