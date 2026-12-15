import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Expand, MapPin, X, CheckCircle2 } from "lucide-react";
import {
  PROJECTS,
  PROJECT_CATEGORIES,
  type ProjectCategory,
  type ProjectItem,
} from "../data/projects";
import { SectionReveal } from "../components/SectionReveal";

export function ProjectsPage({
  onOpenQuote,
}: {
  onOpenQuote: (defaultService?: string) => void;
}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = (searchParams.get("category") || "All") as ProjectCategory;
  const [category, setCategory] = useState<ProjectCategory>(
    PROJECT_CATEGORIES.includes(initialCat) ? initialCat : "All"
  );
  const [lightbox, setLightbox] = useState<ProjectItem | null>(null);
  const [compareRatio, setCompareRatio] = useState(55);

  const filtered = useMemo(() => {
    if (category === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.category === category);
  }, [category]);

  function handleSelectCategory(cat: ProjectCategory) {
    setCategory(cat);
    if (cat === "All") {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  }

  return (
    <div className="text-[#2B211A] pt-8 sm:pt-12 pb-16 min-h-screen">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <div className="rounded-[32px] glass-champagne p-6 sm:p-10 mb-8 max-w-4xl">
          <span className="font-mono-label text-[11px] text-[#3F5E47]">
            Genuine Unigrow Portfolio
          </span>
          <h1 className="font-editorial mt-2 text-4xl sm:text-6xl font-semibold text-[#2B211A]">
            Landscapes That{" "}
            <span className="text-[#3F5E47] italic font-medium">Inspire</span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#5A493C] leading-relaxed">
            Browse authentic photographs from Unigrow landscaping, stone waterfall,
            pathway, irrigation, and 2D/3D masterplan installations. Click any project
            to inspect full-screen details.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-10">
          {PROJECT_CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleSelectCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-[#3F5E47] text-[#FAF6F0] font-semibold shadow-md"
                    : "glass-frosted text-[#5A493C] hover:bg-white/85"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Interactive 2D Blueprint vs 3D Visualization Comparison */}
        <SectionReveal className="mb-14">
          <div className="rounded-[32px] glass-champagne p-6 sm:p-8">
            <div className="grid gap-8 lg:grid-cols-12 items-center">
              <div className="lg:col-span-5 space-y-4">
                <span className="font-mono-label text-[10px] text-[#3F5E47]">
                  Design-to-Reality Comparison
                </span>
                <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#2B211A]">
                  2D Blueprint to 3D Garden Visualization
                </h2>
                <p className="text-sm leading-relaxed text-[#5A493C]">
                  Drag the comparison slider to inspect how Unigrow translates scaled 2D
                  architectural plans into immersive 3D outdoor visualizations prior to
                  site execution.
                </p>
                <div className="pt-1">
                  <label className="block font-mono-label text-[10px] text-[#7D6D5F] mb-2">
                    Comparison Split: {compareRatio}% 3D / {100 - compareRatio}% 2D Plan
                  </label>
                  <input
                    type="range"
                    min={5}
                    max={95}
                    value={compareRatio}
                    onChange={(e) => setCompareRatio(Number(e.target.value))}
                    aria-label="Compare 2D blueprint and 3D visualization"
                    className="w-full accent-[#3F5E47] cursor-pointer"
                  />
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="relative h-72 sm:h-96 w-full overflow-hidden rounded-[24px] border border-white/85 bg-white p-1.5 shadow-xl select-none">
                  <div className="relative h-full w-full overflow-hidden rounded-[18px]">
                    <img
                      src="/assets/images/projects/plan-3d.jpg"
                      alt="Unigrow 3D Landscape Visualization"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    <div
                      className="absolute inset-0 overflow-hidden"
                      style={{ width: `${100 - compareRatio}%` }}
                    >
                      <img
                        src="/assets/images/projects/plan-2d.jpg"
                        alt="Unigrow 2D Architectural Landscape Plan"
                        className="h-full w-full max-w-none object-cover"
                        style={{ width: "100%", minWidth: "100%" }}
                      />
                    </div>
                    <div
                      className="absolute inset-y-0 w-0.5 bg-white shadow-lg"
                      style={{ left: `${100 - compareRatio}%` }}
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 font-mono-label text-[9.5px] text-[#2B211A]">
                      2D Blueprint
                    </span>
                    <span className="absolute right-3 top-3 rounded-full bg-[#3F5E47] px-3 py-1 font-mono-label text-[9.5px] font-semibold text-[#FAF6F0]">
                      3D Visualization
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </SectionReveal>

        {/* Asymmetrical Masonry Project Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {filtered.map((proj, idx) => (
            <div
              key={proj.id}
              className="break-inside-avoid overflow-hidden rounded-[28px] glass-frosted p-2.5 group hover:bg-white/85 transition-colors"
            >
              <button
                type="button"
                onClick={() => setLightbox(proj)}
                className="relative block w-full overflow-hidden rounded-[22px] text-left cursor-pointer"
              >
                <img
                  src={proj.image}
                  alt={proj.name}
                  loading="lazy"
                  className={`w-full object-cover transition-transform duration-700 group-hover:scale-106 ${
                    idx % 3 === 0 ? "h-80" : idx % 3 === 1 ? "h-64" : "h-72"
                  }`}
                />
                <span className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/88 text-[#2B211A] shadow-md group-hover:bg-[#3F5E47] group-hover:text-[#FAF6F0] transition-colors">
                  <Expand className="h-4 w-4" />
                </span>
              </button>

              <div className="p-4">
                <span className="inline-block rounded-full bg-[#E2E9DE] px-2.5 py-0.5 font-mono-label text-[9.5px] text-[#3F5E47]">
                  {proj.category}
                </span>
                <h3 className="font-editorial mt-2 text-2xl font-semibold text-[#2B211A]">
                  {proj.name}
                </h3>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-[#7D6D5F]">
                  <MapPin className="h-3.5 w-3.5 text-[#3F5E47]" />
                  <span>{proj.location}</span>
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-[#5A493C]">
                  {proj.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {proj.servicesProvided.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-[#2B211A]/10 bg-white/75 px-2.5 py-0.5 text-[10.5px] text-[#5A493C]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.name}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#2B211A]/50 backdrop-blur-md p-4 overflow-y-auto"
        >
          <div className="relative w-full max-w-4xl overflow-hidden rounded-[32px] glass-frosted bg-[#FAF6F0]/95 shadow-2xl text-[#2B211A]">
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close preview"
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#2B211A] hover:bg-[#3F5E47] hover:text-[#FAF6F0] shadow-md cursor-pointer transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            <img
              src={lightbox.image}
              alt={lightbox.name}
              className="max-h-[60vh] w-full object-cover"
            />
            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="font-mono-label text-[10px] text-[#3F5E47]">
                    {lightbox.category} &middot; {lightbox.location}
                  </span>
                  <h3 className="font-editorial mt-1 text-3xl font-semibold text-[#2B211A]">
                    {lightbox.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const cat = lightbox.category;
                    setLightbox(null);
                    onOpenQuote(cat);
                  }}
                  className="rounded-full bg-[#3F5E47] px-5 py-2.5 text-xs font-semibold text-[#FAF6F0] hover:bg-[#2B211A] cursor-pointer transition-colors"
                >
                  Enquire About Similar Project
                </button>
              </div>
              <p className="text-sm leading-relaxed text-[#5A493C]">
                {lightbox.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {lightbox.servicesProvided.map((sv) => (
                  <span
                    key={sv}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#E2E9DE] px-3 py-1 text-xs text-[#3F5E47]"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {sv}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
