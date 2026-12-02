"use client";

import { useMemo, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BedDouble,
  Calendar,
  Check,
  CheckCircle2,
  Compass,
  MapPin,
  MessageCircle,
  Minus,
  Mountain,
  Plus,
  Send,
  Sparkles,
  Users,
} from "lucide-react";
import { getWhatsAppUrl } from "@/data/siteConfig";
import type { Dictionary } from "@/lib/i18n";
import PriceDisplay from "@/components/PriceDisplay";

interface CustomTripBuilderProps {
  dict: Dictionary;
}

interface EstimateResult {
  minEur: number;
  maxEur: number;
}

function calculateEstimate(
  durationDays: number,
  adults: number,
  children: number,
  paceId: string,
  accommodationId: string,
  regionCount: number
): EstimateResult {
  const stayBasePerDay: Record<string, number> = {
    "amazigh-gites": 88,
    "desert-camps": 115,
    "mixed-comfort": 135,
    "boutique-riads": 180,
  };

  const paceMultiplier: Record<string, number> = {
    relaxed: 1.0,
    moderate: 1.08,
    challenging: 1.18, // mules, mountain cook, high-altitude crew
  };

  const basePerPersonDay = stayBasePerDay[accommodationId] ?? 135;
  const paceFactor = paceMultiplier[paceId] ?? 1.08;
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

  // Multi-region road logistics factor
  const routeFactor = 1 + Math.max(0, regionCount - 1) * 0.04;

  const midTotal =
    durationDays *
    effectiveGuests *
    basePerPersonDay *
    paceFactor *
    groupFactor *
    routeFactor;

  const minEur = Math.max(180, Math.round((midTotal * 0.9) / 10) * 10);
  const maxEur = Math.max(minEur + 80, Math.round((midTotal * 1.12) / 10) * 10);

  return { minEur, maxEur };
}

export default function CustomTripBuilder({ dict }: CustomTripBuilderProps) {
  const t = dict.customTrip;

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedRegionIds, setSelectedRegionIds] = useState<string[]>([
    "ait-bougmez",
    "merzouga-sahara",
  ]);
  const [durationDays, setDurationDays] = useState<number>(6);
  const [travelMonth, setTravelMonth] = useState<string>("");
  const [paceId, setPaceId] = useState<string>("moderate");
  const [accommodationId, setAccommodationId] =
    useState<string>("mixed-comfort");
  const [adults, setAdults] = useState<number>(2);
  const [children, setChildren] = useState<number>(0);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [website, setWebsite] = useState("");

  const [stepError, setStepError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState<{
    reference: string;
    whatsappUrl: string;
  } | null>(null);

  const estimate = useMemo(
    () =>
      calculateEstimate(
        durationDays,
        adults,
        children,
        paceId,
        accommodationId,
        selectedRegionIds.length
      ),
    [
      durationDays,
      adults,
      children,
      paceId,
      accommodationId,
      selectedRegionIds.length,
    ]
  );

  const toggleRegion = (id: string) => {
    setStepError(null);
    setSelectedRegionIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectedRegionLabels = useMemo(
    () =>
      t.regions
        .filter((r) => selectedRegionIds.includes(r.id))
        .map((r) => r.label),
    [t.regions, selectedRegionIds]
  );

  const selectedPaceLabel =
    t.paces.find((p) => p.id === paceId)?.label || paceId;
  const selectedStayLabel =
    t.accommodations.find((a) => a.id === accommodationId)?.label ||
    accommodationId;

  const goNext = () => {
    setStepError(null);
    if (step === 1 && selectedRegionIds.length === 0) {
      setStepError(t.selectRegionError);
      return;
    }
    setStep((prev) => (prev < 4 ? ((prev + 1) as 1 | 2 | 3 | 4) : prev));
  };

  const goBack = () => {
    setStepError(null);
    setStep((prev) => (prev > 1 ? ((prev - 1) as 1 | 2 | 3 | 4) : prev));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStepError(null);
    setSubmitting(true);

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          category: "Multi-Day Tours & Private Trips",
          excursionTitle: `Custom Trip (${durationDays} ${t.daysUnit}): ${selectedRegionLabels.join(" + ")}`,
          preferredDate: travelMonth || "Flexible",
          travelers: adults + children,
          message: notes,
          website,
          customTripSpec: {
            regions: selectedRegionLabels,
            durationDays,
            travelMonth: travelMonth || "Flexible",
            pace: selectedPaceLabel,
            accommodation: selectedStayLabel,
            adults,
            children,
            estimatedMinEur: estimate.minEur,
            estimatedMaxEur: estimate.maxEur,
          },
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

      setSuccess({
        reference: data.reference || "ZAKI-CUSTOM",
        whatsappUrl: data.whatsappUrl || getWhatsAppUrl(),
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
      <div className="mx-auto max-w-3xl rounded-3xl border border-sand bg-white p-6 text-center shadow-2xl shadow-forest/10 sm:p-14">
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

        <div className="mx-auto mt-6 max-w-md rounded-2xl border border-sand bg-sand-soft/70 p-4 text-left text-xs text-forest">
          <p className="font-semibold text-gold-dark uppercase tracking-wider">
            {durationDays} {t.daysUnit} · {adults + children} {dict.bookingPortal.travelersLabel}
          </p>
          <p className="mt-1 font-medium">{selectedRegionLabels.join(" · ")}</p>
          <p className="mt-1 text-muted">
            {selectedPaceLabel} · {selectedStayLabel}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={success.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-gold transition hover:bg-forest-deep"
          >
            <MessageCircle className="h-4 w-4" />
            {dict.inquiry.continueWhatsApp}
          </a>
          <button
            type="button"
            onClick={() => {
              setSuccess(null);
              setStep(1);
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
          const isDone = step > s.num;
          return (
            <button
              key={s.num}
              type="button"
              onClick={() => {
                if (s.num < step || selectedRegionIds.length > 0) {
                  setStep(s.num);
                }
              }}
              className={`flex items-center gap-2 rounded-2xl border px-3 py-2.5 text-left transition sm:gap-2.5 sm:px-4 sm:py-3 ${
                isCurrent
                  ? "border-forest bg-forest text-white shadow-lg shadow-forest/15"
                  : isDone
                    ? "border-gold/60 bg-sand-soft text-forest"
                    : "border-sand bg-white text-muted hover:border-gold/50"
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
              <strong className="text-white">
                {durationDays} {t.daysUnit}
              </strong>{" "}
              · {selectedRegionIds.length} {t.steps.regions.split(" ")[0]} ·{" "}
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
          {/* STEP 1: REGIONS & DURATION */}
          {step === 1 && (
            <div className="space-y-8">
              <div>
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
                </div>

                <div>
                  <label
                    htmlFor="travel-month"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-forest"
                  >
                    <Calendar className="h-3.5 w-3.5 text-gold-dark" />
                    {t.travelMonthLabel}
                  </label>
                  <input
                    id="travel-month"
                    type="text"
                    value={travelMonth}
                    onChange={(e) => setTravelMonth(e.target.value)}
                    placeholder={t.travelMonthPlaceholder}
                    className="mt-2 w-full rounded-xl border border-sand bg-sand-soft/40 px-4 py-3 text-sm text-forest placeholder:text-muted/60 focus:border-forest focus:bg-white focus:outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: PACE & ALTITUDE */}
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

          {/* STEP 4: GROUP SIZE & CONTACT */}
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
                  <p className="mt-1.5 text-[11px] leading-snug text-sand/75">
                    {t.estimateNote}
                  </p>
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
                    {t.emailLabel}
                  </label>
                  <input
                    id="ct-email"
                    type="email"
                    required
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
                    {t.whatsappLabel}
                  </label>
                  <input
                    id="ct-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={dict.inquiry.phonePlaceholder}
                    className="mt-1.5 w-full rounded-xl border border-sand bg-sand-soft/40 px-4 py-3 text-sm text-forest placeholder:text-muted/60 focus:border-forest focus:bg-white focus:outline-none"
                  />
                </div>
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
