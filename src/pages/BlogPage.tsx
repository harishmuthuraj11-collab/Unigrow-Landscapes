import { useState } from "react";
import { Calendar, User, ArrowRight, X, Leaf } from "lucide-react";
import { BLOG_ARTICLES, type BlogArticle } from "../data/blog";
import { SectionReveal } from "../components/SectionReveal";
import { FadeIn } from "../components/FadeIn";

export function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(null);

  const categories = ["All", ...Array.from(new Set(BLOG_ARTICLES.map((a) => a.category)))];
  const filtered =
    selectedCategory === "All"
      ? BLOG_ARTICLES
      : BLOG_ARTICLES.filter((a) => a.category === selectedCategory);

  return (
    <div className="bg-white text-[#182919] min-h-screen">
      {/* Header */}
      <section className="bg-[#F5F7F0] py-12 sm:py-16 border-b border-[#E4EBE0]">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="max-w-3xl">
            <FadeIn immediate delay={0.05} y={20}>
              <p className="inline-flex items-center gap-1.5 text-sm font-semibold italic text-[#4E6E2A]">
                <Leaf className="h-4 w-4" />
                <span>Blog &amp; Knowledge Centre</span>
              </p>
            </FadeIn>
            <FadeIn immediate delay={0.15} y={30}>
              <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold text-[#182919]">
                Horticulture Notes &amp;{" "}
                <span className="font-script text-[1.18em] font-bold text-[#4E6E2A]">
                  Landscape Guides
                </span>
              </h1>
            </FadeIn>
            <FadeIn immediate delay={0.25} y={20}>
              <p className="mt-3 text-sm sm:text-base text-[#526052] leading-relaxed">
                Practical guides from Unigrow Landscapes covering lawn care, pergolas,
                landscape lighting, therapeutic gardens, and commercial/industrial site
                solutions.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 py-10">
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? "bg-[#1D3C20] text-white shadow-xs"
                  : "bg-[#F5F7F0] border border-[#E4EBE0] text-[#4E5B4E] hover:bg-[#EAEFD9]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article, idx) => (
            <SectionReveal key={article.slug} delay={(idx % 3) * 0.05}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl tpl-card tpl-card-hover">
                <div className="relative h-52 overflow-hidden bg-[#F5F7F0]">
                  <img
                    src={article.image}
                    alt={article.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#4E6E2A] shadow-xs">
                    {article.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center gap-4 text-xs text-[#6C786A] mb-2.5">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5 text-[#4E6E2A]" />
                        {article.date}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <User className="h-3.5 w-3.5 text-[#4E6E2A]" />
                        Unigrow Team
                      </span>
                    </div>
                    <h2 className="text-lg font-bold text-[#182919] leading-snug group-hover:text-[#4E6E2A] transition-colors">
                      {article.title}
                    </h2>
                    <p className="mt-2.5 text-xs sm:text-[13px] leading-relaxed text-[#526052] line-clamp-3">
                      {article.excerpt}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-[#4E6E2A] hover:text-[#1D3C20] cursor-pointer w-max"
                  >
                    <span>Read Full Article</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            </SectionReveal>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeArticle.title}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#182919]/60 backdrop-blur-sm p-4 overflow-y-auto"
        >
          <div className="relative w-full max-w-3xl rounded-3xl bg-white shadow-2xl my-8 overflow-hidden text-[#182919]">
            <button
              type="button"
              onClick={() => setActiveArticle(null)}
              aria-label="Close article"
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#182919] hover:bg-[#4E6E2A] hover:text-white shadow-md cursor-pointer transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            <img
              src={activeArticle.image}
              alt={activeArticle.title}
              className="h-64 w-full object-cover"
            />
            <div className="p-6 sm:p-10 max-h-[65vh] overflow-y-auto space-y-4">
              <div className="flex flex-wrap items-center gap-3 text-xs text-[#6C786A]">
                <span className="rounded-full bg-[#E7EFE0] px-3 py-0.5 text-[#4E6E2A] font-semibold">
                  {activeArticle.category}
                </span>
                <span>{activeArticle.date}</span>
                <span>&middot; {activeArticle.author}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#182919]">
                {activeArticle.title}
              </h2>
              <div className="space-y-3.5 text-sm sm:text-base leading-relaxed text-[#526052] pt-2">
                {activeArticle.paragraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
