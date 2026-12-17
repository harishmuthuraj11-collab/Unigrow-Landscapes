import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search, ArrowRight, MessageCircle, Leaf } from "lucide-react";
import { PRODUCTS, PRODUCT_CATEGORIES } from "../data/products";
import { buildWhatsAppUrl } from "../data/company";
import { SectionReveal } from "../components/SectionReveal";
import { FadeIn } from "../components/FadeIn";

export function ProductsPage({
  onOpenQuote,
}: {
  onOpenQuote: (defaultService?: string, defaultProduct?: string) => void;
}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get("category") || "All";
  const [selectedCategory, setSelectedCategory] = useState(
    PRODUCT_CATEGORIES.includes(initialCategory as (typeof PRODUCT_CATEGORIES)[number])
      ? initialCategory
      : "All"
  );
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const catMatch = selectedCategory === "All" || p.category === selectedCategory;
      const textMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q) ||
        p.variants.some((v) => v.toLowerCase().includes(q));
      return catMatch && textMatch;
    });
  }, [selectedCategory, query]);

  function selectCat(cat: string) {
    setSelectedCategory(cat);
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
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <FadeIn immediate delay={0.05} y={20}>
              <p className="inline-flex items-center gap-1.5 text-sm font-semibold italic text-[#4E6E2A]">
                <Leaf className="h-4 w-4" />
                <span>Unigrow Garden Shop Catalogue</span>
              </p>
            </FadeIn>
            <FadeIn immediate delay={0.15} y={30}>
              <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold text-[#182919]">
                Everything Your{" "}
                <span className="font-script text-[1.18em] font-bold text-[#4E6E2A]">
                  Garden Needs
                </span>
              </h1>
            </FadeIn>
            <FadeIn immediate delay={0.25} y={20}>
              <p className="mt-3 text-sm sm:text-base text-[#526052] leading-relaxed">
                Explore all 10 categories of horticultural supplies, live plants,
                organic manures, bio-fertilizers, cocopeat, grow bags, and irrigation
                systems. Enquire directly for retail, bulk, or export pricing.
              </p>
            </FadeIn>
          </div>

          <div className="relative w-full lg:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6C786A]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search plants, cocopeat, neem, pots..."
              aria-label="Search Unigrow products"
              className="w-full rounded-xl border border-[#DCE5D5] bg-white pl-11 pr-4 py-3 text-sm text-[#182919] placeholder-[#7A8778] focus:border-[#4E6E2A] focus:outline-none shadow-xs"
            />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 py-10">
        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 mb-10">
          {PRODUCT_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => selectCat(cat)}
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

        {/* Catalogue Grid */}
        {filtered.length === 0 ? (
          <div className="rounded-3xl tpl-card p-10 text-center">
            <p className="text-xl font-bold text-[#182919]">
              No matching products found
            </p>
            <p className="mt-2 text-sm text-[#526052]">
              Try clearing your search or selecting &ldquo;All&rdquo; categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                selectCat("All");
              }}
              className="mt-4 rounded-lg bg-[#4E6E2A] px-5 py-2.5 text-xs font-semibold text-white cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((prod, idx) => (
              <SectionReveal key={prod.slug} delay={(idx % 3) * 0.05}>
                <div className="group flex h-full flex-col overflow-hidden rounded-2xl tpl-card tpl-card-hover">
                  <Link
                    to={`/products/${prod.slug}`}
                    className="relative h-56 overflow-hidden bg-[#F5F7F0]"
                  >
                    <img
                      src={prod.images[0]}
                      alt={prod.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-3.5 top-3.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#4E6E2A] shadow-xs">
                      {prod.category}
                    </span>
                  </Link>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <Link to={`/products/${prod.slug}`}>
                        <h2 className="text-xl font-bold text-[#182919] group-hover:text-[#4E6E2A] transition-colors">
                          {prod.name}
                        </h2>
                      </Link>
                      <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#526052]">
                        {prod.shortDesc}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {prod.variants.slice(0, 4).map((v) => (
                          <span
                            key={v}
                            className="rounded-full bg-[#F5F7F0] border border-[#E4EBE0] px-2.5 py-0.5 text-[11px] font-medium text-[#4E5B4E]"
                          >
                            {v}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#E4EBE0] flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onOpenQuote(undefined, prod.name)}
                          className="rounded-lg bg-[#4E6E2A] hover:bg-[#1D3C20] px-4 py-2 text-xs font-semibold text-white transition-colors cursor-pointer"
                        >
                          Enquire Now
                        </button>
                        <a
                          href={buildWhatsAppUrl(
                            `Hello Unigrow Team, I would like to enquire about ${prod.name}.`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`WhatsApp enquiry for ${prod.name}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#DCE5D5] bg-[#F7F9F3] text-[#4E6E2A] hover:bg-[#4E6E2A] hover:text-white transition-colors"
                        >
                          <MessageCircle className="h-4 w-4" />
                        </a>
                      </div>
                      <Link
                        to={`/products/${prod.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#4E6E2A] hover:text-[#1D3C20]"
                      >
                        <span>View Gallery</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </SectionReveal>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
