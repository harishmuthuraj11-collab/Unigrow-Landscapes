import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CheckCircle2, MessageCircle } from "lucide-react";
import { PRODUCTS } from "../data/products";
import { buildWhatsAppUrl } from "../data/company";
import { EnquiryForm } from "../components/EnquiryForm";
import { FadeIn } from "../components/FadeIn";
import { Magnet } from "../components/Magnet";
import { SectionReveal } from "../components/SectionReveal";

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = PRODUCTS.find((p) => p.slug === slug) ?? PRODUCTS[0];
  const [activeImage, setActiveImage] = useState(product.images[0]);

  useEffect(() => {
    setActiveImage(product.images[0]);
  }, [product]);

  const related = PRODUCTS.filter((p) => p.slug !== product.slug).slice(0, 3);

  return (
    <div className="bg-white text-[#182919]">
      <section className="bg-[#F5F7F0] py-10 sm:py-14 border-b border-[#E4EBE0]">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#4E6E2A] hover:text-[#1D3C20] mb-6"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Product Catalogue</span>
          </Link>

          <div className="grid gap-10 lg:grid-cols-12 items-start">
            {/* Left Responsive Gallery */}
            <FadeIn immediate delay={0.1} x={-24} y={0} className="lg:col-span-6 space-y-4">
              <div className="overflow-hidden rounded-3xl border-4 border-white bg-white shadow-lg">
                <img
                  src={activeImage}
                  alt={product.name}
                  className="h-[340px] sm:h-[420px] w-full object-cover"
                />
              </div>

              {product.images.length > 1 && (
                <div className="grid grid-cols-4 sm:grid-cols-6 gap-2.5">
                  {product.images.map((img, i) => (
                    <button
                      key={img + i}
                      type="button"
                      onClick={() => setActiveImage(img)}
                      className={`overflow-hidden rounded-xl border-2 h-16 cursor-pointer transition-all bg-white p-0.5 ${
                        activeImage === img
                          ? "border-[#4E6E2A] scale-[1.03]"
                          : "border-[#DCE5D5] opacity-75 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={img}
                        alt={`${product.name} view ${i + 1}`}
                        className="h-full w-full rounded-lg object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </FadeIn>

            {/* Right Product Specs */}
            <FadeIn immediate delay={0.2} y={24} className="lg:col-span-6 space-y-6">
              <div>
                <span className="inline-block rounded-full bg-[#E7EFE0] px-3 py-1 text-xs font-bold text-[#4E6E2A]">
                  {product.category}
                </span>
                <h1 className="mt-3 text-3xl sm:text-5xl font-extrabold text-[#182919]">
                  {product.name}
                </h1>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#526052]">
                  {product.description}
                </p>
              </div>

              <div className="rounded-2xl tpl-sage-panel p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#4E6E2A]">
                  {product.highlightTitle}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4E5B4E]">
                  {product.highlightBody}
                </p>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#6C786A] mb-2.5">
                  Available Variants &amp; Options
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((v) => (
                    <span
                      key={v}
                      className="rounded-full border border-[#DCE5D5] bg-white px-3.5 py-1.5 text-xs font-medium text-[#182919]"
                    >
                      {v}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {product.features.map((f) => (
                  <div
                    key={f.title}
                    className="rounded-2xl bg-white border border-[#E4EBE0] p-4 shadow-xs"
                  >
                    <div className="flex items-center gap-2 text-sm font-bold text-[#4E6E2A]">
                      <CheckCircle2 className="h-4 w-4 shrink-0" />
                      <span>{f.title}</span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#526052]">
                      {f.body}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Magnet padding={80} strength={10}>
                  <a
                    href="#product-enquiry"
                    className="inline-block rounded-lg bg-[#4E6E2A] hover:bg-[#1D3C20] px-6 py-3 text-sm font-semibold text-white transition-colors"
                  >
                    Enquire for Pricing &amp; Supply
                  </a>
                </Magnet>
                <a
                  href={buildWhatsAppUrl(
                    `Hello Unigrow Team, I would like to enquire about ${product.name} (${product.variants[0]}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#DCE5D5] bg-white px-5 py-3 text-sm font-semibold text-[#182919] hover:bg-[#EAEFD9] transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-[#4E6E2A]" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
              <p className="text-xs text-[#6C786A]">{product.availability}</p>
            </FadeIn>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 py-14 space-y-14">
        {/* Inline Product Enquiry Form */}
        <SectionReveal
          className="rounded-3xl tpl-card p-6 sm:p-8"
        >
          <div id="product-enquiry">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#182919] mb-2">
              Enquire About {product.name}
            </h2>
            <p className="text-sm text-[#526052] mb-6">
              Ask about sizes, bulk availability, showroom pickup (Coimbatore /
              Dharmapuri), or export orders.
            </p>
            <EnquiryForm
              defaultProduct={product.name}
              sourcePage={`product:${product.slug}`}
            />
          </div>
        </SectionReveal>

        {/* Related Products */}
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#182919] mb-6">
            Related Garden Supplies
          </h2>
          <div className="grid gap-5 md:grid-cols-3">
            {related.map((r) => (
              <Link
                key={r.slug}
                to={`/products/${r.slug}`}
                className="group overflow-hidden rounded-2xl tpl-card tpl-card-hover flex items-center gap-4 p-3"
              >
                <img
                  src={r.images[0]}
                  alt={r.name}
                  className="h-20 w-20 rounded-xl object-cover shrink-0"
                />
                <div>
                  <span className="text-[11px] font-bold text-[#4E6E2A]">
                    {r.category}
                  </span>
                  <h3 className="text-base font-bold text-[#182919] group-hover:text-[#4E6E2A]">
                    {r.name}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
