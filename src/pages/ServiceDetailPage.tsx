import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CheckCircle2, ChevronDown, MessageCircle } from "lucide-react";
import { SERVICES } from "../data/services";
import { COMPANY, buildWhatsAppUrl } from "../data/company";
import { ServiceIcon } from "../components/ServiceIcon";
import { EnquiryForm } from "../components/EnquiryForm";
import { FadeIn } from "../components/FadeIn";
import { Magnet } from "../components/Magnet";
import { SectionReveal } from "../components/SectionReveal";

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = SERVICES.find((s) => s.slug === slug) ?? SERVICES[0];
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-white text-[#182919]">
      {/* Hero Banner */}
      <section className="bg-[#F5F7F0] py-10 sm:py-14 border-b border-[#E4EBE0]">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#4E6E2A] hover:text-[#1D3C20] mb-6"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to All Services</span>
          </Link>

          <div className="grid gap-10 lg:grid-cols-12 items-center">
            <FadeIn immediate delay={0.1} y={24} className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#4E6E2A] text-white">
                  <ServiceIcon name={service.iconName} className="h-5 w-5" />
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-[#4E6E2A]">
                  Unigrow Specialized Service
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold leading-[1.1] text-[#182919]">
                {service.title}
              </h1>
              <p className="text-lg font-semibold text-[#4E6E2A]">{service.tagline}</p>
              <p className="text-sm sm:text-base leading-relaxed text-[#526052]">
                {service.intro}
              </p>

              <div className="pt-2 flex flex-wrap gap-3">
                <Magnet padding={80} strength={10}>
                  <a
                    href="#service-enquiry"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#4E6E2A] hover:bg-[#1D3C20] px-6 py-3 text-sm font-semibold text-white transition-colors"
                  >
                    <span>Request Estimate</span>
                  </a>
                </Magnet>
                <a
                  href={buildWhatsAppUrl(
                    `Hello Unigrow Team, I would like to enquire about ${service.title}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#D4DFCA] bg-white px-5 py-3 text-sm font-semibold text-[#182919] hover:bg-[#EAEFD9] transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-[#4E6E2A]" />
                  <span>WhatsApp Consultation</span>
                </a>
              </div>
            </FadeIn>

            <FadeIn immediate delay={0.22} x={30} y={0} className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border-4 border-white shadow-lg">
                <img
                  src={service.heroImage}
                  alt={service.title}
                  className="h-[320px] sm:h-[400px] w-full object-cover"
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 py-14 space-y-14">
        {/* Options & Benefits */}
        <SectionReveal className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6 rounded-2xl tpl-card p-7">
            <h2 className="text-2xl font-extrabold text-[#182919] mb-5">
              Options &amp; Scope Included
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {service.options.map((opt) => (
                <div
                  key={opt}
                  className="flex items-center gap-2.5 rounded-xl bg-[#F7F9F3] border border-[#E4EBE0] px-4 py-3 text-xs sm:text-sm font-medium text-[#182919]"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#4E6E2A] shrink-0" />
                  <span>{opt}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 rounded-2xl tpl-sage-panel p-7">
            <h2 className="text-2xl font-extrabold text-[#182919] mb-5">
              Key Benefits
            </h2>
            <ul className="space-y-3.5 text-[#4E5B4E]">
              {service.benefits.map((b) => (
                <li key={b} className="flex items-start gap-3 text-sm">
                  <CheckCircle2 className="h-5 w-5 text-[#4E6E2A] shrink-0 mt-0.5" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </SectionReveal>

        {/* Relevant Photographs */}
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#182919] mb-6">
            Project &amp; Service Photographs
          </h2>
          <div className="grid gap-5 md:grid-cols-3">
            {service.galleryImages.map((img, i) => (
              <div
                key={img + i}
                className="overflow-hidden rounded-2xl border border-[#E4EBE0] h-64 shadow-xs"
              >
                <img
                  src={img}
                  alt={`${service.title} photograph ${i + 1}`}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Process */}
        <div className="rounded-3xl tpl-sage-panel p-7 sm:p-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#182919] mb-6">
            Our Execution Process
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {COMPANY.process.map((step) => (
              <div
                key={step.step}
                className="rounded-2xl bg-white border border-[#DCE5CA] p-5"
              >
                <span className="inline-block rounded-full bg-[#E7EFE0] px-2.5 py-0.5 text-[11px] font-bold text-[#4E6E2A]">
                  STEP {step.step}
                </span>
                <h3 className="mt-3 text-lg font-bold text-[#182919]">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#526052]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* FAQs + Enquiry Form */}
        <div className="grid gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#182919]">
              Frequently Asked Questions
            </h2>
            {service.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-2xl tpl-card overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-3 p-5 text-left text-sm font-bold text-[#182919] cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 text-[#4E6E2A] shrink-0 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-xs sm:text-sm leading-relaxed text-[#526052]">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div
            id="service-enquiry"
            className="lg:col-span-7 rounded-3xl tpl-card p-6 sm:p-8"
          >
            <h2 className="text-2xl font-extrabold text-[#182919] mb-2">
              Enquire for {service.title}
            </h2>
            <p className="text-sm text-[#526052] mb-6">
              Submit your site details below for a free consultation and estimate.
            </p>
            <EnquiryForm
              defaultService={service.title}
              sourcePage={`service:${service.slug}`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
