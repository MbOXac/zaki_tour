"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  CheckCircle2,
  Loader2,
  MessageSquarePlus,
  ShieldCheck,
  Star,
  X,
} from "lucide-react";
import type { Locale } from "@/lib/i18n/config";

interface LeaveReviewModalProps {
  locale: Locale;
  tourOptions: string[];
}

interface ReviewModalCopy {
  triggerButton: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ratingLabel: string;
  nameLabel: string;
  namePlaceholder: string;
  countryLabel: string;
  countryPlaceholder: string;
  tourLabel: string;
  customTourOption: string;
  bookingCodeLabel: string;
  bookingCodePlaceholder: string;
  bookingCodeHint: string;
  reviewLabel: string;
  reviewPlaceholder: string;
  submitButton: string;
  submitting: string;
  moderationNote: string;
  successTitle: string;
  successBody: string;
  closeButton: string;
  starRatings: [string, string, string, string, string];
}

const COPY: Record<Locale, ReviewModalCopy> = {
  en: {
    triggerButton: "Write a Review",
    eyebrow: "Share Your Experience",
    title: "Leave a Guest Review",
    subtitle:
      "Traveled with Zaki Tours in the High Atlas, Sahara, or Atlantic coast? Share your honest feedback with future travelers.",
    ratingLabel: "Your Rating",
    nameLabel: "Full Name *",
    namePlaceholder: "e.g. Claire & Thomas M.",
    countryLabel: "Country",
    countryPlaceholder: "e.g. France, United Kingdom, Germany",
    tourLabel: "Trip or Excursion Taken",
    customTourOption: "Custom Private Morocco Trip",
    bookingCodeLabel: "Booking Code (Optional)",
    bookingCodePlaceholder: "e.g. ZAKI-74ZXLB",
    bookingCodeHint: "Add your code to display a Verified Booking badge.",
    reviewLabel: "Your Review *",
    reviewPlaceholder:
      "Tell us about your guide, itinerary, camps, meals, and favorite moments...",
    submitButton: "Submit Review",
    submitting: "Submitting...",
    moderationNote:
      "Reviews are verified by our family team before appearing live to prevent spam.",
    successTitle: "Thank You for Your Review!",
    successBody:
      "Your review has been received by our team in Aït Bougmez & Marrakech and will appear on the site once approved.",
    closeButton: "Done",
    starRatings: ["Poor", "Fair", "Good", "Great", "Unforgettable"],
  },
  fr: {
    triggerButton: "Laisser un Avis",
    eyebrow: "Partagez Votre Expérience",
    title: "Rédiger un Avis Voyageur",
    subtitle:
      "Vous avez voyagé avec Zaki Tours dans le Haut Atlas, le Sahara ou sur la côte ? Partagez votre retour authentique.",
    ratingLabel: "Votre Note",
    nameLabel: "Nom Complet *",
    namePlaceholder: "ex. Claire & Thomas M.",
    countryLabel: "Pays",
    countryPlaceholder: "ex. France, Belgique, Suisse",
    tourLabel: "Voyage ou Excursion Réalisé(e)",
    customTourOption: "Voyage Privé Sur Mesure au Maroc",
    bookingCodeLabel: "Code de Réservation (Optionnel)",
    bookingCodePlaceholder: "ex. ZAKI-74ZXLB",
    bookingCodeHint: "Ajoutez votre code pour obtenir le badge Réservation Vérifiée.",
    reviewLabel: "Votre Avis *",
    reviewPlaceholder:
      "Parlez de votre guide, de l'itinéraire, des bivouacs, repas et moments forts...",
    submitButton: "Envoyer Mon Avis",
    submitting: "Envoi en cours...",
    moderationNote:
      "Chaque avis est vérifié par notre équipe avant publication afin d'éviter le spam.",
    successTitle: "Merci pour Votre Témoignage !",
    successBody:
      "Votre avis a bien été reçu par notre équipe et apparaîtra sur le site dès sa validation.",
    closeButton: "Fermer",
    starRatings: ["Décevant", "Correct", "Bien", "Très bien", "Inoubliable"],
  },
  de: {
    triggerButton: "Bewertung Schreiben",
    eyebrow: "Teilen Sie Ihre Erfahrung",
    title: "Gästebewertung Hinterlassen",
    subtitle:
      "Waren Sie mit Zaki Tours im Hohen Atlas, in der Sahara oder an der Küste unterwegs? Teilen Sie Ihr ehrliches Feedback.",
    ratingLabel: "Ihre Bewertung",
    nameLabel: "Vollständiger Name *",
    namePlaceholder: "z. B. Lukas & Anna K.",
    countryLabel: "Land",
    countryPlaceholder: "z. B. Deutschland, Österreich, Schweiz",
    tourLabel: "Gebuchte Reise / Exkursion",
    customTourOption: "Individuelle Marokko-Privatreise",
    bookingCodeLabel: "Buchungscode (Optional)",
    bookingCodePlaceholder: "z. B. ZAKI-74ZXLB",
    bookingCodeHint: "Mit Code erhalten Sie ein Verifiziert-Abzeichen.",
    reviewLabel: "Ihr Erfahrungsbericht *",
    reviewPlaceholder:
      "Berichten Sie über Guide, Route, Camps, Verpflegung und Ihre schönsten Momente...",
    submitButton: "Bewertung Absenden",
    submitting: "Wird gesendet...",
    moderationNote:
      "Bewertungen werden vor der Veröffentlichung kurz von unserem Team geprüft.",
    successTitle: "Vielen Dank für Ihre Bewertung!",
    successBody:
      "Ihr Feedback ist bei unserem Team eingegangen und wird nach kurzer Prüfung veröffentlicht.",
    closeButton: "Schließen",
    starRatings: ["Mangelhaft", "Ausreichend", "Gut", "Sehr gut", "Unvergesslich"],
  },
  es: {
    triggerButton: "Escribir una Reseña",
    eyebrow: "Comparte Tu Experiencia",
    title: "Dejar una Reseña",
    subtitle:
      "¿Viajaste con Zaki Tours por el Alto Atlas, el Sáhara o la costa? Comparte tu opinión real con futuros viajeros.",
    ratingLabel: "Tu Valoración",
    nameLabel: "Nombre Completo *",
    namePlaceholder: "ej. Marta y Carlos G.",
    countryLabel: "País",
    countryPlaceholder: "ej. España, México, Argentina",
    tourLabel: "Excursión o Viaje Realizado",
    customTourOption: "Viaje Privado a Medida por Marruecos",
    bookingCodeLabel: "Código de Reserva (Opcional)",
    bookingCodePlaceholder: "ej. ZAKI-74ZXLB",
    bookingCodeHint: "Añade tu código para mostrar la insignia de Reserva Verificada.",
    reviewLabel: "Tu Reseña *",
    reviewPlaceholder:
      "Cuéntanos sobre tu guía, ruta, campamentos, comidas y mejores momentos...",
    submitButton: "Enviar Reseña",
    submitting: "Enviando...",
    moderationNote:
      "Nuestro equipo revisa cada testimonio antes de publicarlo para evitar spam.",
    successTitle: "¡Gracias por Tu Reseña!",
    successBody:
      "Hemos recibido tu opinión y se publicará en la web en cuanto la valide nuestro equipo.",
    closeButton: "Cerrar",
    starRatings: ["Malo", "Regular", "Bueno", "Muy bueno", "Inolvidable"],
  },
  zh: {
    triggerButton: "撰写旅行评价",
    eyebrow: "分享您的真实体验",
    title: "提交旅客评价",
    subtitle:
      "曾随 Zaki Tours 探索高阿特拉斯山、撒哈拉沙漠或大西洋海岸？欢迎向未来的旅行者分享您的真实感受。",
    ratingLabel: "您的评分",
    nameLabel: "您的姓名 *",
    namePlaceholder: "例如：林先生 / Claire M.",
    countryLabel: "国家 / 地区",
    countryPlaceholder: "例如：中国、新加坡、法国",
    tourLabel: "参加的行程或路线",
    customTourOption: "摩洛哥私人定制行程",
    bookingCodeLabel: "预订验证码（选填）",
    bookingCodePlaceholder: "例如：ZAKI-74ZXLB",
    bookingCodeHint: "填写预订验证码可标记为“已验证预订”。",
    reviewLabel: "您的真实评价 *",
    reviewPlaceholder: "分享您对向导、路线、营地住宿、餐食以及最难忘瞬间的感受...",
    submitButton: "提交评价",
    submitting: "正在提交...",
    moderationNote: "为防止垃圾信息，评价经我们团队核实后将正式展示在官网。",
    successTitle: "感谢您的宝贵评价！",
    successBody: "我们已收到您的评价，团队审核通过后将展示在官网旅客评价区。",
    closeButton: "完成",
    starRatings: ["不满意", "一般", "不错", "很棒", "终生难忘"],
  },
};

export default function LeaveReviewModal({
  locale,
  tourOptions,
}: LeaveReviewModalProps) {
  const t = COPY[locale] || COPY.en;
  const [open, setOpen] = useState(false);
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [author, setAuthor] = useState("");
  const [country, setCountry] = useState("");
  const [tourTaken, setTourTaken] = useState(
    tourOptions[0] || t.customTourOption
  );
  const [bookingCode, setBookingCode] = useState("");
  const [quote, setQuote] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const resetAndClose = () => {
    setOpen(false);
    if (submitted) {
      setSubmitted(false);
      setAuthor("");
      setCountry("");
      setBookingCode("");
      setQuote("");
      setRating(5);
      setError("");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          author,
          country,
          tourTaken,
          rating,
          quote,
          bookingCode,
          website,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok) {
        setError(data.error || "Could not submit your review.");
      } else {
        setSubmitted(true);
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const displayStar = hoverRating || rating;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold shadow-sm transition hover:bg-forest-deep"
      >
        <MessageSquarePlus className="h-3.5 w-3.5" />
        {t.triggerButton}
      </button>

      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-forest-deep/80 p-4 backdrop-blur-sm"
            onClick={resetAndClose}
            role="dialog"
            aria-modal="true"
            aria-labelledby="leave-review-title"
          >
            <div
              className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-gold/40 bg-white p-6 shadow-2xl sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={resetAndClose}
                className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-sand text-forest transition hover:border-gold hover:text-gold-dark"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>

              {submitted ? (
                <div className="py-8 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3
                    id="leave-review-title"
                    className="mt-5 font-serif text-3xl font-medium text-forest"
                  >
                    {t.successTitle}
                  </h3>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
                    {t.successBody}
                  </p>
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="mt-7 inline-flex items-center justify-center rounded-full bg-forest px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold transition hover:bg-forest-deep"
                  >
                    {t.closeButton}
                  </button>
                </div>
              ) : (
                <>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-dark">
                    {t.eyebrow}
                  </p>
                  <h3
                    id="leave-review-title"
                    className="mt-1.5 font-serif text-3xl font-medium text-forest"
                  >
                    {t.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {t.subtitle}
                  </p>

                  <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    {/* Invisible anti-spam honeypot */}
                    <div className="hidden" aria-hidden="true">
                      <input
                        type="text"
                        name="website"
                        tabIndex={-1}
                        autoComplete="off"
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                      />
                    </div>

                    {/* Interactive 5-Star Rating */}
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-forest">
                        {t.ratingLabel}
                      </label>
                      <div className="mt-2 flex items-center gap-2">
                        <div className="flex items-center gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              type="button"
                              onClick={() => setRating(star)}
                              onMouseEnter={() => setHoverRating(star)}
                              onMouseLeave={() => setHoverRating(0)}
                              className="rounded-md p-1 transition hover:scale-110 focus:outline-none focus:ring-2 focus:ring-gold"
                              aria-label={`${star} / 5`}
                            >
                              <Star
                                className={`h-7 w-7 transition ${
                                  star <= displayStar
                                    ? "fill-gold text-gold"
                                    : "text-sand"
                                }`}
                              />
                            </button>
                          ))}
                        </div>
                        <span className="ml-2 text-xs font-semibold text-gold-dark">
                          {displayStar} / 5 · {t.starRatings[displayStar - 1]}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-forest">
                          {t.nameLabel}
                        </label>
                        <input
                          type="text"
                          required
                          minLength={2}
                          maxLength={80}
                          value={author}
                          onChange={(e) => setAuthor(e.target.value)}
                          placeholder={t.namePlaceholder}
                          className="mt-1.5 w-full rounded-xl border border-sand bg-sand-soft/40 px-3.5 py-2.5 text-sm text-forest placeholder:text-muted/60 focus:border-gold focus:bg-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-forest">
                          {t.countryLabel}
                        </label>
                        <input
                          type="text"
                          maxLength={60}
                          value={country}
                          onChange={(e) => setCountry(e.target.value)}
                          placeholder={t.countryPlaceholder}
                          className="mt-1.5 w-full rounded-xl border border-sand bg-sand-soft/40 px-3.5 py-2.5 text-sm text-forest placeholder:text-muted/60 focus:border-gold focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-forest">
                          {t.tourLabel}
                        </label>
                        <select
                          value={tourTaken}
                          onChange={(e) => setTourTaken(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-sand bg-sand-soft/40 px-3.5 py-2.5 text-sm text-forest focus:border-gold focus:bg-white focus:outline-none"
                        >
                          {tourOptions.map((title) => (
                            <option key={title} value={title}>
                              {title}
                            </option>
                          ))}
                          <option value={t.customTourOption}>
                            {t.customTourOption}
                          </option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-forest">
                          {t.bookingCodeLabel}
                        </label>
                        <input
                          type="text"
                          maxLength={24}
                          value={bookingCode}
                          onChange={(e) =>
                            setBookingCode(e.target.value.toUpperCase())
                          }
                          placeholder={t.bookingCodePlaceholder}
                          className="mt-1.5 w-full rounded-xl border border-sand bg-sand-soft/40 px-3.5 py-2.5 text-sm uppercase tracking-wider text-forest placeholder:normal-case placeholder:tracking-normal placeholder:text-muted/60 focus:border-gold focus:bg-white focus:outline-none"
                        />
                        <p className="mt-1 text-[11px] text-muted">
                          {t.bookingCodeHint}
                        </p>
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between">
                        <label className="block text-xs font-semibold uppercase tracking-wider text-forest">
                          {t.reviewLabel}
                        </label>
                        <span className="text-[11px] text-muted">
                          {quote.length} / 1000
                        </span>
                      </div>
                      <textarea
                        required
                        minLength={15}
                        maxLength={1000}
                        rows={4}
                        value={quote}
                        onChange={(e) => setQuote(e.target.value)}
                        placeholder={t.reviewPlaceholder}
                        className="mt-1.5 w-full rounded-xl border border-sand bg-sand-soft/40 px-3.5 py-2.5 text-sm text-forest placeholder:text-muted/60 focus:border-gold focus:bg-white focus:outline-none"
                      />
                    </div>

                    {error && (
                      <p className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
                        {error}
                      </p>
                    )}

                    <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                      <p className="flex items-center gap-1.5 text-[11px] text-muted">
                        <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-gold-dark" />
                        {t.moderationNote}
                      </p>
                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-forest px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold transition hover:bg-forest-deep disabled:opacity-60"
                      >
                        {submitting && (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        )}
                        {submitting ? t.submitting : t.submitButton}
                      </button>
                    </div>
                  </form>
                </>
              )}
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
