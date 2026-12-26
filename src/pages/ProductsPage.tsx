import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search, ArrowRight, MessageCircle, Leaf, Sparkles } from "lucide-react";
import { PRODUCTS, PRODUCT_CATEGORIES, type ProductItem } from "../data/products";
import { buildWhatsAppUrl } from "../data/company";
import { FadeIn } from "../components/FadeIn";
import OrbitImages from "../components/ui/OrbitImages";

interface OrbitProductEntry {
  product: ProductItem;
  src: string;
  alt: string;
}

export function ProductsPage({
  onOpenQuote,
}: {
  onOpenQuote: (defaultService?: string, defaultProduct?: string) => void;
}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlCategory = searchParams.get("category") || "All";
  const resolvedUrlCategory = PRODUCT_CATEGORIES.includes(
    urlCategory as (typeof PRODUCT_CATEGORIES)[number]
  )
    ? urlCategory
    : "All";
  const [selectedCategory, setSelectedCategory] = useState(resolvedUrlCategory);
  const [query, setQuery] = useState("");
  const [orbitIdx, setOrbitIdx] = useState(0);

  useEffect(() => {
    setSelectedCategory(resolvedUrlCategory);
  }, [resolvedUrlCategory]);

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

  const orbitEntries = useMemo<OrbitProductEntry[]>(() => {
    const entries: OrbitProductEntry[] = [];
    for (const product of filtered) {
      const imgs =
        product.images.length > 0
          ? product.images
          : ["/assets/images/products/cocopeat-1.jpg"];
      imgs.forEach((src, i) => {
        entries.push({
          product,
          src,
          alt: `${product.name} ${i + 1}`,
        });
      });
    }
    return entries;
  }, [filtered]);

  useEffect(() => {
    setOrbitIdx(0);
  }, [selectedCategory, query]);

  const orbitImages = useMemo(
    () => orbitEntries.map((e) => ({ src: e.src, alt: e.alt })),
    [orbitEntries]
  );

  const activeOrbitProduct =
    orbitEntries[orbitIdx]?.product ?? filtered[0] ?? PRODUCTS[0];

  const dynamicItemSize =
    orbitEntries.length <= 6
      ? 104
      : orbitEntries.length <= 14
      ? 84
      : 62;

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
        <div className="flex flex-wrap gap-2 mb-8">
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

        {/* Single Top Circular Frame Containing All Products */}
        {orbitEntries.length === 0 ? (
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
          <section
            aria-label="All Garden Products Circular Orbit"
            className="overflow-hidden rounded-3xl border border-[#DCE5CA] bg-gradient-to-b from-[#F7F9F3] via-[#FFFFFF] to-[#F5F7F0] px-4 py-6 sm:px-8 sm:py-10 shadow-[0_12px_34px_rgba(24,41,25,0.05)]"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold italic text-[#4E6E2A]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>
                  All {filtered.length} Product Categories &middot; Drag or Click Any
                  Item
                </span>
              </span>
              <span className="text-[11px] font-semibold text-[#6C786A]">
                {orbitEntries.length} Product Views
              </span>
            </div>

            <div className="mx-auto max-w-[660px]">
              <OrbitImages
                images={orbitImages}
                shape="circle"
                baseWidth={1000}
                radius={360}
                rotation={0}
                duration={38}
                itemSize={dynamicItemSize}
                itemRadius="50%"
                depth={0.5}
                hoverScale={1.14}
                hoverSpeed={0.22}
                shadow={0.35}
                showPath
                pathColor="rgba(78, 110, 42, 0.25)"
                pathWidth={2}
                pathDash={6}
                onItemClick={(idx) => setOrbitIdx(idx)}
                centerContent={
                  activeOrbitProduct ? (
                    <div className="mx-auto max-w-[230px] sm:max-w-[290px] rounded-3xl border border-[#DCE5CA] bg-white/95 backdrop-blur-md px-5 py-4 text-center shadow-[0_16px_38px_rgba(24,41,25,0.12)]">
                      <span className="inline-block rounded-full bg-[#E7EFE0] px-3 py-0.5 text-[10px] font-bold text-[#4E6E2A]">
                        {activeOrbitProduct.category}
                      </span>
                      <h2 className="mt-2 text-base sm:text-xl font-extrabold text-[#182919] leading-tight">
                        {activeOrbitProduct.name}
                      </h2>
                      <p className="mt-1.5 text-[11px] sm:text-xs text-[#526052] line-clamp-3">
                        {activeOrbitProduct.shortDesc}
                      </p>
                      <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            onOpenQuote(undefined, activeOrbitProduct.name)
                          }
                          className="rounded-lg bg-[#4E6E2A] hover:bg-[#1D3C20] px-3.5 py-1.5 text-[11px] font-semibold text-white transition-colors cursor-pointer"
                        >
                          Enquire Now
                        </button>
                        <a
                          href={buildWhatsAppUrl(
                            `Hello Unigrow Team, I would like to enquire about ${activeOrbitProduct.name}.`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`WhatsApp enquiry for ${activeOrbitProduct.name}`}
                          className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#DCE5D5] bg-[#F7F9F3] text-[#4E6E2A] hover:bg-[#4E6E2A] hover:text-white transition-colors"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                        </a>
                        <Link
                          to={`/products/${activeOrbitProduct.slug}`}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#DCE5D5] bg-[#F7F9F3] hover:bg-[#EAEFD9] px-3 py-1.5 text-[11px] font-bold text-[#182919] transition-colors"
                        >
                          <span>View Gallery</span>
                          <ArrowRight className="h-3 w-3 text-[#4E6E2A]" />
                        </Link>
                      </div>
                    </div>
                  ) : null
                }
              />
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
