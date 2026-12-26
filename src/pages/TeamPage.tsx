import { TEAM_MEMBERS } from "../data/team";
import { SectionReveal } from "../components/SectionReveal";
import { FadeIn } from "../components/FadeIn";
import { MagicTransform } from "../components/ui/magic-transform";
import { Users, Leaf } from "lucide-react";

const TECHNICAL_DISCIPLINES = [
  "Landscape Architects",
  "Landscape Designers",
  "Operations Specialists",
  "Plant Maintenance Specialists",
  "Landscapers",
  "Garden Supervisors",
];

export function TeamPage() {
  const founder = TEAM_MEMBERS.find((m) => m.group === "founder");
  const management = TEAM_MEMBERS.filter((m) => m.group === "management");
  const technical = TEAM_MEMBERS.filter((m) => m.group === "technical");

  return (
    <div className="bg-white text-[#182919]">
      {/* Page Header */}
      <section className="bg-[#F5F7F0] py-12 sm:py-16 border-b border-[#E4EBE0]">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="max-w-3xl">
            <FadeIn immediate delay={0.05} y={20}>
              <p className="inline-flex items-center gap-1.5 text-sm font-semibold italic text-[#4E6E2A]">
                <Leaf className="h-4 w-4" />
                <span>People Behind Unigrow</span>
              </p>
            </FadeIn>
            <FadeIn immediate delay={0.15} y={30}>
              <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold text-[#182919]">
                Our Management &amp;{" "}
                <span className="font-script text-[1.18em] font-bold text-[#4E6E2A]">
                  Technical Team
                </span>
              </h1>
            </FadeIn>
            <FadeIn immediate delay={0.25} y={20}>
              <p className="mt-4 text-sm sm:text-base text-[#526052] leading-relaxed">
                A multidisciplinary team of horticulturists, landscape architects,
                operations leads, and dedicated field supervisors cultivating gardens across
                Tamil Nadu.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 py-14 space-y-16">
        {/* Founder Spotlight */}
        {founder && (
          <SectionReveal>
            <div className="grid gap-8 lg:grid-cols-12 items-center rounded-3xl tpl-sage-panel p-6 sm:p-10">
              <div className="lg:col-span-4 overflow-hidden rounded-2xl bg-white border border-[#DCE5CA] p-2 shadow-sm">
                <img
                  src={founder.image}
                  alt={founder.name}
                  className="h-96 w-full rounded-xl object-cover object-top"
                />
              </div>
              <div className="lg:col-span-8 space-y-4">
                <span className="inline-block rounded-full bg-[#4E6E2A] px-3.5 py-1 text-xs font-bold text-white">
                  Founder
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#182919]">
                  {founder.name}
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[#4E5B4E]">
                  {founder.bio}
                </p>
              </div>
            </div>
          </SectionReveal>
        )}

        {/* Management Team */}
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#182919] mb-6">
            Management Team
          </h2>
          <MagicTransform
            members={management}
            badgeLabel="Management Team"
            axisColor="#4E6E2A"
          />
        </div>

        {/* Technical Team */}
        <div>
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#182919]">
                Technical &amp; Field Specialists
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {TECHNICAL_DISCIPLINES.map((d) => (
                <span
                  key={d}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#E4EBE0] bg-[#F7F9F3] px-3 py-1 text-[11px] font-medium text-[#4E5B4E]"
                >
                  <Users className="h-3 w-3 text-[#4E6E2A]" />
                  {d}
                </span>
              ))}
            </div>
          </div>

          <MagicTransform
            members={technical}
            badgeLabel="Technical & Field Specialists"
            axisColor="#2A7B5C"
          />
        </div>
      </div>
    </div>
  );
}
