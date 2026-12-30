import { Mail, MessageCircle } from "lucide-react";
import { getGmailUrl, getWhatsAppUrl } from "@/data/siteConfig";
import type { Dictionary } from "@/lib/i18n";
import TrackedWhatsAppLink from "@/components/TrackedWhatsAppLink";

interface FloatingWhatsAppProps {
  dict: Dictionary;
}

export default function FloatingWhatsApp({ dict }: FloatingWhatsAppProps) {
  return (
    <div className="fixed right-3.5 bottom-4 z-40 flex flex-col items-end gap-2 sm:right-5 sm:bottom-5 sm:gap-2.5 print:hidden">
      <a
        href={getGmailUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={dict.floatingGmail.ariaLabel}
        className="inline-flex items-center gap-2.5 rounded-full border border-gold/70 bg-forest p-3 text-xs font-semibold tracking-wide text-white shadow-2xl shadow-black/30 transition hover:-translate-y-0.5 hover:bg-forest-deep sm:px-4 sm:py-3"
      >
        <Mail className="h-4 w-4 text-gold" />
        <span className="hidden sm:inline">{dict.floatingGmail.label}</span>
      </a>

      <TrackedWhatsAppLink
        source="floating_whatsapp"
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={dict.floatingWhatsApp.ariaLabel}
        className="inline-flex items-center gap-2 rounded-full border border-gold/70 bg-forest p-3 text-xs font-semibold tracking-wide text-white shadow-2xl shadow-black/30 transition hover:-translate-y-0.5 hover:bg-forest-deep sm:gap-2.5 sm:px-4 sm:py-3"
      >
        <span className="relative hidden h-2.5 w-2.5 sm:flex">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
        </span>
        <MessageCircle className="h-4 w-4 text-gold" />
        <span className="hidden sm:inline">{dict.floatingWhatsApp.label}</span>
      </TrackedWhatsAppLink>
    </div>
  );
}
