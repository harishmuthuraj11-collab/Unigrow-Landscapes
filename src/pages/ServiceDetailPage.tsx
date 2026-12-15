import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CheckCircle2, ChevronDown, MessageCircle } from "lucide-react";
import { SERVICES } from "../data/services";
import { COMPANY, buildWhatsAppUrl } from "../data/company";
import { ServiceIcon } from "../components/ServiceIcon";
import { EnquiryForm } from "../components/EnquiryForm";

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = SERVICES.find((s) => s.slug === slug) ?? SERVICES[0];
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="text-[#2B211A] pt-8 sm:pt-12 pb-16">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <Link
          to="/services"
          className="inline-flex items-center gap-2 text-xs font-mono-label text-[#5A493C] hover:text-[#3F5E47] mb-6"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to All Services</span>
        </Link>

        {/* Hero Banner */}
        <div className="rounded-[34px] glass-champagne p-6 sm:p-10 mb-14">
          <div className="grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#3F5E47] text-[#FAF6F0]">
                  <ServiceIcon name={service.iconName} className="h-5 w-5" />
                </span>
                <span className="font-mono-label text-[11px] text-[#3F5E47]">
                  Unigrow Specialized Service
                </span>
              </div>

              <h1 className="font-editorial text-4xl sm:text-6xl font-semibold leading-[1.04] text-[#2B211A]">
                {service.title}
              </h1>
              <p className="font-editorial text-xl text-[#3F5E47]">{service.tagline}</p>
              <p className="text-sm sm:text-base leading-relaxed text-[#5A493C]">
                {service.intro}
              </p>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href="#service-enquiry"
                  className="inline-flex items-center gap-2 rounded-full bg-[#3F5E47] hover:bg-[#2B211A] px-6 py-3 text-sm font-semibold text-[#FAF6F0] transition-colors"
                >
                  <span>Request Estimate</span>
                </a>
                <a
                  href={buildWhatsAppUrl(
                    `Hello Unigrow Team, I would like to enquire about ${service.title}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#3F5E47]/30 bg-white/80 px-5 py-3 text-sm font-medium text-[#3F5E47] hover:bg-[#3F5E47] hover:text-[#FAF6F0] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp Consultation</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-[28px] border border-white/80 bg-white/60 p-2 shadow-xl">
                <img
                  src={service.heroImage}
                  alt={service.title}
                  className="h-[340px] sm:h-[420px] w-full rounded-[22px] object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Options & Benefits */}
        <div className="grid gap-8 lg:grid-cols-12 mb-14">
          <div className="lg:col-span-6 rounded-[28px] glass-frosted p-7">
            <h2 className="font-editorial text-3xl font-semibold text-[#2B211A] mb-5">
              Options &amp; Scope Included
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {service.options.map((opt) => (
                <div
                  key={opt}
                  className="flex items-center gap-2.5 rounded-2xl bg-white/75 border border-[#2B211A]/10 px-4 py-3 text-sm text-[#2B211A]"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#3F5E47] shrink-0" />
                  <span>{opt}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 rounded-[28px] glass-champagne p-7">
            <h2 className="font-editorial text-3xl font-semibold text-[#2B211A] mb-5">
              Key Benefits
            </h2>
            <ul className="space-y-3.5 text-[#5A493C]">
              {service.benefits.map((b) => (
                <li key={b} className="flex items-start gap-3 text-sm sm:text-base">
                  <CheckCircle2 className="h-5 w-5 text-[#3F5E47] shrink-0 mt-0.5" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Relevant Photographs */}
        <div className="mb-14">
          <h2 className="font-editorial text-3xl font-semibold text-[#2B211A] mb-6">
            Project &amp; Service Photographs
          </h2>
          <div className="grid gap-5 md:grid-cols-3">
            {service.galleryImages.map((img, i) => (
              <div
                key={img + i}
                className="overflow-hidden rounded-[26px] glass-frosted p-2 h-64"
              >
                <img
                  src={img}
                  alt={`${service.title} photograph ${i + 1}`}
                  loading="lazy"
                  className="h-full w-full rounded-[18px] object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Process */}
        <div className="mb-14 rounded-[32px] glass-champagne p-7 sm:p-10">
          <h2 className="font-editorial text-3xl font-semibold text-[#2B211A] mb-6">
            Our Execution Process
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {COMPANY.process.map((step) => (
              <div
                key={step.step}
                className="rounded-2xl glass-frosted bg-white/75 p-5"
              >
                <span className="font-mono text-xs font-semibold text-[#3F5E47]">
                  STEP {step.step}
                </span>
                <h3 className="font-editorial mt-2 text-2xl font-semibold text-[#2B211A]">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#5A493C]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* FAQs + Enquiry Form */}
        <div className="grid gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="font-editorial text-3xl font-semibold text-[#2B211A]">
              Frequently Asked Questions
            </h2>
            {service.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-2xl glass-frosted overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-3 p-5 text-left text-sm font-semibold text-[#2B211A] cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 text-[#3F5E47] shrink-0 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-sm leading-relaxed text-[#5A493C]">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div
            id="service-enquiry"
            className="lg:col-span-7 rounded-[30px] glass-frosted p-6 sm:p-8"
          >
            <h2 className="font-editorial text-3xl font-semibold text-[#2B211A] mb-2">
              Enquire for {service.title}
            </h2>
            <p className="text-sm text-[#5A493C] mb-6">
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
