import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion, type MotionStyle } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { COMPANY } from "../data/company";

export interface ScrollMorphNavLink {
  to: string;
  label: string;
}

interface ScrollMorphNavbarProps {
  links: ScrollMorphNavLink[];
  onOpenQuote: (defaultService?: string) => void;
  navHeight?: number;
  compactHeight?: number;
  floatOffset?: number;
  maxWidth?: number;
  breakpoint?: number;
  offset?: number;
}

const DEFAULT_TRANSITION = {
  type: "tween" as const,
  duration: 0.62,
  ease: [0.45, 0, 0.15, 1] as const,
};

const ROW = 44;
const EASE = [0.22, 1, 0.36, 1] as const;
const PILL = {
  type: "spring" as const,
  stiffness: 700,
  damping: 48,
  mass: 0.6,
};

export function ScrollMorphNavbar({
  links,
  onOpenQuote,
  navHeight = 72,
  compactHeight = 58,
  floatOffset = 14,
  maxWidth = 1240,
  breakpoint = 1024,
  offset = 40,
}: ScrollMorphNavbarProps) {
  const location = useLocation();
  const reduceMotion = useReducedMotion();

  const rootRef = useRef<HTMLDivElement | null>(null);
  const logoRef = useRef<HTMLDivElement | null>(null);
  const linksRef = useRef<HTMLDivElement | null>(null);
  const ctaRef = useRef<HTMLDivElement | null>(null);
  const scrolledRef = useRef(false);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const pillRef = useRef({ x: 0, w: 0 });
  const wasLitRef = useRef(false);
  const sizeRef = useRef({ root: 0, logo: 0, links: 0, cta: 0 });
  const instantTimer = useRef<number>(0);

  const [size, setSize] = useState({ root: 0, logo: 0, links: 0, cta: 0 });
  const [ready, setReady] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hovered, setHovered] = useState<number | null>(null);
  const [instant, setInstant] = useState(false);

  const rootWidth = size.root;
  const isMobile = rootWidth > 0 && rootWidth < breakpoint;
  const isMenuOpen = menuOpen && isMobile;
  const compact = scrolled || isMenuOpen;

  // Determine active link from current route
  const activeIndex = links.findIndex((item) =>
    item.to === "/"
      ? location.pathname === "/"
      : location.pathname === item.to || location.pathname.startsWith(item.to + "/")
  );

  // Close mobile drawer on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // Measure own nodes only (offsetWidth ignores transforms)
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const measure = () => {
      const next = {
        root: root.offsetWidth,
        logo: logoRef.current?.offsetWidth ?? 0,
        links: linksRef.current?.offsetWidth ?? 0,
        cta: ctaRef.current?.offsetWidth ?? 0,
      };
      const prev = sizeRef.current;
      if (
        prev.root === next.root &&
        prev.logo === next.logo &&
        prev.links === next.links &&
        prev.cta === next.cta
      ) {
        return;
      }

      if (prev.root > 0) {
        setInstant(true);
        window.clearTimeout(instantTimer.current);
        instantTimer.current = window.setTimeout(() => setInstant(false), 200);
      }
      sizeRef.current = next;
      setSize(next);
    };

    measure();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measure);
    ro.observe(root);
    if (logoRef.current) ro.observe(logoRef.current);
    if (linksRef.current) ro.observe(linksRef.current);
    if (ctaRef.current) ro.observe(ctaRef.current);

    return () => ro.disconnect();
  }, [isMobile, links.length]);

  useEffect(() => () => window.clearTimeout(instantTimer.current), []);

  // Enable animation only after the first measured layout, so nothing slides in on load
  useEffect(() => {
    if (ready || rootWidth === 0) return;
    const f = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(f);
  }, [rootWidth, ready]);

  // Scroll listener with hysteresis so morphing never flickers at the threshold
  useEffect(() => {
    if (typeof window === "undefined") return;
    let frame = 0;
    const threshold = Math.max(0, offset);

    const update = () => {
      frame = 0;
      const y = Math.max(0, window.scrollY);
      let next = scrolledRef.current;
      if (!next && y > threshold) next = true;
      else if (next && y < Math.max(0, threshold - 24)) next = false;

      if (next !== scrolledRef.current) {
        scrolledRef.current = next;
        setScrolled(next);
      }
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [offset]);

  // Close mobile menu on Escape or outside pointerdown
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const onDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!isMobile && menuOpen) setMenuOpen(false);
  }, [isMobile, menuOpen]);

  // Geometry: every group moves with transforms only
  const measured = rootWidth > 0 && (isMobile || size.logo > 0);
  const containerW = Math.min(rootWidth, maxWidth);
  const containerLeft = (rootWidth - containerW) / 2;
  const padX = isMobile ? 16 : 24;

  const inset = (compactHeight - ROW) / 2;
  const cPadL = Math.max(20, inset + 12);
  const cPadR = inset + 2;
  const gapA = 24;
  const gapB = 18;

  // At top: bar spans full viewport width edge-to-edge; when compact: morphs into centered floating pill
  let bar = { x: 0, w: rootWidth };
  let logoX = containerLeft + padX;
  let linksX = 0;
  let ctaX = containerLeft + containerW - padX - size.cta;
  let menuX = containerLeft + containerW - padX - ROW;

  if (isMobile) {
    const side = 12;
    if (compact) {
      bar = { x: side, w: Math.max(280, rootWidth - side * 2) };
      logoX = side + cPadL;
      menuX = rootWidth - side - inset - ROW;
    }
  } else {
    const cW = Math.ceil(
      cPadL + size.logo + gapA + size.links + gapB + size.cta + cPadR
    );
    const centered = rootWidth / 2 - size.links / 2;
    const minLinks = logoX + size.logo + gapA;
    const maxLinks = ctaX - gapB - size.links;
    linksX = Math.max(minLinks, Math.min(centered, maxLinks));

    if (compact) {
      const w = Math.min(cW, Math.max(320, rootWidth - 32));
      bar = { x: (rootWidth - w) / 2, w };
      logoX = bar.x + cPadL;
      linksX = logoX + size.logo + gapA;
      ctaX = linksX + size.links + gapB;
    }
  }

  const barY = compact ? floatOffset : 0;
  const barH = compact ? compactHeight : navHeight;
  const rowY = barY + barH / 2 - ROW / 2;
  const barRadius = compact ? compactHeight / 2 : 0;

  const t = reduceMotion || !ready || instant ? { duration: 0 } : DEFAULT_TRANSITION;
  const ctaHeight = Math.min(ROW, compactHeight - 12);

  const litIndex = hovered !== null ? hovered : activeIndex;
  const litEl = litIndex >= 0 ? itemRefs.current[litIndex] : null;
  if (litEl) {
    pillRef.current = { x: litEl.offsetLeft, w: litEl.offsetWidth };
  }
  const pill = pillRef.current;
  const pillJump = !wasLitRef.current;

  useEffect(() => {
    wasLitRef.current = litIndex >= 0;
  });

  const groupStyle = (justify: "start" | "center" | "end"): MotionStyle =>
    measured
      ? {
          position: "absolute",
          top: 0,
          left: 0,
          height: ROW,
          display: "flex",
          alignItems: "center",
          pointerEvents: "auto",
          willChange: "transform",
        }
      : {
          position: "relative",
          height: ROW,
          display: "flex",
          alignItems: "center",
          justifySelf: justify,
          pointerEvents: "auto",
        };

  const place = (x: number) => (measured ? { x, y: rowY } : { x: 0, y: 0 });

  return (
    <div
      ref={rootRef}
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        width: "100%",
        height: navHeight,
        pointerEvents: "none",
      }}
    >
      <motion.nav
        aria-label="Primary navigation"
        style={
          measured
            ? { position: "absolute", inset: 0 }
            : {
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: navHeight,
                paddingLeft: `max(${padX}px, calc((100% - ${maxWidth}px) / 2 + ${padX}px))`,
                paddingRight: `max(${padX}px, calc((100% - ${maxWidth}px) / 2 + ${padX}px))`,
                display: "grid",
                gridTemplateColumns: "1fr auto 1fr",
                alignItems: "center",
                backgroundColor: "#FFFFFF",
                borderBottom: "1px solid #E4EBE0",
              }
        }
      >
        {/* Morphing Background Pill / Full-Width Bar */}
        {measured && (
          <motion.div
            aria-hidden="true"
            initial={false}
            animate={{
              x: bar.x,
              y: barY,
              width: bar.w,
              height: barH,
              borderRadius: barRadius,
            }}
            transition={t}
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              pointerEvents: "auto",
              overflow: "hidden",
            }}
          >
            {/* Top Full-Width White Bar Layer */}
            <motion.div
              initial={false}
              animate={{ opacity: compact ? 0 : 1 }}
              transition={t}
              style={{
                position: "absolute",
                inset: 0,
                backgroundColor: "#FFFFFF",
                borderBottom: "1px solid #E4EBE0",
                willChange: "opacity",
              }}
            />

            {/* Scrolled Floating Frosted-White Pill Layer */}
            <motion.div
              initial={false}
              animate={{ opacity: compact ? 1 : 0 }}
              transition={t}
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: "inherit",
                backgroundColor: "rgba(255, 255, 255, 0.92)",
                backdropFilter: "blur(18px) saturate(1.45)",
                WebkitBackdropFilter: "blur(18px) saturate(1.45)",
                boxShadow:
                  "0px 1px 2px rgba(24, 41, 25, 0.05), 0px 14px 34px -8px rgba(24, 41, 25, 0.16), inset 0 0 0 1px #DCE5D5",
                willChange: "opacity",
              }}
            />
          </motion.div>
        )}

        {/* Brand Logo Group */}
        <motion.div
          ref={logoRef}
          initial={false}
          animate={place(logoX)}
          transition={t}
          style={groupStyle("start")}
        >
          <Link
            to="/"
            className="group flex items-center gap-2.5 shrink-0 focus:outline-none select-none"
          >
            <span className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border-2 border-[#DCE5CA] ring-2 ring-[#E7EFE0] bg-white p-0.5 shadow-xs transition-all duration-200 group-hover:scale-105 group-hover:border-[#4E6E2A]">
              <img
                src={COMPANY.logoUrl}
                alt="Unigrow Garden Shop & Landscapes"
                draggable={false}
                className="h-full w-full rounded-full object-contain"
              />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-base sm:text-lg font-extrabold tracking-tight text-[#182919]">
                Unigrow
              </span>
              <span className="text-[9px] font-semibold tracking-[0.22em] uppercase text-[#4E6E2A]">
                Landscapes
              </span>
            </span>
          </Link>
        </motion.div>

        {/* Desktop Links Group with Spring Sliding Pill */}
        {!isMobile && (
          <motion.div
            ref={linksRef}
            initial={false}
            animate={place(linksX)}
            transition={t}
            onMouseLeave={() => setHovered(null)}
            style={{ ...groupStyle("center"), gap: 2 }}
          >
            {/* Spring Sliding Pill Indicator */}
            <motion.span
              aria-hidden="true"
              initial={false}
              animate={{
                x: pill.x,
                width: pill.w,
                opacity: litIndex >= 0 ? 1 : 0,
              }}
              transition={
                reduceMotion || instant
                  ? { duration: 0 }
                  : {
                      x: pillJump ? { duration: 0 } : PILL,
                      width: pillJump ? { duration: 0 } : PILL,
                      opacity: { duration: 0.16, ease: "easeOut" },
                    }
              }
              style={{
                position: "absolute",
                left: 0,
                top: (ROW - 36) / 2,
                height: 36,
                borderRadius: 999,
                backgroundColor: "#E7EFE0",
                pointerEvents: "none",
              }}
            />

            {links.map((item, i) => {
              const active = i === activeIndex;
              const lit = litIndex === i;
              return (
                <Link
                  key={item.to}
                  ref={(el) => {
                    itemRefs.current[i] = el;
                  }}
                  to={item.to}
                  aria-current={active ? "page" : undefined}
                  onMouseEnter={() => setHovered(i)}
                  onFocus={() => setHovered(i)}
                  onBlur={() => setHovered(null)}
                  className="relative flex items-center h-9 px-3 xl:px-3.5 rounded-full text-[13px] font-semibold whitespace-nowrap select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4E6E2A]"
                  style={{
                    color: active ? "#4E6E2A" : lit ? "#182919" : "#3B493B",
                    transition: reduceMotion ? undefined : "color 0.15s ease",
                  }}
                >
                  <span className="relative">{item.label}</span>
                </Link>
              );
            })}
          </motion.div>
        )}

        {/* Desktop CTA Button */}
        {!isMobile && (
          <motion.div
            ref={ctaRef}
            initial={false}
            animate={place(ctaX)}
            transition={t}
            style={groupStyle("end")}
          >
            <button
              type="button"
              onClick={() => onOpenQuote()}
              style={{ height: ctaHeight }}
              className="group relative inline-flex items-center gap-2 rounded-full bg-[#1D3C20] hover:bg-[#142B16] px-5 text-[13px] font-semibold text-white whitespace-nowrap shadow-sm transition-colors cursor-pointer overflow-hidden select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4E6E2A]"
            >
              <span>Get a Quote</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </button>
          </motion.div>
        )}

        {/* Mobile Morphing Toggle Button */}
        {isMobile && (
          <motion.div
            initial={false}
            animate={place(menuX)}
            transition={t}
            style={groupStyle("end")}
          >
            <button
              type="button"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
              onClick={() => setMenuOpen((v) => !v)}
              style={{ width: ROW, height: ROW }}
              className="relative block shrink-0 rounded-full bg-[#1D3C20] hover:bg-[#4E6E2A] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4E6E2A]"
            >
              {[0, 1].map((k) => (
                <motion.span
                  key={k}
                  initial={false}
                  animate={
                    isMenuOpen
                      ? { y: 0, rotate: k === 0 ? 45 : -45 }
                      : { y: k === 0 ? -3.5 : 3.5, rotate: 0 }
                  }
                  transition={reduceMotion ? { duration: 0 } : { duration: 0.35, ease: EASE }}
                  className="absolute left-3.5 right-3.5 top-1/2 h-[1.5px] -mt-[0.75px] rounded-full bg-white"
                />
              ))}
            </button>
          </motion.div>
        )}
      </motion.nav>

      {/* Mobile Dropdown Panel */}
      <AnimatePresence>
        {isMobile && isMenuOpen && (
          <motion.div
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.36, ease: EASE }}
            style={{
              pointerEvents: "auto",
              position: "absolute",
              top: floatOffset + compactHeight + 8,
              left: 12,
              right: 12,
              borderRadius: 24,
              backgroundColor: "rgba(255, 255, 255, 0.96)",
              border: "1px solid #DCE5D5",
              boxShadow:
                "0px 1px 2px rgba(24, 41, 25, 0.05), 0px 18px 40px -8px rgba(24, 41, 25, 0.18)",
              backdropFilter: "blur(18px) saturate(1.45)",
              WebkitBackdropFilter: "blur(18px) saturate(1.45)",
              transformOrigin: "top center",
            }}
            className="flex flex-col gap-1 p-2.5"
          >
            {links.map((item, i) => {
              const active = i === activeIndex;
              return (
                <motion.div
                  key={item.to}
                  initial={reduceMotion ? false : { opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={
                    reduceMotion
                      ? { duration: 0 }
                      : { delay: 0.04 + i * 0.035, duration: 0.3, ease: EASE }
                  }
                >
                  <Link
                    to={item.to}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={`flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold transition-colors ${
                      active
                        ? "bg-[#E7EFE0] text-[#4E6E2A]"
                        : "text-[#182919] hover:bg-[#F5F7F0]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="h-4 w-4 opacity-50" />
                  </Link>
                </motion.div>
              );
            })}

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { delay: 0.04 + links.length * 0.035, duration: 0.3, ease: EASE }
              }
              className="pt-1.5"
            >
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenQuote();
                }}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#1D3C20] hover:bg-[#4E6E2A] px-5 py-3 text-sm font-semibold text-white transition-colors cursor-pointer"
              >
                <span>Get a Quote</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
