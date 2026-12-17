import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { COMPANY } from "../data/company";

export function LoadingScreen() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    return !sessionStorage.getItem("unigrow_intro_seen");
  });
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (!visible) return;
    sessionStorage.setItem("unigrow_intro_seen", "1");
    const t1 = window.setTimeout(() => setFading(true), 1050);
    const t2 = window.setTimeout(() => setVisible(false), 1450);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [visible]);

  if (!visible || prefersReduced) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#F5F7F0] transition-opacity duration-400 ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Subtle Radial Botanical Backdrop Glow */}
      <div
        className="pointer-events-none absolute h-80 w-80 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(180,199,145,0.45) 0%, rgba(245,247,240,0) 70%)",
        }}
      />

      <div className="relative flex flex-col items-center gap-5">
        {/* Animated Halo + Emblem Medallion */}
        <div className="relative flex items-center justify-center">
          <motion.span
            initial={{ scale: 0.8, opacity: 0.6 }}
            animate={{ scale: 1.45, opacity: 0 }}
            transition={{ duration: 1.15, repeat: Infinity, ease: "easeOut" }}
            className="absolute h-28 w-28 sm:h-32 sm:w-32 rounded-full border-2 border-[#4E6E2A]/35"
          />

          <motion.span
            animate={{ rotate: 360 }}
            transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
            className="absolute h-32 w-32 sm:h-36 sm:w-36 rounded-full border border-dashed border-[#4E6E2A]/40"
          />

          <motion.div
            initial={{ scale: 0.65, opacity: 0, rotate: -10 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="relative h-24 w-24 sm:h-28 sm:w-28 overflow-hidden rounded-full border-4 border-white bg-white p-1.5 shadow-[0_20px_48px_rgba(24,41,25,0.16)] ring-1 ring-[#DCE5CA]"
          >
            <img
              src={COMPANY.logoUrl}
              alt="Unigrow Garden Shop & Landscapes"
              className="h-full w-full rounded-full object-contain"
            />

            {/* Subtle Gloss Sheen Sweep */}
            <motion.span
              initial={{ x: "-130%" }}
              animate={{ x: "160%" }}
              transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/55 to-transparent"
            />
          </motion.div>
        </div>

        {/* Brand Title Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <p className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#182919]">
            Unigrow
          </p>
          <p className="mt-1 text-[11px] font-bold tracking-[0.24em] uppercase text-[#4E6E2A]">
            Garden Shop &amp; Landscapes
          </p>
          <p className="font-script mt-1.5 text-lg text-[#4E6E2A]">
            {COMPANY.tagline}
          </p>
        </motion.div>

        {/* Progress Hairline */}
        <div className="mt-1 h-1 w-36 overflow-hidden rounded-full bg-[#DCE5CA]">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full origin-left rounded-full bg-[#4E6E2A]"
          />
        </div>
      </div>
    </div>
  );
}
