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
    <div className="bg-[#0D4939] text-[#F8F5EC] pt-28 pb-20 min-h-screen">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
        <div className="max-w-3xl mb-10">
          <span className="font-mono-label text-[11px] text-[#B9D96C]">
            Blog &amp; Knowledge Centre
          </span>
          <h1 className="font-editorial mt-2 text-4xl sm:text-6xl font-semibold text-[#F8F5EC]">
            Horticulture Notes &amp;{" "}
            <span className="text-[#D9C3A0] italic font-medium">
              Landscape Guides
            </span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#F4EBDD]/85 leading-relaxed">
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
                  ? "bg-[#B9D96C] text-[#193D2D] font-semibold"
                  : "border border-[#F4EBDD]/20 bg-[#073B2D] text-[#F4EBDD]/85"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article, idx) => (
            <SectionReveal key={article.slug} delay={(idx % 3) * 0.05}>
              <article className="group flex h-full flex-col overflow-hidden rounded-[26px] border border-[#F4EBDD]/15 bg-[#073B2D] shadow-xl">
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-[#073B2D]/85 px-3 py-1 font-mono-label text-[9.5px] text-[#B9D96C]">
                    {article.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center gap-4 text-[11px] text-[#D9C3A0] mb-2.5">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        {article.date}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <User className="h-3.5 w-3.5" />
                        Unigrow Team
                      </span>
                    </div>
                    <h2 className="font-editorial text-2xl font-semibold text-[#F8F5EC] leading-snug">
                      {article.title}
                    </h2>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#F4EBDD]/80 line-clamp-3">
                      {article.excerpt}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[#B9D96C] hover:text-[#F8F5EC] cursor-pointer w-max"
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
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#041E17]/88 backdrop-blur-md p-4 overflow-y-auto"
        >
          <div className="relative w-full max-w-3xl rounded-[28px] border border-[#F4EBDD]/20 bg-[#073B2D] shadow-2xl my-8 overflow-hidden">
            <button
              type="button"
              onClick={() => setActiveArticle(null)}
              aria-label="Close article"
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#073B2D]/85 text-[#F8F5EC] hover:bg-[#B9D96C] hover:text-[#193D2D] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <img
              src={activeArticle.image}
              alt={activeArticle.title}
              className="h-64 w-full object-cover"
            />
            <div className="p-6 sm:p-10 max-h-[65vh] overflow-y-auto space-y-4">
              <div className="flex flex-wrap items-center gap-3 text-xs text-[#D9C3A0]">
                <span className="rounded-full bg-[#17634B] px-3 py-0.5 text-[#B9D96C]">
                  {activeArticle.category}
                </span>
                <span>{activeArticle.date}</span>
                <span>&middot; {activeArticle.author}</span>
              </div>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#F8F5EC]">
                {activeArticle.title}
              </h2>
              <div className="space-y-3.5 text-sm sm:text-base leading-relaxed text-[#F4EBDD]/88 pt-2">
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
