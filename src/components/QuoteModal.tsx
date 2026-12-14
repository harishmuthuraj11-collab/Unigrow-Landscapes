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
      className="fixed inset-0 z-[80] flex items-center justify-center bg-[#041E17]/80 backdrop-blur-md p-4 overflow-y-auto"
    >
      <div className="relative w-full max-w-2xl rounded-3xl border border-[#F4EBDD]/20 bg-[#0D4939] p-6 sm:p-8 shadow-2xl my-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F4EBDD]/20 bg-[#073B2D] text-[#F8F5EC] hover:bg-[#17634B] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <img
            src={COMPANY.logoUrl}
            alt="Unigrow"
            className="h-10 w-10 rounded-full bg-[#F4EBDD] p-0.5 object-contain"
          />
          <div>
            <p className="font-mono-label text-[10px] text-[#B9D96C]">
              Unigrow Consultation Desk
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#F8F5EC]">
              {defaultProduct ? `Enquire: ${defaultProduct}` : "Get a Free Consultation & Quote"}
            </h2>
          </div>
        </div>

        <p className="text-sm text-[#F4EBDD]/80 mb-5">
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
