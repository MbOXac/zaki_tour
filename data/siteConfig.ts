function cleanSocialUrl(raw?: string): string {
  const trimmed = (raw || "").trim();
  if (!trimmed || !/^https?:\/\//i.test(trimmed)) return "";
  return trimmed;
}

export const siteConfig = {
  name: "Zaki Tours & Adventures",
  shortName: "Zaki Tours",
  location: "Aït Bougmez (High Atlas) & Marrakech, Morocco",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "Zakitour02@gmail.com",
  phoneDisplay: "+212 6 59 39 98 91",
  whatsappRaw: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "+212659399891",
  instagram: cleanSocialUrl(process.env.NEXT_PUBLIC_INSTAGRAM_URL),
  facebook: cleanSocialUrl(
    process.env.NEXT_PUBLIC_FACEBOOK_URL ||
      "https://www.facebook.com/share/154xCqqz4Pa/?mibextid=wwXIfr"
  ),
  tripadvisor: cleanSocialUrl(process.env.NEXT_PUBLIC_TRIPADVISOR_URL),
  colors: {
    forest: "#173D32",
    forestDark: "#102B23",
    gold: "#D5B46D",
    goldLight: "#E5C989",
    sand: "#E9DEC8",
    sandSoft: "#F5EFE3",
    white: "#FFFFFF",
  },
} as const;

export function getConfiguredSocialUrls(): string[] {
  return [siteConfig.instagram, siteConfig.facebook, siteConfig.tripadvisor].filter(
    Boolean
  );
}

export function normalizeMoroccanPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.startsWith("00212")) return digits.slice(2);
  if (digits.startsWith("212")) return digits;
  if (digits.startsWith("0") && digits.length === 10) {
    return `212${digits.slice(1)}`;
  }
  return digits;
}

export function getWhatsAppUrl(message?: string): string {
  const phone = normalizeMoroccanPhone(siteConfig.whatsappRaw);
  const text =
    message ||
    "Salam Zaki Tours! I would like to plan an excursion or private trip in Morocco.";
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

/**
 * Builds a direct WhatsApp link to a client's phone number (used in /admin)
 * supporting international prefixes (+33, 0049, +212...) and 10-digit Moroccan 06/07 numbers.
 */
export function getDirectWhatsAppUrl(
  rawPhone: string,
  message?: string
): string {
  let digits = rawPhone.replace(/\D/g, "");
  if (digits.startsWith("00")) {
    digits = digits.slice(2);
  } else if ((digits.startsWith("06") || digits.startsWith("07")) && digits.length === 10) {
    digits = `212${digits.slice(1)}`;
  }
  const base = `https://wa.me/${digits}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function getGmailUrl(subject?: string, body?: string): string {
  const to = siteConfig.email;
  const su = subject || "Trip Inquiry — Zaki Tours & Adventures";
  const text =
    body ||
    "Salam Zaki Tours! I would like to plan an excursion or private trip in Morocco.";
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    to
  )}&su=${encodeURIComponent(su)}&body=${encodeURIComponent(text)}`;
}
