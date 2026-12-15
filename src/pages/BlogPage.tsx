import { useState } from "react";
import { Calendar, User, ArrowRight, X } from "lucide-react";
import { BLOG_ARTICLES, type BlogArticle } from "../data/blog";
import { SectionReveal } from "../components/SectionReveal";

export function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(null);

  const categories = ["All", ...Array.from(new Set(BLOG_ARTICLES.map((a) => a.category)))];
  const filtered =
    selectedCategory === "All"
      ? BLOG_ARTICLES
      : BLOG_ARTICLES.filter((a) => a.category === selectedCategory);

  return (
    <div className="text-[#2B211A] pt-8 sm:pt-12 pb-16 min-h-screen">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <div className="rounded-[32px] glass-champagne p-6 sm:p-10 mb-8 max-w-4xl">
          <span className="font-mono-label text-[11px] text-[#3F5E47]">
            Blog &amp; Knowledge Centre
          </span>
          <h1 className="font-editorial mt-2 text-4xl sm:text-6xl font-semibold text-[#2B211A]">
            Horticulture Notes &amp;{" "}
            <span className="text-[#3F5E47] italic font-medium">
              Landscape Guides
            </span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#5A493C] leading-relaxed">
            Practical guides from Unigrow Landscapes covering lawn care, pergolas,
            landscape lighting, therapeutic gardens, and commercial/industrial site
            solutions.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-4 py-2 text-xs font-medium transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? "bg-[#3F5E47] text-[#FAF6F0] font-semibold shadow-md"
                  : "glass-frosted text-[#5A493C] hover:bg-white/85"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article, idx) => (
            <SectionReveal key={article.slug} delay={(idx % 3) * 0.05}>
              <article className="group flex h-full flex-col overflow-hidden rounded-[28px] glass-frosted p-2.5 hover:bg-white/85 transition-colors">
                <div className="relative h-56 overflow-hidden rounded-[22px]">
                  <img
                    src={article.image}
                    alt={article.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-white/90 px-3 py-1 font-mono-label text-[9.5px] text-[#3F5E47]">
                    {article.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                  <div>
                    <div className="flex items-center gap-4 text-[11px] text-[#7D6D5F] mb-2.5">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5 text-[#3F5E47]" />
                        {article.date}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <User className="h-3.5 w-3.5 text-[#3F5E47]" />
                        Unigrow Team
                      </span>
                    </div>
                    <h2 className="font-editorial text-2xl font-semibold text-[#2B211A] leading-snug">
                      {article.title}
                    </h2>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#5A493C] line-clamp-3">
                      {article.excerpt}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[#3F5E47] hover:text-[#2B211A] cursor-pointer w-max"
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
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#2B211A]/50 backdrop-blur-md p-4 overflow-y-auto"
        >
          <div className="relative w-full max-w-3xl rounded-[32px] glass-frosted bg-[#FAF6F0]/95 shadow-2xl my-8 overflow-hidden text-[#2B211A]">
            <button
              type="button"
              onClick={() => setActiveArticle(null)}
              aria-label="Close article"
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#2B211A] hover:bg-[#3F5E47] hover:text-[#FAF6F0] shadow-md cursor-pointer transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            <img
              src={activeArticle.image}
              alt={activeArticle.title}
              className="h-64 w-full object-cover"
            />
            <div className="p-6 sm:p-10 max-h-[65vh] overflow-y-auto space-y-4">
              <div className="flex flex-wrap items-center gap-3 text-xs text-[#7D6D5F]">
                <span className="rounded-full bg-[#E2E9DE] px-3 py-0.5 text-[#3F5E47] font-medium">
                  {activeArticle.category}
                </span>
                <span>{activeArticle.date}</span>
                <span>&middot; {activeArticle.author}</span>
              </div>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#2B211A]">
                {activeArticle.title}
              </h2>
              <div className="space-y-3.5 text-sm sm:text-base leading-relaxed text-[#5A493C] pt-2">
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
