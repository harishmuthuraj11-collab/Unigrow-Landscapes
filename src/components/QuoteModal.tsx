import { X } from "lucide-react";
import { EnquiryForm } from "./EnquiryForm";
import { COMPANY } from "../data/company";

interface QuoteModalProps {
  open: boolean;
  defaultService?: string;
  defaultProduct?: string;
  onClose: () => void;
}

export function QuoteModal({
  open,
  defaultService,
  defaultProduct,
  onClose,
}: QuoteModalProps) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Request a Free Consultation or Quote"
      className="fixed inset-0 z-[80] flex items-center justify-center bg-[#2B211A]/45 backdrop-blur-md p-4 overflow-y-auto"
    >
      <div className="relative w-full max-w-2xl rounded-[32px] glass-frosted bg-[#FAF6F0]/95 p-6 sm:p-8 shadow-2xl my-8 text-[#2B211A]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#2B211A]/15 bg-white/85 text-[#2B211A] hover:bg-white cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <img
            src={COMPANY.logoUrl}
            alt="Unigrow"
            className="h-10 w-10 rounded-full bg-white p-0.5 ring-1 ring-[#2B211A]/10 object-contain"
          />
          <div>
            <p className="font-mono-label text-[10px] text-[#3F5E47]">
              Unigrow Consultation Desk
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#2B211A]">
              {defaultProduct
                ? `Enquire: ${defaultProduct}`
                : "Get a Free Consultation & Quote"}
            </h2>
          </div>
        </div>

        <p className="text-sm text-[#5A493C] mb-5">
          Share your outdoor space or supply requirements and our Coimbatore / Dharmapuri
          horticulture team will prepare a tailored plan.
        </p>

        <EnquiryForm
          compact
          defaultService={defaultService}
          defaultProduct={defaultProduct}
          sourcePage="quote-modal"
        />
      </div>
    </div>
  );
}
