"use client";

import { useState, type FormEvent } from "react";
import {
  Calendar,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Users,
  X,
} from "lucide-react";
import type { ExperiencePillar } from "@/data/excursions";
import { getGmailUrl, getWhatsAppUrl, siteConfig } from "@/data/siteConfig";
import { trackLeadSubmission, trackWhatsAppClick } from "@/lib/analytics";
import type { Dictionary } from "@/lib/i18n";
import AmazighDivider from "@/components/AmazighDivider";

interface InquirySectionProps {
  dict: Dictionary;
  pillars: ExperiencePillar[];
  initialCategory?: string;
  initialExcursionTitle?: string;
  compact?: boolean;
}

interface InquirySuccess {
  reference: string;
  whatsappUrl: string;
}

export default function InquirySection({
  dict,
  pillars,
  initialCategory,
  initialExcursionTitle,
  compact = false,
}: InquirySectionProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [category, setCategory] = useState<string>(
    initialCategory || pillars[0]?.title || ""
  );
  const [selectedTitle, setSelectedTitle] = useState<string>(
    initialExcursionTitle || ""
  );
  const [travelers, setTravelers] = useState("2");
  const [preferredDate, setPreferredDate] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<InquirySuccess | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          category,
          excursionTitle: selectedTitle,
          travelers: Number(travelers) || 2,
          preferredDate,
          message,
          website,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        reference?: string;
        whatsappUrl?: string;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        throw new Error(data.error || dict.inquiry.genericError);
      }

      const ref = data.reference || "ZAKI-TRIP";
      trackLeadSubmission({
        category,
        tripTitle: selectedTitle || undefined,
        travelers: Number(travelers) || 2,
        reference: ref,
      });

      setSuccess({
        reference: ref,
        whatsappUrl: data.whatsappUrl || getWhatsAppUrl(),
      });
      setFullName("");
      setEmail("");
      setPhone("");
      setPreferredDate("");
      setMessage("");
    } catch (err) {
      setError(err instanceof Error ? err.message : dict.inquiry.genericError);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="inquire"
      className={`bg-white ${compact ? "py-10 sm:py-16 lg:py-20" : "py-14 sm:py-24 lg:py-32"}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-sand bg-forest shadow-2xl shadow-forest/15 sm:rounded-3xl">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Info Panel */}
            <div className="flex flex-col justify-between bg-forest-deep p-5 text-white sm:p-10 lg:col-span-5 lg:p-12">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-gold">
                  {dict.inquiry.eyebrow}
                </p>
                <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-white sm:text-4xl">
                  {dict.inquiry.title}
                </h2>
                <AmazighDivider align="left" className="my-5" />
                <p className="text-sm leading-relaxed text-sand/85">
                  {dict.inquiry.subtitle}
                </p>

                <div className="mt-8 space-y-4">
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-gold/10 text-gold">
                      <MapPin className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-gold">
                        {dict.inquiry.basedInLabel}
                      </p>
                      <p className="text-sm text-sand">
                        {dict.inquiry.basedInValue}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-gold/10 text-gold">
                      <Phone className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-gold">
                        {dict.inquiry.phoneLabel}
                      </p>
                      <a
                        href={`tel:${siteConfig.phoneDisplay.replace(/\s+/g, "")}`}
                        className="text-sm text-sand transition hover:text-gold"
                      >
                        {siteConfig.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-gold/10 text-gold">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-gold">
                        {dict.inquiry.emailLabel}
                      </p>
                      <a
                        href={getGmailUrl(
                          selectedTitle
                            ? `Inquiry: ${selectedTitle} — Zaki Tours`
                            : undefined,
                          selectedTitle
                            ? `Salam Zaki Tours! I would like to inquire about: ${selectedTitle}.`
                            : undefined
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-sand transition hover:text-gold"
                      >
                        {siteConfig.email}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-10 rounded-2xl border border-gold/25 bg-white/[0.04] p-5">
                <p className="text-xs font-medium text-sand/85">
                  {dict.inquiry.instantChatPrompt}
                </p>
                <div className="mt-3 flex flex-col gap-2.5">
                  <a
                    href={getWhatsAppUrl(
                      selectedTitle
                        ? `Salam Zaki Tours! I would like to inquire about: ${selectedTitle}.`
                        : undefined
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackWhatsAppClick("inquiry_sidebar", selectedTitle || undefined)
                    }
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-gold bg-gold/10 px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-gold transition hover:bg-gold hover:text-forest"
                  >
                    <MessageCircle className="h-4 w-4" />
                    {dict.inquiry.instantChatCta}
                  </a>
                  <a
                    href={getGmailUrl(
                      selectedTitle
                        ? `Inquiry: ${selectedTitle} — Zaki Tours`
                        : undefined,
                      selectedTitle
                        ? `Salam Zaki Tours! I would like to inquire about: ${selectedTitle}.`
                        : undefined
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-gold/45 bg-white/[0.06] px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-sand transition hover:border-gold hover:bg-gold hover:text-forest"
                  >
                    <Mail className="h-4 w-4" />
                    {dict.inquiry.instantGmailCta}
                  </a>
                </div>
              </div>
            </div>

            {/* Right Interactive Form */}
            <div className="bg-white p-5 sm:p-10 lg:col-span-7 lg:p-12">
              {success ? (
                <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-forest/10 text-forest">
                    <CheckCircle2 className="h-9 w-9 text-forest" />
                  </div>
                  <p className="mt-5 text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark">
                    {dict.inquiry.successEyebrow} {success.reference}
                  </p>
                  <h3 className="mt-2 font-serif text-3xl font-medium text-forest">
                    {dict.inquiry.successTitle}
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
                    {dict.inquiry.successBodyPrefix}{" "}
                    <strong className="font-semibold text-forest">
                      {success.reference}
                    </strong>
                    . {dict.inquiry.successBodySuffix}
                  </p>
                  <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={success.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackWhatsAppClick("inquiry_success", selectedTitle || undefined)
                      }
                      className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-gold transition hover:bg-forest-deep"
                    >
                      <MessageCircle className="h-4 w-4" />
                      {dict.inquiry.continueWhatsApp}
                    </a>
                    <button
                      type="button"
                      onClick={() => setSuccess(null)}
                      className="rounded-full border border-sand px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition hover:border-forest"
                    >
                      {dict.inquiry.sendAnother}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {selectedTitle && (
                    <div className="flex items-center justify-between gap-3 rounded-xl border border-gold/50 bg-sand-soft px-4 py-3">
                      <div className="text-xs">
                        <span className="font-semibold uppercase tracking-wider text-gold-dark">
                          {dict.inquiry.selectedExcursionLabel}:
                        </span>{" "}
                        <span className="font-semibold text-forest">
                          {selectedTitle}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedTitle("")}
                        className="rounded-full p-1 text-muted transition hover:bg-sand hover:text-forest"
                        aria-label="Clear selected excursion"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  )}

                  <input
                    type="text"
                    name="website"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                    aria-hidden="true"
                  />

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-xs font-semibold uppercase tracking-wider text-forest"
                      >
                        {dict.inquiry.fullNameLabel}
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder={dict.inquiry.fullNamePlaceholder}
                        className="mt-1.5 w-full rounded-xl border border-sand bg-sand-soft/40 px-4 py-3 text-sm text-forest placeholder:text-muted/60 focus:border-forest focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-semibold uppercase tracking-wider text-forest"
                      >
                        {dict.inquiry.emailFieldLabel}
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={dict.inquiry.emailPlaceholder}
                        className="mt-1.5 w-full rounded-xl border border-sand bg-sand-soft/40 px-4 py-3 text-sm text-forest placeholder:text-muted/60 focus:border-forest focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-xs font-semibold uppercase tracking-wider text-forest"
                      >
                        {dict.inquiry.phoneFieldLabel}
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={dict.inquiry.phonePlaceholder}
                        className="mt-1.5 w-full rounded-xl border border-sand bg-sand-soft/40 px-4 py-3 text-sm text-forest placeholder:text-muted/60 focus:border-forest focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="category"
                        className="block text-xs font-semibold uppercase tracking-wider text-forest"
                      >
                        {dict.inquiry.categoryLabel}
                      </label>
                      <select
                        id="category"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-sand bg-sand-soft/40 px-4 py-3 text-sm text-forest focus:border-forest focus:bg-white focus:outline-none"
                      >
                        {pillars.map((pillar) => (
                          <option key={pillar.slug} value={pillar.title}>
                            {pillar.title}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="preferredDate"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-forest"
                      >
                        <Calendar className="h-3.5 w-3.5 text-gold-dark" />
                        {dict.inquiry.dateLabel}
                      </label>
                      <input
                        id="preferredDate"
                        type="date"
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-sand bg-sand-soft/40 px-4 py-3 text-sm text-forest focus:border-forest focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="travelers"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-forest"
                      >
                        <Users className="h-3.5 w-3.5 text-gold-dark" />
                        {dict.inquiry.travelersLabel}
                      </label>
                      <select
                        id="travelers"
                        value={travelers}
                        onChange={(e) => setTravelers(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-sand bg-sand-soft/40 px-4 py-3 text-sm text-forest focus:border-forest focus:bg-white focus:outline-none"
                      >
                        {dict.inquiry.travelerOptions.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-semibold uppercase tracking-wider text-forest"
                    >
                      {dict.inquiry.messageLabel}
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={dict.inquiry.messagePlaceholder}
                      className="mt-1.5 w-full rounded-xl border border-sand bg-sand-soft/40 px-4 py-3 text-sm text-forest placeholder:text-muted/60 focus:border-forest focus:bg-white focus:outline-none"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700"
                    >
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-forest px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-gold shadow-lg shadow-forest/15 transition hover:bg-forest-deep disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" />
                    {submitting
                      ? dict.inquiry.submitLoading
                      : dict.inquiry.submitIdle}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
