import { Link } from "react-router-dom";
import { ArrowRight, Globe2, Sprout, Target, Compass } from "lucide-react";
import { SectionReveal } from "../components/SectionReveal";
import { CountUpNumber } from "../components/CountUpNumber";
import { COMPANY } from "../data/company";
import { TEAM_MEMBERS } from "../data/team";

const MILESTONES = [
  {
    year: "2013",
    title: "Foundation as Agile India Exports",
    desc: "Founded by Dr. P. Vimalanathan, initially exporting organic fertilizers, cow dung manure, cocopeat, live plants, and landscaping supplies.",
  },
  {
    year: "2018",
    title: "Evolution into Aginex Business Ventures Pvt Ltd",
    desc: "Expanded operations across Tamil Nadu and India alongside international exports to Maldives, Qatar, Bahrain, UAE, Saudi Arabia, Kuwait, Vietnam, Austria, Italy, Turkey, and South Korea.",
  },
  {
    year: "Showrooms",
    title: "Unigrow Garden Shop & Landscapes",
    desc: "Established exclusive Unigrow showrooms in Coimbatore (Vadavalli) and Dharmapuri (Adhiyaman Kottai), plus factory & warehouse operations in Thadangam Village and a Dindigul branch.",
  },
  {
    year: "Today",
    title: "Complete Horticulture & Turnkey Landscaping",
    desc: "Partnered with 1,200+ clients and delivered 1,350+ landscaping, fountain, irrigation, 2D/3D design, and AMC projects.",
  },
];

export function AboutPage({ onOpenQuote }: { onOpenQuote: () => void }) {
  const management = TEAM_MEMBERS.filter((m) => m.group === "management");
  const technical = TEAM_MEMBERS.filter((m) => m.group === "technical");

  return (
    <div className="text-[#2B211A] pt-8 sm:pt-12 pb-16">
      {/* Page Hero */}
      <section className="mx-auto max-w-[1280px] px-4 sm:px-8 pb-16">
        <div className="rounded-[34px] glass-champagne p-6 sm:p-10 lg:p-12">
          <div className="grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="font-mono-label text-[11px] text-[#3F5E47]">
                About Unigrow Garden Shop &amp; Landscapes
              </span>
              <h1 className="font-editorial text-4xl sm:text-6xl font-semibold leading-[1.03] text-[#2B211A]">
                Growing Dreams,{" "}
                <span className="text-[#3F5E47] italic font-medium">
                  Creating Green Spaces
                </span>
              </h1>
              <p className="text-base leading-relaxed text-[#5A493C] max-w-2xl">
                Founded by Dr. P. Vimalanathan in 2013, Unigrow has grown from an
                agricultural export enterprise into a comprehensive landscaping, garden
                development, horticulture, and garden-supply brand across Tamil Nadu and
                global markets.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2 max-w-lg">
                {COMPANY.verifiedStats.map((st) => (
                  <div
                    key={st.label}
                    className="rounded-2xl glass-frosted bg-white/75 p-4"
                  >
                    <p className="font-editorial text-3xl sm:text-4xl font-semibold text-[#3F5E47]">
                      <CountUpNumber target={st.value} suffix={st.suffix} />
                    </p>
                    <p className="font-mono-label mt-1 text-[9.5px] text-[#7D6D5F]">
                      {st.label}
                    </p>
                  </div>
                ))}
                <div className="rounded-2xl glass-frosted bg-white/75 p-4">
                  <p className="font-editorial text-3xl sm:text-4xl font-semibold text-[#2B211A]">
                    2013
                  </p>
                  <p className="font-mono-label mt-1 text-[9.5px] text-[#7D6D5F]">
                    Established
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-[32px] border border-white/80 bg-white/60 p-2 shadow-[0_24px_60px_rgba(43,33,26,0.12)]">
                <img
                  src="/assets/images/hero/about-story.jpg"
                  alt="Unigrow decorative stone garden pathway and vibrant flowering borders"
                  className="h-[360px] w-full rounded-[24px] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder's Message */}
      <section className="py-10 mx-auto max-w-[1280px] px-4 sm:px-8">
        <SectionReveal className="rounded-[34px] glass-frosted p-6 sm:p-10 grid gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-4">
            <div className="overflow-hidden rounded-[28px] border border-white/80 bg-white/75 p-2 shadow-xl">
              <img
                src="/assets/images/hero/founder-vimalanathan.jpg"
                alt="Dr. P. Vimalanathan — Founder of Unigrow Garden Shop & Landscapes"
                className="h-[400px] w-full rounded-[20px] object-cover object-top"
              />
              <div className="p-4">
                <h2 className="font-editorial text-2xl font-semibold text-[#2B211A]">
                  Dr. P. Vimalanathan
                </h2>
                <p className="font-mono-label mt-1 text-[10px] text-[#3F5E47]">
                  Founder &middot; Unigrow Garden Shop &amp; Landscapes
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-5">
            <span className="font-mono-label text-[11px] text-[#3F5E47]">
              Founder&apos;s Message
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#2B211A]">
              &ldquo;We don&apos;t just design landscapes; we craft living sanctuaries.&rdquo;
            </h2>
            <div className="space-y-4 text-sm sm:text-base leading-relaxed text-[#5A493C]">
              <p>
                A decade ago, we embarked on this journey with a simple yet profound
                belief—that green spaces have the power to transform not just the
                landscapes they inhabit, but also the lives of those who nurture them.
                Over the years, we have witnessed gardens becoming more than just
                collections of plants; they are living expressions of beauty, peace, and
                creativity.
              </p>
              <p>
                Our commitment to this belief has driven us to acquire expertise, to
                innovate, and to provide services that elevate outdoor spaces. We have
                had the privilege of partnering with over{" "}
                <strong className="text-[#3F5E47]">1,200 clients</strong> and bringing
                life to more than{" "}
                <strong className="text-[#3F5E47]">1,350 projects</strong>, spanning
                numerous countries including{" "}
                <span className="text-[#2B211A] font-medium">
                  {COMPANY.exportCountries.join(", ")}
                </span>
                , and many more.
              </p>
              <p>
                Our brand is more than just a name; it&apos;s a testament to trust,
                quality, and a deep-rooted love for all things green.
              </p>
            </div>
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onOpenQuote}
                className="inline-flex items-center gap-2 rounded-full bg-[#3F5E47] px-6 py-3 text-sm font-semibold text-[#FAF6F0] hover:bg-[#2B211A] transition-colors cursor-pointer"
              >
                <span>Consult With Our Team</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </SectionReveal>
      </section>

      {/* Milestones */}
      <section className="py-14 sm:py-16 mx-auto max-w-[1280px] px-4 sm:px-8">
        <SectionReveal className="mb-10">
          <span className="font-mono-label text-[11px] text-[#3F5E47]">
            Our Journey Since 2013
          </span>
          <h2 className="font-editorial mt-2 text-3xl sm:text-5xl font-semibold text-[#2B211A]">
            Company Milestones
          </h2>
        </SectionReveal>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {MILESTONES.map((m, idx) => (
            <SectionReveal key={m.year} delay={idx * 0.06}>
              <div className="h-full rounded-[28px] glass-frosted p-6">
                <span className="inline-flex rounded-full bg-[#E2E9DE] px-3 py-1 font-mono text-xs font-semibold text-[#3F5E47]">
                  {m.year}
                </span>
                <h3 className="font-editorial mt-4 text-2xl font-semibold text-[#2B211A]">
                  {m.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5A493C]">
                  {m.desc}
                </p>
              </div>
            </SectionReveal>
          ))}
        </div>
      </section>

      {/* Vision, Mission & Core Values */}
      <section className="py-10 mx-auto max-w-[1280px] px-4 sm:px-8 space-y-12">
        <div className="grid gap-6 md:grid-cols-2">
          <SectionReveal>
            <div className="h-full rounded-[32px] glass-sage text-[#FAF6F0] p-8">
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 text-[#FAF6F0]">
                <Compass className="h-5 w-5" />
              </div>
              <p className="font-mono-label text-[10.5px] text-[#D8E2D2]">Our Vision</p>
              <h3 className="font-editorial mt-2 text-3xl font-semibold">
                A Greener, Inspiring World
              </h3>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#FAF6F0]/90">
                {COMPANY.vision}
              </p>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.08}>
            <div className="h-full rounded-[32px] glass-champagne text-[#2B211A] p-8">
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/80 text-[#3F5E47]">
                <Target className="h-5 w-5" />
              </div>
              <p className="font-mono-label text-[10.5px] text-[#3F5E47]">Our Mission</p>
              <h3 className="font-editorial mt-2 text-3xl font-semibold">
                Expertise &amp; Eco-Conscious Care
              </h3>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#5A493C]">
                {COMPANY.mission}
              </p>
            </div>
          </SectionReveal>
        </div>

        <div>
          <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#2B211A] mb-6">
            Core Values
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {COMPANY.coreValues.map((val) => (
              <div key={val.title} className="rounded-[24px] glass-frosted p-6">
                <Sprout className="h-5 w-5 text-[#3F5E47] mb-3" />
                <h3 className="font-editorial text-2xl font-semibold text-[#2B211A]">
                  {val.title}
                </h3>
                <p className="mt-1.5 text-sm text-[#5A493C] leading-relaxed">
                  {val.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Management & Technical Team */}
      <section className="py-14 sm:py-16 mx-auto max-w-[1280px] px-4 sm:px-8 space-y-14">
        <div>
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <span className="font-mono-label text-[11px] text-[#3F5E47]">
                Management Team
              </span>
              <h2 className="font-editorial mt-1 text-3xl sm:text-4xl font-semibold text-[#2B211A]">
                Leadership &amp; Operations
              </h2>
            </div>
            <Link
              to="/team"
              className="text-xs font-mono-label text-[#3F5E47] hover:text-[#2B211A]"
            >
              Dedicated Team Page &rarr;
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {management.map((m) => (
              <div
                key={m.name}
                className="overflow-hidden rounded-[26px] glass-frosted p-2"
              >
                <img
                  src={m.image}
                  alt={m.name}
                  loading="lazy"
                  className="h-56 w-full rounded-[20px] object-cover object-top"
                />
                <div className="p-3.5">
                  <p className="font-mono-label text-[9.5px] text-[#3F5E47]">
                    {m.qualification}
                  </p>
                  <h3 className="font-editorial mt-1 text-xl font-semibold text-[#2B211A]">
                    {m.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#5A493C]">{m.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-8">
            <span className="font-mono-label text-[11px] text-[#3F5E47]">
              Technical Team
            </span>
            <h2 className="font-editorial mt-1 text-3xl sm:text-4xl font-semibold text-[#2B211A]">
              Architects, Designers &amp; Field Specialists
            </h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {technical.map((m) => (
              <div
                key={m.name}
                className="overflow-hidden rounded-[26px] glass-frosted p-2"
              >
                <img
                  src={m.image}
                  alt={m.name}
                  loading="lazy"
                  className="h-56 w-full rounded-[20px] object-cover object-top"
                />
                <div className="p-3.5">
                  <p className="font-mono-label text-[9.5px] text-[#3F5E47]">
                    {m.qualification}
                  </p>
                  <h3 className="font-editorial mt-1 text-xl font-semibold text-[#2B211A]">
                    {m.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#5A493C]">{m.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Export Footprint */}
        <div className="rounded-[28px] glass-champagne p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <Globe2 className="h-8 w-8 text-[#3F5E47] shrink-0 mt-1" />
            <div>
              <h3 className="font-editorial text-2xl font-semibold text-[#2B211A]">
                Global Export Heritage
              </h3>
              <p className="mt-1 text-sm text-[#5A493C]">
                Supplying cocopeat, organic manures, and horticultural commodities to{" "}
                {COMPANY.exportCountries.join(", ")}.
              </p>
            </div>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#3F5E47] px-5 py-2.5 text-xs font-semibold text-[#FAF6F0] hover:bg-[#2B211A] shrink-0"
          >
            <span>Enquire for Exports</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
