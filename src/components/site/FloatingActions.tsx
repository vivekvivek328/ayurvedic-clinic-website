import { MessageCircle, Phone } from "lucide-react";
import { CLINIC, DEFAULT_WA_MESSAGE, whatsappUrl } from "@/lib/clinic";

export function FloatingActions() {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3">
      <a
        href={`tel:${CLINIC.phoneTel}`}
        aria-label="Call clinic"
        className="grid h-12 w-12 place-items-center rounded-full bg-leaf text-primary-foreground shadow-lg shadow-leaf/30 transition hover:scale-105 sm:hidden"
      >
        <Phone className="h-5 w-5" />
      </a>
      <a
        href={whatsappUrl(DEFAULT_WA_MESSAGE)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Book appointment on WhatsApp"
        className="flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-xl shadow-emerald-900/20 transition hover:scale-105"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">Book on WhatsApp</span>
      </a>
    </div>
  );
}