"use client";

import { useMemo, useState, type FormEvent } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BedDouble,
  Calendar,
  Check,
  CheckCircle2,
  Compass,
  FileDown,
  Mail,
  MapPin,
  MessageCircle,
  Minus,
  Mountain,
  Navigation,
  Plus,
  Send,
  Sparkles,
  Sun,
  Users,
  Utensils,
} from "lucide-react";
import { getWhatsAppUrl } from "@/data/siteConfig";
import { trackCustomTripSubmit, trackWhatsAppClick } from "@/lib/analytics";
import type { Dictionary, Locale } from "@/lib/i18n";
import { getGrowthDict } from "@/lib/i18n/growthFeatures";
import type { ContactPreference } from "@/lib/mailer";
import PriceDisplay from "@/components/PriceDisplay";

interface CustomTripBuilderProps {
  locale?: Locale;
  dict: Dictionary;
}

interface EstimateResult {
  minEur: number;
  maxEur: number;
}

function getRecommendedMinDays(
  selectedRegionIds: string[],
  paceId: string,
  hubId: string
): number {
  const has = (id: string) => selectedRegionIds.includes(id);
  const hasAtlas =
    has("ait-bougmez") || has("mgoun-tarkedit") || has("mgoun-gorges-roses");
  const hasMgoun = has("mgoun-tarkedit");
  const hasGorges = has("mgoun-gorges-roses");
  const hasDesert = has("draa-mhamid-desert");
  const isMarrakechHub = hubId === "marrakech" || hubId === "custom-hub";

  let minDays = 2;

  if (hasMgoun && hasGorges) {
    minDays = Math.max(minDays, isMarrakechHub ? 7 : 6);
  } else if (hasMgoun) {
    minDays = Math.max(minDays, isMarrakechHub ? 6 : 5);
  } else if (hasGorges) {
    minDays = Math.max(minDays, isMarrakechHub ? 5 : 4);
  }

  if (hasDesert) {
    minDays = Math.max(minDays, isMarrakechHub ? 5 : 4);
  }

  if (hasAtlas && hasDesert) {
    minDays = Math.max(minDays, hasMgoun ? 9 : 8);
  }

  if (paceId === "high-altitude-trekking") {
    minDays = Math.max(minDays, 5);
  }

  if (selectedRegionIds.length >= 3) {
    minDays = Math.max(minDays, Math.min(10, selectedRegionIds.length * 2 + 1));
  }

  return Math.min(14, minDays);
}

function calculateEstimate(
  durationDays: number,
  adults: number,
  children: number,
  paceId: string,
  accommodationId: string,
  selectedRegionIds: string[],
  hubId: string
): EstimateResult {
  const stayBasePerDay: Record<string, number> = {
    "gite-auberge": 88,
    "camp-bivouac": 112,
    mixed: 135,
    "riad-kasbah": 182,
  };

  const paceMultiplier: Record<string, number> = {
    "relaxed-valley": 1.0,
    "desert-caravan": 1.1, // camels, desert camp logistics & crew
    "high-altitude-trekking": 1.18, // pack mules, mountain cook, alpine crew
  };

  const basePerPersonDay = stayBasePerDay[accommodationId] ?? 135;
  const paceFactor = paceMultiplier[paceId] ?? 1.06;
  const effectiveGuests = adults + children * 0.55;

  // Private vehicle/guide fixed cost spreads nicely across larger groups
  const groupFactor =
    effectiveGuests <= 1.2
      ? 1.48
      : effectiveGuests <= 2.2
        ? 1.12
        : effectiveGuests <= 4.5
          ? 0.94
          : 0.84;

  // Multi-zone and long desert/mountain transfer logistics factor
  const hasLongSouthTransfer =
    selectedRegionIds.includes("draa-mhamid-desert") && hubId === "marrakech";
  const routeFactor =
    1 +
    Math.max(0, selectedRegionIds.length - 1) * 0.045 +
    (hasLongSouthTransfer ? 0.04 : 0);

  const midTotal =
    durationDays *
    effectiveGuests *
    basePerPersonDay *
    paceFactor *
    groupFactor *
    routeFactor;

  const minEur = Math.max(200, Math.round((midTotal * 0.9) / 10) * 10);
  const maxEur = Math.max(minEur + 80, Math.round((midTotal * 1.12) / 10) * 10);

  return { minEur, maxEur };
}

export default function CustomTripBuilder({
  locale = "en",
  dict,
}: CustomTripBuilderProps) {
  const t = dict.customTrip;
  const growth = getGrowthDict(locale);
  const cd = growth.contactDelivery;
  const monthNames = growth.seasonality.months;

  const currentYear = new Date().getFullYear();
  const todayIso = new Date().toISOString().slice(0, 10);

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [maxReachedStep, setMaxReachedStep] = useState<1 | 2 | 3 | 4>(1);
  const [hubId, setHubId] = useState<string>("marrakech");
  const [selectedRegionIds, setSelectedRegionIds] = useState<string[]>([
    "ait-bougmez",
  ]);
  const [durationDays, setDurationDays] = useState<number>(6);
  const [travelMonth, setTravelMonth] = useState<string>("");
  const [exactStartDate, setExactStartDate] = useState<string>("");
  const [pickerYear, setPickerYear] = useState<number>(currentYear);
  const [selectedMonthIdx, setSelectedMonthIdx] = useState<number | null>(null);
  const [selectedSeason, setSelectedSeason] = useState<
    "spring" | "summer" | "autumn" | "winter" | null
  >(null);
  const [dateFlexibilityId, setDateFlexibilityId] = useState<string>("flexible");
  const [paceId, setPaceId] = useState<string>("relaxed-valley");
  const [accommodationId, setAccommodationId] = useState<string>("mixed");
  const [adults, setAdults] = useState<number>(2);
  const [children, setChildren] = useState<number>(0);

  const [contactMethod, setContactMethod] = useState<ContactPreference>("both");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [dietaryNotes, setDietaryNotes] = useState("");
  const [notes, setNotes] = useState("");
  const [website, setWebsite] = useState("");

  const [stepError, setStepError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState<{
    reference: string;
    whatsappUrl: string;
    travelerEmailed: boolean;
    pdfUrl: string | null;
    pdfFilename: string | null;
    pdfBase64: string | null;
    preferredContactMethod: ContactPreference;
  } | null>(null);

  const recommendedMinDays = useMemo(
    () => getRecommendedMinDays(selectedRegionIds, paceId, hubId),
    [selectedRegionIds, paceId, hubId]
  );

  const isDurationTight =
    selectedRegionIds.length > 0 && durationDays < recommendedMinDays;

  const estimate = useMemo(
    () =>
      calculateEstimate(
        durationDays,
        adults,
        children,
        paceId,
        accommodationId,
        selectedRegionIds,
        hubId
      ),
    [
      durationDays,
      adults,
      children,
      paceId,
      accommodationId,
      selectedRegionIds,
      hubId,
    ]
  );

  const toggleRegion = (id: string) => {
    setStepError(null);
    setSelectedRegionIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectedHubLabel =
    t.hubs.find((h) => h.id === hubId)?.label || "Marrakech";

  const selectedRegionLabels = useMemo(
    () =>
      t.regions
        .filter((r) => selectedRegionIds.includes(r.id))
        .map((r) => r.label),
    [t.regions, selectedRegionIds]
  );

  const selectedFlexibilityLabel =
    t.dateFlexibilities.find((f) => f.id === dateFlexibilityId)?.label ||
    dateFlexibilityId;

  const exactEndDate = useMemo(() => {
    if (!exactStartDate) return "";
    const parsed = new Date(`${exactStartDate}T00:00:00`);
    if (Number.isNaN(parsed.getTime())) return "";
    parsed.setDate(parsed.getDate() + Math.max(1, durationDays) - 1);
    return parsed.toISOString().slice(0, 10);
  }, [exactStartDate, durationDays]);

  const effectiveTravelTiming = useMemo(() => {
    if (dateFlexibilityId === "exact" && exactStartDate) {
      return exactEndDate
        ? `${exactStartDate} → ${exactEndDate}`
        : exactStartDate;
    }
    if (dateFlexibilityId === "flexible" && selectedMonthIdx !== null) {
      return `${monthNames[selectedMonthIdx]} ${pickerYear}`;
    }
    if (dateFlexibilityId === "open" && selectedSeason) {
      return dict.readiness.seasons[selectedSeason];
    }
    return travelMonth.trim();
  }, [
    dateFlexibilityId,
    exactStartDate,
    exactEndDate,
    selectedMonthIdx,
    monthNames,
    pickerYear,
    selectedSeason,
    dict.readiness.seasons,
    travelMonth,
  ]);

  const selectedPaceLabel =
    t.paces.find((p) => p.id === paceId)?.label || paceId;
  const selectedStayLabel =
    t.accommodations.find((a) => a.id === accommodationId)?.label ||
    accommodationId;

  const durationWarningText = t.durationWarningBody.replace(
    "{days}",
    String(recommendedMinDays)
  );
  const durationWarningActionText = t.durationWarningAction.replace(
    "{days}",
    String(recommendedMinDays)
  );

  const goNext = () => {
    setStepError(null);
    if (step === 1 && selectedRegionIds.length === 0) {
      setStepError(t.selectRegionError);
      return;
    }
    if (step === 2 && !paceId) {
      return;
    }
    if (step === 3 && !accommodationId) {
      return;
    }
    if (step < 4) {
      const nextStep = (step + 1) as 1 | 2 | 3 | 4;
      setStep(nextStep);
      setMaxReachedStep((prev) => (nextStep > prev ? nextStep : prev));
    }
  };

  const goBack = () => {
    setStepError(null);
    setStep((prev) => (prev > 1 ? ((prev - 1) as 1 | 2 | 3 | 4) : prev));
  };

  const handleDownloadPdf = () => {
    if (!success) return;
    const filename =
      success.pdfFilename || `Zaki-Tours-Custom-Trip-${success.reference}.pdf`;
    if (success.pdfBase64) {
      try {
        const binary = window.atob(success.pdfBase64);
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i += 1) {
          bytes[i] = binary.charCodeAt(i);
        }
        const blob = new Blob([bytes], { type: "application/pdf" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1500);
        return;
      } catch {
        // Fall back to direct URL below
      }
    }
    if (success.pdfUrl) {
      window.open(success.pdfUrl, "_blank", "noopener,noreferrer");
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStepError(null);

    const needsEmail = contactMethod !== "whatsapp";
    const needsPhone = contactMethod === "whatsapp" || contactMethod === "both";
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

    if (fullName.trim().length < 2 || (needsEmail && !emailValid) || (email.trim() && !emailValid)) {
      setStepError(t.invalidContactError);
      return;
    }

    if (needsPhone && phone.replace(/\D/g, "").length < 6) {
      setStepError(cd.phoneRequiredError);
      return;
    }

    setSubmitting(true);

    const combinedNotes = [
      dietaryNotes.trim() ? `${t.dietaryLabel}: ${dietaryNotes.trim()}` : "",
      notes.trim(),
    ]
      .filter(Boolean)
      .join("\n");

    const preferredDateDisplay = effectiveTravelTiming
      ? `${effectiveTravelTiming} (${selectedFlexibilityLabel})`
      : selectedFlexibilityLabel;

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          preferredContactMethod: contactMethod,
          category: "Multi-Day Tours & Private Trips",
          excursionTitle: `Custom Trip (${durationDays} ${t.daysUnit}, ${selectedHubLabel}): ${selectedRegionLabels.join(" + ")}`,
          preferredDate: preferredDateDisplay,
          travelers: adults + children,
          message: combinedNotes,
          website,
          customTripSpec: {
            startEndHub: selectedHubLabel,
            regions: selectedRegionLabels,
            durationDays,
            travelMonth: effectiveTravelTiming || "Flexible",
            dateFlexibility: selectedFlexibilityLabel,
            pace: selectedPaceLabel,
            accommodation: selectedStayLabel,
            adults,
            children,
            dietaryNotes: dietaryNotes.trim() || undefined,
            specialNotes: notes.trim() || undefined,
            durationAdvisory: isDurationTight
              ? `Selected ${durationDays}d (recommended ${recommendedMinDays}d+)`
              : undefined,
            preferredContactMethod: contactMethod,
            estimatedMinEur: estimate.minEur,
            estimatedMaxEur: estimate.maxEur,
          },
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        reference?: string;
        whatsappUrl?: string;
        travelerEmailed?: boolean;
        pdfUrl?: string | null;
        pdfFilename?: string | null;
        pdfBase64?: string | null;
        preferredContactMethod?: ContactPreference;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        throw new Error(data.error || dict.inquiry.genericError);
      }

      const ref = data.reference || "ZAKI-CUSTOM";
      trackCustomTripSubmit({
        durationDays,
        travelers: adults + children,
        estimatedMinEur: estimate.minEur,
        estimatedMaxEur: estimate.maxEur,
        contactMethod: data.preferredContactMethod || contactMethod,
        reference: ref,
      });

      setSuccess({
        reference: ref,
        whatsappUrl: data.whatsappUrl || getWhatsAppUrl(),
        travelerEmailed: Boolean(data.travelerEmailed),
        pdfUrl: data.pdfUrl || null,
        pdfFilename: data.pdfFilename || null,
        pdfBase64: data.pdfBase64 || null,
        preferredContactMethod: data.preferredContactMethod || contactMethod,
      });
    } catch (err) {
      setStepError(
        err instanceof Error ? err.message : dict.inquiry.genericError
      );
    } finally {
      setSubmitting(false);
    }
  };

  const stepsMeta = [
    { num: 1 as const, label: t.steps.regions, icon: MapPin },
    { num: 2 as const, label: t.steps.pace, icon: Mountain },
    { num: 3 as const, label: t.steps.stay, icon: BedDouble },
    { num: 4 as const, label: t.steps.details, icon: Users },
  ];

  if (success) {
    return (
      <div className="mx-auto max-w-3xl rounded-3xl border border-sand bg-white p-6 text-center shadow-2xl shadow-forest/10 sm:p-12">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-forest/10 text-forest">
          <CheckCircle2 className="h-9 w-9 text-forest" />
        </div>
        <p className="mt-5 text-xs font-semibold uppercase tracking-[0.24em] text-gold-dark">
          {dict.inquiry.successEyebrow} {success.reference}
        </p>
        <h2 className="mt-2 font-serif text-3xl font-medium text-forest sm:text-4xl">
          {dict.inquiry.successTitle}
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-muted">
          {dict.inquiry.successBodyPrefix}{" "}
          <strong className="font-semibold text-forest">
            {success.reference}
          </strong>
          . {dict.inquiry.successBodySuffix}
        </p>

        {/* Delivery & PDF Status Banner */}
        <div className="mx-auto mt-5 max-w-xl rounded-2xl border border-emerald-200 bg-emerald-50/80 px-4 py-3 text-xs font-medium text-emerald-900">
          {success.travelerEmailed
            ? cd.pdfEmailedNotice
            : cd.pdfReadyWhatsAppNotice}
        </div>

        {/* Rich Structured Trip Summary */}
        <div className="mx-auto mt-5 max-w-xl rounded-2xl border border-sand bg-sand-soft/60 p-5 text-left text-xs text-forest">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
            {t.summaryTitle}
          </p>
          <dl className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <div>
              <dt className="text-[10px] uppercase tracking-wider text-muted">
                {cd.preferredContactSummaryLabel}
              </dt>
              <dd className="font-semibold text-forest">
                {success.preferredContactMethod === "email"
                  ? cd.optionEmail
                  : success.preferredContactMethod === "whatsapp"
                    ? cd.optionWhatsApp
                    : cd.optionBoth}
              </dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-wider text-muted">
                {t.hubSummaryLabel}
              </dt>
              <dd className="font-semibold text-forest">{selectedHubLabel}</dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-wider text-muted">
                {t.durationLabel} &amp; {dict.bookingPortal.travelersLabel}
              </dt>
              <dd className="font-semibold text-forest">
                {durationDays} {t.daysUnit} · {adults} {t.adultsLabel}
                {children > 0 ? `, ${children} ${t.childrenLabel}` : ""}
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-[10px] uppercase tracking-wider text-muted">
                {t.zonesSummaryLabel}
              </dt>
              <dd className="font-semibold text-forest">
                {selectedRegionLabels.join(" · ")}
              </dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-wider text-muted">
                {t.datesSummaryLabel}
              </dt>
              <dd className="font-medium text-forest">
                {effectiveTravelTiming
                  ? `${effectiveTravelTiming} (${selectedFlexibilityLabel})`
                  : selectedFlexibilityLabel}
              </dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-wider text-muted">
                {t.paceSummaryLabel}
              </dt>
              <dd className="font-medium text-forest">{selectedPaceLabel}</dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-wider text-muted">
                {t.staySummaryLabel}
              </dt>
              <dd className="font-medium text-forest">{selectedStayLabel}</dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-wider text-muted">
                {t.estimateLabel}
              </dt>
              <dd className="font-serif text-base font-bold text-forest">
                <PriceDisplay
                  amountEur={estimate.minEur}
                  maxAmountEur={estimate.maxEur}
                  settledInEurLabel={dict.currency.settledInEur}
                />
              </dd>
            </div>
            {(dietaryNotes.trim() || notes.trim()) && (
              <div className="sm:col-span-2 border-t border-sand pt-2.5">
                <dt className="text-[10px] uppercase tracking-wider text-muted">
                  {t.dietarySummaryLabel}
                </dt>
                <dd className="mt-0.5 text-forest/90">
                  {[dietaryNotes.trim(), notes.trim()].filter(Boolean).join(" — ")}
                </dd>
              </div>
            )}
          </dl>
          <p className="mt-3 border-t border-sand pt-2.5 text-[11px] text-muted">
            {t.preliminaryBadge}
          </p>
        </div>

        <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          {(success.pdfBase64 || success.pdfUrl) && (
            <button
              type="button"
              onClick={handleDownloadPdf}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-forest shadow-md transition hover:bg-gold-light"
            >
              <FileDown className="h-4 w-4" />
              {cd.downloadPdfCta}
            </button>
          )}
          <a
            href={success.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick("custom_trip_success", "Custom Trip Builder")}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-gold transition hover:bg-forest-deep"
          >
            <MessageCircle className="h-4 w-4" />
            {dict.inquiry.continueWhatsApp}
          </a>
          <button
            type="button"
            onClick={() => {
              setSuccess(null);
              setStep(1);
              setMaxReachedStep(1);
            }}
            className="rounded-full border border-sand px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition hover:border-forest"
          >
            {dict.inquiry.sendAnother}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl">
      {/* Stepper Header */}
      <div className="mb-8 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {stepsMeta.map((s) => {
          const Icon = s.icon;
          const isCurrent = step === s.num;
          const isUnlocked = s.num <= maxReachedStep;
          const isDone = s.num < maxReachedStep && !isCurrent;
          return (
            <button
              key={s.num}
              type="button"
              disabled={!isUnlocked}
              aria-disabled={!isUnlocked}
              onClick={() => {
                if (!isUnlocked) return;
                if (s.num > 1 && selectedRegionIds.length === 0) {
                  setStepError(t.selectRegionError);
                  return;
                }
                setStepError(null);
                setStep(s.num);
              }}
              className={`flex items-center gap-2 rounded-2xl border px-3 py-2.5 text-left transition sm:gap-2.5 sm:px-4 sm:py-3 ${
                isCurrent
                  ? "border-forest bg-forest text-white shadow-lg shadow-forest/15"
                  : isDone
                    ? "border-gold/60 bg-sand-soft text-forest hover:border-forest"
                    : isUnlocked
                      ? "border-sand bg-white text-forest hover:border-gold/70"
                      : "cursor-not-allowed border-sand/70 bg-white/70 text-muted/65 opacity-60"
              }`}
            >
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                  isCurrent
                    ? "bg-gold text-forest"
                    : isDone
                      ? "bg-forest text-gold"
                      : "bg-sand-soft text-muted"
                }`}
              >
                {isDone ? <Check className="h-3.5 w-3.5" /> : s.num}
              </span>
              <span className="min-w-0">
                <span className="block text-[10px] uppercase tracking-wider opacity-75">
                  {t.stepLabel} {s.num}
                </span>
                <span className="flex items-center gap-1 truncate text-xs font-semibold">
                  <Icon className="h-3 w-3 shrink-0" />
                  {s.label}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Card */}
      <div className="overflow-hidden rounded-3xl border border-sand bg-white shadow-2xl shadow-forest/10">
        {/* Live Price Banner */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gold/25 bg-forest-deep px-4 py-3.5 text-white sm:gap-4 sm:px-10 sm:py-4">
          <div className="flex items-center gap-2 text-xs text-sand/90 sm:gap-2.5">
            <Sparkles className="h-4 w-4 shrink-0 text-gold" />
            <span>
              <strong className="text-white">{selectedHubLabel}</strong> ·{" "}
              <strong className="text-white">
                {durationDays} {t.daysUnit}
              </strong>{" "}
              · {selectedRegionIds.length} {t.zonesSummaryLabel} ·{" "}
              {adults + children} {dict.bookingPortal.travelersLabel}
            </span>
          </div>
          <div className="text-left sm:text-right">
            <span className="block text-[10px] font-semibold uppercase tracking-widest text-gold">
              {t.estimateLabel}
            </span>
            <PriceDisplay
              amountEur={estimate.minEur}
              maxAmountEur={estimate.maxEur}
              className="font-serif text-xl font-bold text-white sm:text-2xl"
              noteClassName="block text-[10px] text-sand/75"
              settledInEurLabel={dict.currency.settledInEur}
            />
          </div>
        </div>

        <div className="p-4 sm:p-10">
          {/* STEP 1: HUB, ZONES, DURATION & TIMING */}
          {step === 1 && (
            <div className="space-y-8">
              {/* Start / End Hub */}
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-forest">
                  <Navigation className="h-3.5 w-3.5 text-gold-dark" />
                  {t.hubLabel}
                </p>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                  {t.hubs.map((hub) => {
                    const active = hubId === hub.id;
                    return (
                      <button
                        key={hub.id}
                        type="button"
                        onClick={() => setHubId(hub.id)}
                        className={`flex flex-col justify-between rounded-xl border px-3.5 py-3 text-left transition ${
                          active
                            ? "border-forest bg-forest text-white shadow-sm"
                            : "border-sand bg-sand-soft/40 text-forest hover:border-gold hover:bg-white"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold">
                            {hub.label}
                          </span>
                          {active && (
                            <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-gold text-forest">
                              <Check className="h-2.5 w-2.5" />
                            </span>
                          )}
                        </div>
                        <span
                          className={`mt-1 text-[11px] leading-snug ${
                            active ? "text-sand/85" : "text-muted"
                          }`}
                        >
                          {hub.hint}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Destinations / Zones */}
              <div className="border-t border-sand pt-6">
                <h2 className="font-serif text-2xl font-medium text-forest sm:text-3xl">
                  {t.regionsPrompt}
                </h2>
                <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                  {t.regions.map((region) => {
                    const active = selectedRegionIds.includes(region.id);
                    return (
                      <button
                        key={region.id}
                        type="button"
                        onClick={() => toggleRegion(region.id)}
                        className={`flex flex-col justify-between rounded-2xl border p-4 text-left transition ${
                          active
                            ? "border-forest bg-forest text-white shadow-md"
                            : "border-sand bg-sand-soft/40 text-forest hover:border-gold hover:bg-white"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="font-serif text-lg font-medium leading-snug">
                            {region.label}
                          </span>
                          <span
                            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                              active
                                ? "border-gold bg-gold text-forest"
                                : "border-sand bg-white"
                            }`}
                          >
                            {active && <Check className="h-3 w-3" />}
                          </span>
                        </div>
                        <p
                          className={`mt-2 text-xs leading-relaxed ${
                            active ? "text-sand/85" : "text-muted"
                          }`}
                        >
                          {region.hint}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Duration & Dates + Flexibility */}
              <div className="grid grid-cols-1 gap-6 border-t border-sand pt-6 md:grid-cols-2">
                <div>
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="trip-duration"
                      className="text-xs font-semibold uppercase tracking-wider text-forest"
                    >
                      {t.durationLabel}
                    </label>
                    <span className="rounded-full bg-forest px-3 py-1 text-xs font-bold text-gold">
                      {durationDays} {t.daysUnit}
                    </span>
                  </div>
                  <input
                    id="trip-duration"
                    type="range"
                    min={2}
                    max={14}
                    value={durationDays}
                    onChange={(e) => setDurationDays(Number(e.target.value))}
                    className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-sand accent-forest"
                  />
                  <div className="mt-2 flex justify-between text-[11px] text-muted">
                    <span>2 {t.daysUnit}</span>
                    <span>7 {t.daysUnit}</span>
                    <span>14 {t.daysUnit}</span>
                  </div>

                  {/* Gentle Duration Advisory Banner */}
                  {isDurationTight && (
                    <div
                      role="status"
                      className="mt-4 rounded-2xl border border-amber-300/80 bg-amber-50/90 p-3.5 text-amber-950"
                    >
                      <div className="flex items-start gap-2.5">
                        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-semibold text-amber-900">
                            {t.durationWarningTitle}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-amber-900/85">
                            {durationWarningText}
                          </p>
                          <button
                            type="button"
                            onClick={() => setDurationDays(recommendedMinDays)}
                            className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-amber-800 px-3.5 py-1.5 text-[11px] font-semibold text-white transition hover:bg-amber-900"
                          >
                            {durationWarningActionText}
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="rounded-2xl border border-sand bg-sand-soft/35 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-forest">
                      <Calendar className="h-3.5 w-3.5 text-gold-dark" />
                      {t.travelMonthLabel}
                    </span>
                    {effectiveTravelTiming && (
                      <span className="rounded-full bg-forest/10 px-2.5 py-0.5 text-[11px] font-semibold text-forest">
                        {effectiveTravelTiming}
                      </span>
                    )}
                  </div>

                  {/* Mode Switcher Tabs */}
                  <div className="mt-3 grid grid-cols-1 gap-1.5 rounded-xl border border-sand bg-white p-1 sm:grid-cols-3">
                    {t.dateFlexibilities.map((flex) => {
                      const active = dateFlexibilityId === flex.id;
                      return (
                        <button
                          key={flex.id}
                          type="button"
                          onClick={() => setDateFlexibilityId(flex.id)}
                          className={`rounded-lg px-2.5 py-2 text-[11px] font-semibold transition ${
                            active
                              ? "bg-forest text-gold shadow-xs"
                              : "text-forest/80 hover:bg-sand-soft/70 hover:text-forest"
                          }`}
                        >
                          {flex.label}
                        </button>
                      );
                    })}
                  </div>

                  {/* Mode A: Interactive Month & Year Grid (Flexible) */}
                  {dateFlexibilityId === "flexible" && (
                    <div className="mt-3.5 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-medium text-muted">
                          {t.dateFlexibilityLabel}
                        </span>
                        <div className="inline-flex rounded-lg border border-sand bg-white p-0.5 text-[11px] font-bold">
                          {[currentYear, currentYear + 1].map((yr) => (
                            <button
                              key={yr}
                              type="button"
                              onClick={() => {
                                setPickerYear(yr);
                                if (selectedMonthIdx !== null) {
                                  setTravelMonth(
                                    `${monthNames[selectedMonthIdx]} ${yr}`
                                  );
                                }
                              }}
                              className={`rounded-md px-2.5 py-1 transition ${
                                pickerYear === yr
                                  ? "bg-forest text-gold"
                                  : "text-forest/70 hover:text-forest"
                              }`}
                            >
                              {yr}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-6">
                        {monthNames.map((mLabel, idx) => {
                          const isSelected = selectedMonthIdx === idx;
                          return (
                            <button
                              key={mLabel}
                              type="button"
                              onClick={() => {
                                setSelectedMonthIdx(idx);
                                setTravelMonth(`${mLabel} ${pickerYear}`);
                              }}
                              className={`rounded-xl border py-2 text-xs font-semibold transition ${
                                isSelected
                                  ? "border-forest bg-forest text-gold shadow-sm"
                                  : "border-sand bg-white text-forest hover:border-gold"
                              }`}
                            >
                              {mLabel}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Mode B: Exact Start Date Calendar + Auto End Date */}
                  {dateFlexibilityId === "exact" && (
                    <div className="mt-3.5 space-y-3">
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="ct-exact-start"
                            className="block text-[10px] font-semibold uppercase tracking-wider text-muted"
                          >
                            {dict.inquiry.dateLabel}
                          </label>
                          <input
                            id="ct-exact-start"
                            type="date"
                            min={todayIso}
                            value={exactStartDate}
                            onChange={(e) => {
                              setExactStartDate(e.target.value);
                              setTravelMonth(e.target.value);
                            }}
                            className="mt-1 w-full rounded-xl border border-sand bg-white px-3.5 py-2.5 text-sm font-medium text-forest focus:border-forest focus:outline-none"
                          />
                        </div>

                        <div className="flex flex-col justify-center rounded-xl border border-gold/40 bg-white px-3.5 py-2.5">
                          <span className="text-[10px] font-semibold uppercase tracking-wider text-gold-dark">
                            {durationDays} {t.daysUnit}
                          </span>
                          <p className="mt-0.5 text-sm font-semibold text-forest">
                            {exactStartDate && exactEndDate
                              ? `${exactStartDate} → ${exactEndDate}`
                              : "—"}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Mode C: Season Quick-Pick Pills (Open to Advice) */}
                  {dateFlexibilityId === "open" && (
                    <div className="mt-3.5 grid grid-cols-2 gap-2">
                      {(
                        [
                          { id: "spring", range: "Mar – May" },
                          { id: "summer", range: "Jun – Aug" },
                          { id: "autumn", range: "Sep – Nov" },
                          { id: "winter", range: "Dec – Feb" },
                        ] as const
                      ).map((s) => {
                        const active = selectedSeason === s.id;
                        return (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => {
                              setSelectedSeason(s.id);
                              setTravelMonth(dict.readiness.seasons[s.id]);
                            }}
                            className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition ${
                              active
                                ? "border-forest bg-forest text-white shadow-sm"
                                : "border-sand bg-white text-forest hover:border-gold"
                            }`}
                          >
                            <div>
                              <span className="block text-xs font-semibold">
                                {dict.readiness.seasons[s.id]}
                              </span>
                              <span
                                className={`text-[10px] ${
                                  active ? "text-sand/80" : "text-muted"
                                }`}
                              >
                                {s.range}
                              </span>
                            </div>
                            <Sun
                              className={`h-4 w-4 shrink-0 ${
                                active ? "text-gold" : "text-gold-dark"
                              }`}
                            />
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: PACE & ACTIVITY LEVEL */}
          {step === 2 && (
            <div className="space-y-6">
              <h2 className="font-serif text-2xl font-medium text-forest sm:text-3xl">
                {t.pacePrompt}
              </h2>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {t.paces.map((pace) => {
                  const active = paceId === pace.id;
                  return (
                    <button
                      key={pace.id}
                      type="button"
                      onClick={() => setPaceId(pace.id)}
                      className={`flex flex-col justify-between rounded-2xl border p-6 text-left transition ${
                        active
                          ? "border-forest bg-forest text-white shadow-lg"
                          : "border-sand bg-sand-soft/40 text-forest hover:border-gold hover:bg-white"
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <Compass
                            className={`h-5 w-5 ${
                              active ? "text-gold" : "text-gold-dark"
                            }`}
                          />
                          {active && (
                            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gold text-forest">
                              <Check className="h-3.5 w-3.5" />
                            </span>
                          )}
                        </div>
                        <h3 className="mt-4 font-serif text-xl font-medium">
                          {pace.label}
                        </h3>
                        <p
                          className={`mt-2 text-xs leading-relaxed ${
                            active ? "text-sand/85" : "text-muted"
                          }`}
                        >
                          {pace.description}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {isDurationTight && (
                <div
                  role="status"
                  className="rounded-2xl border border-amber-300/80 bg-amber-50/90 p-3.5 text-amber-950"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-start gap-2.5">
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                      <p className="text-xs leading-relaxed text-amber-900">
                        <strong>{t.durationWarningTitle}:</strong>{" "}
                        {durationWarningText}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setDurationDays(recommendedMinDays)}
                      className="rounded-full bg-amber-800 px-3.5 py-1.5 text-[11px] font-semibold text-white transition hover:bg-amber-900"
                    >
                      {durationWarningActionText}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* STEP 3: ACCOMMODATION */}
          {step === 3 && (
            <div className="space-y-6">
              <h2 className="font-serif text-2xl font-medium text-forest sm:text-3xl">
                {t.accommodationPrompt}
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {t.accommodations.map((stay) => {
                  const active = accommodationId === stay.id;
                  return (
                    <button
                      key={stay.id}
                      type="button"
                      onClick={() => setAccommodationId(stay.id)}
                      className={`flex flex-col justify-between rounded-2xl border p-6 text-left transition ${
                        active
                          ? "border-forest bg-forest text-white shadow-lg"
                          : "border-sand bg-sand-soft/40 text-forest hover:border-gold hover:bg-white"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-serif text-xl font-medium">
                          {stay.label}
                        </h3>
                        <span
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                            active
                              ? "border-gold bg-gold text-forest"
                              : "border-sand bg-white"
                          }`}
                        >
                          {active && <Check className="h-3.5 w-3.5" />}
                        </span>
                      </div>
                      <p
                        className={`mt-2.5 text-xs leading-relaxed ${
                          active ? "text-sand/85" : "text-muted"
                        }`}
                      >
                        {stay.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 4: GROUP SIZE, DIETARY & CONTACT */}
          {step === 4 && (
            <form onSubmit={handleSubmit} className="space-y-6">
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

              {/* Group counters + Estimate Box */}
              <div className="grid grid-cols-1 gap-5 rounded-2xl border border-sand bg-sand-soft/50 p-5 md:grid-cols-3">
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-forest">
                    {t.adultsLabel}
                  </span>
                  <div className="mt-2.5 inline-flex items-center gap-3 rounded-xl border border-sand bg-white px-3 py-1.5">
                    <button
                      type="button"
                      onClick={() => setAdults((v) => Math.max(1, v - 1))}
                      className="rounded-lg p-1 text-forest hover:bg-sand-soft"
                      aria-label="Decrease adults"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-8 text-center text-sm font-bold text-forest">
                      {adults}
                    </span>
                    <button
                      type="button"
                      onClick={() => setAdults((v) => Math.min(20, v + 1))}
                      className="rounded-lg p-1 text-forest hover:bg-sand-soft"
                      aria-label="Increase adults"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-forest">
                    {t.childrenLabel}
                  </span>
                  <div className="mt-2.5 inline-flex items-center gap-3 rounded-xl border border-sand bg-white px-3 py-1.5">
                    <button
                      type="button"
                      onClick={() => setChildren((v) => Math.max(0, v - 1))}
                      className="rounded-lg p-1 text-forest hover:bg-sand-soft"
                      aria-label="Decrease children"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-8 text-center text-sm font-bold text-forest">
                      {children}
                    </span>
                    <button
                      type="button"
                      onClick={() => setChildren((v) => Math.min(12, v + 1))}
                      className="rounded-lg p-1 text-forest hover:bg-sand-soft"
                      aria-label="Increase children"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="rounded-xl border border-gold/40 bg-forest p-4 text-white">
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-gold">
                    {t.estimateLabel}
                  </p>
                  <div className="mt-1">
                    <PriceDisplay
                      amountEur={estimate.minEur}
                      maxAmountEur={estimate.maxEur}
                      className="font-serif text-2xl font-bold text-white"
                      noteClassName="block text-[10px] text-sand/75 mt-0.5"
                      settledInEurLabel={dict.currency.settledInEur}
                    />
                  </div>
                  <p className="mt-1.5 text-[11px] leading-snug text-sand/80">
                    {t.estimateNote}
                  </p>
                </div>
              </div>

              {/* Compact Route Overview Strip */}
              <div className="rounded-2xl border border-sand bg-sand-soft/30 px-4 py-3 text-xs text-forest/90">
                <div className="flex flex-wrap gap-x-4 gap-y-1.5">
                  <span>
                    <strong className="text-forest">{t.hubSummaryLabel}:</strong>{" "}
                    {selectedHubLabel}
                  </span>
                  <span>
                    <strong className="text-forest">{t.zonesSummaryLabel}:</strong>{" "}
                    {selectedRegionLabels.join(", ")}
                  </span>
                  <span>
                    <strong className="text-forest">{t.paceSummaryLabel}:</strong>{" "}
                    {selectedPaceLabel}
                  </span>
                  <span>
                    <strong className="text-forest">{t.staySummaryLabel}:</strong>{" "}
                    {selectedStayLabel}
                  </span>
                </div>
              </div>

              {/* Preferred Contact & PDF Delivery Method */}
              <div className="rounded-2xl border border-gold/40 bg-sand-soft/35 p-4 sm:p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-forest">
                  {cd.label}
                </p>
                <p className="mt-1 text-xs text-muted">{cd.helper}</p>
                <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {(
                    [
                      {
                        id: "email" as const,
                        label: cd.optionEmail,
                        hint: cd.optionEmailHint,
                        icon: Mail,
                      },
                      {
                        id: "whatsapp" as const,
                        label: cd.optionWhatsApp,
                        hint: cd.optionWhatsAppHint,
                        icon: MessageCircle,
                      },
                      {
                        id: "both" as const,
                        label: cd.optionBoth,
                        hint: cd.optionBothHint,
                        icon: Sparkles,
                      },
                    ] as const
                  ).map((opt) => {
                    const Icon = opt.icon;
                    const active = contactMethod === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setStepError(null);
                          setContactMethod(opt.id);
                        }}
                        className={`flex flex-col justify-between rounded-xl border p-3.5 text-left transition ${
                          active
                            ? "border-forest bg-forest text-white shadow-md"
                            : "border-sand bg-white text-forest hover:border-gold"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold">
                            <Icon
                              className={`h-3.5 w-3.5 shrink-0 ${
                                active ? "text-gold" : "text-gold-dark"
                              }`}
                            />
                            {opt.label}
                          </span>
                          {active && (
                            <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-gold text-forest">
                              <Check className="h-2.5 w-2.5" />
                            </span>
                          )}
                        </div>
                        <span
                          className={`mt-1.5 text-[11px] leading-snug ${
                            active ? "text-sand/85" : "text-muted"
                          }`}
                        >
                          {opt.hint}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Contact Fields */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor="ct-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-forest"
                  >
                    {t.nameLabel}
                  </label>
                  <input
                    id="ct-name"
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
                    htmlFor="ct-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-forest"
                  >
                    {contactMethod === "whatsapp"
                      ? t.emailLabel.replace("*", "").trim()
                      : t.emailLabel}
                  </label>
                  <input
                    id="ct-email"
                    type="email"
                    required={contactMethod !== "whatsapp"}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={dict.inquiry.emailPlaceholder}
                    className="mt-1.5 w-full rounded-xl border border-sand bg-sand-soft/40 px-4 py-3 text-sm text-forest placeholder:text-muted/60 focus:border-forest focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="ct-phone"
                    className="block text-xs font-semibold uppercase tracking-wider text-forest"
                  >
                    {contactMethod === "whatsapp" || contactMethod === "both"
                      ? `${t.whatsappLabel} *`
                      : t.whatsappLabel}
                  </label>
                  <input
                    id="ct-phone"
                    type="tel"
                    required={
                      contactMethod === "whatsapp" || contactMethod === "both"
                    }
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={dict.inquiry.phonePlaceholder}
                    className="mt-1.5 w-full rounded-xl border border-sand bg-sand-soft/40 px-4 py-3 text-sm text-forest placeholder:text-muted/60 focus:border-forest focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              {/* Dietary & Special Notes */}
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div>
                  <label
                    htmlFor="ct-dietary"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-forest"
                  >
                    <Utensils className="h-3.5 w-3.5 text-gold-dark" />
                    {t.dietaryLabel}
                  </label>
                  <input
                    id="ct-dietary"
                    type="text"
                    value={dietaryNotes}
                    onChange={(e) => setDietaryNotes(e.target.value)}
                    placeholder={t.dietaryPlaceholder}
                    className="mt-1.5 w-full rounded-xl border border-sand bg-sand-soft/40 px-4 py-3 text-sm text-forest placeholder:text-muted/60 focus:border-forest focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="ct-notes"
                    className="block text-xs font-semibold uppercase tracking-wider text-forest"
                  >
                    {t.notesLabel}
                  </label>
                  <textarea
                    id="ct-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={t.notesPlaceholder}
                    className="mt-1.5 w-full rounded-xl border border-sand bg-sand-soft/40 px-4 py-3 text-sm text-forest placeholder:text-muted/60 focus:border-forest focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              {stepError && (
                <p
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700"
                >
                  {stepError}
                </p>
              )}

              <div className="flex flex-col-reverse gap-3 border-t border-sand pt-6 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                <button
                  type="button"
                  onClick={goBack}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-sand px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition hover:border-forest sm:w-auto"
                >
                  <ArrowLeft className="h-4 w-4" />
                  {t.back}
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-gold shadow-lg shadow-forest/20 transition hover:bg-forest-deep disabled:opacity-60 sm:w-auto"
                >
                  <Send className="h-4 w-4" />
                  {submitting ? t.submitLoading : t.submitIdle}
                </button>
              </div>
            </form>
          )}

          {/* Navigation Controls for Steps 1–3 */}
          {step < 4 && (
            <>
              {stepError && (
                <p
                  role="alert"
                  className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700"
                >
                  {stepError}
                </p>
              )}
              <div className="mt-8 flex items-center justify-between border-t border-sand pt-6">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={goBack}
                    className="inline-flex items-center gap-2 rounded-full border border-sand px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition hover:border-forest"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    {t.back}
                  </button>
                ) : (
                  <span />
                )}
                <button
                  type="button"
                  onClick={goNext}
                  className="inline-flex items-center gap-2 rounded-full bg-forest px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-gold shadow-md shadow-forest/15 transition hover:bg-forest-deep"
                >
                  {t.next}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
