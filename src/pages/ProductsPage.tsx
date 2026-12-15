import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search, ArrowRight, MessageCircle } from "lucide-react";
import { PRODUCTS, PRODUCT_CATEGORIES } from "../data/products";
import { buildWhatsAppUrl } from "../data/company";
import { SectionReveal } from "../components/SectionReveal";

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
    <div className="text-[#2B211A] pt-8 sm:pt-12 pb-16 min-h-screen">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        {/* Header */}
        <div className="rounded-[32px] glass-champagne p-6 sm:p-10 mb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="font-mono-label text-[11px] text-[#3F5E47]">
              Unigrow Garden Shop Catalogue
            </span>
            <h1 className="font-editorial mt-2 text-4xl sm:text-6xl font-semibold text-[#2B211A]">
              Everything Your{" "}
              <span className="text-[#3F5E47] italic font-medium">Garden Needs</span>
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#5A493C] leading-relaxed">
              Explore all 10 categories of horticultural supplies, live plants,
              organic manures, bio-fertilizers, cocopeat, grow bags, and irrigation
              systems. Enquire directly for retail, bulk, or export pricing.
            </p>
          </div>

          <div className="relative w-full lg:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#7D6D5F]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search plants, cocopeat, neem, pots..."
              aria-label="Search Unigrow products"
              className="w-full rounded-full border border-[#2B211A]/15 bg-white/85 pl-11 pr-4 py-3 text-sm text-[#2B211A] placeholder-[#7D6D5F] focus:border-[#3F5E47] focus:outline-none shadow-sm"
            />
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 mb-10">
          {PRODUCT_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => selectCat(cat)}
                className={`rounded-full px-4 py-2 text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-[#3F5E47] text-[#FAF6F0] shadow-md"
                    : "glass-frosted text-[#5A493C] hover:bg-white/85"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Catalogue Grid */}
        {filtered.length === 0 ? (
          <div className="rounded-3xl glass-frosted p-10 text-center">
            <p className="font-editorial text-2xl font-semibold text-[#2B211A]">
              No matching products found
            </p>
            <p className="mt-2 text-sm text-[#5A493C]">
              Try clearing your search or selecting &ldquo;All&rdquo; categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                selectCat("All");
              }}
              className="mt-4 rounded-full bg-[#3F5E47] px-5 py-2 text-xs font-semibold text-[#FAF6F0] cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((prod, idx) => (
              <SectionReveal key={prod.slug} delay={(idx % 3) * 0.05}>
                <div className="group flex h-full flex-col overflow-hidden rounded-[28px] glass-frosted p-2.5 hover:bg-white/85 transition-all duration-300 hover:-translate-y-1">
                  <Link
                    to={`/products/${prod.slug}`}
                    className="relative h-60 overflow-hidden rounded-[22px] bg-[#EFE7DC]"
                  >
                    <img
                      src={prod.images[0]}
                      alt={prod.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-106"
                    />
                    <span className="absolute left-3.5 top-3.5 rounded-full bg-white/90 backdrop-blur-md px-3 py-1 font-mono-label text-[9.5px] text-[#3F5E47]">
                      {prod.category}
                    </span>
                  </Link>

                  <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                    <div>
                      <Link to={`/products/${prod.slug}`}>
                        <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#2B211A] group-hover:text-[#3F5E47]">
                          {prod.name}
                        </h2>
                      </Link>
                      <p className="mt-2 text-sm leading-relaxed text-[#5A493C]">
                        {prod.shortDesc}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {prod.variants.slice(0, 4).map((v) => (
                          <span
                            key={v}
                            className="rounded-full bg-[#EFE7DC] px-2.5 py-0.5 text-[11px] font-medium text-[#5A493C]"
                          >
                            {v}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#2B211A]/10 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onOpenQuote(undefined, prod.name)}
                          className="rounded-full bg-[#3F5E47] hover:bg-[#2B211A] px-4 py-2 text-xs font-semibold text-[#FAF6F0] transition-colors cursor-pointer"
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
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#3F5E47]/25 bg-white/75 text-[#3F5E47] hover:bg-[#3F5E47] hover:text-[#FAF6F0] transition-colors"
                        >
                          <MessageCircle className="h-4 w-4" />
                        </a>
                      </div>
                      <Link
                        to={`/products/${prod.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#5A493C] hover:text-[#3F5E47]"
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
