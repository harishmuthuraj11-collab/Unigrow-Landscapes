import { Link } from "react-router-dom";
import { ArrowRight, Globe2, Sprout, Target, Compass, Leaf } from "lucide-react";
import { SectionReveal } from "../components/SectionReveal";
import { FadeIn } from "../components/FadeIn";
import { Magnet } from "../components/Magnet";
import { AnimatedText } from "../components/AnimatedText";
import { CountUpNumber } from "../components/CountUpNumber";
import { COMPANY } from "../data/company";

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
  return (
    <div className="bg-white text-[#182919]">
      {/* Page Hero */}
      <section className="bg-[#F5F7F0] py-12 sm:py-16 border-b border-[#E4EBE0]">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <FadeIn immediate delay={0.05} y={20}>
                <p className="inline-flex items-center gap-1.5 text-sm font-semibold italic text-[#4E6E2A]">
                  <Leaf className="h-4 w-4" />
                  <span>About Unigrow Garden Shop &amp; Landscapes</span>
                </p>
              </FadeIn>
              <FadeIn immediate delay={0.15} y={30}>
                <h1 className="text-3xl sm:text-5xl font-extrabold leading-[1.12] text-[#182919]">
                  Growing Dreams,{" "}
                  <span className="font-script text-[1.2em] font-bold text-[#4E6E2A]">
                    Creating Green Spaces
                  </span>
                </h1>
              </FadeIn>
              <FadeIn immediate delay={0.25} y={20}>
                <p className="text-sm sm:text-base leading-relaxed text-[#526052] max-w-2xl">
                  Founded by Dr. P. Vimalanathan in 2013, Unigrow has grown from an
                  agricultural export enterprise into a comprehensive landscaping, garden
                  development, horticulture, and garden-supply brand across Tamil Nadu and
                  global markets.
                </p>
              </FadeIn>
              <FadeIn immediate delay={0.35} y={20} className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2 max-w-lg">
                {COMPANY.verifiedStats.map((st) => (
                  <div
                    key={st.label}
                    className="rounded-2xl bg-white border border-[#DCE5CA] p-4 shadow-xs"
                  >
                    <p className="text-2xl sm:text-3xl font-extrabold text-[#4E6E2A]">
                      <CountUpNumber target={st.value} suffix={st.suffix} />
                    </p>
                    <p className="mt-1 text-xs font-semibold text-[#526052]">
                      {st.label}
                    </p>
                  </div>
                ))}
                <div className="rounded-2xl bg-white border border-[#DCE5CA] p-4 shadow-xs">
                  <p className="text-2xl sm:text-3xl font-extrabold text-[#1D3C20]">
                    2013
                  </p>
                  <p className="mt-1 text-xs font-semibold text-[#526052]">
                    Established
                  </p>
                </div>
              </FadeIn>
            </div>

            <FadeIn immediate delay={0.3} x={30} y={0} className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border-4 border-white shadow-lg">
                <img
                  src="/assets/images/hero/about-story.jpg"
                  alt="Unigrow decorative stone garden pathway and vibrant flowering borders"
                  className="h-[340px] w-full object-cover"
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Founder's Message */}
      <section className="py-14 sm:py-18 mx-auto max-w-[1240px] px-4 sm:px-6">
        <SectionReveal className="rounded-3xl tpl-sage-panel p-6 sm:p-10 lg:p-12">
          <div className="max-w-4xl space-y-5">
            <p className="inline-flex items-center gap-1.5 text-sm font-semibold italic text-[#4E6E2A]">
              <Leaf className="h-4 w-4" />
              <span>Founder&apos;s Message</span>
            </p>
            <AnimatedText
              text="“We don't just design landscapes; we craft living sanctuaries.”"
              className="text-2xl sm:text-4xl font-extrabold text-[#182919] leading-snug"
            />
            <div className="space-y-4 text-sm sm:text-[15px] leading-relaxed text-[#4E5B4E]">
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
                <strong className="text-[#1D3C20]">1,200 clients</strong> and bringing
                life to more than{" "}
                <strong className="text-[#1D3C20]">1,350 projects</strong>, spanning
                numerous countries including{" "}
                <span className="text-[#182919] font-medium">
                  {COMPANY.exportCountries.join(", ")}
                </span>
                , and many more.
              </p>
              <p>
                Our brand is more than just a name; it&apos;s a testament to trust,
                quality, and a deep-rooted love for all things green.
              </p>
            </div>
            <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-[#D3DEC0]">
              <div>
                <p className="text-base font-bold text-[#182919]">
                  Dr. P. Vimalanathan
                </p>
                <p className="text-xs font-semibold text-[#4E6E2A]">
                  Founder &middot; Unigrow Garden Shop &amp; Landscapes
                </p>
              </div>
              <Magnet padding={80} strength={10}>
                <button
                  type="button"
                  onClick={onOpenQuote}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#4E6E2A] hover:bg-[#1D3C20] px-6 py-3 text-sm font-semibold text-white transition-colors cursor-pointer"
                >
                  <span>Consult With Our Team</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </Magnet>
            </div>
          </div>
        </SectionReveal>
      </section>

      {/* Milestones */}
      <section className="bg-[#F7F9F3] py-14 sm:py-18 border-y border-[#E4EBE0]">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <SectionReveal className="mb-10">
            <p className="inline-flex items-center gap-1.5 text-sm font-semibold italic text-[#4E6E2A]">
              <Leaf className="h-4 w-4" />
              <span>Our Journey Since 2013</span>
            </p>
            <h2 className="mt-1.5 text-3xl sm:text-4xl font-extrabold text-[#182919]">
              Company Milestones
            </h2>
          </SectionReveal>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {MILESTONES.map((m, idx) => (
              <SectionReveal key={m.year} delay={idx * 0.05}>
                <div className="h-full rounded-2xl tpl-card p-6">
                  <span className="inline-flex rounded-full bg-[#E7EFE0] px-3 py-1 text-xs font-bold text-[#4E6E2A]">
                    {m.year}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-[#182919]">
                    {m.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#526052]">
                    {m.desc}
                  </p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Vision, Mission & Core Values */}
      <section className="py-14 sm:py-18 mx-auto max-w-[1240px] px-4 sm:px-6 space-y-12">
        <div className="grid gap-6 md:grid-cols-2">
          <SectionReveal>
            <div className="h-full rounded-3xl bg-[#1D3C20] text-white p-8">
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#4E6E2A] text-white">
                <Compass className="h-5 w-5" />
              </div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#9DC183]">
                Our Vision
              </p>
              <h3 className="mt-2 text-2xl sm:text-3xl font-extrabold">
                A Greener, Inspiring World
              </h3>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#D4E2D2]">
                {COMPANY.vision}
              </p>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.08}>
            <div className="h-full rounded-3xl tpl-sage-panel text-[#182919] p-8">
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#4E6E2A] text-white">
                <Target className="h-5 w-5" />
              </div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#4E6E2A]">
                Our Mission
              </p>
              <h3 className="mt-2 text-2xl sm:text-3xl font-extrabold">
                Expertise &amp; Eco-Conscious Care
              </h3>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#4E5B4E]">
                {COMPANY.mission}
              </p>
            </div>
          </SectionReveal>
        </div>

        <div>
          <h2 className="text-3xl font-extrabold text-[#182919] mb-6">
            Core Values
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {COMPANY.coreValues.map((val) => (
              <div key={val.title} className="rounded-2xl tpl-card p-6">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#E7EFE0] text-[#4E6E2A] mb-3">
                  <Sprout className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-bold text-[#182919]">
                  {val.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-[13px] text-[#526052] leading-relaxed">
                  {val.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Export Footprint */}
      <section className="bg-[#F7F9F3] py-14 sm:py-16 border-t border-[#E4EBE0]">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="rounded-3xl tpl-sage-panel p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#4E6E2A] text-white">
                <Globe2 className="h-6 w-6" />
              </span>
              <div>
                <h3 className="text-xl font-bold text-[#182919]">
                  Global Export Heritage
                </h3>
                <p className="mt-1 text-sm text-[#4E5B4E]">
                  Supplying cocopeat, organic manures, and horticultural commodities to{" "}
                  {COMPANY.exportCountries.join(", ")}.
                </p>
              </div>
            </div>
            <Link
              to="/exports"
              className="inline-flex items-center gap-2 rounded-lg bg-[#1D3C20] hover:bg-[#142B16] px-5 py-2.5 text-xs font-semibold text-white shrink-0 transition-colors"
            >
              <span>Explore Global Exports</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
