import { Link } from "react-router-dom";
import {
  ArrowRight,
  Leaf,
  Compass,
  Sprout,
  Layers,
  MessageCircle,
  Play,
  BookOpen,
} from "lucide-react";
import { FadeIn } from "./FadeIn";
import { Magnet } from "./Magnet";

interface HeroSectionProps {
  onOpenQuote: (defaultService?: string) => void;
}

export function HeroSection({ onOpenQuote }: HeroSectionProps) {
  return (
    <section
      aria-label="Unigrow Hero"
      className="relative bg-[#F5F7F0] pt-4 pb-16 sm:pt-6 sm:pb-24"
    >
      {/* Framed Organic Botanical Hero Stage (Template Layout) */}
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-[28px] sm:rounded-[36px] border-2 border-white/90 bg-[#EEF3E6] shadow-[0_24px_64px_rgba(24,41,25,0.1)]">
          {/* Full-Bleed Botanical Background with Soft Frosted Left Scrim */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <img
              src="/assets/images/hero/hero-moss-branch.jpg"
              alt=""
              className="h-full w-full object-cover object-center"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(95deg, rgba(245,247,240,0.88) 0%, rgba(245,247,240,0.52) 38%, rgba(245,247,240,0.08) 68%, rgba(245,247,240,0.35) 100%)",
              }}
            />
          </div>

          {/* Main 12-Column Hero Grid */}
          <div className="relative z-10 grid items-center gap-8 px-6 py-10 sm:px-10 sm:py-14 lg:grid-cols-12 lg:px-12 lg:py-16">
            {/* Left Copy & CTAs */}
            <div className="lg:col-span-6 space-y-5">
              <FadeIn immediate delay={0.05} y={16}>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE5CA] bg-white/90 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#4E6E2A] shadow-2xs backdrop-blur-xs">
                  <Leaf className="h-3.5 w-3.5" />
                  <span>Natural Living · Since 2013</span>
                </span>
              </FadeIn>

              <FadeIn immediate delay={0.14} y={28}>
                <h1 className="text-[36px] sm:text-[46px] lg:text-[52px] font-extrabold leading-[1.08] tracking-tight text-[#182919]">
                  Everything You Need
                  <br />
                  for a Beautiful{" "}
                  <span className="font-script block text-[50px] sm:text-[62px] lg:text-[68px] font-bold leading-[0.95] text-[#4E6E2A]">
                    Green Space
                  </span>
                </h1>
              </FadeIn>

              <FadeIn immediate delay={0.22} y={18}>
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#4E5B4E] max-w-md">
                  Expert landscaping, quality garden supplies, and horticultural care
                  across Coimbatore, Dharmapuri, and beyond to help your outdoor space
                  thrive all year round.
                </p>
              </FadeIn>

              {/* Pill CTA + Circular Arrow (Template Match) */}
              <FadeIn
                immediate
                delay={0.32}
                y={18}
                className="flex flex-wrap items-center gap-3 pt-1"
              >
                <Magnet padding={80} strength={10}>
                  <Link
                    to="/products"
                    className="inline-flex items-center gap-2 rounded-full bg-[#1D3C20] hover:bg-[#4E6E2A] px-6 py-3 text-xs sm:text-sm font-semibold text-white shadow-sm transition-colors"
                  >
                    <span>Explore Our Collection</span>
                  </Link>
                </Magnet>

                <Link
                  to="/services"
                  aria-label="Browse Services"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#CFD9C4] bg-white/90 text-[#182919] hover:border-[#4E6E2A] hover:bg-[#4E6E2A] hover:text-white shadow-2xs transition-colors"
                >
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </FadeIn>

              {/* Secondary Consultation / Story Action */}
              <FadeIn immediate delay={0.4} y={16} className="pt-2">
                <button
                  type="button"
                  onClick={() => onOpenQuote()}
                  className="group inline-flex items-center gap-3 text-left cursor-pointer focus:outline-none"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#4E6E2A] text-white shadow-sm transition-transform duration-300 group-hover:scale-105 group-hover:bg-[#1D3C20]">
                    <Play className="h-4 w-4 fill-current ml-0.5" />
                  </span>
                  <span className="leading-tight">
                    <span className="block text-xs sm:text-sm font-bold text-[#182919] group-hover:text-[#4E6E2A] transition-colors">
                      Free Garden Consultation
                    </span>
                    <span className="block text-[11px] font-medium text-[#526052]">
                      2D/3D Masterplans &amp; Site Visits
                    </span>
                  </span>
                </button>
              </FadeIn>
            </div>

            {/* Open Spacer to Showcase Mossy Driftwood & Stone Background */}
            <div className="hidden lg:block lg:col-span-3" aria-hidden="true" />

            {/* Far-Right Vertical 3-Item Spec Rail (Template Match) */}
            <FadeIn
              immediate
              delay={0.44}
              x={20}
              y={0}
              className="lg:col-span-3 flex flex-row lg:flex-col justify-between lg:justify-center gap-4 lg:gap-6 pt-2 lg:pt-0 lg:items-end"
            >
              <Link to="/products" className="group flex items-center gap-3">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#DCE5CA] bg-white/85 text-[#4E6E2A] shadow-2xs backdrop-blur-xs group-hover:bg-[#4E6E2A] group-hover:text-white transition-colors">
                  <Leaf className="h-5 w-5" />
                </span>
                <div className="leading-tight">
                  <p className="text-[11px] font-medium text-[#526052]">
                    Garden Supplies
                  </p>
                  <p className="text-sm font-extrabold text-[#182919]">
                    10+ Categories
                  </p>
                </div>
              </Link>

              <Link to="/projects" className="group flex items-center gap-3">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#DCE5CA] bg-white/85 text-[#4E6E2A] shadow-2xs backdrop-blur-xs group-hover:bg-[#4E6E2A] group-hover:text-white transition-colors">
                  <Sprout className="h-5 w-5" />
                </span>
                <div className="leading-tight">
                  <p className="text-[11px] font-medium text-[#526052]">
                    Projects Done
                  </p>
                  <p className="text-sm font-extrabold text-[#182919]">1,350+</p>
                </div>
              </Link>

              <Link to="/blog" className="group flex items-center gap-3">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#DCE5CA] bg-white/85 text-[#4E6E2A] shadow-2xs backdrop-blur-xs group-hover:bg-[#4E6E2A] group-hover:text-white transition-colors">
                  <BookOpen className="h-5 w-5" />
                </span>
                <div className="leading-tight">
                  <p className="text-[11px] font-medium text-[#526052]">
                    Happy Clients
                  </p>
                  <p className="text-sm font-extrabold text-[#182919]">1,200+</p>
                </div>
              </Link>
            </FadeIn>
          </div>
        </div>
      </div>

      {/* Overlapping Deep Forest Green 4-Column Feature Bar */}
      <FadeIn
        immediate
        delay={0.55}
        y={24}
        className="relative z-30 mx-auto -mt-8 sm:-mt-10 max-w-[1240px] px-4 sm:px-6"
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
