import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  HeartHandshake,
  Leaf,
  MessageCircle,
  Phone,
  Quote,
  ShieldCheck,
  Sparkles,
  Sprout,
  Star,
  Users,
} from "lucide-react";
import { HeroSection } from "../components/HeroSection";
import { SectionReveal } from "../components/SectionReveal";
import { FadeIn } from "../components/FadeIn";
import { Magnet } from "../components/Magnet";
import { AnimatedText } from "../components/AnimatedText";
import { ServiceIcon } from "../components/ServiceIcon";
import { CountUpNumber } from "../components/CountUpNumber";
import { COMPANY, buildWhatsAppUrl } from "../data/company";
import { SERVICES } from "../data/services";
import { PROJECTS } from "../data/projects";
import { PRODUCTS } from "../data/products";
import { TEAM_MEMBERS } from "../data/team";
import { TESTIMONIALS } from "../data/testimonials";

interface HomePageProps {
  onOpenQuote: (defaultService?: string, defaultProduct?: string) => void;
}

const WHY_ICONS = [Award, Compass, Leaf, CheckCircle2, ShieldCheck, Sparkles];

export function HomePage({ onOpenQuote }: HomePageProps) {
  const topServices = SERVICES.slice(0, 4);
  const extraServices = SERVICES.slice(4);
  const featuredProjects = PROJECTS.filter((p) => p.featured).slice(0, 6);
  const founder = TEAM_MEMBERS.find((m) => m.group === "founder");

  const [reviews, setReviews] = useState(() => {
    try {
      const saved = localStorage.getItem("unigrow_client_reviews");
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) && parsed.length > 0
        ? [...parsed, ...TESTIMONIALS.map((t) => ({ ...t, rating: 5 }))]
        : TESTIMONIALS.map((t) => ({ ...t, rating: 5 }));
    } catch {
      return TESTIMONIALS.map((t) => ({ ...t, rating: 5 }));
    }
  });
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewName, setReviewName] = useState("");
  const [reviewFocus, setReviewFocus] = useState("Garden & Landscape Design");
  const [reviewHeadline, setReviewHeadline] = useState("");
  const [reviewQuote, setReviewQuote] = useState("");
  const [reviewRating, setReviewRating] = useState(5);

  function handleAddReview(e: React.FormEvent) {
    e.preventDefault();
    if (!reviewName.trim() || !reviewQuote.trim()) return;
    const newItem = {
      headline: reviewHeadline.trim() || "Client Experience",
      quote: reviewQuote.trim(),
      focus: reviewFocus,
      attribution: reviewName.trim(),
      rating: reviewRating,
    };
    const updated = [newItem, ...reviews];
    setReviews(updated);
    try {
      const customOnly = updated.slice(0, updated.length - TESTIMONIALS.length);
      localStorage.setItem("unigrow_client_reviews", JSON.stringify(customOnly));
    } catch {
      // Ignore storage quota issues
    }
    setReviewName("");
    setReviewHeadline("");
    setReviewQuote("");
    setReviewRating(5);
    setShowReviewForm(false);
  }

  return (
    <div className="bg-white text-[#182919]">
      {/* Section 1 – Template Hero + Floating Forest Green Feature Bar */}
      <HeroSection onOpenQuote={onOpenQuote} />

      {/* Section 2 – Grow Together / About Unigrow Section */}
      <section className="relative overflow-hidden bg-[#F7F9F3] pt-16 pb-20 sm:pt-20 sm:pb-24">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Copy & Feature Highlights */}
            <FadeIn x={-40} y={0} delay={0.05} className="lg:col-span-5 space-y-6">
              <div>
                <p className="inline-flex items-center gap-1.5 text-sm font-semibold italic text-[#4E6E2A]">
                  <Leaf className="h-4 w-4" />
                  <span>Grow Together</span>
                </p>
                <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold leading-[1.15] text-[#182919]">
                  Your Vision,
                  <br />
                  Our Green Craft
                </h2>
                <AnimatedText
                  text="Founded by Dr. P. Vimalanathan in 2013, Unigrow connects homeowners, campuses, and institutions with expert horticulture, sustainable landscaping, and global-grade garden supplies."
                  className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#526052]"
                />
              </div>

              <div className="space-y-4 pt-1">
                <FadeIn delay={0.12} y={20} className="flex items-start gap-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E7EFE0] text-[#4E6E2A]">
                    <Users className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-[#182919]">
                      1,200+ Clients &amp; 1,350+ Projects
                    </h3>
                    <p className="mt-0.5 text-xs sm:text-[13px] leading-relaxed text-[#526052]">
                      Trusted across Coimbatore, Dharmapuri, Dindigul, and international
                      export markets since 2013.
                    </p>
                  </div>
                </FadeIn>

                <FadeIn delay={0.2} y={20} className="flex items-start gap-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E7EFE0] text-[#4E6E2A]">
                    <Leaf className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-[#182919]">
                      Eco-Conscious Horticulture
                    </h3>
                    <p className="mt-0.5 text-xs sm:text-[13px] leading-relaxed text-[#526052]">
                      Organic cocopeat substrates, bio-fertilizers, and precision drip
                      irrigation built for lasting plant health.
                    </p>
                  </div>
                </FadeIn>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Magnet padding={90} strength={10}>
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#4E6E2A] hover:bg-[#3F5A21] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Magnet>
                <Link
                  to="/team"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#D4DFCA] bg-white hover:bg-[#EAEFD9]/60 px-5 py-3 text-sm font-semibold text-[#182919] transition-colors"
                >
                  <span>Meet Our Team</span>
                </Link>
              </div>
            </FadeIn>

            {/* Right Pale-Sage Highlight Card (Template-Exact) */}
            <FadeIn x={40} y={0} delay={0.12} className="lg:col-span-7">
              <div className="relative overflow-hidden rounded-3xl tpl-sage-panel p-5 sm:p-7 shadow-[0_14px_36px_rgba(24,41,25,0.06)]">
                {/* Subtle Bottom-Right Botanical Leaf Watermark */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 120 120"
                  className="pointer-events-none absolute -bottom-2 -right-2 h-28 w-28 text-[#8FA86C]/25"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                >
                  <path d="M98 112 C86 80 68 50 38 24" />
                  <path d="M82 88 C98 78 104 60 94 46 C80 54 74 72 82 88 Z" />
                  <path d="M64 60 C74 44 70 28 56 18 C44 30 48 48 64 60 Z" />
                  <path d="M58 80 C40 76 26 84 22 100 C38 106 52 96 58 80 Z" />
                </svg>

                <div className="overflow-hidden rounded-2xl shadow-sm">
                  <img
                    src="/assets/images/hero/cottage-garden-night.jpg"
                    alt="Unigrow timber pergola and lush palm garden courtyard"
                    loading="lazy"
                    className="h-56 sm:h-72 w-full object-cover"
                  />
                </div>

                <div className="mt-6 space-y-4">
                  <div>
                    <h3 className="inline-flex items-center gap-2 text-lg sm:text-xl font-bold text-[#182919]">
                      <Leaf className="h-4 w-4 text-[#4E6E2A]" />
                      <span>Create a Greener Tomorrow</span>
                    </h3>
                    <AnimatedText
                      text="Every garden we design and nurture turns ordinary residential, terrace, or commercial grounds into peaceful, sustainable living environments."
                      className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#4E5B4E] max-w-xl"
                    />
                  </div>

                  {/* Dashed Inner Callout Box */}
                  <div className="relative z-10 flex flex-col sm:flex-row sm:items-center gap-4 rounded-2xl border border-dashed border-[#A8BE88] bg-[#E2EAD1]/65 p-4 sm:p-5">
                    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#4E6E2A] text-white shadow-xs">
                      <Sprout className="h-6 w-6" />
                    </span>
                    <div className="flex-1">
                      <h4 className="text-sm sm:text-base font-bold text-[#182919]">
                        Start Your Dream Landscape Project
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-[#4E5B4E]">
                        We guide you step-by-step from 2D/3D masterplanning to planting,
                        irrigation, and ongoing maintenance.
                      </p>
                      <button
                        type="button"
                        onClick={() => onOpenQuote()}
                        className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-bold text-[#1D3C20] hover:text-[#4E6E2A] transition-colors cursor-pointer"
                      >
                        <span>Get Started</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Section 3 – What We Offer / Professional Garden Services (4-Card Template Grid) */}
      <section className="bg-white py-16 sm:py-22">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <SectionReveal className="text-center max-w-2xl mx-auto mb-12">
            <p className="inline-flex items-center gap-1.5 text-sm font-semibold italic text-[#4E6E2A]">
              <Leaf className="h-4 w-4" />
              <span>What We Offer</span>
            </p>
            <h2 className="mt-1.5 text-3xl sm:text-4xl font-extrabold text-[#182919]">
              Professional Garden Services
            </h2>
            <p className="mt-3 text-sm text-[#526052]">
              Complete horticultural, design, water-feature, and irrigation solutions
              tailored to residential, commercial, and institutional properties.
            </p>
          </SectionReveal>

          {/* 4-Column Template Card Row */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {topServices.map((service, idx) => (
              <SectionReveal key={service.slug} delay={idx * 0.08}>
                <Link
                  to={`/services/${service.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl tpl-card tpl-card-hover"
                >
                  <div className="relative h-44 overflow-hidden bg-[#F5F7F0]">
                    <img
                      src={service.heroImage}
                      alt={service.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Overlapping Olive Icon Badge */}
                  <div className="relative z-10 -mt-6 ml-5 inline-flex h-12 w-12 items-center justify-center rounded-xl border-4 border-white bg-[#4E6E2A] text-white shadow-sm group-hover:bg-[#1D3C20] transition-colors">
                    <ServiceIcon name={service.iconName} className="h-5 w-5" />
                  </div>

                  <div className="flex flex-1 flex-col justify-between px-5 pt-3 pb-5">
                    <div>
                      <h3 className="text-lg font-bold text-[#182919] group-hover:text-[#4E6E2A] transition-colors">
                        {service.shortTitle}
                      </h3>
                      <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#526052]">
                        {service.summary}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#182919] group-hover:text-[#4E6E2A] transition-colors">
                      <span>Learn More</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </SectionReveal>
            ))}
          </div>

          {/* Remaining 2 Services + Link to Full Services Page */}
          {extraServices.length > 0 && (
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {extraServices.map((service, idx) => (
                <SectionReveal key={service.slug} delay={idx * 0.1}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="group flex flex-col sm:flex-row items-stretch overflow-hidden rounded-2xl tpl-card tpl-card-hover"
                  >
                    <div className="sm:w-44 h-40 sm:h-auto shrink-0 overflow-hidden bg-[#F5F7F0]">
                      <img
                        src={service.heroImage}
                        alt={service.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <div className="flex items-center gap-2.5">
                          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#E7EFE0] text-[#4E6E2A]">
                            <ServiceIcon name={service.iconName} className="h-4 w-4" />
                          </span>
                          <h3 className="text-base font-bold text-[#182919] group-hover:text-[#4E6E2A] transition-colors">
                            {service.title}
                          </h3>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-[#526052]">
                          {service.summary}
                        </p>
                      </div>
                      <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#4E6E2A]">
                        <span>Explore Service</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </Link>
                </SectionReveal>
              ))}
            </div>
          )}

          <div className="mt-8 text-center">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-lg border border-[#D4DFCA] bg-[#F7F9F3] hover:bg-[#EAEFD9] px-6 py-2.5 text-xs sm:text-sm font-semibold text-[#182919] transition-colors"
            >
              <span>View All Services &amp; Specifications</span>
              <ArrowRight className="h-4 w-4 text-[#4E6E2A]" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 4 – Featured Projects Showcase */}
      <section className="bg-[#F7F9F3] py-16 sm:py-22 border-y border-[#E4EBE0]">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <SectionReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="inline-flex items-center gap-1.5 text-sm font-semibold italic text-[#4E6E2A]">
                <Leaf className="h-4 w-4" />
                <span>Portfolio Highlights</span>
              </p>
              <h2 className="mt-1.5 text-3xl sm:text-4xl font-extrabold text-[#182919]">
                Landscapes That Inspire
              </h2>
            </div>
            <div className="max-w-md space-y-2.5">
              <p className="text-xs sm:text-sm text-[#526052] leading-relaxed">
                Explore authentic gardens, stone water features, automated irrigation
                setups, and 2D/3D masterplans crafted by the Unigrow team.
              </p>
              <Link
                to="/projects"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#4E6E2A] hover:text-[#1D3C20] transition-colors"
              >
                <span>Open Full Project Gallery</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </SectionReveal>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((proj, idx) => (
              <SectionReveal key={proj.id} delay={(idx % 3) * 0.08}>
                <Link
                  to={`/projects?category=${encodeURIComponent(proj.category)}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl tpl-card tpl-card-hover"
                >
                  <div className="relative h-56 overflow-hidden bg-[#EAEFD9]">
                    <img
                      src={proj.image}
                      alt={proj.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-3.5 top-3.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#4E6E2A] shadow-xs">
                      {proj.category}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h3 className="text-lg font-bold text-[#182919] group-hover:text-[#4E6E2A] transition-colors">
                        {proj.name}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#526052] line-clamp-3">
                        {proj.description}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-[#E4EBE0] flex items-center justify-between text-xs">
                      <span className="font-medium text-[#6C786A]">{proj.location}</span>
                      <span className="inline-flex items-center gap-1 font-bold text-[#4E6E2A]">
                        <span>View</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </div>
                </Link>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5 – Why Choose Unigrow + Verified Statistics */}
      <section className="bg-white py-16 sm:py-22">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="rounded-3xl tpl-sage-panel p-6 sm:p-10 lg:p-12">
            <div className="grid gap-10 lg:grid-cols-12 items-start">
              {/* Left Info + Verified Stats */}
              <FadeIn x={-30} y={0} className="lg:col-span-5 space-y-6">
                <div>
                  <p className="inline-flex items-center gap-1.5 text-sm font-semibold italic text-[#4E6E2A]">
                    <Leaf className="h-4 w-4" />
                    <span>Why Choose Unigrow?</span>
                  </p>
                  <h2 className="mt-1.5 text-3xl sm:text-4xl font-extrabold leading-tight text-[#182919]">
                    Rooted in Quality. Growing with Trust.
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#4E5B4E]">
                    Every lawn, terrace, waterfall, and orchard we nurture combines
                    horticultural science with dependable on-site execution.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {COMPANY.verifiedStats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-2xl bg-white border border-[#DCE5CA] p-5 shadow-xs"
                    >
                      <p className="text-3xl sm:text-4xl font-extrabold text-[#4E6E2A]">
                        <CountUpNumber target={stat.value} suffix={stat.suffix} />
                      </p>
                      <p className="mt-1.5 text-xs font-semibold text-[#4E5B4E]">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="overflow-hidden rounded-2xl border-2 border-white shadow-sm">
                  <img
                    src="/assets/images/hero/nursery-tray.png"
                    alt="Unigrow nursery specialist holding potted plants"
                    loading="lazy"
                    className="h-56 w-full object-cover"
                  />
                </div>
              </FadeIn>

              {/* Right 6 Pillars */}
              <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
                {COMPANY.whyChoose.map((item, idx) => {
                  const Icon = WHY_ICONS[idx % WHY_ICONS.length];
                  return (
                    <SectionReveal key={item.title} delay={idx * 0.08}>
                      <div className="h-full rounded-2xl bg-white border border-[#DCE5CA] p-5 shadow-xs hover:border-[#4E6E2A]/40 transition-colors">
                        <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#E7EFE0] text-[#4E6E2A]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <h3 className="text-base font-bold text-[#182919]">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-[#526052]">
                          {item.description}
                        </p>
                      </div>
                    </SectionReveal>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6 – Unigrow Garden Shop Products */}
      <section className="bg-[#F7F9F3] py-16 sm:py-22 border-y border-[#E4EBE0]">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <SectionReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="inline-flex items-center gap-1.5 text-sm font-semibold italic text-[#4E6E2A]">
                <Leaf className="h-4 w-4" />
                <span>Unigrow Garden Shop</span>
              </p>
              <h2 className="mt-1.5 text-3xl sm:text-4xl font-extrabold text-[#182919]">
                Everything Your Garden Needs
              </h2>
            </div>
            <div className="max-w-md space-y-3">
              <p className="text-xs sm:text-sm text-[#526052] leading-relaxed">
                From live plants, designer planters, and plant gifts to export-grade
                cocopeat, organic manures, bio-fertilizers, grow bags, and irrigation
                hardware.
              </p>
              <Magnet padding={80} strength={10}>
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#4E6E2A] hover:bg-[#3F5A21] px-5 py-2.5 text-xs font-semibold text-white transition-colors"
                >
                  <span>Browse All 10 Categories</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </Magnet>
            </div>
          </SectionReveal>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {PRODUCTS.map((prod, idx) => (
              <SectionReveal key={prod.slug} delay={(idx % 5) * 0.07}>
                <div className="group flex h-full flex-col overflow-hidden rounded-2xl tpl-card tpl-card-hover">
                  <Link
                    to={`/products/${prod.slug}`}
                    className="relative h-40 overflow-hidden bg-[#EAEFD9]"
                  >
                    <img
                      src={prod.images[0]}
                      alt={prod.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-2.5 top-2.5 rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-semibold text-[#4E6E2A] shadow-xs">
                      {prod.category}
                    </span>
                  </Link>
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <Link to={`/products/${prod.slug}`}>
                        <h3 className="text-sm sm:text-base font-bold text-[#182919] group-hover:text-[#4E6E2A] transition-colors">
                          {prod.name}
                        </h3>
                      </Link>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#526052] line-clamp-3">
                        {prod.shortDesc}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-[#E4EBE0] flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenQuote(undefined, prod.name)}
                        className="rounded-lg bg-[#4E6E2A] hover:bg-[#1D3C20] px-3 py-1.5 text-[11px] font-semibold text-white transition-colors cursor-pointer"
                      >
                        Enquire Now
                      </button>
                      <Link
                        to={`/products/${prod.slug}`}
                        className="text-[11px] font-bold text-[#4E6E2A] hover:text-[#1D3C20]"
                      >
                        Details &rarr;
                      </Link>
                    </div>
                  </div>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7 – Four-Step Process */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <SectionReveal className="text-center max-w-2xl mx-auto mb-12">
            <p className="inline-flex items-center gap-1.5 text-sm font-semibold italic text-[#4E6E2A]">
              <Leaf className="h-4 w-4" />
              <span>How We Work</span>
            </p>
            <h2 className="mt-1.5 text-3xl sm:text-4xl font-extrabold text-[#182919]">
              Our Four-Step Process
            </h2>
          </SectionReveal>

          <div className="relative grid gap-6 md:grid-cols-4">
            <div
              aria-hidden="true"
              className="hidden md:block absolute top-10 left-[12%] right-[12%] h-[2px] bg-[#E4EBE0]"
            />
            {COMPANY.process.map((step, idx) => (
              <SectionReveal key={step.step} delay={idx * 0.1}>
                <div className="relative h-full rounded-2xl tpl-card p-6 text-left">
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#1D3C20] text-sm font-bold text-white ring-4 ring-white">
                    {step.step}
                  </div>
                  <h3 className="text-lg font-bold text-[#182919]">{step.title}</h3>
                  <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#526052]">
                    {step.description}
                  </p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 8 – Founder Spotlight */}
      {founder && (
        <section className="bg-[#F7F9F3] py-16 sm:py-22 border-y border-[#E4EBE0]">
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
            <SectionReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <p className="inline-flex items-center gap-1.5 text-sm font-semibold italic text-[#4E6E2A]">
                  <Leaf className="h-4 w-4" />
                  <span>Leadership &amp; Vision</span>
                </p>
                <h2 className="mt-1.5 text-3xl sm:text-4xl font-extrabold text-[#182919]">
                  Meet Our Founder
                </h2>
              </div>
              <Link
                to="/team"
                className="inline-flex items-center gap-2 rounded-lg border border-[#D4DFCA] bg-white hover:bg-[#EAEFD9] px-5 py-2.5 text-xs font-semibold text-[#182919] transition-colors w-max"
              >
                <span>View Full Management &amp; Technical Team</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#4E6E2A]" />
              </Link>
            </SectionReveal>

            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "40px", amount: 0.1 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                to="/team"
                className="group mx-auto grid max-w-4xl overflow-hidden rounded-3xl tpl-card shadow-[0_12px_32px_rgba(24,41,25,0.07)] transition-all duration-300 hover:border-[#B4C791] hover:shadow-[0_22px_48px_rgba(24,41,25,0.14)] md:grid-cols-12"
              >
                <div className="relative h-72 md:h-auto md:col-span-5 overflow-hidden bg-[#EAEFD9]">
                  <img
                    src={founder.image}
                    alt={`${founder.name} — ${founder.role}`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="relative flex flex-col justify-center p-6 sm:p-8 md:col-span-7">
                  <div>
                    <span className="inline-block rounded-full bg-[#E7EFE0] px-3 py-1 text-[11px] font-semibold text-[#4E6E2A] transition-colors duration-300 group-hover:bg-[#4E6E2A] group-hover:text-white">
                      {founder.qualification}
                    </span>
                    <h3 className="mt-3 text-2xl sm:text-3xl font-extrabold text-[#182919] transition-colors duration-200 group-hover:text-[#4E6E2A]">
                      {founder.name}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm font-semibold text-[#4E6E2A]">
                      {founder.role}
                    </p>
                    {founder.bio && (
                      <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#526052]">
                        {founder.bio}
                      </p>
                    )}
                  </div>
                  <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#1D3C20] group-hover:text-[#4E6E2A]">
                    <span>View Full Team Profile</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            </motion.div>
          </div>
        </section>
      )}

      {/* Section 9 – Real Client Feedback */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <SectionReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="inline-flex items-center gap-1.5 text-sm font-semibold italic text-[#4E6E2A]">
                <Leaf className="h-4 w-4" />
                <span>Real Client Feedback</span>
              </p>
              <h2 className="mt-1.5 text-3xl sm:text-4xl font-extrabold text-[#182919]">
                What Our Clients Say
              </h2>
              <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs font-semibold text-[#4E5B4E]">
                <span className="inline-flex items-center gap-0.5 text-[#D97706]">
                  {[0, 1, 2, 3, 4].map((star) => (
                    <Star key={star} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </span>
                <span>5.0 Average Rating</span>
                <span className="text-[#9AB085]">&middot;</span>
                <span>
                  Published on{" "}
                  <a
                    href={COMPANY.officialWebsite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#4E6E2A] underline decoration-[#4E6E2A]/40"
                  >
                    unigrowlandscapes.com
                  </a>
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setShowReviewForm((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-lg border border-[#D4DFCA] bg-[#F7F9F3] hover:bg-[#EAEFD9] px-4 py-2.5 text-xs font-semibold text-[#182919] transition-colors cursor-pointer"
              >
                <HeartHandshake className="h-4 w-4 text-[#4E6E2A]" />
                <span>{showReviewForm ? "Close Feedback Form" : "Share Your Feedback"}</span>
              </button>
            </div>
          </SectionReveal>

          {showReviewForm && (
            <form
              onSubmit={handleAddReview}
              className="mb-10 rounded-2xl tpl-sage-panel p-6 sm:p-8 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-extrabold text-[#182919]">
                  Submit Your Client Feedback
                </h3>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setReviewRating(num)}
                      aria-label={`Rate ${num} stars`}
                      className="p-0.5 cursor-pointer"
                    >
                      <Star
                        className={`h-5 w-5 ${
                          num <= reviewRating
                            ? "fill-[#D97706] text-[#D97706]"
                            : "text-[#B4C791]"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <input
                  type="text"
                  required
                  value={reviewName}
                  onChange={(e) => setReviewName(e.target.value)}
                  placeholder="Your Name & City (e.g. Karthik, Coimbatore)"
                  className="rounded-xl border border-[#DCE5D5] bg-white px-4 py-2.5 text-xs sm:text-sm text-[#182919] placeholder-[#7A8778] focus:border-[#4E6E2A] focus:outline-none"
                />
                <input
                  type="text"
                  value={reviewHeadline}
                  onChange={(e) => setReviewHeadline(e.target.value)}
                  placeholder="Review Title (e.g. Beautiful Terrace Garden)"
                  className="rounded-xl border border-[#DCE5D5] bg-white px-4 py-2.5 text-xs sm:text-sm text-[#182919] placeholder-[#7A8778] focus:border-[#4E6E2A] focus:outline-none"
                />
                <select
                  value={reviewFocus}
                  onChange={(e) => setReviewFocus(e.target.value)}
                  className="rounded-xl border border-[#DCE5D5] bg-white px-4 py-2.5 text-xs sm:text-sm text-[#182919] focus:border-[#4E6E2A] focus:outline-none"
                >
                  <option value="Garden & Landscape Design">Garden & Landscape Design</option>
                  <option value="3D Design Visualization & Execution">3D Design Visualization & Execution</option>
                  <option value="Irrigation & Garden Design">Irrigation & Garden Design</option>
                  <option value="Fountain Installation & Team Support">Fountain Installation & Team Support</option>
                  <option value="Eco-Friendly Garden Maintenance">Eco-Friendly Garden Maintenance</option>
                </select>
              </div>

              <textarea
                required
                rows={3}
                value={reviewQuote}
                onChange={(e) => setReviewQuote(e.target.value)}
                placeholder="Share your experience with Unigrow Garden Shop & Landscapes..."
                className="w-full rounded-xl border border-[#DCE5D5] bg-white px-4 py-2.5 text-xs sm:text-sm text-[#182919] placeholder-[#7A8778] focus:border-[#4E6E2A] focus:outline-none"
              />

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#4E6E2A] hover:bg-[#1D3C20] px-5 py-2.5 text-xs font-semibold text-white transition-colors cursor-pointer"
                >
                  <span>Post Client Feedback</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </form>
          )}

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {reviews.map((item, idx) => (
              <SectionReveal key={item.headline + idx} delay={(idx % 4) * 0.08}>
                <div className="flex h-full flex-col justify-between rounded-2xl tpl-card p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-0.5 text-[#D97706]">
                        {Array.from({ length: item.rating ?? 5 }).map((_, sIdx) => (
                          <Star key={sIdx} className="h-3.5 w-3.5 fill-current" />
                        ))}
                      </div>
                      <Quote className="h-4 w-4 text-[#4E6E2A]/60" />
                    </div>
                    <span className="inline-block rounded-full bg-[#E7EFE0] px-3 py-1 text-[10.5px] font-semibold text-[#4E6E2A] mb-3">
                      {item.focus}
                    </span>
                    <h3 className="text-base font-bold text-[#182919]">
                      &ldquo;{item.headline}&rdquo;
                    </h3>
                    <p className="mt-2.5 text-xs sm:text-[13px] leading-relaxed text-[#526052]">
                      {item.quote}
                    </p>
                  </div>
                  <div className="mt-5 pt-3 border-t border-[#E4EBE0] flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#182919]">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#4E6E2A]" />
                      {item.attribution}
                    </span>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-[#4E6E2A]">
                      Verified
                    </span>
                  </div>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 10 – Consultation Callout */}
      <section className="bg-[#F7F9F3] py-12 sm:py-16 border-t border-[#E4EBE0]">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <SectionReveal className="rounded-3xl tpl-sage-panel p-6 sm:p-10">
            <div className="grid gap-8 lg:grid-cols-12 items-center">
              <div className="lg:col-span-7 space-y-4">
                <p className="inline-flex items-center gap-1.5 text-sm font-semibold italic text-[#4E6E2A]">
                  <Leaf className="h-4 w-4" />
                  <span>Start Your Green Project</span>
                </p>
                <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight text-[#182919]">
                  Let&apos;s Create Something Beautiful Together
                </h2>
                <p className="text-sm sm:text-base text-[#4E5B4E] max-w-xl leading-relaxed">
                  Have a landscaping project or garden supply order in mind? Connect
                  with our Coimbatore or Dharmapuri team today.
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <Magnet padding={90} strength={10}>
                    <button
                      type="button"
                      onClick={() => onOpenQuote()}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#1D3C20] hover:bg-[#142B16] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors cursor-pointer"
                    >
                      <span>Get a Free Consultation</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </Magnet>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 rounded-lg border border-[#CEDBBF] bg-white hover:bg-[#F5F7F0] px-6 py-3 text-sm font-semibold text-[#182919] transition-colors"
                  >
                    <span>Contact Us</span>
                  </Link>
                  <Magnet padding={90} strength={10}>
                    <a
                      href={buildWhatsAppUrl(
                        "Hello Unigrow Team, I'd like to schedule a landscaping consultation."
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-[#4E6E2A] hover:bg-[#3F5A21] px-5 py-3 text-sm font-semibold text-white transition-colors"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>WhatsApp Us</span>
                    </a>
                  </Magnet>
                </div>
              </div>

              <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
                <div className="rounded-2xl bg-white border border-[#DCE5CA] p-4 shadow-xs">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#4E6E2A]">
                    Coimbatore Showroom
                  </p>
                  <p className="mt-1.5 text-xs text-[#526052] leading-relaxed">
                    Vadavalli, Coimbatore – 641041
                  </p>
                  <a
                    href="tel:+916380887349"
                    className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-[#182919] hover:text-[#4E6E2A]"
                  >
                    <Phone className="h-3 w-3 text-[#4E6E2A]" /> +91 6380887349
                  </a>
                </div>
                <div className="rounded-2xl bg-white border border-[#DCE5CA] p-4 shadow-xs">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#4E6E2A]">
                    Dharmapuri Office
                  </p>
                  <p className="mt-1.5 text-xs text-[#526052] leading-relaxed">
                    A. Jetty Halli Post, Dharmapuri – 636807
                  </p>
                  <a
                    href="tel:+917904883484"
                    className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-[#182919] hover:text-[#4E6E2A]"
                  >
                    <Phone className="h-3 w-3 text-[#4E6E2A]" /> +91 7904883484
                  </a>
                </div>
                <div className="col-span-2 overflow-hidden rounded-2xl border-2 border-white shadow-sm h-36">
                  <img
                    src="/assets/images/projects/water-bodies.jpg"
                    alt="Unigrow Waterfall and Pond Installation"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>
    </div>
  );
}
