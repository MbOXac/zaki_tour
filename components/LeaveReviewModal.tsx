"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  CheckCircle2,
  KeyRound,
  Loader2,
  Lock,
  MessageSquarePlus,
  ShieldCheck,
  Star,
  X,
} from "lucide-react";
import type { Locale } from "@/lib/i18n/config";

export interface ReviewTripOption {
  slug: string;
  title: string;
}

interface LeaveReviewModalProps {
  locale: Locale;
  tripOptions?: ReviewTripOption[];
}

interface ReviewModalCopy {
  triggerButton: string;
  eyebrow: string;
  title: string;
  verifiedBanner: string;
  bookingCodeLabel: string;
  bookingCodePlaceholder: string;
  verificationLabel: string;
  verificationPlaceholder: string;
  verificationHint: string;
  tripLabel: string;
  tripPlaceholder: string;
  customTripOption: string;
  dayTripOption: string;
  ratingLabel: string;
  nameLabel: string;
  namePlaceholder: string;
  countryLabel: string;
  countryPlaceholder: string;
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
    triggerButton: "Share Your Experience",
    eyebrow: "Verified Clients Only",
    title: "Share Your Experience",
    verifiedBanner:
      "To guarantee 100% authentic feedback, only verified travelers can share their experience.",
    bookingCodeLabel: "Booking Code *",
    bookingCodePlaceholder: "e.g. ZAKI-74ZXLB",
    verificationLabel: "Email or 4-Digit PIN *",
    verificationPlaceholder: "Email or 4-digit PIN",
    verificationHint:
      "You can find your booking code and 4-digit PIN in your confirmation email, WhatsApp message, or trip voucher.",
    tripLabel: "Trip or Experience *",
    tripPlaceholder: "Choose the trip or experience you joined...",
    customTripOption: "Custom / Tailor-Made Morocco Trip",
    dayTripOption: "Private Day Trip / Guided Transfer",
    ratingLabel: "Your Rating",
    nameLabel: "Display Name (Optional)",
    namePlaceholder: "Leave blank to use booking name",
    countryLabel: "Country",
    countryPlaceholder: "e.g. France, UK, Germany",
    reviewLabel: "Your Experience *",
    reviewPlaceholder:
      "Tell future travelers about your guide, itinerary, camps, meals, and favorite moments...",
    submitButton: "Verify & Submit",
    submitting: "Verifying...",
    moderationNote:
      "One submission per confirmed trip · Published after quick team check.",
    successTitle: "Thank You for Sharing!",
    successBody:
      "Your details were verified and your experience has been sent to our family team in Aït Bougmez & Marrakech for publication.",
    closeButton: "Done",
    starRatings: ["Poor", "Fair", "Good", "Great", "Unforgettable"],
  },
  fr: {
    triggerButton: "Partager Mon Expérience",
    eyebrow: "Clients Vérifiés Uniquement",
    title: "Partager Votre Expérience",
    verifiedBanner:
      "Pour garantir des témoignages 100 % authentiques, seuls les voyageurs vérifiés peuvent partager leur expérience.",
    bookingCodeLabel: "Code de Réservation *",
    bookingCodePlaceholder: "ex. ZAKI-74ZXLB",
    verificationLabel: "E-mail ou Code PIN *",
    verificationPlaceholder: "E-mail ou code PIN à 4 chiffres",
    verificationHint:
      "Vous trouverez votre code de réservation et votre code PIN à 4 chiffres dans votre e-mail de confirmation, votre message WhatsApp ou votre bon de voyage.",
    tripLabel: "Circuit ou Expérience *",
    tripPlaceholder: "Choisissez le circuit ou l'expérience vécue...",
    customTripOption: "Voyage Sur Mesure au Maroc",
    dayTripOption: "Excursion Privée à la Journée",
    ratingLabel: "Votre Note",
    nameLabel: "Nom affiché (Optionnel)",
    namePlaceholder: "Vide = nom du dossier",
    countryLabel: "Pays",
    countryPlaceholder: "ex. France, Belgique, Suisse",
    reviewLabel: "Votre Expérience *",
    reviewPlaceholder:
      "Partagez votre expérience : guide, itinéraire, bivouacs, repas et souvenirs...",
    submitButton: "Vérifier & Envoyer",
    submitting: "Vérification en cours...",
    moderationNote:
      "Un seul partage par voyage confirmé · Publié après validation.",
    successTitle: "Merci pour Votre Partage !",
    successBody:
      "Vos informations ont été vérifiées et votre témoignage a été transmis à notre équipe pour mise en ligne.",
    closeButton: "Fermer",
    starRatings: ["Décevant", "Correct", "Bien", "Très bien", "Inoubliable"],
  },
  de: {
    triggerButton: "Erfahrung Teilen",
    eyebrow: "Nur Verifizierte Gäste",
    title: "Ihre Erfahrung Teilen",
    verifiedBanner:
      "Für 100 % authentisches Feedback können nur verifizierte Reisende ihre Erfahrung teilen.",
    bookingCodeLabel: "Buchungscode *",
    bookingCodePlaceholder: "z. B. ZAKI-74ZXLB",
    verificationLabel: "E-Mail oder 4-stellige PIN *",
    verificationPlaceholder: "E-Mail oder 4-stellige PIN",
    verificationHint:
      "Ihren Buchungscode und die 4-stellige PIN finden Sie in Ihrer Bestätigungs-E-Mail, Ihrer WhatsApp-Nachricht oder Ihrem Reisebeleg.",
    tripLabel: "Reise oder Erlebnis *",
    tripPlaceholder: "Wählen Sie Ihre Tour oder Ihr Erlebnis...",
    customTripOption: "Maßgeschneiderte Marokko-Reise",
    dayTripOption: "Privater Tagesausflug / Transfer",
    ratingLabel: "Ihre Bewertung",
    nameLabel: "Anzeigename (Optional)",
    namePlaceholder: "Leer lassen für Buchungsnamen",
    countryLabel: "Land",
    countryPlaceholder: "z. B. Deutschland, Österreich, Schweiz",
    reviewLabel: "Ihr Erfahrungsbericht *",
    reviewPlaceholder:
      "Berichten Sie über Guide, Route, Camps, Verpflegung und schönste Momente...",
    submitButton: "Prüfen & Absenden",
    submitting: "Wird geprüft...",
    moderationNote:
      "Ein Beitrag pro bestätigter Reise · Veröffentlichung nach kurzer Prüfung.",
    successTitle: "Vielen Dank für Ihr Feedback!",
    successBody:
      "Ihre Angaben wurden bestätigt und Ihr Erfahrungsbericht zur Veröffentlichung an unser Team übermittelt.",
    closeButton: "Schließen",
    starRatings: ["Mangelhaft", "Ausreichend", "Gut", "Sehr gut", "Unvergesslich"],
  },
  es: {
    triggerButton: "Compartir Mi Experiencia",
    eyebrow: "Solo Viajeros Verificados",
    title: "Comparte Tu Experiencia",
    verifiedBanner:
      "Para garantizar testimonios 100 % auténticos, solo los viajeros verificados pueden compartir su experiencia.",
    bookingCodeLabel: "Código de Reserva *",
    bookingCodePlaceholder: "ej. ZAKI-74ZXLB",
    verificationLabel: "Email o PIN de 4 dígitos *",
    verificationPlaceholder: "Email o PIN de 4 dígitos",
    verificationHint:
      "Encontrarás tu código de reserva y tu PIN de 4 dígitos en tu correo de confirmación, mensaje de WhatsApp o comprobante de viaje.",
    tripLabel: "Viaje o Experiencia *",
    tripPlaceholder: "Elige el viaje o experiencia que realizaste...",
    customTripOption: "Viaje a Medida por Marruecos",
    dayTripOption: "Excursión Privada de un Día",
    ratingLabel: "Tu Valoración",
    nameLabel: "Nombre Público (Opcional)",
    namePlaceholder: "Vacío = nombre de la reserva",
    countryLabel: "País",
    countryPlaceholder: "ej. España, México, Argentina",
    reviewLabel: "Tu Experiencia *",
    reviewPlaceholder:
      "Cuéntanos sobre tu guía, ruta, campamentos, comidas y momentos favoritos...",
    submitButton: "Verificar y Enviar",
    submitting: "Verificando...",
    moderationNote:
      "Un envío por viaje confirmado · Publicado tras revisión del equipo.",
    successTitle: "¡Gracias por Compartir!",
    successBody:
      "Tus datos han sido verificados y tu testimonio fue enviado a nuestro equipo para su publicación.",
    closeButton: "Cerrar",
    starRatings: ["Malo", "Regular", "Bueno", "Muy bueno", "Inolvidable"],
  },
  zh: {
    triggerButton: "分享旅行体验",
    eyebrow: "仅限已核验旅客",
    title: "分享您的旅行体验",
    verifiedBanner: "为确保 100% 真实反馈，仅限已核验的旅客分享体验。",
    bookingCodeLabel: "预订码 *",
    bookingCodePlaceholder: "例如：ZAKI-74ZXLB",
    verificationLabel: "邮箱或 4 位 PIN 码 *",
    verificationPlaceholder: "邮箱或 4 位 PIN 码",
    verificationHint:
      "您可以在确认邮件、WhatsApp 消息或行程凭证中找到您的预订码和 4 位 PIN 码。",
    tripLabel: "所参加的行程或体验 *",
    tripPlaceholder: "请选择您参加的行程或体验...",
    customTripOption: "摩洛哥私人定制行程",
    dayTripOption: "私人一日游 / 向导接送",
    ratingLabel: "您的评分",
    nameLabel: "展示昵称（选填）",
    namePlaceholder: "留空将使用预订姓名",
    countryLabel: "国家 / 地区",
    countryPlaceholder: "例如：中国、新加坡、法国",
    reviewLabel: "您的旅行体验 *",
    reviewPlaceholder: "分享您对向导、路线、营地住宿、餐食以及最难忘瞬间的体验...",
    submitButton: "验证并提交",
    submitting: "正在验证...",
    moderationNote: "每次行程限提交一次 · 团队核实后正式发布。",
    successTitle: "感谢您的分享！",
    successBody: "您的信息已通过核验，您的体验已发送至团队审核发布。",
    closeButton: "完成",
    starRatings: ["不满意", "一般", "不错", "很棒", "终生难忘"],
  },
};

export default function LeaveReviewModal({
  locale,
  tripOptions = [],
}: LeaveReviewModalProps) {
  const t = COPY[locale] || COPY.en;
  const [open, setOpen] = useState(false);
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [bookingCode, setBookingCode] = useState("");
  const [verification, setVerification] = useState("");
  const [tourTaken, setTourTaken] = useState("");
  const [author, setAuthor] = useState("");
  const [country, setCountry] = useState("");
  const [quote, setQuote] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submittedTour, setSubmittedTour] = useState<string | null>(null);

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
    if (submittedTour !== null) {
      setSubmittedTour(null);
      setBookingCode("");
      setVerification("");
      setTourTaken("");
      setAuthor("");
      setCountry("");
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
          bookingCode,
          verification,
          tourTaken,
          author,
          country,
          rating,
          quote,
          website,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        tourTaken?: string;
      };
      if (!res.ok) {
        setError(data.error || "Could not verify your booking.");
      } else {
        setSubmittedTour(data.tourTaken || "");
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

              {submittedTour !== null ? (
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
                  {submittedTour && (
                    <p className="mt-2 inline-block rounded-full bg-sand-soft px-4 py-1 text-xs font-semibold text-forest">
                      {submittedTour}
                    </p>
                  )}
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
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-dark">
                    <Lock className="h-3.5 w-3.5" />
                    {t.eyebrow}
                  </p>
                  <h3
                    id="leave-review-title"
                    className="mt-1.5 font-serif text-3xl font-medium text-forest"
                  >
                    {t.title}
                  </h3>

                  <div className="mt-3 flex items-start gap-2.5 rounded-2xl border border-gold/35 bg-sand-soft/70 p-3.5 text-xs leading-relaxed text-forest/90">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
                    <span>{t.verifiedBanner}</span>
                  </div>

                  <form onSubmit={handleSubmit} className="mt-5 space-y-4">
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

                    {/* Agency Verification Block */}
                    <div className="rounded-2xl border border-forest/15 bg-forest/[0.03] p-4 space-y-3.5">
                      <div className="grid grid-cols-1 items-end gap-3.5 sm:grid-cols-2">
                        <div>
                          <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-forest">
                            <KeyRound className="h-3.5 w-3.5 text-gold-dark" />
                            {t.bookingCodeLabel}
                          </label>
                          <input
                            type="text"
                            required
                            maxLength={24}
                            value={bookingCode}
                            onChange={(e) =>
                              setBookingCode(e.target.value.toUpperCase())
                            }
                            placeholder={t.bookingCodePlaceholder}
                            className="mt-1.5 w-full rounded-xl border border-sand bg-white px-3.5 py-2.5 text-sm font-semibold uppercase tracking-wider text-forest placeholder:font-normal placeholder:normal-case placeholder:tracking-normal placeholder:text-muted/60 focus:border-gold focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-forest">
                            {t.verificationLabel}
                          </label>
                          <input
                            type="text"
                            required
                            maxLength={120}
                            value={verification}
                            onChange={(e) => setVerification(e.target.value)}
                            placeholder={t.verificationPlaceholder}
                            className="mt-1.5 w-full rounded-xl border border-sand bg-white px-3.5 py-2.5 text-sm text-forest placeholder:text-muted/60 focus:border-gold focus:outline-none"
                          />
                        </div>
                      </div>
                      <p className="text-[11px] text-muted">
                        {t.verificationHint}
                      </p>
                    </div>

                    {/* Trip / Experience Selector */}
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-forest">
                        {t.tripLabel}
                      </label>
                      <select
                        required
                        value={tourTaken}
                        onChange={(e) => setTourTaken(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-sand bg-sand-soft/40 px-3.5 py-2.5 text-sm text-forest focus:border-gold focus:bg-white focus:outline-none"
                      >
                        <option value="" disabled>
                          {t.tripPlaceholder}
                        </option>
                        {tripOptions.map((trip) => (
                          <option key={trip.slug} value={trip.title}>
                            {trip.title}
                          </option>
                        ))}
                        <option value={t.customTripOption}>
                          {t.customTripOption}
                        </option>
                        <option value={t.dayTripOption}>
                          {t.dayTripOption}
                        </option>
                      </select>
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
