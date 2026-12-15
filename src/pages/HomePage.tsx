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
  green: "bg-[#E2E9DE]/80 text-[#2B211A]",
  brown: "bg-[#DFD2C3]/85 text-[#2B211A]",
  beige: "bg-[#EFE5D8]/85 text-[#2B211A]",
  forest: "bg-[#D9E2D4]/85 text-[#2B211A]",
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
    <div className="text-[#2B211A]">
      {/* Section 1 – Floating Botanical Hero & Scroll-Based Camera Animation */}
      <CinematicHeroStory onOpenQuote={() => onOpenQuote()} />

      {/* Section 2 – Company Introduction */}
      <section className="relative py-16 sm:py-24 overflow-hidden">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Asymmetrical Floating Image Arrangement */}
            <SectionReveal className="lg:col-span-6">
              <div className="relative grid grid-cols-12 gap-4 items-end">
                <div className="col-span-7 overflow-hidden rounded-[32px] border border-white/80 bg-white/60 p-2 shadow-[0_24px_60px_rgba(43,33,26,0.10)]">
                  <img
                    src="/assets/images/hero/about-story.jpg"
                    alt="Vibrant Unigrow garden pathway and perennial flower borders"
                    loading="lazy"
                    className="h-[340px] sm:h-[430px] w-full rounded-[24px] object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
                <div className="col-span-5 space-y-4">
                  <div className="rounded-[28px] glass-frosted p-5">
                    <p className="font-editorial text-4xl font-semibold text-[#3F5E47]">
                      10+
                    </p>
                    <p className="font-mono-label mt-1 text-[10px] text-[#7D6D5F]">
                      Years of Experience
                    </p>
                    <p className="mt-2 text-xs text-[#5A493C] leading-relaxed">
                      Growing from Agile India Exports (2013) into Unigrow Garden Shop
                      &amp; Landscapes.
                    </p>
                  </div>
                  <div className="overflow-hidden rounded-[28px] border border-white/80 bg-white/60 p-2 shadow-[0_20px_50px_rgba(43,33,26,0.10)]">
                    <img
                      src="/assets/images/hero/founder-vimalanathan.jpg"
                      alt="Dr. P. Vimalanathan, Founder of Unigrow Garden Shop & Landscapes"
                      loading="lazy"
                      className="h-[220px] sm:h-[250px] w-full rounded-[20px] object-cover object-top"
                    />
                  </div>
                </div>
              </div>
            </SectionReveal>

            {/* Company Narrative */}
            <SectionReveal delay={0.1} className="lg:col-span-6 space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#3F5E47]/20 bg-white/75 px-3.5 py-1 font-mono-label text-[10.5px] text-[#3F5E47] shadow-sm">
                Our Story &amp; Founder
              </span>

              <h2 className="font-editorial text-4xl sm:text-5xl font-semibold leading-[1.05] text-[#2B211A]">
                Growing Dreams,{" "}
                <span className="text-[#3F5E47] italic font-medium">
                  Creating Green Spaces
                </span>
              </h2>

              <p className="text-base leading-relaxed text-[#2B211A]/90">
                Founded by <strong className="text-[#2B211A]">Dr. P. Vimalanathan</strong>{" "}
                in 2013, Unigrow has evolved from an agricultural export business into a
                dedicated landscaping and gardening solutions provider.
              </p>

              <p className="text-sm sm:text-base leading-relaxed text-[#5A493C]">
                With expertise in horticulture, landscape design, gardening products, and
                outdoor development, we transform ordinary outdoor spaces into beautiful
                natural environments—anchored by our showrooms in Coimbatore and Dharmapuri
                and backed by international export standards across{" "}
                {COMPANY.exportCountries.slice(0, 6).join(", ")} and beyond.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="rounded-2xl glass-frosted p-4">
                  <p className="font-mono-label text-[10px] text-[#3F5E47]">2013 Origin</p>
                  <p className="mt-1 text-sm font-semibold text-[#2B211A]">
                    Agile India Exports
                  </p>
                  <p className="mt-1 text-xs text-[#5A493C]">
                    Organic fertilizers, cocopeat &amp; live plant exports.
                  </p>
                </div>
                <div className="rounded-2xl glass-frosted p-4">
                  <p className="font-mono-label text-[10px] text-[#3F5E47]">
                    2018 Expansion
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#2B211A]">
                    Aginex &amp; Unigrow
                  </p>
                  <p className="mt-1 text-xs text-[#5A493C]">
                    Dedicated garden shops &amp; turnkey landscape execution.
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-full bg-[#3F5E47] hover:bg-[#2B211A] px-6 py-3 text-sm font-semibold text-[#FAF6F0] shadow-md transition-all hover:-translate-y-0.5"
                >
                  <span>Explore About Us</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/team"
                  className="inline-flex items-center gap-2 rounded-full border border-[#2B211A]/15 bg-white/75 hover:bg-white px-5 py-3 text-sm font-medium text-[#2B211A] transition-colors"
                >
                  <span>Meet Our Leadership</span>
                </Link>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* Section 3 – Rooted Services */}
      <section className="relative py-14 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
          <SectionReveal>
            <div className="rounded-[34px] glass-champagne p-6 sm:p-10">
              <div className="flex items-center justify-center gap-4 mb-8 sm:mb-10">
                <span className="h-[1px] w-12 sm:w-24 bg-[#2B211A]/20" />
                <span className="font-mono-label text-xs sm:text-sm text-[#3F5E47] tracking-[0.28em]">
                  Rooted Services
                </span>
                <span className="h-[1px] w-12 sm:w-24 bg-[#2B211A]/20" />
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
                {SERVICES.map((service) => (
                  <Link
                    key={service.slug}
                    to={`/services/${service.slug}`}
                    className="group relative flex flex-col justify-between rounded-[24px] p-5 glass-frosted hover:bg-white/85 transition-all duration-300 hover:-translate-y-1.5"
                  >
                    <div>
                      <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E2E9DE] text-[#3F5E47] group-hover:bg-[#3F5E47] group-hover:text-[#FAF6F0] transition-colors duration-300">
                        <ServiceIcon name={service.iconName} className="h-6 w-6" />
                      </div>
                      <h3 className="font-editorial text-xl font-semibold text-[#2B211A] group-hover:text-[#3F5E47] transition-colors">
                        {service.shortTitle}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#5A493C]">
                        {service.summary}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1.5 font-mono-label text-[10px] text-[#3F5E47]">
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

      {/* Section 4 – Featured Projects */}
      <section className="relative py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
          <SectionReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="font-mono-label text-[11px] text-[#3F5E47]">
                Portfolio Highlights
              </span>
              <h2 className="font-editorial mt-2 text-4xl sm:text-5xl font-semibold text-[#2B211A]">
                Landscapes That{" "}
                <span className="text-[#3F5E47] italic font-medium">Inspire</span>
              </h2>
            </div>
            <div className="max-w-md space-y-3">
              <p className="text-sm text-[#5A493C] leading-relaxed">
                Explore real gardens, stone water features, automated irrigation setups,
                and 2D/3D masterplans crafted by the Unigrow team.
              </p>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 text-xs font-mono-label text-[#3F5E47] hover:text-[#2B211A] transition-colors"
              >
                <span>Open Full Project Gallery</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </SectionReveal>

          {/* Split Frosted Cards */}
          <div className="grid gap-6 md:grid-cols-2">
            {featuredProjects.slice(0, 4).map((proj, idx) => {
              const toneKey = ["green", "brown", "beige", "forest"][idx % 4];
              const toneCls = SPLIT_CARD_TONES[toneKey];
              return (
                <SectionReveal key={proj.id} delay={idx * 0.06}>
                  <Link
                    to={`/projects?category=${encodeURIComponent(proj.category)}`}
                    className="group grid grid-cols-1 sm:grid-cols-12 overflow-hidden rounded-[28px] border border-white/80 bg-white/60 shadow-[0_20px_50px_rgba(43,33,26,0.08)] backdrop-blur-lg transition-all duration-300 hover:-translate-y-1.5"
                  >
                    <div className="sm:col-span-7 relative h-60 sm:h-72 overflow-hidden p-2">
                      <img
                        src={proj.image}
                        alt={proj.name}
                        loading="lazy"
                        className="h-full w-full rounded-[20px] object-cover transition-transform duration-700 group-hover:scale-106"
                      />
                    </div>
                    <div
                      className={`sm:col-span-5 flex flex-col justify-between p-6 ${toneCls}`}
                    >
                      <div>
                        <span className="font-mono-label text-[9.5px] text-[#3F5E47]">
                          {proj.category}
                        </span>
                        <h3 className="font-editorial mt-2 text-2xl font-semibold leading-tight text-[#2B211A]">
                          {proj.name}
                        </h3>
                        <p className="mt-2 text-xs text-[#5A493C] line-clamp-3 leading-relaxed">
                          {proj.description}
                        </p>
                      </div>
                      <div className="mt-5 flex items-center justify-between">
                        <span className="text-[11px] font-medium text-[#7D6D5F]">
                          {proj.location}
                        </span>
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#2B211A]/20 bg-white/75 text-[#2B211A] transition-transform duration-300 group-hover:translate-x-1">
                          <ArrowRight className="h-4 w-4" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </SectionReveal>
              );
            })}
          </div>

          {/* Asymmetrical Featured Pair */}
          <div className="mt-6 grid gap-6 md:grid-cols-12">
            {featuredProjects.slice(4, 6).map((proj, idx) => (
              <SectionReveal
                key={proj.id}
                delay={0.12 + idx * 0.08}
                className={idx === 0 ? "md:col-span-7" : "md:col-span-5"}
              >
                <Link
                  to={`/projects?category=${encodeURIComponent(proj.category)}`}
                  className="group relative block h-72 sm:h-80 overflow-hidden rounded-[28px] border border-white/80 bg-white/60 p-2 shadow-[0_22px_54px_rgba(43,33,26,0.09)]"
                >
                  <div className="relative h-full w-full overflow-hidden rounded-[22px]">
                    <img
                      src={proj.image}
                      alt={proj.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-106"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#2B211A]/85 via-[#2B211A]/25 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between gap-4">
                      <div>
                        <span className="inline-block rounded-full bg-white/90 px-3 py-0.5 font-mono-label text-[9.5px] font-semibold text-[#3F5E47]">
                          {proj.category}
                        </span>
                        <h3 className="font-editorial mt-2 text-2xl font-semibold text-[#FAF6F0]">
                          {proj.name}
                        </h3>
                        <p className="mt-1 text-xs text-[#FAF6F0]/85 max-w-md line-clamp-2">
                          {proj.description}
                        </p>
                      </div>
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/90 text-[#2B211A] transition-transform group-hover:scale-110">
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5 & 6 – Why Choose Unigrow + Verified Statistics */}
      <section className="relative py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
          <div className="rounded-[34px] glass-champagne p-6 sm:p-10 lg:p-12">
            <div className="grid gap-12 lg:grid-cols-12 items-start">
              {/* Left Visual + Verified Statistics */}
              <SectionReveal className="lg:col-span-5 space-y-6">
                <span className="font-mono-label text-[11px] text-[#3F5E47]">
                  Why Choose Unigrow?
                </span>
                <h2 className="font-editorial text-4xl sm:text-5xl font-semibold leading-[1.06] text-[#2B211A]">
                  Rooted in Quality.{" "}
                  <span className="text-[#3F5E47] italic font-medium">
                    Growing with Trust.
                  </span>
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[#5A493C]">
                  Every lawn, terrace, waterfall, and orchard we nurture combines
                  horticultural science with dependable on-site execution.
                </p>

                {/* Verified Statistics (Section 6) */}
                <div className="grid grid-cols-2 gap-4 pt-2">
                  {COMPANY.verifiedStats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-3xl glass-frosted bg-white/75 p-5"
                    >
                      <p className="font-editorial text-4xl sm:text-5xl font-semibold text-[#3F5E47]">
                        <CountUpNumber target={stat.value} suffix={stat.suffix} />
                      </p>
                      <p className="font-mono-label mt-2 text-[10px] text-[#5A493C]">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="overflow-hidden rounded-[28px] border border-white/80 bg-white/60 p-2 shadow-lg">
                  <img
                    src="/assets/images/hero/nursery-tray.png"
                    alt="Unigrow nursery specialist holding potted plants"
                    loading="lazy"
                    className="h-64 w-full rounded-[20px] object-cover"
                  />
                </div>
              </SectionReveal>

              {/* Right 6 Pillars */}
              <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
                {COMPANY.whyChoose.map((item, idx) => {
                  const Icon = WHY_ICONS[idx % WHY_ICONS.length];
                  return (
                    <SectionReveal key={item.title} delay={idx * 0.05}>
                      <div className="h-full rounded-[26px] glass-frosted p-6 hover:bg-white/85 transition-all duration-300 hover:-translate-y-1">
                        <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E2E9DE] text-[#3F5E47]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <h3 className="font-editorial text-2xl font-semibold text-[#2B211A]">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#5A493C]">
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

      {/* Section 7 – Products ("Everything Your Garden Needs") */}
      <section className="relative py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
          <SectionReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="font-mono-label text-[11px] text-[#3F5E47]">
                Unigrow Garden Shop
              </span>
              <h2 className="font-editorial mt-2 text-4xl sm:text-5xl font-semibold text-[#2B211A]">
                Everything Your{" "}
                <span className="text-[#3F5E47] italic font-medium">Garden Needs</span>
              </h2>
            </div>
            <div className="max-w-md space-y-3">
              <p className="text-sm text-[#5A493C] leading-relaxed">
                From live plants, designer planters, and plant gifts to export-grade
                cocopeat, organic manures, bio-fertilizers, grow bags, and irrigation
                hardware.
              </p>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 rounded-full bg-[#3F5E47] px-5 py-2.5 text-xs font-semibold text-[#FAF6F0] hover:bg-[#2B211A] transition-colors"
              >
                <span>Browse All 10 Categories</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </SectionReveal>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {PRODUCTS.map((prod, idx) => (
              <SectionReveal key={prod.slug} delay={(idx % 5) * 0.04}>
                <div className="group flex h-full flex-col overflow-hidden rounded-[26px] glass-frosted p-2 hover:bg-white/85 transition-all duration-300 hover:-translate-y-1">
                  <Link
                    to={`/products/${prod.slug}`}
                    className="relative h-44 overflow-hidden rounded-[20px] bg-[#EFE7DC]"
                  >
                    <img
                      src={prod.images[0]}
                      alt={prod.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-108"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-white/88 backdrop-blur-md px-2.5 py-0.5 font-mono-label text-[9px] text-[#2B211A]">
                      {prod.category}
                    </span>
                  </Link>
                  <div className="flex flex-1 flex-col justify-between p-3.5">
                    <div>
                      <Link to={`/products/${prod.slug}`}>
                        <h3 className="font-editorial text-xl font-semibold text-[#2B211A] group-hover:text-[#3F5E47]">
                          {prod.name}
                        </h3>
                      </Link>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#5A493C] line-clamp-3">
                        {prod.shortDesc}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-[#2B211A]/10 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenQuote(undefined, prod.name)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#3F5E47] hover:bg-[#2B211A] px-3.5 py-1.5 text-[11px] font-semibold text-[#FAF6F0] transition-colors cursor-pointer"
                      >
                        <span>Enquire Now</span>
                      </button>
                      <Link
                        to={`/products/${prod.slug}`}
                        className="text-[11px] font-semibold text-[#5A493C] hover:text-[#3F5E47]"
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

      {/* Section 8 – Our Process */}
      <section className="relative py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
          <SectionReveal className="text-center max-w-2xl mx-auto mb-14">
            <span className="font-mono-label text-[11px] text-[#3F5E47]">
              How We Work
            </span>
            <h2 className="font-editorial mt-2 text-4xl sm:text-5xl font-semibold text-[#2B211A]">
              Our Four-Step{" "}
              <span className="text-[#3F5E47] italic font-medium">Process</span>
            </h2>
          </SectionReveal>

          <div className="relative grid gap-6 md:grid-cols-4">
            <div
              aria-hidden="true"
              className="hidden md:block absolute top-11 left-[12%] right-[12%] h-[1px] bg-gradient-to-r from-[#3F5E47]/15 via-[#3F5E47]/45 to-[#3F5E47]/15"
            />
            {COMPANY.process.map((step, idx) => (
              <SectionReveal key={step.step} delay={idx * 0.08}>
                <div className="relative rounded-[28px] glass-frosted p-6 text-left h-full hover:bg-white/85 transition-colors">
                  <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#3F5E47] font-mono text-sm font-semibold text-[#FAF6F0] ring-4 ring-[#FAF6F0]">
                    {step.step}
                  </div>
                  <h3 className="font-editorial text-2xl font-semibold text-[#2B211A]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5A493C]">
                    {step.description}
                  </p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 9 – Our Team */}
      <section className="relative py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
          <SectionReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="font-mono-label text-[11px] text-[#3F5E47]">
                Leadership &amp; Horticulture Specialists
              </span>
              <h2 className="font-editorial mt-2 text-4xl sm:text-5xl font-semibold text-[#2B211A]">
                Meet Our{" "}
                <span className="text-[#3F5E47] italic font-medium">Team</span>
              </h2>
            </div>
            <Link
              to="/team"
              className="inline-flex items-center gap-2 rounded-full border border-[#2B211A]/15 bg-white/75 px-5 py-2.5 text-xs font-mono-label text-[#2B211A] hover:bg-white transition-colors w-max"
            >
              <span>View Full Management &amp; Technical Team</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </SectionReveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {homeTeam.map((member, idx) => (
              <SectionReveal key={member.name} delay={idx * 0.06}>
                <div className="group overflow-hidden rounded-[28px] glass-frosted p-2.5 hover:bg-white/85 transition-all duration-300 hover:-translate-y-1">
                  <div className="relative h-72 overflow-hidden rounded-[22px] bg-[#EFE7DC]">
                    <img
                      src={member.image}
                      alt={`${member.name} — ${member.role}`}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <span className="font-mono-label text-[10px] text-[#3F5E47]">
                      {member.qualification}
                    </span>
                    <h3 className="font-editorial mt-1 text-2xl font-semibold text-[#2B211A]">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-xs text-[#5A493C]">{member.role}</p>
                  </div>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 10 – Customer Testimonials */}
      <section className="relative py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
          <SectionReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="font-mono-label text-[11px] text-[#3F5E47]">
                Client Feedback
              </span>
              <h2 className="font-editorial mt-2 text-4xl sm:text-5xl font-semibold text-[#2B211A]">
                What Our Clients{" "}
                <span className="text-[#3F5E47] italic font-medium">Say</span>
              </h2>
            </div>
            <p className="max-w-md text-xs sm:text-sm text-[#5A493C]">
              Genuine client testimonials shared on{" "}
              <a
                href={COMPANY.officialWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[#3F5E47]/50 hover:text-[#3F5E47]"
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
                <div className="flex h-full flex-col justify-between rounded-[28px] glass-frosted p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="rounded-full bg-[#E2E9DE] px-3 py-1 font-mono-label text-[9.5px] text-[#3F5E47]">
                        {item.focus}
                      </span>
                      <HeartHandshake className="h-4 w-4 text-[#8B6B56]" />
                    </div>
                    <h3 className="font-editorial text-2xl font-semibold text-[#2B211A]">
                      &ldquo;{item.headline}&rdquo;
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#5A493C]">
                      {item.quote}
                    </p>
                  </div>
                  <p className="mt-5 pt-4 border-t border-[#2B211A]/10 font-mono-label text-[10px] text-[#7D6D5F]">
                    {item.attribution}
                  </p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 11 – Contact CTA */}
      <section className="relative py-12 sm:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
          <SectionReveal>
            <div className="relative overflow-hidden rounded-[36px] glass-champagne p-8 sm:p-12 lg:p-14">
              <div className="grid gap-8 lg:grid-cols-12 items-center">
                <div className="lg:col-span-7 space-y-4">
                  <span className="font-mono-label text-[11px] text-[#3F5E47]">
                    Start Your Green Project
                  </span>
                  <h2 className="font-editorial text-4xl sm:text-5xl font-semibold leading-tight text-[#2B211A]">
                    Let&apos;s Create Something{" "}
                    <span className="text-[#3F5E47] italic font-medium">
                      Beautiful Together.
                    </span>
                  </h2>
                  <p className="text-sm sm:text-base text-[#5A493C] max-w-xl leading-relaxed">
                    Have a landscaping project in mind? Connect with our team and let us
                    bring your outdoor vision to life.
                  </p>
                  <div className="pt-2 flex flex-wrap gap-3.5">
                    <button
                      type="button"
                      onClick={() => onOpenQuote()}
                      className="inline-flex items-center gap-2 rounded-full bg-[#3F5E47] hover:bg-[#2B211A] px-6 py-3.5 text-sm font-semibold text-[#FAF6F0] shadow-md transition-colors cursor-pointer"
                    >
                      <span>Get a Free Consultation</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 rounded-full border border-[#2B211A]/15 bg-white/80 hover:bg-white px-6 py-3.5 text-sm font-medium text-[#2B211A] transition-colors"
                    >
                      <span>Contact Us</span>
                    </Link>
                    <a
                      href={buildWhatsAppUrl(
                        "Hello Unigrow Team, I'd like to schedule a landscaping consultation."
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#3F5E47]/30 bg-[#E2E9DE]/80 px-5 py-3.5 text-sm font-medium text-[#3F5E47] hover:bg-[#3F5E47] hover:text-[#FAF6F0] transition-colors"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>WhatsApp Us</span>
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
                  <div className="rounded-2xl glass-frosted bg-white/75 p-4">
                    <p className="font-mono-label text-[9.5px] text-[#3F5E47]">
                      Coimbatore Showroom
                    </p>
                    <p className="mt-1.5 text-xs text-[#5A493C] leading-relaxed">
                      Vadavalli, Coimbatore – 641041
                    </p>
                    <a
                      href="tel:+916380887349"
                      className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#2B211A]"
                    >
                      <Phone className="h-3 w-3 text-[#3F5E47]" /> +91 6380887349
                    </a>
                  </div>
                  <div className="rounded-2xl glass-frosted bg-white/75 p-4">
                    <p className="font-mono-label text-[9.5px] text-[#3F5E47]">
                      Dharmapuri Office
                    </p>
                    <p className="mt-1.5 text-xs text-[#5A493C] leading-relaxed">
                      A. Jetty Halli Post, Dharmapuri – 636807
                    </p>
                    <a
                      href="tel:+917904883484"
                      className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#2B211A]"
                    >
                      <Phone className="h-3 w-3 text-[#3F5E47]" /> +91 7904883484
                    </a>
                  </div>
                  <div className="col-span-2 overflow-hidden rounded-2xl border border-white/80 bg-white/60 p-1.5 h-36">
                    <img
                      src="/assets/images/projects/water-bodies.jpg"
                      alt="Unigrow Waterfall and Pond Installation"
                      loading="lazy"
                      className="h-full w-full rounded-xl object-cover"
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
