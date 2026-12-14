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
    <div className="bg-[#0D4939] text-[#F8F5EC] pt-28 pb-20">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8 space-y-16">
        <div className="max-w-3xl">
          <span className="font-mono-label text-[11px] text-[#B9D96C]">
            People Behind Unigrow
          </span>
          <h1 className="font-editorial mt-2 text-4xl sm:text-6xl font-semibold text-[#F8F5EC]">
            Our Management &amp;{" "}
            <span className="text-[#D9C3A0] italic font-medium">
              Technical Team
            </span>
          </h1>
          <p className="mt-4 text-base text-[#F4EBDD]/85 leading-relaxed">
            A multidisciplinary team of horticulturists, landscape architects,
            operations leads, and dedicated field supervisors cultivating gardens across
            Tamil Nadu.
          </p>
        </div>

        {/* Founder Spotlight */}
        {founder && (
          <SectionReveal>
            <div className="grid gap-8 lg:grid-cols-12 items-center rounded-[32px] border border-[#F4EBDD]/15 bg-[#073B2D] p-6 sm:p-10 shadow-2xl">
              <div className="lg:col-span-4 overflow-hidden rounded-2xl border border-[#F4EBDD]/15">
                <img
                  src={founder.image}
                  alt={founder.name}
                  className="h-96 w-full object-cover object-top"
                />
              </div>
              <div className="lg:col-span-8 space-y-4">
                <span className="rounded-full bg-[#B9D96C] px-3 py-1 font-mono-label text-[10px] font-semibold text-[#193D2D]">
                  Founder
                </span>
                <h2 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#F8F5EC]">
                  {founder.name}
                </h2>
                <p className="text-base leading-relaxed text-[#F4EBDD]/85">
                  {founder.bio}
                </p>
              </div>
            </div>
          </SectionReveal>
        )}

        {/* Management Team */}
        <div>
          <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#F8F5EC] mb-6">
            Management Team
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {management.map((m, idx) => (
              <SectionReveal key={m.name} delay={idx * 0.05}>
                <div className="overflow-hidden rounded-[24px] border border-[#F4EBDD]/15 bg-[#073B2D] h-full">
                  <img
                    src={m.image}
                    alt={`${m.name} — ${m.role}`}
                    loading="lazy"
                    className="h-64 w-full object-cover object-top"
                  />
                  <div className="p-5">
                    <p className="font-mono-label text-[10px] text-[#B9D96C]">
                      {m.qualification}
                    </p>
                    <h3 className="font-editorial mt-1 text-2xl font-semibold text-[#F8F5EC]">
                      {m.name}
                    </h3>
                    <p className="mt-1 text-xs text-[#D9C3A0]">{m.role}</p>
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
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#F8F5EC]">
                Technical &amp; Field Specialists
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {TECHNICAL_DISCIPLINES.map((d) => (
                <span
                  key={d}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#F4EBDD]/15 bg-[#073B2D] px-3 py-1 text-[11px] text-[#D9C3A0]"
                >
                  <Users className="h-3 w-3 text-[#B9D96C]" />
                  {d}
                </span>
              ))}
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {technical.map((m, idx) => (
              <SectionReveal key={m.name} delay={idx * 0.05}>
                <div className="overflow-hidden rounded-[24px] border border-[#F4EBDD]/15 bg-[#073B2D] h-full">
                  <img
                    src={m.image}
                    alt={`${m.name} — ${m.role}`}
                    loading="lazy"
                    className="h-64 w-full object-cover object-top"
                  />
                  <div className="p-5">
                    <p className="font-mono-label text-[10px] text-[#B9D96C]">
                      {m.qualification}
                    </p>
                    <h3 className="font-editorial mt-1 text-2xl font-semibold text-[#F8F5EC]">
                      {m.name}
                    </h3>
                    <p className="mt-1 text-xs text-[#D9C3A0]">{m.role}</p>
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
