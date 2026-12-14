import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  HeartHandshake,
  Leaf,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { CinematicHeroStory } from "../components/CinematicHeroStory";
import { SectionReveal } from "../components/SectionReveal";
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

const SPLIT_CARD_TONES: Record<string, string> = {
  green: "bg-[#5C8244] text-[#F8F5EC]",
  brown: "bg-[#76503B] text-[#F8F5EC]",
  beige: "bg-[#D9C3A0] text-[#193D2D]",
  forest: "bg-[#17634B] text-[#F8F5EC]",
};

export function HomePage({ onOpenQuote }: HomePageProps) {
  const featuredProjects = PROJECTS.filter((p) => p.featured).slice(0, 6);
  const homeTeam = TEAM_MEMBERS.filter(
    (m) =>
      m.name === "Dr. P. Vimalanathan" ||
      m.name === "Mr. P. Dhanasekaran" ||
      m.name === "Mr. Gopu Palanimuthu" ||
      m.name === "Mr. Thiag Narayanan"
  );

  return (
    <div className="bg-[#0D4939] text-[#F8F5EC]">
      {/* Section 1 – Floating Botanical Hero & Scroll-Based Camera Animation */}
      <CinematicHeroStory onOpenQuote={() => onOpenQuote()} />

      {/* Section 2 – Company Introduction */}
      <section className="relative py-20 sm:py-28 bg-[#0D4939] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#17634B]/40 blur-3xl"
        />
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Asymmetrical Editorial Photo Pair */}
            <SectionReveal className="lg:col-span-6">
              <div className="relative grid grid-cols-12 gap-4 items-end">
                <div className="col-span-7 overflow-hidden rounded-[28px] border border-[#F4EBDD]/15 shadow-2xl">
                  <img
                    src="/assets/images/hero/about-story.jpg"
                    alt="Vibrant Unigrow garden pathway and perennial flower borders"
                    loading="lazy"
                    className="h-[340px] sm:h-[430px] w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
                <div className="col-span-5 space-y-4">
                  <div className="rounded-3xl bg-[#073B2D] border border-[#F4EBDD]/15 p-5 shadow-xl">
                    <p className="font-editorial text-4xl font-semibold text-[#B9D96C]">
                      10+
                    </p>
                    <p className="font-mono-label mt-1 text-[10px] text-[#D9C3A0]">
                      Years of Experience
                    </p>
                    <p className="mt-2 text-xs text-[#F4EBDD]/75 leading-relaxed">
                      Growing from Agile India Exports (2013) into Unigrow Garden Shop
                      &amp; Landscapes.
                    </p>
                  </div>
                  <div className="overflow-hidden rounded-[24px] border border-[#F4EBDD]/15 shadow-xl">
                    <img
                      src="/assets/images/hero/founder-vimalanathan.jpg"
                      alt="Dr. P. Vimalanathan, Founder of Unigrow Garden Shop & Landscapes"
                      loading="lazy"
                      className="h-[220px] sm:h-[250px] w-full object-cover object-top"
                    />
                  </div>
                </div>
              </div>
            </SectionReveal>

            {/* Company Narrative */}
            <SectionReveal delay={0.1} className="lg:col-span-6 space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#D9C3A0]/35 bg-[#073B2D]/70 px-3.5 py-1 font-mono-label text-[10.5px] text-[#D9C3A0]">
                Our Story &amp; Founder
              </span>

              <h2 className="font-editorial text-4xl sm:text-5xl font-semibold leading-[1.05] text-[#F8F5EC]">
                Growing Dreams,{" "}
                <span className="text-[#D9C3A0] italic font-medium">
                  Creating Green Spaces
                </span>
              </h2>

              <p className="text-base leading-relaxed text-[#F4EBDD]/90">
                Founded by <strong className="text-[#F8F5EC]">Dr. P. Vimalanathan</strong>{" "}
                in 2013, Unigrow has evolved from an agricultural export business into a
                dedicated landscaping and gardening solutions provider.
              </p>

              <p className="text-sm sm:text-base leading-relaxed text-[#F4EBDD]/80">
                With expertise in horticulture, landscape design, gardening products, and
                outdoor development, we transform ordinary outdoor spaces into beautiful
                natural environments—anchored by our showrooms in Coimbatore and Dharmapuri
                and backed by international export standards across{" "}
                {COMPANY.exportCountries.slice(0, 6).join(", ")} and beyond.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="rounded-2xl bg-[#17634B]/45 border border-[#F4EBDD]/12 p-4">
                  <p className="font-mono-label text-[10px] text-[#B9D96C]">2013 Origin</p>
                  <p className="mt-1 text-sm font-medium text-[#F8F5EC]">
                    Agile India Exports
                  </p>
                  <p className="mt-1 text-xs text-[#F4EBDD]/75">
                    Organic fertilizers, cocopeat &amp; live plant exports.
                  </p>
                </div>
                <div className="rounded-2xl bg-[#17634B]/45 border border-[#F4EBDD]/12 p-4">
                  <p className="font-mono-label text-[10px] text-[#B9D96C]">
                    2018 Expansion
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#F8F5EC]">
                    Aginex &amp; Unigrow
                  </p>
                  <p className="mt-1 text-xs text-[#F4EBDD]/75">
                    Dedicated garden shops &amp; turnkey landscape execution.
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-full bg-[#D9C3A0] hover:bg-[#B9D96C] px-6 py-3 text-sm font-semibold text-[#193D2D] transition-all hover:-translate-y-0.5"
                >
                  <span>Explore About Us</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/team"
                  className="inline-flex items-center gap-2 rounded-full border border-[#F4EBDD]/25 px-5 py-3 text-sm font-medium text-[#F8F5EC] hover:border-[#B9D96C] hover:text-[#B9D96C] transition-colors"
                >
                  <span>Meet Our Leadership</span>
                </Link>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* Section 3 – Rooted Services (Verdant Field Horizontal Rounded Panel + Cards) */}
      <section className="relative py-16 sm:py-24 bg-[#17634B]/30 border-y border-[#F4EBDD]/10">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
          <SectionReveal>
            <div className="rounded-[32px] organic-wave-bg border border-[#F4EBDD]/15 p-6 sm:p-10 shadow-[0_24px_60px_rgba(4,24,18,0.45)]">
              {/* Centered Rooted Services Header Bar */}
              <div className="flex items-center justify-center gap-4 mb-8 sm:mb-10">
                <span className="h-[1px] w-12 sm:w-24 bg-[#D9C3A0]/45" />
                <span className="font-mono-label text-xs sm:text-sm text-[#F4EBDD] tracking-[0.28em]">
                  Rooted Services
                </span>
                <span className="h-[1px] w-12 sm:w-24 bg-[#D9C3A0]/45" />
              </div>

              {/* Six Services Horizontal Panel */}
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
                {SERVICES.map((service, idx) => (
                  <Link
                    key={service.slug}
                    to={`/services/${service.slug}`}
                    className={`group relative flex flex-col justify-between rounded-2xl p-5 bg-[#073B2D]/60 hover:bg-[#0D4939] border border-[#F4EBDD]/10 hover:border-[#B9D96C]/45 transition-all duration-300 hover:-translate-y-1 ${
                      idx !== SERVICES.length - 1 ? "" : ""
                    }`}
                  >
                    <div>
                      <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#17634B]/70 text-[#F4EBDD] group-hover:bg-[#B9D96C] group-hover:text-[#193D2D] transition-colors duration-300">
                        <ServiceIcon name={service.iconName} className="h-6 w-6" />
                      </div>
                      <h3 className="font-editorial text-xl font-semibold text-[#F8F5EC] group-hover:text-[#B9D96C] transition-colors">
                        {service.shortTitle}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#F4EBDD]/75">
                        {service.summary}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1.5 font-mono-label text-[10px] text-[#D9C3A0] group-hover:text-[#B9D96C]">
                      <span>Explore Service</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Section 4 – Featured Projects (Verdant Field Split-Card & Asymmetrical Showcase) */}
      <section className="relative py-20 sm:py-28 bg-[#0D4939]">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
          <SectionReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="font-mono-label text-[11px] text-[#B9D96C]">
                Portfolio Highlights
              </span>
              <h2 className="font-editorial mt-2 text-4xl sm:text-5xl font-semibold text-[#F8F5EC]">
                Landscapes That{" "}
                <span className="text-[#D9C3A0] italic font-medium">Inspire</span>
              </h2>
            </div>
            <div className="max-w-md space-y-3">
              <p className="text-sm text-[#F4EBDD]/80 leading-relaxed">
                Explore real gardens, stone water features, automated irrigation setups,
                and 2D/3D masterplans crafted by the Unigrow team.
              </p>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 text-xs font-mono-label text-[#B9D96C] hover:text-[#F8F5EC] transition-colors"
              >
                <span>Open Full Project Gallery</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </SectionReveal>

          {/* Verdant Field-Inspired Split Cards + Asymmetrical Editorial Grid */}
          <div className="grid gap-6 md:grid-cols-2">
            {featuredProjects.slice(0, 4).map((proj, idx) => {
              const toneKey = ["green", "brown", "brown", "beige"][idx % 4];
              const toneCls = SPLIT_CARD_TONES[toneKey];
              const iconTone =
                toneKey === "beige"
                  ? "border-[#193D2D]/35 text-[#193D2D]"
                  : "border-[#F8F5EC]/35 text-[#F8F5EC]";
              return (
                <SectionReveal key={proj.id} delay={idx * 0.06}>
                  <Link
                    to={`/projects?category=${encodeURIComponent(proj.category)}`}
                    className="group grid grid-cols-1 sm:grid-cols-12 overflow-hidden rounded-[26px] border border-[#F4EBDD]/15 shadow-2xl transition-transform duration-300 hover:-translate-y-1"
                  >
                    <div className="sm:col-span-7 relative h-60 sm:h-72 overflow-hidden bg-[#073B2D]">
                      <img
                        src={proj.image}
                        alt={proj.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-108"
                      />
                    </div>
                    <div
                      className={`sm:col-span-5 flex flex-col justify-between p-6 ${toneCls}`}
                    >
                      <div>
                        <span className="font-mono-label text-[9.5px] opacity-80">
                          {proj.category}
                        </span>
                        <h3 className="font-editorial mt-2 text-2xl font-semibold leading-tight">
                          {proj.name}
                        </h3>
                        <p className="mt-2 text-xs opacity-85 line-clamp-3 leading-relaxed">
                          {proj.description}
                        </p>
                      </div>
                      <div className="mt-5 flex items-center justify-between">
                        <span className="text-[11px] font-medium opacity-80">
                          {proj.location}
                        </span>
                        <span
                          className={`inline-flex h-9 w-9 items-center justify-center rounded-full border ${iconTone} transition-transform duration-300 group-hover:translate-x-1`}
                        >
                          <ArrowRight className="h-4 w-4" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </SectionReveal>
              );
            })}
          </div>

          {/* Secondary Asymmetrical Pair */}
          <div className="mt-6 grid gap-6 md:grid-cols-12">
            {featuredProjects.slice(4, 6).map((proj, idx) => (
              <SectionReveal
                key={proj.id}
                delay={0.12 + idx * 0.08}
                className={idx === 0 ? "md:col-span-7" : "md:col-span-5"}
              >
                <Link
                  to={`/projects?category=${encodeURIComponent(proj.category)}`}
                  className="group relative block h-72 sm:h-80 overflow-hidden rounded-[26px] border border-[#F4EBDD]/15 shadow-xl"
                >
                  <img
                    src={proj.image}
                    alt={proj.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-106"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#073B2D] via-[#073B2D]/45 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between gap-4">
                    <div>
                      <span className="inline-block rounded-full bg-[#B9D96C] px-2.5 py-0.5 font-mono-label text-[9.5px] font-semibold text-[#193D2D]">
                        {proj.category}
                      </span>
                      <h3 className="font-editorial mt-2 text-2xl font-semibold text-[#F8F5EC]">
                        {proj.name}
                      </h3>
                      <p className="mt-1 text-xs text-[#F4EBDD]/80 max-w-md line-clamp-2">
                        {proj.description}
                      </p>
                    </div>
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F4EBDD] text-[#193D2D] transition-transform group-hover:scale-110">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5 & 6 – Why Choose Unigrow + Verified Statistics */}
      <section className="relative py-20 sm:py-28 bg-[#073B2D] border-y border-[#F4EBDD]/10">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12 items-start">
            {/* Left Visual + Verified Statistics */}
            <SectionReveal className="lg:col-span-5 space-y-6">
              <span className="font-mono-label text-[11px] text-[#B9D96C]">
                Why Choose Unigrow?
              </span>
              <h2 className="font-editorial text-4xl sm:text-5xl font-semibold leading-[1.06] text-[#F8F5EC]">
                Rooted in Quality.{" "}
                <span className="text-[#D9C3A0] italic font-medium">
                  Growing with Trust.
                </span>
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#F4EBDD]/80">
                Every lawn, terrace, waterfall, and orchard we nurture combines
                horticultural science with dependable on-site execution.
              </p>

              {/* Verified Statistics (Section 6) */}
              <div className="grid grid-cols-2 gap-4 pt-2">
                {COMPANY.verifiedStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-3xl border border-[#B9D96C]/30 bg-[#0D4939]/80 p-5 shadow-lg"
                  >
                    <p className="font-editorial text-4xl sm:text-5xl font-semibold text-[#B9D96C]">
                      <CountUpNumber target={stat.value} suffix={stat.suffix} />
                    </p>
                    <p className="font-mono-label mt-2 text-[10px] text-[#F4EBDD]/85">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="overflow-hidden rounded-[26px] border border-[#F4EBDD]/15 shadow-xl">
                <img
                  src="/assets/images/hero/nursery-tray.png"
                  alt="Unigrow nursery specialist holding potted plants"
                  loading="lazy"
                  className="h-64 w-full object-cover"
                />
              </div>
            </SectionReveal>

            {/* Right 6 Pillars */}
            <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
              {COMPANY.whyChoose.map((item, idx) => {
                const Icon = WHY_ICONS[idx % WHY_ICONS.length];
                return (
                  <SectionReveal key={item.title} delay={idx * 0.05}>
                    <div className="h-full rounded-3xl border border-[#F4EBDD]/14 bg-[#0D4939]/65 p-6 hover:border-[#B9D96C]/45 transition-colors">
                      <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#17634B] text-[#B9D96C]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="font-editorial text-2xl font-semibold text-[#F8F5EC]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#F4EBDD]/80">
                        {item.description}
                      </p>
                    </div>
                  </SectionReveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Section 7 – Products ("Everything Your Garden Needs") */}
      <section className="relative py-20 sm:py-28 bg-[#F4EBDD] text-[#193D2D]">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
          <SectionReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="font-mono-label text-[11px] text-[#76503B]">
                Unigrow Garden Shop
              </span>
              <h2 className="font-editorial mt-2 text-4xl sm:text-5xl font-semibold text-[#193D2D]">
                Everything Your{" "}
                <span className="text-[#0D4939] italic font-medium">Garden Needs</span>
              </h2>
            </div>
            <div className="max-w-md space-y-3">
              <p className="text-sm text-[#193D2D]/80 leading-relaxed">
                From live plants, designer planters, and plant gifts to export-grade
                cocopeat, organic manures, bio-fertilizers, grow bags, and irrigation
                hardware.
              </p>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 rounded-full bg-[#0D4939] px-5 py-2.5 text-xs font-semibold text-[#F8F5EC] hover:bg-[#17634B] transition-colors"
              >
                <span>Browse All 10 Categories</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </SectionReveal>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {PRODUCTS.map((prod, idx) => (
              <SectionReveal key={prod.slug} delay={(idx % 5) * 0.04}>
                <div className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-[#193D2D]/12 bg-white shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <Link
                    to={`/products/${prod.slug}`}
                    className="relative h-44 overflow-hidden bg-[#D9C3A0]/25"
                  >
                    <img
                      src={prod.images[0]}
                      alt={prod.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-108"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-[#073B2D]/85 px-2.5 py-0.5 font-mono-label text-[9px] text-[#F4EBDD]">
                      {prod.category}
                    </span>
                  </Link>
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <Link to={`/products/${prod.slug}`}>
                        <h3 className="font-editorial text-xl font-semibold text-[#193D2D] group-hover:text-[#0D4939]">
                          {prod.name}
                        </h3>
                      </Link>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#193D2D]/75 line-clamp-3">
                        {prod.shortDesc}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-[#193D2D]/10 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenQuote(undefined, prod.name)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#0D4939] hover:bg-[#17634B] px-3.5 py-1.5 text-[11px] font-semibold text-[#F8F5EC] transition-colors cursor-pointer"
                      >
                        <span>Enquire Now</span>
                      </button>
                      <Link
                        to={`/products/${prod.slug}`}
                        className="text-[11px] font-semibold text-[#76503B] hover:text-[#0D4939]"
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

      {/* Section 8 – Our Process (4-Step Animated Workflow) */}
      <section className="relative py-20 sm:py-24 bg-[#0D4939]">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
          <SectionReveal className="text-center max-w-2xl mx-auto mb-14">
            <span className="font-mono-label text-[11px] text-[#B9D96C]">
              How We Work
            </span>
            <h2 className="font-editorial mt-2 text-4xl sm:text-5xl font-semibold text-[#F8F5EC]">
              Our Four-Step{" "}
              <span className="text-[#D9C3A0] italic font-medium">Process</span>
            </h2>
          </SectionReveal>

          <div className="relative grid gap-6 md:grid-cols-4">
            {/* Connector line on desktop */}
            <div
              aria-hidden="true"
              className="hidden md:block absolute top-11 left-[12%] right-[12%] h-[1px] bg-gradient-to-r from-[#B9D96C]/20 via-[#B9D96C]/65 to-[#B9D96C]/20"
            />
            {COMPANY.process.map((step, idx) => (
              <SectionReveal key={step.step} delay={idx * 0.08}>
                <div className="relative rounded-3xl border border-[#F4EBDD]/15 bg-[#073B2D]/85 p-6 text-left shadow-lg">
                  <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#B9D96C] font-mono text-sm font-semibold text-[#193D2D] ring-4 ring-[#0D4939]">
                    {step.step}
                  </div>
                  <h3 className="font-editorial text-2xl font-semibold text-[#F8F5EC]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#F4EBDD]/80">
                    {step.description}
                  </p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 9 – Our Team */}
      <section className="relative py-20 sm:py-28 bg-[#073B2D] border-t border-[#F4EBDD]/10">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
          <SectionReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="font-mono-label text-[11px] text-[#B9D96C]">
                Leadership &amp; Horticulture Specialists
              </span>
              <h2 className="font-editorial mt-2 text-4xl sm:text-5xl font-semibold text-[#F8F5EC]">
                Meet Our{" "}
                <span className="text-[#D9C3A0] italic font-medium">Team</span>
              </h2>
            </div>
            <Link
              to="/team"
              className="inline-flex items-center gap-2 rounded-full border border-[#F4EBDD]/25 px-5 py-2.5 text-xs font-mono-label text-[#D9C3A0] hover:border-[#B9D96C] hover:text-[#B9D96C] transition-colors w-max"
            >
              <span>View Full Management &amp; Technical Team</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </SectionReveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {homeTeam.map((member, idx) => (
              <SectionReveal key={member.name} delay={idx * 0.06}>
                <div className="group overflow-hidden rounded-[26px] border border-[#F4EBDD]/15 bg-[#0D4939]/75 shadow-xl">
                  <div className="relative h-72 overflow-hidden bg-[#073B2D]">
                    <img
                      src={member.image}
                      alt={`${member.name} — ${member.role}`}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <span className="font-mono-label text-[10px] text-[#B9D96C]">
                      {member.qualification}
                    </span>
                    <h3 className="font-editorial mt-1 text-2xl font-semibold text-[#F8F5EC]">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-xs text-[#D9C3A0]">{member.role}</p>
                  </div>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 10 – Customer Testimonials (Verified Unigrow Reviews) */}
      <section className="relative py-20 sm:py-24 bg-[#0D4939]">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
          <SectionReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="font-mono-label text-[11px] text-[#B9D96C]">
                Client Feedback
              </span>
              <h2 className="font-editorial mt-2 text-4xl sm:text-5xl font-semibold text-[#F8F5EC]">
                What Our Clients{" "}
                <span className="text-[#D9C3A0] italic font-medium">Say</span>
              </h2>
            </div>
            <p className="max-w-md text-xs sm:text-sm text-[#F4EBDD]/75">
              Genuine client testimonials shared on{" "}
              <a
                href={COMPANY.officialWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[#B9D96C]/50 hover:text-[#B9D96C]"
              >
                unigrowlandscapes.com
              </a>{" "}
              covering design, 3D visualization, irrigation, fountains, and eco-friendly
              garden maintenance.
            </p>
          </SectionReveal>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {TESTIMONIALS.map((item, idx) => (
              <SectionReveal key={item.headline + idx} delay={idx * 0.06}>
                <div className="flex h-full flex-col justify-between rounded-[26px] border border-[#F4EBDD]/15 bg-[#073B2D]/75 p-6 shadow-lg">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="rounded-full bg-[#17634B] px-3 py-1 font-mono-label text-[9.5px] text-[#B9D96C]">
                        {item.focus}
                      </span>
                      <HeartHandshake className="h-4 w-4 text-[#D9C3A0]" />
                    </div>
                    <h3 className="font-editorial text-2xl font-semibold text-[#D9C3A0]">
                      &ldquo;{item.headline}&rdquo;
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#F4EBDD]/85">
                      {item.quote}
                    </p>
                  </div>
                  <p className="mt-5 pt-4 border-t border-[#F4EBDD]/10 font-mono-label text-[10px] text-[#D9C3A0]/80">
                    {item.attribution}
                  </p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 11 – Contact CTA */}
      <section className="relative py-20 sm:py-24 bg-[#17634B]/40 border-t border-[#F4EBDD]/12">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
          <SectionReveal>
            <div className="relative overflow-hidden rounded-[36px] bg-[#073B2D] border border-[#F4EBDD]/20 p-8 sm:p-14 shadow-2xl">
              <div className="grid gap-8 lg:grid-cols-12 items-center">
                <div className="lg:col-span-7 space-y-4">
                  <span className="font-mono-label text-[11px] text-[#B9D96C]">
                    Start Your Green Project
                  </span>
                  <h2 className="font-editorial text-4xl sm:text-5xl font-semibold leading-tight text-[#F8F5EC]">
                    Let&apos;s Create Something{" "}
                    <span className="text-[#D9C3A0] italic font-medium">
                      Beautiful Together.
                    </span>
                  </h2>
                  <p className="text-sm sm:text-base text-[#F4EBDD]/85 max-w-xl leading-relaxed">
                    Have a landscaping project in mind? Connect with our team and let us
                    bring your outdoor vision to life.
                  </p>
                  <div className="pt-2 flex flex-wrap gap-3.5">
                    <button
                      type="button"
                      onClick={() => onOpenQuote()}
                      className="inline-flex items-center gap-2 rounded-full bg-[#B9D96C] hover:bg-[#D9C3A0] px-6 py-3.5 text-sm font-semibold text-[#193D2D] transition-colors cursor-pointer"
                    >
                      <span>Get a Free Consultation</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 rounded-full border border-[#F4EBDD]/30 bg-[#0D4939] hover:bg-[#17634B] px-6 py-3.5 text-sm font-medium text-[#F8F5EC] transition-colors"
                    >
                      <span>Contact Us</span>
                    </Link>
                    <a
                      href={buildWhatsAppUrl(
                        "Hello Unigrow Team, I'd like to schedule a landscaping consultation."
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#B9D96C]/40 px-5 py-3.5 text-sm font-medium text-[#B9D96C] hover:bg-[#B9D96C] hover:text-[#193D2D] transition-colors"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>WhatsApp Us</span>
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
                  <div className="rounded-2xl bg-[#0D4939] border border-[#F4EBDD]/15 p-4">
                    <p className="font-mono-label text-[9.5px] text-[#B9D96C]">
                      Coimbatore Showroom
                    </p>
                    <p className="mt-1.5 text-xs text-[#F4EBDD]/85 leading-relaxed">
                      Vadavalli, Coimbatore – 641041
                    </p>
                    <a
                      href="tel:+916380887349"
                      className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#D9C3A0]"
                    >
                      <Phone className="h-3 w-3" /> +91 6380887349
                    </a>
                  </div>
                  <div className="rounded-2xl bg-[#0D4939] border border-[#F4EBDD]/15 p-4">
                    <p className="font-mono-label text-[9.5px] text-[#B9D96C]">
                      Dharmapuri Office
                    </p>
                    <p className="mt-1.5 text-xs text-[#F4EBDD]/85 leading-relaxed">
                      A. Jetty Halli Post, Dharmapuri – 636807
                    </p>
                    <a
                      href="tel:+917904883484"
                      className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#D9C3A0]"
                    >
                      <Phone className="h-3 w-3" /> +91 7904883484
                    </a>
                  </div>
                  <div className="col-span-2 overflow-hidden rounded-2xl border border-[#F4EBDD]/15 h-32">
                    <img
                      src="/assets/images/projects/water-bodies.jpg"
                      alt="Unigrow Waterfall and Pond Installation"
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>
    </div>
  );
}
