import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/data/siteConfig";
import type { Dictionary } from "@/lib/i18n";

interface FloatingWhatsAppProps {
  dict: Dictionary;
}

export default function FloatingWhatsApp({ dict }: FloatingWhatsAppProps) {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={dict.floatingWhatsApp.ariaLabel}
      className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-gold/70 bg-forest px-4 py-3 text-xs font-semibold tracking-wide text-white shadow-2xl shadow-black/30 transition hover:-translate-y-0.5 hover:bg-forest-deep"
    >
      <span className="relative flex h-2.5 w-2.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
      </span>
      <MessageCircle className="h-4 w-4 text-gold" />
      <span className="hidden sm:inline">{dict.floatingWhatsApp.label}</span>
    </a>
  );
}
