import { Mail, MapPin, MessageCircle, Phone, Clock } from "lucide-react";
import { COMPANY, buildWhatsAppUrl } from "../data/company";
import { EnquiryForm } from "../components/EnquiryForm";

export function ContactPage() {
  return (
    <div className="bg-[#0D4939] text-[#F8F5EC] pt-28 pb-20 min-h-screen">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
        <div className="max-w-3xl mb-12">
          <span className="font-mono-label text-[11px] text-[#B9D96C]">
            Connect With Unigrow
          </span>
          <h1 className="font-editorial mt-2 text-4xl sm:text-6xl font-semibold text-[#F8F5EC]">
            Let&apos;s Cultivate Your{" "}
            <span className="text-[#D9C3A0] italic font-medium">
              Dream Outdoor Space
            </span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#F4EBDD]/85 leading-relaxed">
            Reach our Coimbatore or Dharmapuri showrooms for landscaping designs,
            fountains, irrigation setup, annual maintenance, or garden supply orders.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-12 items-start">
          {/* Contact Form */}
          <div className="lg:col-span-7 rounded-[28px] border border-[#F4EBDD]/18 bg-[#073B2D] p-6 sm:p-8 shadow-2xl">
            <h2 className="font-editorial text-3xl font-semibold text-[#F8F5EC] mb-2">
              Project &amp; Product Enquiry Form
            </h2>
            <p className="text-sm text-[#F4EBDD]/80 mb-6">
              All enquiries are logged directly to our consultation desk with a unique
              reference ID.
            </p>
            <EnquiryForm sourcePage="contact-page" />
          </div>

          {/* Direct Contact & Offices */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-[26px] border border-[#F4EBDD]/15 bg-[#073B2D] p-6 space-y-4">
              <h2 className="font-editorial text-2xl font-semibold text-[#F8F5EC]">
                Direct Contact
              </h2>

              <div className="space-y-3 text-sm">
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="flex items-center gap-3 rounded-xl bg-[#0D4939] p-3.5 hover:bg-[#17634B] transition-colors"
                >
                  <Mail className="h-5 w-5 text-[#B9D96C] shrink-0" />
                  <div>
                    <p className="font-mono-label text-[9.5px] text-[#D9C3A0]">Email</p>
                    <p className="font-medium text-[#F8F5EC]">{COMPANY.email}</p>
                  </div>
                </a>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {COMPANY.phones.map((ph) => (
                    <a
                      key={ph}
                      href={`tel:${ph.replace(/\s+/g, "")}`}
                      className="flex items-center gap-3 rounded-xl bg-[#0D4939] p-3.5 hover:bg-[#17634B] transition-colors"
                    >
                      <Phone className="h-5 w-5 text-[#B9D96C] shrink-0" />
                      <div>
                        <p className="font-mono-label text-[9.5px] text-[#D9C3A0]">
                          Click to Call
                        </p>
                        <p className="font-medium text-[#F8F5EC]">{ph}</p>
                      </div>
                    </a>
                  ))}
                </div>

                <a
                  href={buildWhatsAppUrl(
                    "Hello Unigrow Team, I would like to request a landscaping or garden shop quote."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full bg-[#B9D96C] hover:bg-[#D9C3A0] px-5 py-3 text-sm font-semibold text-[#193D2D] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Office Locations */}
            <div className="rounded-[26px] border border-[#F4EBDD]/15 bg-[#073B2D] p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-editorial text-2xl font-semibold text-[#F8F5EC]">
                  Our Offices &amp; Showrooms
                </h2>
                <span className="inline-flex items-center gap-1 text-[11px] text-[#B9D96C]">
                  <Clock className="h-3.5 w-3.5" /> Tamil Nadu
                </span>
              </div>

              <div className="space-y-4">
                {COMPANY.offices.map((office) => (
                  <div
                    key={office.title}
                    className="rounded-2xl border border-[#F4EBDD]/10 bg-[#0D4939]/70 p-4 text-xs leading-relaxed"
                  >
                    <p className="font-semibold text-[#B9D96C] flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5" />
                      {office.title}
                    </p>
                    <p className="mt-1 text-[#F4EBDD]/85">{office.address}</p>
                    <p className="mt-1 text-[#D9C3A0]">
                      {office.email} &middot; {office.phone}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Google Maps Integration */}
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          <div className="overflow-hidden rounded-[26px] border border-[#F4EBDD]/15 bg-[#073B2D] p-4">
            <p className="font-mono-label text-[10.5px] text-[#B9D96C] mb-3">
              Coimbatore Office Map &mdash; Vadavalli, Coimbatore
            </p>
            <iframe
              title="Unigrow Coimbatore Office Location"
              src="https://maps.google.com/maps?q=Edayarpalayam%20Main%20Road%20Vadavalli%20Coimbatore%20641041&t=&z=14&ie=UTF8&iwloc=&output=embed"
              className="h-72 w-full rounded-2xl border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="overflow-hidden rounded-[26px] border border-[#F4EBDD]/15 bg-[#073B2D] p-4">
            <p className="font-mono-label text-[10.5px] text-[#B9D96C] mb-3">
              Dharmapuri Office Map &mdash; A. Jetty Halli Post, Dharmapuri
            </p>
            <iframe
              title="Unigrow Dharmapuri Office Location"
              src="https://maps.google.com/maps?q=Jetty%20Halli%20Dharmapuri%20636807&t=&z=13&ie=UTF8&iwloc=&output=embed"
              className="h-72 w-full rounded-2xl border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
