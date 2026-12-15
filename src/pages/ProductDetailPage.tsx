import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CheckCircle2, MessageCircle } from "lucide-react";
import { PRODUCTS } from "../data/products";
import { buildWhatsAppUrl } from "../data/company";
import { EnquiryForm } from "../components/EnquiryForm";

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = PRODUCTS.find((p) => p.slug === slug) ?? PRODUCTS[0];
  const [activeImage, setActiveImage] = useState(product.images[0]);

  useEffect(() => {
    setActiveImage(product.images[0]);
  }, [product]);

  const related = PRODUCTS.filter((p) => p.slug !== product.slug).slice(0, 3);

  return (
    <div className="text-[#2B211A] pt-8 sm:pt-12 pb-16">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-xs font-mono-label text-[#5A493C] hover:text-[#3F5E47] mb-6"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Product Catalogue</span>
        </Link>

        <div className="rounded-[34px] glass-champagne p-6 sm:p-10 mb-14">
          <div className="grid gap-10 lg:grid-cols-12 items-start">
            {/* Left Responsive Gallery */}
            <div className="lg:col-span-6 space-y-4">
              <div className="overflow-hidden rounded-[28px] border border-white/80 bg-white/75 p-2 shadow-xl">
                <img
                  src={activeImage}
                  alt={product.name}
                  className="h-[340px] sm:h-[420px] w-full rounded-[22px] object-cover"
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
                          ? "border-[#3F5E47] scale-[1.03]"
                          : "border-white/60 opacity-75 hover:opacity-100"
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
            </div>

            {/* Right Product Specs */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <span className="inline-block rounded-full bg-[#E2E9DE] px-3 py-1 font-mono-label text-[10px] font-semibold text-[#3F5E47]">
                  {product.category}
                </span>
                <h1 className="font-editorial mt-3 text-4xl sm:text-5xl font-semibold text-[#2B211A]">
                  {product.name}
                </h1>
                <p className="mt-3 text-base leading-relaxed text-[#5A493C]">
                  {product.description}
                </p>
              </div>

              <div className="rounded-2xl glass-frosted bg-white/75 p-5">
                <p className="font-mono-label text-[10px] text-[#3F5E47]">
                  {product.highlightTitle}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#5A493C]">
                  {product.highlightBody}
                </p>
              </div>

              <div>
                <p className="font-mono-label text-[10.5px] text-[#7D6D5F] mb-2.5">
                  Available Variants &amp; Options
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((v) => (
                    <span
                      key={v}
                      className="rounded-full border border-[#2B211A]/12 bg-white/80 px-3.5 py-1.5 text-xs text-[#2B211A]"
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
                    className="rounded-2xl glass-frosted bg-white/70 p-4"
                  >
                    <div className="flex items-center gap-2 text-sm font-semibold text-[#3F5E47]">
                      <CheckCircle2 className="h-4 w-4 shrink-0" />
                      <span>{f.title}</span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#5A493C]">
                      {f.body}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#product-enquiry"
                  className="rounded-full bg-[#3F5E47] hover:bg-[#2B211A] px-6 py-3 text-sm font-semibold text-[#FAF6F0] transition-colors"
                >
                  Enquire for Pricing &amp; Supply
                </a>
                <a
                  href={buildWhatsAppUrl(
                    `Hello Unigrow Team, I would like to enquire about ${product.name} (${product.variants[0]}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#3F5E47]/30 bg-white/80 px-5 py-3 text-sm font-medium text-[#3F5E47] hover:bg-[#3F5E47] hover:text-[#FAF6F0] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
              <p className="text-xs text-[#7D6D5F]">{product.availability}</p>
            </div>
          </div>
        </div>

        {/* Inline Product Enquiry Form */}
        <div
          id="product-enquiry"
          className="rounded-[30px] glass-frosted p-6 sm:p-8 mb-14"
        >
          <h2 className="font-editorial text-3xl font-semibold text-[#2B211A] mb-2">
            Enquire About {product.name}
          </h2>
          <p className="text-sm text-[#5A493C] mb-6">
            Ask about sizes, bulk availability, showroom pickup (Coimbatore /
            Dharmapuri), or export orders.
          </p>
          <EnquiryForm
            defaultProduct={product.name}
            sourcePage={`product:${product.slug}`}
          />
        </div>

        {/* Related Products */}
        <div>
          <h2 className="font-editorial text-3xl font-semibold text-[#2B211A] mb-6">
            Related Garden Supplies
          </h2>
          <div className="grid gap-5 md:grid-cols-3">
            {related.map((r) => (
              <Link
                key={r.slug}
                to={`/products/${r.slug}`}
                className="group overflow-hidden rounded-2xl glass-frosted flex items-center gap-4 p-3 hover:bg-white/85 transition-colors"
              >
                <img
                  src={r.images[0]}
                  alt={r.name}
                  className="h-20 w-20 rounded-xl object-cover shrink-0"
                />
                <div>
                  <span className="font-mono-label text-[9px] text-[#3F5E47]">
                    {r.category}
                  </span>
                  <h3 className="font-editorial text-xl font-semibold text-[#2B211A] group-hover:text-[#3F5E47]">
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
