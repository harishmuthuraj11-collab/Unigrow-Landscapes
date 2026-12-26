import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  MapPin,
  X,
  CheckCircle2,
  Leaf,
  ArrowRight,
  Sparkles,
  Expand,
} from "lucide-react";
import {
  PROJECTS,
  PROJECT_CATEGORIES,
  type ProjectCategory,
  type ProjectItem,
} from "../data/projects";
import { FadeIn } from "../components/FadeIn";
import { Magnet } from "../components/Magnet";
import SocialCards, { type CardItem } from "../components/ui/card-fan-carousel";

export function ProjectsPage({
  onOpenQuote,
}: {
  onOpenQuote: (defaultService?: string) => void;
}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlCat = (searchParams.get("category") || "All") as ProjectCategory;
  const resolvedUrlCat: ProjectCategory = PROJECT_CATEGORIES.includes(urlCat)
    ? urlCat
    : "All";
  const [category, setCategory] = useState<ProjectCategory>(resolvedUrlCat);
  const [lightbox, setLightbox] = useState<ProjectItem | null>(null);
  const [activeProjectIdx, setActiveProjectIdx] = useState(0);

  useEffect(() => {
    setCategory(resolvedUrlCat);
  }, [resolvedUrlCat]);

  const filtered = useMemo(() => {
    if (category === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.category === category);
  }, [category]);

  useEffect(() => {
    const defaultIdx = filtered.length > 7 ? 3 : Math.floor(filtered.length / 2);
    setActiveProjectIdx(defaultIdx);
  }, [filtered]);

  const fanCards: CardItem[] = useMemo(
    () =>
      filtered.map((p) => ({
        imgUrl: p.image,
        alt: p.name,
        title: p.name,
        category: p.category,
        location: p.location,
      })),
    [filtered]
  );

  const activeProject = filtered[activeProjectIdx] ?? filtered[0] ?? null;

  function handleSelectCategory(cat: ProjectCategory) {
    setCategory(cat);
    if (cat === "All") {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  }

  return (
    <div className="bg-white text-[#182919] min-h-screen">
      {/* Header */}
      <section className="bg-[#F5F7F0] py-12 sm:py-16 border-b border-[#E4EBE0]">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <FadeIn immediate delay={0.05} y={20}>
                <p className="inline-flex items-center gap-1.5 text-sm font-semibold italic text-[#4E6E2A]">
                  <Leaf className="h-4 w-4" />
                  <span>Genuine Unigrow Portfolio</span>
                </p>
              </FadeIn>
              <FadeIn immediate delay={0.15} y={30}>
                <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold text-[#182919]">
                  Landscapes That{" "}
                  <span className="font-script text-[1.18em] font-bold text-[#4E6E2A]">
                    Inspire
                  </span>
                </h1>
              </FadeIn>
              <FadeIn immediate delay={0.25} y={20}>
                <p className="mt-3 text-sm sm:text-base text-[#526052] leading-relaxed">
                  Browse authentic photographs from Unigrow landscaping, stone waterfall,
                  pathway, irrigation, and masterplan installations. Hover or cycle through
                  the project deck and click any card to inspect full-screen details.
                </p>
              </FadeIn>
            </div>

            <FadeIn immediate delay={0.3} y={20} className="shrink-0">
              <div className="inline-flex items-center gap-3 rounded-2xl border border-[#DCE5CA] bg-white px-5 py-3 shadow-xs">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#E7EFE0] text-[#4E6E2A] font-extrabold text-sm">
                  {filtered.length}
                </span>
                <div className="leading-tight">
                  <p className="text-xs font-bold text-[#182919]">
                    {category === "All" ? "Featured Projects" : category}
                  </p>
                  <p className="text-[11px] text-[#6C786A]">
                    1,350+ Delivered Across India
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 py-10 sm:py-12">
        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-6">
          {PROJECT_CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleSelectCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? "bg-[#1D3C20] text-white shadow-xs"
                    : "bg-[#F5F7F0] border border-[#E4EBE0] text-[#4E5B4E] hover:bg-[#EAEFD9]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Animated Fan Carousel for Featured Projects */}
        <div className="overflow-x-clip py-2">
          <SocialCards
            key={category}
            cards={fanCards}
            onCenterChange={(idx) => setActiveProjectIdx(idx)}
            onCardSelect={(idx) => setLightbox(filtered[idx] ?? null)}
          />
        </div>

        {/* Active Centered Project Details Card */}
        {activeProject && (
          <div className="mx-auto mt-6 max-w-4xl rounded-3xl border border-[#DCE5CA] bg-[#F7F9F3] p-6 sm:p-8 shadow-xs">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
              <div className="space-y-3 flex-1">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E7EFE0] px-3 py-1 text-[11px] font-bold text-[#4E6E2A]">
                    <Leaf className="h-3 w-3" />
                    {activeProject.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#526052]">
                    <MapPin className="h-3.5 w-3.5 text-[#4E6E2A]" />
                    {activeProject.location}
                  </span>
                </div>

                <h2 className="text-xl sm:text-2xl font-extrabold text-[#182919]">
                  {activeProject.name}
                </h2>
                <p className="text-xs sm:text-sm leading-relaxed text-[#526052]">
                  {activeProject.description}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {activeProject.servicesProvided.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-[#DCE5CA] bg-white px-3 py-1 text-[11px] font-medium text-[#4E5B4E]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-row md:flex-col gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => setLightbox(activeProject)}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#DCE5CA] bg-white hover:bg-[#EAEFD9] px-4 py-2.5 text-xs font-bold text-[#182919] transition-colors cursor-pointer"
                >
                  <Expand className="h-3.5 w-3.5 text-[#4E6E2A]" />
                  <span>Inspect Project</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#4E6E2A]" />
                </button>

                <Magnet padding={60} strength={10}>
                  <button
                    type="button"
                    onClick={() => onOpenQuote(activeProject.category)}
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#1D3C20] hover:bg-[#4E6E2A] px-4 py-2.5 text-xs font-semibold text-white transition-colors cursor-pointer"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Request Similar</span>
                  </button>
                </Magnet>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Fullscreen Lightbox */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.name}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#182919]/65 backdrop-blur-sm p-4 overflow-y-auto"
        >
          <div className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-[#E4EBE0] bg-white shadow-2xl text-[#182919]">
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close preview"
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#182919] hover:bg-[#4E6E2A] hover:text-white shadow-md cursor-pointer transition-colors"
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
                  <span className="text-xs font-bold text-[#4E6E2A]">
                    {lightbox.category} &middot; {lightbox.location}
                  </span>
                  <h3 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#182919]">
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
                  className="rounded-lg bg-[#4E6E2A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#1D3C20] cursor-pointer transition-colors"
                >
                  Enquire About Similar Project
                </button>
              </div>
              <p className="text-sm leading-relaxed text-[#526052]">
                {lightbox.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {lightbox.servicesProvided.map((sv) => (
                  <span
                    key={sv}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#E7EFE0] px-3 py-1 text-xs font-semibold text-[#4E6E2A]"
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
