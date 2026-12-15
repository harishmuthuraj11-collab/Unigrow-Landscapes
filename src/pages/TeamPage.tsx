import { TEAM_MEMBERS } from "../data/team";
import { SectionReveal } from "../components/SectionReveal";
import { Users } from "lucide-react";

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
    <div className="text-[#2B211A] pt-8 sm:pt-12 pb-16">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8 space-y-16">
        <div className="rounded-[32px] glass-champagne p-6 sm:p-10 max-w-4xl">
          <span className="font-mono-label text-[11px] text-[#3F5E47]">
            People Behind Unigrow
          </span>
          <h1 className="font-editorial mt-2 text-4xl sm:text-6xl font-semibold text-[#2B211A]">
            Our Management &amp;{" "}
            <span className="text-[#3F5E47] italic font-medium">
              Technical Team
            </span>
          </h1>
          <p className="mt-4 text-base text-[#5A493C] leading-relaxed">
            A multidisciplinary team of horticulturists, landscape architects,
            operations leads, and dedicated field supervisors cultivating gardens across
            Tamil Nadu.
          </p>
        </div>

        {/* Founder Spotlight */}
        {founder && (
          <SectionReveal>
            <div className="grid gap-8 lg:grid-cols-12 items-center rounded-[34px] glass-frosted p-6 sm:p-10">
              <div className="lg:col-span-4 overflow-hidden rounded-[26px] border border-white/80 bg-white/75 p-2 shadow-xl">
                <img
                  src={founder.image}
                  alt={founder.name}
                  className="h-96 w-full rounded-[20px] object-cover object-top"
                />
              </div>
              <div className="lg:col-span-8 space-y-4">
                <span className="rounded-full bg-[#E2E9DE] px-3.5 py-1 font-mono-label text-[10px] font-semibold text-[#3F5E47]">
                  Founder
                </span>
                <h2 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#2B211A]">
                  {founder.name}
                </h2>
                <p className="text-base leading-relaxed text-[#5A493C]">
                  {founder.bio}
                </p>
              </div>
            </div>
          </SectionReveal>
        )}

        {/* Management Team */}
        <div>
          <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#2B211A] mb-6">
            Management Team
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {management.map((m, idx) => (
              <SectionReveal key={m.name} delay={idx * 0.05}>
                <div className="overflow-hidden rounded-[26px] glass-frosted p-2 h-full hover:bg-white/85 transition-colors">
                  <img
                    src={m.image}
                    alt={`${m.name} — ${m.role}`}
                    loading="lazy"
                    className="h-64 w-full rounded-[20px] object-cover object-top"
                  />
                  <div className="p-4">
                    <p className="font-mono-label text-[10px] text-[#3F5E47]">
                      {m.qualification}
                    </p>
                    <h3 className="font-editorial mt-1 text-2xl font-semibold text-[#2B211A]">
                      {m.name}
                    </h3>
                    <p className="mt-1 text-xs text-[#5A493C]">{m.role}</p>
                  </div>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>

        {/* Technical Team */}
        <div>
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#2B211A]">
                Technical &amp; Field Specialists
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {TECHNICAL_DISCIPLINES.map((d) => (
                <span
                  key={d}
                  className="inline-flex items-center gap-1.5 rounded-full glass-frosted bg-white/75 px-3 py-1 text-[11px] text-[#5A493C]"
                >
                  <Users className="h-3 w-3 text-[#3F5E47]" />
                  {d}
                </span>
              ))}
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {technical.map((m, idx) => (
              <SectionReveal key={m.name} delay={idx * 0.05}>
                <div className="overflow-hidden rounded-[26px] glass-frosted p-2 h-full hover:bg-white/85 transition-colors">
                  <img
                    src={m.image}
                    alt={`${m.name} — ${m.role}`}
                    loading="lazy"
                    className="h-64 w-full rounded-[20px] object-cover object-top"
                  />
                  <div className="p-4">
                    <p className="font-mono-label text-[10px] text-[#3F5E47]">
                      {m.qualification}
                    </p>
                    <h3 className="font-editorial mt-1 text-2xl font-semibold text-[#2B211A]">
                      {m.name}
                    </h3>
                    <p className="mt-1 text-xs text-[#5A493C]">{m.role}</p>
                  </div>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
