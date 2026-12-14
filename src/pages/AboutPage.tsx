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
    <div className="bg-[#0D4939] text-[#F8F5EC] pt-28 pb-20">
      {/* Page Hero */}
      <section className="mx-auto max-w-[1320px] px-4 sm:px-8 pb-16">
        <div className="grid gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="font-mono-label text-[11px] text-[#B9D96C]">
              About Unigrow Garden Shop &amp; Landscapes
            </span>
            <h1 className="font-editorial text-4xl sm:text-6xl font-semibold leading-[1.03] text-[#F8F5EC]">
              Growing Dreams,{" "}
              <span className="text-[#D9C3A0] italic font-medium">
                Creating Green Spaces
              </span>
            </h1>
            <p className="text-base leading-relaxed text-[#F4EBDD]/85 max-w-2xl">
              Founded by Dr. P. Vimalanathan in 2013, Unigrow has grown from an
              agricultural export enterprise into a comprehensive landscaping, garden
              development, horticulture, and garden-supply brand across Tamil Nadu and
              global markets.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2 max-w-lg">
              {COMPANY.verifiedStats.map((st) => (
                <div
                  key={st.label}
                  className="rounded-2xl border border-[#B9D96C]/30 bg-[#073B2D] p-4"
                >
                  <p className="font-editorial text-3xl sm:text-4xl font-semibold text-[#B9D96C]">
                    <CountUpNumber target={st.value} suffix={st.suffix} />
                  </p>
                  <p className="font-mono-label mt-1 text-[9.5px] text-[#D9C3A0]">
                    {st.label}
                  </p>
                </div>
              ))}
              <div className="rounded-2xl border border-[#F4EBDD]/15 bg-[#073B2D] p-4">
                <p className="font-editorial text-3xl sm:text-4xl font-semibold text-[#F8F5EC]">
                  2013
                </p>
                <p className="font-mono-label mt-1 text-[9.5px] text-[#D9C3A0]">
                  Established
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[32px] border border-[#F4EBDD]/20 shadow-2xl">
              <img
                src="/assets/images/hero/about-story.jpg"
                alt="Unigrow decorative stone garden pathway and vibrant flowering borders"
                className="h-[380px] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Founder's Message */}
      <section className="py-16 bg-[#073B2D] border-y border-[#F4EBDD]/12">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
          <SectionReveal className="grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-4">
              <div className="overflow-hidden rounded-[28px] border border-[#F4EBDD]/20 bg-[#0D4939] shadow-2xl">
                <img
                  src="/assets/images/hero/founder-vimalanathan.jpg"
                  alt="Dr. P. Vimalanathan — Founder of Unigrow Garden Shop & Landscapes"
                  className="h-[420px] w-full object-cover object-top"
                />
                <div className="p-5 border-t border-[#F4EBDD]/10">
                  <h2 className="font-editorial text-2xl font-semibold text-[#F8F5EC]">
                    Dr. P. Vimalanathan
                  </h2>
                  <p className="font-mono-label mt-1 text-[10px] text-[#B9D96C]">
                    Founder &middot; Unigrow Garden Shop &amp; Landscapes
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-5">
              <span className="font-mono-label text-[11px] text-[#B9D96C]">
                Founder&apos;s Message
              </span>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#F8F5EC]">
                &ldquo;We don&apos;t just design landscapes; we craft living sanctuaries.&rdquo;
              </h2>
              <div className="space-y-4 text-sm sm:text-base leading-relaxed text-[#F4EBDD]/85">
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
                  <strong className="text-[#B9D96C]">1,200 clients</strong> and bringing
                  life to more than{" "}
                  <strong className="text-[#B9D96C]">1,350 projects</strong>, spanning
                  numerous countries including{" "}
                  <span className="text-[#D9C3A0]">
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
                  className="inline-flex items-center gap-2 rounded-full bg-[#B9D96C] px-6 py-3 text-sm font-semibold text-[#193D2D] hover:bg-[#D9C3A0] transition-colors cursor-pointer"
                >
                  <span>Consult With Our Team</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-16 sm:py-20 mx-auto max-w-[1320px] px-4 sm:px-8">
        <SectionReveal className="mb-10">
          <span className="font-mono-label text-[11px] text-[#B9D96C]">
            Our Journey Since 2013
          </span>
          <h2 className="font-editorial mt-2 text-3xl sm:text-5xl font-semibold text-[#F8F5EC]">
            Company Milestones
          </h2>
        </SectionReveal>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {MILESTONES.map((m, idx) => (
            <SectionReveal key={m.year} delay={idx * 0.06}>
              <div className="h-full rounded-3xl border border-[#F4EBDD]/15 bg-[#073B2D]/80 p-6">
                <span className="inline-flex rounded-full bg-[#B9D96C] px-3 py-1 font-mono text-xs font-semibold text-[#193D2D]">
                  {m.year}
                </span>
                <h3 className="font-editorial mt-4 text-2xl font-semibold text-[#F8F5EC]">
                  {m.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#F4EBDD]/80">
                  {m.desc}
                </p>
              </div>
            </SectionReveal>
          ))}
        </div>
      </section>

      {/* Vision, Mission & Core Values */}
      <section className="py-16 bg-[#F4EBDD] text-[#193D2D]">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 space-y-12">
          <div className="grid gap-6 md:grid-cols-2">
            <SectionReveal>
              <div className="h-full rounded-[28px] bg-[#0D4939] text-[#F8F5EC] p-8 shadow-xl">
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#17634B] text-[#B9D96C]">
                  <Compass className="h-5 w-5" />
                </div>
                <p className="font-mono-label text-[10.5px] text-[#B9D96C]">Our Vision</p>
                <h3 className="font-editorial mt-2 text-3xl font-semibold">
                  A Greener, Inspiring World
                </h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#F4EBDD]/85">
                  {COMPANY.vision}
                </p>
              </div>
            </SectionReveal>

            <SectionReveal delay={0.08}>
              <div className="h-full rounded-[28px] bg-[#76503B] text-[#F8F5EC] p-8 shadow-xl">
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F4EBDD]/15 text-[#F4EBDD]">
                  <Target className="h-5 w-5" />
                </div>
                <p className="font-mono-label text-[10.5px] text-[#D9C3A0]">
                  Our Mission
                </p>
                <h3 className="font-editorial mt-2 text-3xl font-semibold">
                  Expertise &amp; Eco-Conscious Care
                </h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#F4EBDD]/90">
                  {COMPANY.mission}
                </p>
              </div>
            </SectionReveal>
          </div>

          <div>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#193D2D] mb-6">
              Core Values
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {COMPANY.coreValues.map((val) => (
                <div
                  key={val.title}
                  className="rounded-2xl border border-[#193D2D]/15 bg-white p-6 shadow-sm"
                >
                  <Sprout className="h-5 w-5 text-[#0D4939] mb-3" />
                  <h3 className="font-editorial text-2xl font-semibold text-[#193D2D]">
                    {val.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#193D2D]/75 leading-relaxed">
                    {val.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Management & Technical Team */}
      <section className="py-16 sm:py-20 mx-auto max-w-[1320px] px-4 sm:px-8 space-y-14">
        <div>
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <span className="font-mono-label text-[11px] text-[#B9D96C]">
                Management Team
              </span>
              <h2 className="font-editorial mt-1 text-3xl sm:text-4xl font-semibold text-[#F8F5EC]">
                Leadership &amp; Operations
              </h2>
            </div>
            <Link
              to="/team"
              className="text-xs font-mono-label text-[#D9C3A0] hover:text-[#B9D96C]"
            >
              Dedicated Team Page &rarr;
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {management.map((m) => (
              <div
                key={m.name}
                className="overflow-hidden rounded-2xl border border-[#F4EBDD]/15 bg-[#073B2D]"
              >
                <img
                  src={m.image}
                  alt={m.name}
                  loading="lazy"
                  className="h-56 w-full object-cover object-top"
                />
                <div className="p-4">
                  <p className="font-mono-label text-[9.5px] text-[#B9D96C]">
                    {m.qualification}
                  </p>
                  <h3 className="font-editorial mt-1 text-xl font-semibold text-[#F8F5EC]">
                    {m.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#D9C3A0]">{m.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-8">
            <span className="font-mono-label text-[11px] text-[#B9D96C]">
              Technical Team
            </span>
            <h2 className="font-editorial mt-1 text-3xl sm:text-4xl font-semibold text-[#F8F5EC]">
              Architects, Designers &amp; Field Specialists
            </h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {technical.map((m) => (
              <div
                key={m.name}
                className="overflow-hidden rounded-2xl border border-[#F4EBDD]/15 bg-[#073B2D]"
              >
                <img
                  src={m.image}
                  alt={m.name}
                  loading="lazy"
                  className="h-56 w-full object-cover object-top"
                />
                <div className="p-4">
                  <p className="font-mono-label text-[9.5px] text-[#B9D96C]">
                    {m.qualification}
                  </p>
                  <h3 className="font-editorial mt-1 text-xl font-semibold text-[#F8F5EC]">
                    {m.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#D9C3A0]">{m.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Export Footprint */}
        <div className="rounded-3xl border border-[#F4EBDD]/15 bg-[#073B2D] p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <Globe2 className="h-8 w-8 text-[#B9D96C] shrink-0 mt-1" />
            <div>
              <h3 className="font-editorial text-2xl font-semibold text-[#F8F5EC]">
                Global Export Heritage
              </h3>
              <p className="mt-1 text-sm text-[#F4EBDD]/80">
                Supplying cocopeat, organic manures, and horticultural commodities to{" "}
                {COMPANY.exportCountries.join(", ")}.
              </p>
            </div>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#D9C3A0] px-5 py-2.5 text-xs font-semibold text-[#193D2D] hover:bg-[#B9D96C] shrink-0"
          >
            <span>Enquire for Exports</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
