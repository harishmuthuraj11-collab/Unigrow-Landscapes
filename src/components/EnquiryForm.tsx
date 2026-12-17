import { FormEvent, useState } from "react";
import { CheckCircle2, AlertCircle, Send, MessageCircle, Phone } from "lucide-react";
import { COMPANY, buildWhatsAppUrl } from "../data/company";
import { SERVICES } from "../data/services";

interface EnquiryFormProps {
  defaultService?: string;
  defaultProduct?: string;
  sourcePage?: string;
  compact?: boolean;
  onSubmitted?: () => void;
}

export function EnquiryForm({
  defaultService = "",
  defaultProduct = "",
  sourcePage = "website",
  compact = false,
  onSubmitted,
}: EnquiryFormProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [serviceRequired, setServiceRequired] = useState(
    defaultService || (defaultProduct ? `Product Enquiry: ${defaultProduct}` : "")
  );
  const [projectType, setProjectType] = useState("Residential");
  const [projectArea, setProjectArea] = useState("");
  const [message, setMessage] = useState(
    defaultProduct
      ? `I would like to enquire about ${defaultProduct} (pricing, sizes, and availability).`
      : ""
  );

  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [errorBanner, setErrorBanner] = useState("");
  const [successInfo, setSuccessInfo] = useState<{ id: string; message: string } | null>(
    null
  );

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setFieldErrors({});
    setErrorBanner("");
    setSuccessInfo(null);

    const localErrors: Record<string, string> = {};
    if (fullName.trim().length < 2) localErrors.fullName = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      localErrors.email = "Please enter a valid email address.";
    if (phone.replace(/[^\d]/g, "").length < 10)
      localErrors.phone = "Please enter a valid 10+ digit mobile number.";
    if (location.trim().length < 2)
      localErrors.location = "Please enter your city or site location.";
    if (!serviceRequired.trim() && !defaultProduct)
      localErrors.serviceRequired = "Please select a service or product.";
    if (message.trim().length < 5)
      localErrors.message = "Please briefly describe your requirement.";

    if (Object.keys(localErrors).length > 0) {
      setFieldErrors(localErrors);
      setErrorBanner("Please correct the highlighted fields before submitting.");
      return;
    }

    setSubmitting(true);
    try {
      const resp = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          location,
          serviceRequired,
          projectType,
          projectArea,
          productName: defaultProduct || undefined,
          message,
          sourcePage,
        }),
      });
      const data = await resp.json();
      if (!resp.ok || !data.ok) {
        if (data.fields) setFieldErrors(data.fields);
        setErrorBanner(
          data.error ||
            "Submission could not be completed. Please call +91 7904883484 directly."
        );
        return;
      }

      setSuccessInfo({ id: data.id, message: data.message });
      setFullName("");
      setEmail("");
      setPhone("");
      setLocation("");
      setProjectArea("");
      setMessage("");
      onSubmitted?.();
    } catch {
      setErrorBanner(
        "Unable to reach the Unigrow enquiry server. Please ensure the backend server is running or reach us via WhatsApp / phone (+91 7904883484)."
      );
    } finally {
      setSubmitting(false);
    }
  }

  const inputCls =
    "w-full rounded-xl border border-[#DCE5D5] bg-[#F9FBF7] px-4 py-2.5 text-sm text-[#182919] placeholder-[#7A8778] focus:border-[#4E6E2A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4E6E2A]/15 transition-all";
  const labelCls = "block text-xs font-semibold text-[#3B493B] mb-1.5";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {successInfo && (
        <div
          role="status"
          className="rounded-xl border border-[#4E6E2A]/30 bg-[#E7EFE0] p-4 text-sm text-[#182919]"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="h-5 w-5 text-[#4E6E2A] shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-[#1D3C20]">
                Enquiry Confirmed — Reference {successInfo.id}
              </p>
              <p className="mt-1 text-[#4E5B4E]">{successInfo.message}</p>
            </div>
          </div>
        </div>
      )}

      {errorBanner && (
        <div
          role="alert"
          className="rounded-xl border border-[#D9826C]/40 bg-[#FDF2EE] p-3.5 text-sm text-[#182919]"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle className="h-5 w-5 text-[#B44C34] shrink-0 mt-0.5" />
            <span>{errorBanner}</span>
          </div>
        </div>
      )}

      <div className={`grid gap-4 ${compact ? "sm:grid-cols-2" : "md:grid-cols-2"}`}>
        <div>
          <label className={labelCls}>Full Name *</label>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className={inputCls}
            required
          />
          {fieldErrors.fullName && (
            <p className="mt-1 text-xs text-[#B44C34]">{fieldErrors.fullName}</p>
          )}
        </div>

        <div>
          <label className={labelCls}>Email Address *</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            className={inputCls}
            required
          />
          {fieldErrors.email && (
            <p className="mt-1 text-xs text-[#B44C34]">{fieldErrors.email}</p>
          )}
        </div>

        <div>
          <label className={labelCls}>Mobile Number *</label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98765 43210"
            className={inputCls}
            required
          />
          {fieldErrors.phone && (
            <p className="mt-1 text-xs text-[#B44C34]">{fieldErrors.phone}</p>
          )}
        </div>

        <div>
          <label className={labelCls}>Location / City *</label>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="e.g., Coimbatore, Dharmapuri, Chennai"
            className={inputCls}
            required
          />
          {fieldErrors.location && (
            <p className="mt-1 text-xs text-[#B44C34]">{fieldErrors.location}</p>
          )}
        </div>

        <div>
          <label className={labelCls}>Service / Product Required *</label>
          <select
            value={serviceRequired}
            onChange={(e) => setServiceRequired(e.target.value)}
            className={inputCls}
            required
          >
            <option value="">Select a service or product...</option>
            {defaultProduct && (
              <option value={`Product Enquiry: ${defaultProduct}`}>
                Product: {defaultProduct}
              </option>
            )}
            {SERVICES.map((s) => (
              <option key={s.slug} value={s.title}>
                {s.title}
              </option>
            ))}
            <option value="Garden Products & Bulk Supplies">
              Garden Products &amp; Bulk Supplies
            </option>
            <option value="Agricultural Export Enquiry">
              Agricultural Export Enquiry
            </option>
          </select>
          {fieldErrors.serviceRequired && (
            <p className="mt-1 text-xs text-[#B44C34]">{fieldErrors.serviceRequired}</p>
          )}
        </div>

        <div>
          <label className={labelCls}>Project Type</label>
          <select
            value={projectType}
            onChange={(e) => setProjectType(e.target.value)}
            className={inputCls}
          >
            <option value="Residential">Residential Villa / Home</option>
            <option value="Terrace / Balcony">Terrace / Balcony Garden</option>
            <option value="Commercial">Commercial / Corporate Campus</option>
            <option value="Institutional">Institutional / School / Hospital</option>
            <option value="Farmhouse / Resort">Farmhouse / Resort</option>
            <option value="Product Supply / Export">Product Supply / Export</option>
          </select>
        </div>
      </div>

      <div>
        <label className={labelCls}>Approximate Project Area (Optional)</label>
        <input
          type="text"
          value={projectArea}
          onChange={(e) => setProjectArea(e.target.value)}
          placeholder="e.g., 1,200 sq.ft courtyard, 0.5 acre farmhouse, or quantity needed"
          className={inputCls}
        />
      </div>

      <div>
        <label className={labelCls}>Message / Requirements *</label>
        <textarea
          rows={compact ? 3 : 4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your outdoor space, preferred plants, water features, or supply needs..."
          className={inputCls}
          required
        />
        {fieldErrors.message && (
          <p className="mt-1 text-xs text-[#B44C34]">{fieldErrors.message}</p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 rounded-lg bg-[#4E6E2A] hover:bg-[#1D3C20] disabled:opacity-60 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors cursor-pointer"
        >
          <Send className="h-4 w-4" />
          <span>{submitting ? "Submitting Enquiry..." : "Submit Enquiry"}</span>
        </button>

        <a
          href={buildWhatsAppUrl(
            `Hello Unigrow Team, I am ${fullName || "interested"} from ${
              location || "Tamil Nadu"
            }. I'd like to enquire about ${
              serviceRequired || defaultProduct || "Landscaping Services"
            }.`
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-[#DCE5D5] bg-white hover:bg-[#F5F7F0] px-5 py-3 text-sm font-medium text-[#182919] transition-colors"
        >
          <MessageCircle className="h-4 w-4 text-[#4E6E2A]" />
          <span>WhatsApp Us</span>
        </a>

        <a
          href={`tel:${COMPANY.phones[0].replace(/\s+/g, "")}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#526052] hover:text-[#4E6E2A] px-2 py-2 transition-colors"
        >
          <Phone className="h-3.5 w-3.5" />
          <span>{COMPANY.phones[0]}</span>
        </a>
      </div>
    </form>
  );
}
