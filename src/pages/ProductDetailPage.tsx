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
    <div className="bg-[#0D4939] text-[#F8F5EC] pt-28 pb-20">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-xs font-mono-label text-[#D9C3A0] hover:text-[#B9D96C] mb-6"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Product Catalogue</span>
        </Link>

        <div className="grid gap-10 lg:grid-cols-12 items-start mb-16">
          {/* Left Responsive Gallery */}
          <div className="lg:col-span-6 space-y-4">
            <div className="overflow-hidden rounded-[28px] border border-[#F4EBDD]/20 bg-[#073B2D] shadow-2xl">
              <img
                src={activeImage}
                alt={product.name}
                className="h-[340px] sm:h-[430px] w-full object-cover"
              />
            </div>

            {product.images.length > 1 && (
              <div className="grid grid-cols-4 sm:grid-cols-6 gap-2.5">
                {product.images.map((img, i) => (
                  <button
                    key={img + i}
                    type="button"
                    onClick={() => setActiveImage(img)}
                    className={`overflow-hidden rounded-xl border-2 h-16 cursor-pointer transition-all ${
                      activeImage === img
                        ? "border-[#B9D96C] scale-[1.03]"
                        : "border-[#F4EBDD]/15 opacity-75 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} view ${i + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Product Specs */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="inline-block rounded-full bg-[#B9D96C] px-3 py-1 font-mono-label text-[10px] font-semibold text-[#193D2D]">
                {product.category}
              </span>
              <h1 className="font-editorial mt-3 text-4xl sm:text-5xl font-semibold text-[#F8F5EC]">
                {product.name}
              </h1>
              <p className="mt-3 text-base leading-relaxed text-[#F4EBDD]/85">
                {product.description}
              </p>
            </div>

            <div className="rounded-2xl border border-[#D9C3A0]/30 bg-[#073B2D] p-5">
              <p className="font-mono-label text-[10px] text-[#B9D96C]">
                {product.highlightTitle}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#F4EBDD]/85">
                {product.highlightBody}
              </p>
            </div>

            <div>
              <p className="font-mono-label text-[10.5px] text-[#D9C3A0] mb-2.5">
                Available Variants &amp; Options
              </p>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((v) => (
                  <span
                    key={v}
                    className="rounded-full border border-[#F4EBDD]/20 bg-[#17634B]/60 px-3.5 py-1.5 text-xs text-[#F8F5EC]"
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
                  className="rounded-2xl border border-[#F4EBDD]/12 bg-[#073B2D]/70 p-4"
                >
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#B9D96C]">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>{f.title}</span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#F4EBDD]/80">
                    {f.body}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#product-enquiry"
                className="rounded-full bg-[#D9C3A0] hover:bg-[#B9D96C] px-6 py-3 text-sm font-semibold text-[#193D2D] transition-colors"
              >
                Enquire for Pricing &amp; Supply
              </a>
              <a
                href={buildWhatsAppUrl(
                  `Hello Unigrow Team, I would like to enquire about ${product.name} (${product.variants[0]}).`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#B9D96C]/45 bg-[#073B2D] px-5 py-3 text-sm font-medium text-[#B9D96C] hover:bg-[#B9D96C] hover:text-[#193D2D] transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
            <p className="text-xs text-[#D9C3A0]">{product.availability}</p>
          </div>
        </div>

        {/* Inline Product Enquiry Form */}
        <div
          id="product-enquiry"
          className="rounded-[28px] border border-[#F4EBDD]/18 bg-[#073B2D] p-6 sm:p-8 shadow-2xl mb-16"
        >
          <h2 className="font-editorial text-3xl font-semibold text-[#F8F5EC] mb-2">
            Enquire About {product.name}
          </h2>
          <p className="text-sm text-[#F4EBDD]/80 mb-6">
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
          <h2 className="font-editorial text-3xl font-semibold text-[#F8F5EC] mb-6">
            Related Garden Supplies
          </h2>
          <div className="grid gap-5 md:grid-cols-3">
            {related.map((r) => (
              <Link
                key={r.slug}
                to={`/products/${r.slug}`}
                className="group overflow-hidden rounded-2xl border border-[#F4EBDD]/15 bg-[#073B2D] flex items-center gap-4 p-3 hover:border-[#B9D96C]/45 transition-colors"
              >
                <img
                  src={r.images[0]}
                  alt={r.name}
                  className="h-20 w-20 rounded-xl object-cover shrink-0"
                />
                <div>
                  <span className="font-mono-label text-[9px] text-[#B9D96C]">
                    {r.category}
                  </span>
                  <h3 className="font-editorial text-xl font-semibold text-[#F8F5EC] group-hover:text-[#B9D96C]">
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
