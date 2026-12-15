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
    pos: "left-[10%] top-[58%]",
  },
  {
    id: "soil",
    label: "Organic Soil Craft",
    detail: "Cocopeat & bio-fertilizer base",
    pos: "left-[34%] top-[42%]",
  },
  {
    id: "irrigation",
    label: "Root-Zone Drip",
    detail: "Water-efficient auto hydration",
    pos: "left-[62%] top-[64%]",
  },
  {
    id: "flora",
    label: "Layered Flora",
    detail: "Perennials, shrubs & turf",
    pos: "left-[75%] top-[44%]",
  },
];

const VISION_WORDS =
  "Every outdoor space holds the potential to become a living sanctuary.".split(" ");

export function CinematicHeroStory({ onOpenQuote }: CinematicHeroStoryProps) {
  const storyRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const heroGridRef = useRef<HTMLDivElement | null>(null);
  const photoOrbMainRef = useRef<HTMLDivElement | null>(null);
  const photoOrbTopRef = useRef<HTMLDivElement | null>(null);
  const photoOrbBottomRef = useRef<HTMLDivElement | null>(null);
  const photo2Ref = useRef<HTMLDivElement | null>(null);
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

      gsap.set(photo2Ref.current, { opacity: 0, scale: 1.08 });
      gsap.set(visionWrapRef.current, { opacity: 0 });
      gsap.set(words, { opacity: 0, y: 20, filter: "blur(8px)" });
      gsap.set(hotspots, { opacity: 0, scale: 0.7 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: story,
          start: "top 12px",
          end: "bottom bottom",
          scrub: 0.75,
          pin: stage,
          anticipatePin: 1,
        },
      });

      tl.to(
        photoOrbMainRef.current,
        { scale: 1.12, yPercent: -8, opacity: 0, ease: "none", duration: 0.36 },
        0
      )
        .to(
          photoOrbTopRef.current,
          { xPercent: -24, yPercent: -18, opacity: 0, ease: "none", duration: 0.34 },
          0
        )
        .to(
          photoOrbBottomRef.current,
          { xPercent: 24, yPercent: 18, opacity: 0, ease: "none", duration: 0.34 },
          0
        )
        .to(
          heroGridRef.current,
          { opacity: 0, y: -32, filter: "blur(8px)", ease: "power1.in", duration: 0.28 },
          0.04
        )
        .to(
          photo2Ref.current,
          { opacity: 1, scale: 1.02, ease: "none", duration: 0.35 },
          0.26
        )
        .to(visionWrapRef.current, { opacity: 1, duration: 0.1 }, 0.34)
        .to(
          words,
          {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            stagger: 0.025,
            duration: 0.24,
            ease: "power2.out",
          },
          0.36
        )
        .to(
          hotspots,
          {
            opacity: 1,
            scale: 1,
            stagger: 0.04,
            duration: 0.2,
            ease: "back.out(1.5)",
          },
          0.45
        )
        .to(photo2Ref.current, { scale: 1, duration: 0.2, ease: "none" }, 0.75);

      if (progressBarRef.current) {
        gsap.to(progressBarRef.current, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: story,
            start: "top 12px",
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
      className={`relative px-3 sm:px-6 pt-4 pb-8 ${
        isDesktopAnimated ? "h-[220vh]" : ""
      }`}
    >
      <div
        ref={stageRef}
        className={`relative mx-auto max-w-[1280px] overflow-hidden rounded-[32px] glass-champagne ${
          isDesktopAnimated ? "min-h-[82vh] flex items-center" : "py-10 sm:py-14"
        }`}
      >
        {/* Subtle blurred warm background atmosphere */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-12 opacity-60 animate-mist"
          style={{
            background:
              "radial-gradient(48% 42% at 78% 36%, rgba(63, 94, 71, 0.14) 0%, transparent 70%), radial-gradient(44% 38% at 18% 72%, rgba(217, 195, 160, 0.45) 0%, transparent 72%)",
          }}
        />

        {/* Beat 2 Scroll Reveal Panoramic Garden Surface */}
        {isDesktopAnimated && (
          <div
            ref={photo2Ref}
            className="absolute inset-0 will-change-transform pointer-events-none"
          >
            <img
              src="/assets/images/hero/shrub-garden-01.jpg"
              alt="Layered ornamental shrub border developed by Unigrow Landscapes"
              className="h-full w-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-[#FAF6F0]/86 via-[#FAF6F0]/45 to-[#2B211A]/65"
            />
          </div>
        )}

        {/* Beat 1 Hero Content & Floating Circular Image Composition */}
        <div
          ref={heroGridRef}
          className="relative z-20 w-full px-5 sm:px-10 lg:px-14 py-8 sm:py-12"
        >
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left Editorial Column */}
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#3F5E47]/20 bg-white/75 px-3.5 py-1.5 font-mono-label text-[10.5px] text-[#3F5E47] shadow-sm backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-[#3F5E47]" />
                Since 2013 &middot; Tamil Nadu &amp; Global Exports
              </span>

              <h1 className="font-editorial text-4xl sm:text-6xl lg:text-[68px] font-semibold leading-[0.98] text-[#2B211A]">
                Green Dreams,{" "}
                <span className="text-[#3F5E47] italic font-medium">
                  Masterful Design
                </span>
              </h1>

              <p className="font-editorial text-xl sm:text-2xl text-[#5A493C]">
                We Bring Your Dream Garden to Life.
              </p>

              <p className="max-w-xl text-sm sm:text-base leading-relaxed text-[#5A493C]">
                Transform your outdoor spaces into beautiful, functional and sustainable
                green environments with Unigrow Garden Shop &amp; Landscapes.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#3F5E47] hover:bg-[#2B211A] px-6 py-3.5 text-sm font-semibold text-[#FAF6F0] shadow-[0_14px_30px_rgba(63,94,71,0.22)] transition-all duration-200 hover:-translate-y-0.5"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 rounded-full border border-[#2B211A]/15 bg-white/75 hover:bg-white px-6 py-3.5 text-sm font-medium text-[#2B211A] shadow-sm backdrop-blur-md transition-colors"
                >
                  <span>View Our Projects</span>
                </Link>

                <button
                  type="button"
                  onClick={onOpenQuote}
                  className="inline-flex items-center gap-2 rounded-full border border-[#3F5E47]/25 bg-[#E2E9DE]/75 hover:bg-[#3F5E47] hover:text-[#FAF6F0] px-5 py-3.5 text-sm font-medium text-[#3F5E47] backdrop-blur-md transition-colors cursor-pointer"
                >
                  <span>Get a Free Consultation</span>
                </button>
              </div>

              {/* Subtle Anchor Strip */}
              <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#2B211A]/10">
                <div className="border-l-2 border-[#3F5E47] pl-3.5 text-xs text-[#5A493C] max-w-xs">
                  <p className="font-mono-label text-[10px] text-[#3F5E47]">
                    Coimbatore &middot; Dharmapuri &middot; Dindigul
                  </p>
                  <p className="mt-1">
                    Horticulture, 2D/3D design, fountains, irrigation &amp; garden
                    supplies.
                  </p>
                </div>

                {isDesktopAnimated && (
                  <div className="hidden md:flex items-center gap-2 font-mono-label text-[10px] text-[#7D6D5F]">
                    <span>Scroll to explore</span>
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#2B211A]/20 bg-white/70 animate-bounce">
                      <ChevronDown className="h-3.5 w-3.5 text-[#3F5E47]" />
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Right Asymmetrical Floating Circular Botanical Composition */}
            <div className="lg:col-span-6 relative flex items-center justify-center py-6 sm:py-8">
              {/* Soft frosted halo ring */}
              <div
                aria-hidden="true"
                className="absolute h-[300px] w-[300px] sm:h-[430px] sm:w-[430px] rounded-full border border-white/80 bg-white/30 backdrop-blur-md shadow-[0_24px_70px_rgba(43,33,26,0.08)]"
              />

              {/* Main Central Circular Feature Image */}
              <div
                ref={photoOrbMainRef}
                className="relative z-10 h-[260px] w-[260px] sm:h-[380px] sm:w-[380px] rounded-full p-2.5 bg-white/80 shadow-[0_32px_70px_rgba(43,33,26,0.16)] will-change-transform"
              >
                <img
                  src="/assets/images/hero/cottage-garden-night.jpg"
                  alt="Unigrow residential timber pergola and lush palm garden"
                  className="h-full w-full rounded-full object-cover"
                />
              </div>

              {/* Floating Top-Left Medallion */}
              <div
                ref={photoOrbTopRef}
                className="absolute -left-1 sm:left-2 top-2 sm:top-4 z-20 h-24 w-24 sm:h-32 sm:w-32 rounded-full p-1.5 bg-white/88 shadow-[0_20px_45px_rgba(43,33,26,0.15)] animate-float-slow will-change-transform"
              >
                <img
                  src="/assets/images/hero/walkway-path.jpg"
                  alt="Flagstone garden walkway and floral arbor by Unigrow"
                  className="h-full w-full rounded-full object-cover"
                />
              </div>

              {/* Floating Bottom-Right Medallion */}
              <div
                ref={photoOrbBottomRef}
                className="absolute -right-1 sm:right-2 bottom-2 sm:bottom-4 z-20 h-28 w-28 sm:h-36 sm:w-36 rounded-full p-1.5 bg-white/88 shadow-[0_20px_45px_rgba(43,33,26,0.15)] animate-float-alt will-change-transform"
              >
                <img
                  src="/assets/images/projects/water-bodies.jpg"
                  alt="Natural slate waterfall and koi pond installation"
                  className="h-full w-full rounded-full object-cover"
                />
              </div>

              {/* Floating Frosted Glass Pill Badge */}
              <div className="hidden sm:flex absolute left-4 bottom-6 z-20 items-center gap-3 rounded-2xl glass-frosted bg-white/82 px-4 py-3 shadow-xl">
                <div className="h-9 w-9 rounded-full bg-[#E2E9DE] flex items-center justify-center font-mono text-xs font-semibold text-[#3F5E47]">
                  10+
                </div>
                <div className="leading-tight">
                  <p className="text-xs font-semibold text-[#2B211A]">
                    1,350+ Projects
                  </p>
                  <p className="text-[11px] text-[#7D6D5F]">1,200+ Happy Clients</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Beat 2 Overlay (Desktop scroll-scrubbed): Blur-to-Focus Vision & Interactive Garden Hotspots */}
        {isDesktopAnimated && (
          <>
            <div
              ref={visionWrapRef}
              className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-start pt-12 px-6 text-center"
            >
              <span className="inline-flex items-center rounded-full bg-white/85 border border-white px-3.5 py-1 font-mono-label text-[10px] font-semibold text-[#3F5E47] shadow-sm backdrop-blur-md">
                Botanical Craftsmanship
              </span>
              <h2 className="font-editorial mt-4 max-w-3xl text-3xl lg:text-5xl font-semibold leading-[1.08] text-[#2B211A] drop-shadow-[0_2px_18px_rgba(255,255,255,0.85)]">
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
                      className={`flex h-7 w-7 items-center justify-center rounded-full bg-[#3F5E47] text-[#FAF6F0] shadow-lg transition-transform duration-200 hover:scale-110 cursor-pointer animate-hotspot ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    >
                      <Plus className="h-4 w-4" strokeWidth={2.5} />
                    </button>
                    <div
                      className={`rounded-2xl px-3.5 py-2 text-left transition-all duration-300 glass-frosted bg-white/85 shadow-xl ${
                        isOpen ? "opacity-100 translate-y-0" : "opacity-90 hover:opacity-100"
                      }`}
                    >
                      <p className="font-mono-label text-[10px] font-semibold text-[#2B211A]">
                        {spot.label}
                      </p>
                      {isOpen && (
                        <p className="mt-0.5 text-xs text-[#5A493C] font-medium">
                          {spot.detail}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Scroll Progress Hairline */}
            <div className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 z-30 h-[3px] w-32 rounded-full bg-[#2B211A]/15 overflow-hidden">
              <div
                ref={progressBarRef}
                className="h-full w-full origin-left scale-x-0 bg-[#3F5E47]"
              />
            </div>
          </>
        )}
      </div>
    </section>
  );
}
