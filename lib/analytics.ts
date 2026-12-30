"use client";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

function safeGtag(eventName: string, params?: Record<string, unknown>): void {
  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    return;
  }
  try {
    window.gtag("event", eventName, params || {});
  } catch {
    // Ignore analytics transport errors so user flow is never interrupted
  }
}

function safeFbq(
  action: "track" | "trackCustom",
  eventName: string,
  params?: Record<string, unknown>
): void {
  if (typeof window === "undefined" || typeof window.fbq !== "function") {
    return;
  }
  try {
    window.fbq(action, eventName, params || {});
  } catch {
    // Ignore analytics transport errors
  }
}

export function trackLeadSubmission(params?: {
  category?: string;
  tripTitle?: string;
  travelers?: number;
  reference?: string;
}): void {
  const payload = {
    event_category: "lead",
    content_category: params?.category || "Inquiry",
    content_name: params?.tripTitle || params?.category || "General Inquiry",
    travelers: params?.travelers,
    reference: params?.reference,
  };
  safeGtag("generate_lead", payload);
  safeFbq("track", "Lead", {
    content_name: payload.content_name,
    content_category: payload.content_category,
  });
}

export function trackCustomTripSubmit(params?: {
  durationDays?: number;
  travelers?: number;
  estimatedMinEur?: number;
  estimatedMaxEur?: number;
  contactMethod?: string;
  reference?: string;
}): void {
  const avgValue =
    params?.estimatedMinEur && params?.estimatedMaxEur
      ? Math.round((params.estimatedMinEur + params.estimatedMaxEur) / 2)
      : params?.estimatedMinEur;

  safeGtag("custom_trip_submit", {
    event_category: "lead",
    currency: "EUR",
    value: avgValue,
    duration_days: params?.durationDays,
    travelers: params?.travelers,
    contact_method: params?.contactMethod,
    reference: params?.reference,
  });
  safeFbq("track", "Lead", {
    content_name: "Custom Trip Builder",
    content_category: "custom-trip",
    currency: "EUR",
    ...(avgValue ? { value: avgValue } : {}),
  });
}

export function trackWhatsAppClick(source: string, tripTitle?: string): void {
  safeGtag("whatsapp_click", {
    event_category: "engagement",
    source,
    ...(tripTitle ? { trip_title: tripTitle } : {}),
  });
  safeFbq("track", "Contact", {
    content_name: tripTitle || "WhatsApp Concierge",
    content_category: source,
  });
}
