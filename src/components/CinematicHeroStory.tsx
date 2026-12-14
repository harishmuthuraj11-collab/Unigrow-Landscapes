import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ChevronDown, Plus } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface CinematicHeroStoryProps {
  onOpenQuote: () => void;
}

const GARDEN_HOTSPOTS = [
  {
    id: "canopy",
    label: "Living Shade & Pergolas",
    detail: "Timber seating & palm framing",
    pos: "left-[14%] top-[56%]",
  },
  {
    id: "soil",
    label: "Organic Soil Craft",
    detail: "Cocopeat & bio-fertilizer base",
    pos: "left-[36%] top-[40%]",
  },
  {
    id: "irrigation",
    label: "Root-Zone Drip",
    detail: "Water-efficient auto hydration",
    pos: "left-[66%] top-[64%]",
  },
  {
    id: "flora",
    label: "Layered Flora",
    detail: "Perennials, shrubs & turf",
    pos: "left-[79%] top-[44%]",
  },
];

const VISION_WORDS =
  "Every outdoor space holds the potential to become a living sanctuary.".split(" ");

export function CinematicHeroStory({ onOpenQuote }: CinematicHeroStoryProps) {
  const storyRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const heroCopyRef = useRef<HTMLDivElement | null>(null);
  const photo1Ref = useRef<HTMLDivElement | null>(null);
  const photo2Ref = useRef<HTMLDivElement | null>(null);
  const leafLeftRef = useRef<HTMLDivElement | null>(null);
  const leafRightRef = useRef<HTMLDivElement | null>(null);
  const mistRef = useRef<HTMLDivElement | null>(null);
  const visionWrapRef = useRef<HTMLDivElement | null>(null);
  const hotspotWrapRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  const [activeHotspot, setActiveHotspot] = useState<string | null>("soil");
  const [isDesktopAnimated, setIsDesktopAnimated] = useState(false);

  useEffect(() => {
    const mqDesktop = window.matchMedia("(min-width: 768px)");
    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateMode = () => {
      setIsDesktopAnimated(mqDesktop.matches && !mqReduced.matches);
    };
    updateMode();

    mqDesktop.addEventListener("change", updateMode);
    mqReduced.addEventListener("change", updateMode);
    return () => {
      mqDesktop.removeEventListener("change", updateMode);
      mqReduced.removeEventListener("change", updateMode);
    };
  }, []);

  useEffect(() => {
    if (!isDesktopAnimated) return;
    const story = storyRef.current;
    const stage = stageRef.current;
    if (!story || !stage) return;

    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray<HTMLElement>(".vision-word");
      const hotspots = gsap.utils.toArray<HTMLElement>(".garden-hotspot");

      // Initial hidden states for Beat 2
      gsap.set(photo2Ref.current, { opacity: 0, scale: 1.14 });
      gsap.set(visionWrapRef.current, { opacity: 0 });
      gsap.set(words, { opacity: 0, y: 24, filter: "blur(10px)" });
      gsap.set(hotspots, { opacity: 0, scale: 0.65 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: story,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.75,
          pin: stage,
          anticipatePin: 1,
        },
      });

      // Beat 1: Camera pushes forward into Hero courtyard, leaves glide outward, hero copy blurs away
      tl.to(
        photo1Ref.current,
        { scale: 1.18, yPercent: -3, ease: "none", duration: 0.45 },
        0
      )
        .to(
          leafLeftRef.current,
          { xPercent: -32, yPercent: -14, scale: 1.25, opacity: 0.15, ease: "none", duration: 0.42 },
          0
        )
        .to(
          leafRightRef.current,
          { xPercent: 32, yPercent: 12, scale: 1.25, opacity: 0.15, ease: "none", duration: 0.42 },
          0
        )
        .to(
          heroCopyRef.current,
          { opacity: 0, y: -48, filter: "blur(10px)", scale: 1.04, ease: "power1.in", duration: 0.28 },
          0.04
        )
        // Beat 2: Smooth transition to second real Unigrow landscape photo + mist drift
        .to(
          mistRef.current,
          { opacity: 0.85, xPercent: 6, ease: "none", duration: 0.25 },
          0.22
        )
        .to(
          photo2Ref.current,
          { opacity: 1, scale: 1.03, ease: "none", duration: 0.35 },
          0.28
        )
        .to(
          visionWrapRef.current,
          { opacity: 1, duration: 0.1 },
          0.36
        )
        .to(
          words,
          {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            stagger: 0.025,
            duration: 0.25,
            ease: "power2.out",
          },
          0.38
        )
        .to(
          hotspots,
          {
            opacity: 1,
            scale: 1,
            stagger: 0.04,
            duration: 0.2,
            ease: "back.out(1.6)",
          },
          0.46
        )
        // Hold briefly while visitor reads & explores hotspots, then glide into Section 2
        .to(
          photo2Ref.current,
          { scale: 1, duration: 0.2, ease: "none" },
          0.75
        );

      if (progressBarRef.current) {
        gsap.to(progressBarRef.current, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: story,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          },
        });
      }
    }, storyRef);

    return () => ctx.revert();
  }, [isDesktopAnimated]);

  return (
    <section
      ref={storyRef}
      aria-label="Unigrow Botanical Hero"
      className={`relative w-full bg-[#073B2D] ${
        isDesktopAnimated ? "h-[245vh]" : "min-h-[92vh]"
      }`}
    >
      <div
        ref={stageRef}
        className={`relative w-full overflow-hidden bg-[#073B2D] ${
          isDesktopAnimated ? "h-screen" : "min-h-[92vh] flex items-center"
        }`}
      >
        {/* Background Layer 1: Genuine Unigrow Pergola & Palm Courtyard */}
        <div
          ref={photo1Ref}
          className="absolute inset-[-4%] will-change-transform"
        >
          <img
            src="/assets/images/hero/cottage-garden-night.jpg"
            alt="Unigrow residential timber pergola and lush palm garden"
            className="h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[#073B2D]/88 via-[#0D4939]/62 to-[#073B2D]/78"
          />
        </div>

        {/* Background Layer 2 (Scroll reveal): Genuine Unigrow Shrub & Perennial Garden */}
        {isDesktopAnimated && (
          <div
            ref={photo2Ref}
            className="absolute inset-[-4%] will-change-transform pointer-events-none"
          >
            <img
              src="/assets/images/hero/shrub-garden-01.jpg"
              alt="Layered ornamental shrub border developed by Unigrow Landscapes"
              className="h-full w-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-[#073B2D]/75 via-[#0D4939]/55 to-[#073B2D]/88"
            />
          </div>
        )}

        {/* Atmospheric Soft Mist Layer */}
        <div
          ref={mistRef}
          aria-hidden="true"
          className="pointer-events-none absolute -inset-12 opacity-45 animate-mist"
          style={{
            background:
              "radial-gradient(45% 35% at 20% 78%, rgba(244,235,221,0.18) 0%, transparent 70%), radial-gradient(40% 30% at 85% 24%, rgba(185,217,108,0.14) 0%, transparent 72%)",
          }}
        />

        {/* Diagonal Verdant Field Editorial Accent Angle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-full md:w-[62%] bg-gradient-to-r from-[#073B2D]/85 via-[#0D4939]/45 to-transparent"
        />

        {/* Foreground Botanical Leaf Parallax Elements (CSS + crisp botanical silhouettes) */}
        <div
          ref={leafLeftRef}
          aria-hidden="true"
          className="pointer-events-none hidden sm:block absolute -left-10 bottom-8 w-52 md:w-72 opacity-60 animate-float-slow will-change-transform"
        >
          <svg viewBox="0 0 260 260" fill="none" className="w-full h-auto drop-shadow-2xl">
            <path
              d="M28 230C40 130 98 62 212 24C198 118 142 192 28 230Z"
              fill="#17634B"
              fillOpacity="0.92"
            />
            <path
              d="M28 230C96 156 150 96 212 24"
              stroke="#B9D96C"
              strokeOpacity="0.45"
              strokeWidth="2"
            />
            <path
              d="M72 218C98 158 148 122 232 110C202 178 148 214 72 218Z"
              fill="#76503B"
              fillOpacity="0.82"
            />
          </svg>
        </div>

        <div
          ref={leafRightRef}
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute -right-8 top-20 w-64 lg:w-80 opacity-65 animate-float-alt will-change-transform"
        >
          <svg viewBox="0 0 280 280" fill="none" className="w-full h-auto drop-shadow-2xl">
            <path
              d="M248 34C154 46 84 102 44 218C136 206 212 146 248 34Z"
              fill="#0D4939"
              fillOpacity="0.9"
            />
            <path
              d="M248 34C178 100 116 154 44 218"
              stroke="#D9C3A0"
              strokeOpacity="0.4"
              strokeWidth="2"
            />
            <path
              d="M254 128C188 124 134 156 96 232C168 232 224 198 254 128Z"
              fill="#76A94A"
              fillOpacity="0.6"
            />
          </svg>
        </div>

        {/* Beat 1 Hero Copy */}
        <div
          ref={heroCopyRef}
          className={`relative z-20 mx-auto w-full max-w-[1320px] px-4 sm:px-8 ${
            isDesktopAnimated
              ? "flex h-full flex-col justify-center pt-20 pb-16"
              : "pt-28 pb-16"
          }`}
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#B9D96C]/35 bg-[#073B2D]/75 px-3.5 py-1.5 font-mono-label text-[10.5px] text-[#B9D96C] backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-[#B9D96C]" />
              Since 2013 &middot; Tamil Nadu &amp; Global Exports
            </span>

            <h1 className="font-editorial mt-5 text-4xl sm:text-6xl lg:text-[74px] font-semibold leading-[0.98] text-[#F8F5EC] drop-shadow-sm">
              Green Dreams,{" "}
              <span className="text-[#D9C3A0] italic font-medium">
                Masterful Design
              </span>
            </h1>

            <p className="mt-4 font-editorial text-xl sm:text-2xl text-[#F4EBDD]">
              We Bring Your Dream Garden to Life.
            </p>

            <p className="mt-3 max-w-xl text-sm sm:text-base leading-relaxed text-[#F4EBDD]/85">
              Transform your outdoor spaces into beautiful, functional and sustainable
              green environments with Unigrow Garden Shop &amp; Landscapes.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/services"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#D9C3A0] hover:bg-[#B9D96C] px-6 py-3.5 text-sm font-semibold text-[#193D2D] shadow-xl transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-full border border-[#F4EBDD]/35 bg-[#073B2D]/60 hover:bg-[#17634B]/80 px-6 py-3.5 text-sm font-medium text-[#F8F5EC] backdrop-blur-md transition-colors"
              >
                <span>View Our Projects</span>
              </Link>

              <button
                type="button"
                onClick={onOpenQuote}
                className="inline-flex items-center gap-2 rounded-full border border-[#B9D96C]/45 bg-[#17634B]/45 hover:bg-[#B9D96C] hover:text-[#193D2D] px-5 py-3.5 text-sm font-medium text-[#B9D96C] backdrop-blur-md transition-colors cursor-pointer"
              >
                <span>Get a Free Consultation</span>
              </button>
            </div>
          </div>

          {/* Bottom Anchor Strip */}
          <div className="mt-12 md:mt-0 md:absolute md:bottom-8 md:left-8 md:right-8 flex items-end justify-between gap-6">
            <div className="border-l-2 border-[#B9D96C] pl-3.5 text-xs text-[#F4EBDD]/85 max-w-xs">
              <p className="font-mono-label text-[10px] text-[#B9D96C]">
                Coimbatore &middot; Dharmapuri &middot; Dindigul
              </p>
              <p className="mt-1">
                Horticulture, 2D/3D design, fountains, irrigation &amp; garden supplies.
              </p>
            </div>

            {isDesktopAnimated && (
              <div className="hidden md:flex items-center gap-2.5 font-mono-label text-[10.5px] text-[#F4EBDD]/85">
                <span>Scroll to explore</span>
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#F4EBDD]/35 animate-bounce">
                  <ChevronDown className="h-3.5 w-3.5 text-[#B9D96C]" />
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Beat 2 Overlay (Desktop scroll-scrubbed): Blur-to-Focus Vision & Interactive Garden Hotspots */}
        {isDesktopAnimated && (
          <>
            <div
              ref={visionWrapRef}
              className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-start pt-[14vh] px-6 text-center"
            >
              <span className="inline-flex items-center rounded-full bg-[#B9D96C] px-3 py-1 font-mono-label text-[10px] font-semibold text-[#193D2D]">
                Botanical Craftsmanship
              </span>
              <h2 className="font-editorial mt-4 max-w-4xl text-4xl lg:text-6xl font-semibold leading-[1.06] text-[#F8F5EC] drop-shadow-[0_6px_28px_rgba(4,24,18,0.65)]">
                {VISION_WORDS.map((word, idx) => (
                  <span
                    key={idx}
                    className="vision-word inline-block mr-[0.26em] will-change-transform"
                  >
                    {word}
                  </span>
                ))}
              </h2>
            </div>

            <div
              ref={hotspotWrapRef}
              className="pointer-events-none absolute inset-0 z-30"
            >
              {GARDEN_HOTSPOTS.map((spot) => {
                const isOpen = activeHotspot === spot.id;
                return (
                  <div
                    key={spot.id}
                    className={`garden-hotspot pointer-events-auto absolute ${spot.pos} flex items-center gap-2.5`}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveHotspot(isOpen ? null : spot.id)}
                      aria-label={spot.label}
                      className={`flex h-7 w-7 items-center justify-center rounded-full bg-[#B9D96C] text-[#193D2D] shadow-lg transition-transform duration-200 hover:scale-110 cursor-pointer animate-hotspot ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    >
                      <Plus className="h-4 w-4" strokeWidth={2.5} />
                    </button>
                    <div
                      className={`rounded-xl px-3 py-2 text-left transition-all duration-300 glass-cream text-[#193D2D] shadow-xl ${
                        isOpen ? "opacity-100 translate-y-0" : "opacity-85 hover:opacity-100"
                      }`}
                    >
                      <p className="font-mono-label text-[10px] font-semibold text-[#193D2D]">
                        {spot.label}
                      </p>
                      {isOpen && (
                        <p className="mt-0.5 text-xs text-[#76503B] font-medium">
                          {spot.detail}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Scroll Story Progress Hairline */}
            <div className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 z-30 h-[2px] w-32 rounded-full bg-[#F4EBDD]/20 overflow-hidden">
              <div
                ref={progressBarRef}
                className="h-full w-full origin-left scale-x-0 bg-[#B9D96C]"
              />
            </div>
          </>
        )}
      </div>
    </section>
  );
}
