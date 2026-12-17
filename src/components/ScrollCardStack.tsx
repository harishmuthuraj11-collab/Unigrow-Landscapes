import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  useMotionValueEvent,
  type MotionValue,
} from "framer-motion";
import { ArrowRight, Leaf } from "lucide-react";
import type { ServiceItem } from "../data/services";
import { ServiceIcon } from "./ServiceIcon";

export interface ScrollStackCard {
  service: ServiceItem;
  image: string;
}

interface ScrollCardStackProps {
  cards: ScrollStackCard[];
  onOpenQuote: (defaultService?: string) => void;
  eyebrow?: string;
  heading?: string;
  headingAccent?: string;
  subtitle?: string;
  distance?: number;
  rotation?: number;
  depth?: number;
}

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

function CardFace({
  card,
  index,
  total,
  onOpenQuote,
}: {
  card: ScrollStackCard;
  index: number;
  total: number;
  onOpenQuote: (defaultService?: string) => void;
}) {
  const { service, image } = card;
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl bg-[#1D3C20]">
      {!imgFailed && (
        <img
          src={image}
          alt={service.title}
          draggable={false}
          onError={() => setImgFailed(true)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}

      {/* Botanical Dark-Pine Gradient Scrim for Text Contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(24,41,25,0.22) 0%, rgba(24,41,25,0.08) 34%, rgba(24,41,25,0.86) 82%, rgba(24,41,25,0.95) 100%)",
        }}
      />

      {/* Top Row: Step Badge & Service Icon */}
      <div className="relative z-10 flex items-center justify-between p-4 sm:p-5">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-[#4E6E2A] shadow-xs">
          <span>{String(index + 1).padStart(2, "0")}</span>
          <span className="text-[#9AB085]">/</span>
          <span>{String(total).padStart(2, "0")}</span>
        </span>

        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border-2 border-white/80 bg-[#4E6E2A] text-white shadow-sm">
          <ServiceIcon name={service.iconName} className="h-5 w-5" />
        </span>
      </div>

      {/* Bottom Content */}
      <div className="relative z-10 p-5 sm:p-6 text-left">
        <h3 className="text-xl sm:text-2xl font-extrabold leading-tight text-white">
          {service.title}
        </h3>
        <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#E7EFE0]">
          {service.tagline}
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {service.options.slice(0, 3).map((opt) => (
            <span
              key={opt}
              className="rounded-full border border-white/25 bg-white/15 px-2.5 py-0.5 text-[10.5px] font-medium text-white backdrop-blur-xs"
            >
              {opt}
            </span>
          ))}
        </div>

        <div className="mt-4 pt-3.5 border-t border-white/20 flex items-center justify-between gap-2.5">
          <Link
            to={`/services/${service.slug}`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-white hover:bg-[#E7EFE0] px-3.5 py-2 text-xs font-bold text-[#182919] transition-colors"
          >
            <span>Explore</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#4E6E2A]" />
          </Link>
          <button
            type="button"
            onClick={() => onOpenQuote(service.title)}
            className="rounded-lg bg-[#4E6E2A] hover:bg-[#3F5A21] px-3.5 py-2 text-xs font-semibold text-white transition-colors cursor-pointer"
          >
            Get Quote
          </button>
        </div>
      </div>
    </div>
  );
}

function MovingCard({
  card,
  index,
  count,
  progress,
  intro,
  rotation,
  depth,
  onOpenQuote,
}: {
  card: ScrollStackCard;
  index: number;
  count: number;
  progress: MotionValue<number>;
  intro: number;
  rotation: number;
  depth: number;
  onOpenQuote: (defaultService?: string) => void;
}) {
  const step = useTransform(
    progress,
    (v) => v * (Math.max(0, count - 1) + intro) - intro
  );
  const [interactive, setInteractive] = useState(!intro && index === 0);

  useMotionValueEvent(step, "change", (s) => {
    setInteractive(s >= index - 0.1 && s < index + 0.99);
  });

  const y = useTransform(step, (s) =>
    index > s
      ? `${clamp(index - s, 0, 1) * 155}%`
      : `${-Math.min(s - index, 3) * depth}%`
  );
  const scale = useTransform(
    step,
    (s) => 1 - Math.min(Math.max(s - index, 0), 3) * 0.035
  );
  const rotate = useTransform(
    step,
    (s) => (index % 2 ? -1 : 1) * rotation * clamp(index - s, -1, 1)
  );
  const opacity = useTransform(step, (s) =>
    clamp((1 - (index - s)) * 4, 0, 1)
  );

  return (
    <motion.article
      aria-label={card.service.title}
      style={{
        gridArea: "1 / 1",
        position: "relative",
        width: "100%",
        height: "100%",
        borderRadius: 18,
        overflow: "hidden",
        border: "4px solid #FFFFFF",
        boxShadow: "0 18px 48px rgba(24, 41, 25, 0.16)",
        zIndex: index + 1,
        pointerEvents: interactive ? "auto" : "none",
        y,
        scale,
        rotate,
        opacity,
      }}
    >
      <CardFace
        card={card}
        index={index}
        total={count}
        onOpenQuote={onOpenQuote}
      />
    </motion.article>
  );
}

function AnimatedCards({
  cards,
  trackRef,
  intro,
  rotation,
  depth,
  onOpenQuote,
}: {
  cards: ScrollStackCard[];
  trackRef: React.RefObject<HTMLDivElement | null>;
  intro: number;
  rotation: number;
  depth: number;
  onOpenQuote: (defaultService?: string) => void;
}) {
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  return (
    <>
      {cards.map((card, index) => (
        <MovingCard
          key={card.service.slug}
          card={card}
          index={index}
          count={cards.length}
          progress={scrollYProgress}
          intro={intro}
          rotation={rotation}
          depth={depth}
          onOpenQuote={onOpenQuote}
        />
      ))}
    </>
  );
}

export function ScrollCardStack({
  cards,
  onOpenQuote,
  eyebrow = "Interactive Service Showcase",
  heading = "Explore Our Craft",
  headingAccent = "One Layer at a Time",
  subtitle = "Scroll down to step through our six core landscaping and horticulture services.",
  distance = 460,
  rotation = 4.5,
  depth = 3,
}: ScrollCardStackProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [stageHeight, setStageHeight] = useState(740);
  const reduced = useReducedMotion();

  const intro = 0.7;
  const runway = !reduced ? (Math.max(0, cards.length - 1) + intro) * distance : 0;

  useEffect(() => {
    const node = stageRef.current;
    if (!node || reduced) return;
    const measure = () => setStageHeight(Math.max(480, node.clientHeight));
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, [reduced]);

  if (!cards.length) return null;

  // Reduced-motion fallback: clean responsive grid in the website's card system
  if (reduced) {
    return (
      <section className="bg-[#F7F9F3] py-14 border-b border-[#E4EBE0]">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="inline-flex items-center gap-1.5 text-sm font-semibold italic text-[#4E6E2A]">
              <Leaf className="h-4 w-4" />
              <span>{eyebrow}</span>
            </p>
            <h2 className="mt-1.5 text-3xl sm:text-4xl font-extrabold text-[#182919]">
              {heading}{" "}
              <span className="font-script text-[1.15em] font-bold text-[#4E6E2A]">
                {headingAccent}
              </span>
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {cards.map((card, i) => (
              <div key={card.service.slug} className="h-[440px]">
                <CardFace
                  card={card}
                  index={i}
                  total={cards.length}
                  onOpenQuote={onOpenQuote}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  const cardWidth = `min(390px, calc(100vw - 44px), calc(${Math.max(
    300,
    stageHeight - 170
  )}px * 0.76))`;

  return (
    <section
      aria-label="Scrollable Service Highlights"
      className="relative bg-[#F7F9F3] border-b border-[#E4EBE0]"
    >
      <div
        ref={trackRef}
        className="relative w-full"
        style={{ height: `calc(100vh + ${runway}px)` }}
      >
        <div
          ref={stageRef}
          className="sticky top-0 flex h-screen w-full flex-col items-center justify-center overflow-clip pt-16 pb-6"
        >
          {/* Background Title Behind Card Stack */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 z-0 mx-auto max-w-4xl px-6 text-center"
          >
            <p className="inline-flex items-center gap-1.5 text-sm font-semibold italic text-[#4E6E2A]">
              <Leaf className="h-4 w-4" />
              <span>{eyebrow}</span>
            </p>
            <h2 className="mt-2 text-4xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.04] tracking-tight text-[#182919]/90">
              {heading}
              <br />
              <span className="font-script text-[1.15em] font-bold text-[#4E6E2A]">
                {headingAccent}
              </span>
            </h2>
            <p className="mt-4 text-xs sm:text-sm text-[#526052] max-w-md mx-auto">
              {subtitle}
            </p>
          </motion.div>

          {/* Stacked Cards Container */}
          <div
            className="relative z-10 grid"
            style={{
              width: cardWidth,
              aspectRatio: "0.76",
            }}
          >
            <AnimatedCards
              cards={cards}
              trackRef={trackRef}
              intro={intro}
              rotation={rotation}
              depth={depth}
              onOpenQuote={onOpenQuote}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
