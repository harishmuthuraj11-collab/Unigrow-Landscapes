import { useEffect, useState } from "react";
import { COMPANY } from "../data/company";

export function LoadingScreen() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    return !sessionStorage.getItem("unigrow_intro_seen");
  });
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (!visible) return;
    sessionStorage.setItem("unigrow_intro_seen", "1");
    const t1 = window.setTimeout(() => setFading(true), 480);
    const t2 = window.setTimeout(() => setVisible(false), 820);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#EFE7DC]/95 backdrop-blur-2xl transition-opacity duration-350 ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="relative flex flex-col items-center gap-5">
        <div className="relative h-24 w-24 rounded-full p-1 ring-2 ring-[#3F5E47]/25 shadow-[0_20px_50px_rgba(43,33,26,0.12)] bg-white">
          <img
            src={COMPANY.logoUrl}
            alt="Unigrow Garden Shop & Landscapes"
            className="h-full w-full rounded-full object-contain"
          />
        </div>
        <div className="text-center">
          <p className="font-editorial text-2xl font-semibold tracking-wide text-[#2B211A]">
            UNIGROW
          </p>
          <p className="font-mono-label mt-1 text-[10px] text-[#3F5E47]">
            Garden Shop &amp; Landscapes
          </p>
        </div>
      </div>
    </div>
  );
}
