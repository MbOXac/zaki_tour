"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Languages,
  Loader2,
  Plus,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { locales, localeMeta, type Locale } from "@/lib/i18n/config";
import {
  VALID_DIFFICULTY_LEVELS,
  VALID_SEASONS,
  type DifficultyLevel,
  type SeasonKey,
} from "@/lib/readiness";
import {
  formatAdminMoney,
  fromEur,
  toEur,
  type AdminCurrency,
} from "@/components/admin/adminCurrency";
import { calculatePerPersonEur } from "@/components/TripStickyBookingCard";
import type {
  AdminExcursion,
  AdminExcursionLocaleFields,
  AdminExcursionLocalizedMap,
  AdminItineraryStep,
} from "@/components/admin/AdminTypes";
import ImageUploader from "@/components/admin/ImageUploader";

export interface CategoryOption {
  slug: string;
  label: string;
}

export interface ExcursionEditorPayload {
  category: string;
  categoryLabel: string;
  difficultyLevel: DifficultyLevel;
  maxAltitudeMeters?: number;
  bestSeasons: SeasonKey[];
  priceDisplay: number;
  groupDiscountStepDisplay: number;
  soloSupplementDisplay?: number;
  image: string;
  galleryImages: string[];
  featured: boolean;
  localized: AdminExcursionLocalizedMap;
}

interface ExcursionEditorFormProps {
  initialExcursion: AdminExcursion | null;
  adminCurrency: AdminCurrency;
  rates: Record<AdminCurrency, number>;
  currencyUnit: string;
  categoryOptions: CategoryOption[];
  demoMode: boolean;
  getAuthToken: () => Promise<string | null>;
  onCancel: () => void;
  onSubmit: (payload: ExcursionEditorPayload) => Promise<void>;
}

interface LocaleDraftText {
  title: string;
  duration: string;
  location: string;
  groupType: string;
  difficulty: string;
  overnightStyle: string;
  summary: string;
  highlightsText: string;
  itinerary: AdminItineraryStep[];
  includedText: string;
  excludedText: string;
  goodToKnowText: string;
  gearChecklistText: string;
}

const DEFAULT_DIFFICULTY_LABELS: Record<DifficultyLevel, Record<Locale, string>> = {
  easy: {
    en: "Easy",
    fr: "Facile",
    de: "Leicht",
    es: "Fácil",
    zh: "轻松",
  },
  moderate: {
    en: "Moderate",
    fr: "Modéré",
    de: "Mittel",
    es: "Moderado",
    zh: "中等",
  },
  challenging: {
    en: "Challenging",
    fr: "Soutenu",
    de: "Anspruchsvoll",
    es: "Exigente",
    zh: "具挑战性",
  },
  expert: {
    en: "Expert",
    fr: "Expert",
    de: "Experte",
    es: "Experto",
    zh: "专业级",
  },
};

function toLines(text: string): string[] {
  return text
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
}

function toLocaleFields(draft: LocaleDraftText): AdminExcursionLocaleFields {
  return {
    title: draft.title.trim(),
    duration: draft.duration.trim(),
    location: draft.location.trim(),
    groupType: draft.groupType.trim(),
    difficulty: draft.difficulty.trim(),
    overnightStyle: draft.overnightStyle.trim(),
    summary: draft.summary.trim(),
    highlights: toLines(draft.highlightsText),
    itinerary: draft.itinerary
      .map((s) => ({
        step: s.step.trim(),
        title: s.title.trim(),
        detail: s.detail.trim(),
      }))
      .filter((s) => s.step || s.title || s.detail),
    included: toLines(draft.includedText),
    excluded: toLines(draft.excludedText),
    goodToKnow: toLines(draft.goodToKnowText),
    gearChecklist: toLines(draft.gearChecklistText),
  };
}

function fromLocaleFields(fields: AdminExcursionLocaleFields): LocaleDraftText {
  return {
    title: fields.title || "",
    duration: fields.duration || "",
    location: fields.location || "",
    groupType: fields.groupType || "",
    difficulty: fields.difficulty || "",
    overnightStyle: fields.overnightStyle || "",
    summary: fields.summary || "",
    highlightsText: (fields.highlights || []).join("\n"),
    itinerary:
      fields.itinerary && fields.itinerary.length > 0
        ? fields.itinerary.map((s) => ({
            step: s.step || "",
            title: s.title || "",
            detail: s.detail || "",
          }))
        : [],
    includedText: (fields.included || []).join("\n"),
    excludedText: (fields.excluded || []).join("\n"),
    goodToKnowText: (fields.goodToKnow || []).join("\n"),
    gearChecklistText: (fields.gearChecklist || []).join("\n"),
  };
}

function buildInitialLocaleDrafts(
  exc: AdminExcursion | null
): Record<Locale, LocaleDraftText> {
  const result = {} as Record<Locale, LocaleDraftText>;
  for (const loc of locales) {
    if (exc?.localized?.[loc]) {
      result[loc] = fromLocaleFields(exc.localized[loc]);
    } else if (exc) {
      result[loc] = fromLocaleFields({
        title: exc.title || "",
        duration: exc.duration || "1 Full Day",
        location: exc.location || "High Atlas, Morocco",
        groupType: exc.groupType || "Private",
        difficulty: exc.difficulty || "Moderate",
        overnightStyle: exc.overnightStyle || "",
        summary: exc.summary || "",
        highlights: exc.highlights || [],
        itinerary: exc.itinerary || [],
        included: exc.included || [],
        excluded: exc.excluded || [],
        goodToKnow: exc.goodToKnow || [],
        gearChecklist: exc.gearChecklist || [],
      });
    } else {
      result[loc] = {
        title: "",
        duration: loc === "en" ? "1 Full Day" : "",
        location: loc === "en" ? "High Atlas, Morocco" : "",
        groupType: loc === "en" ? "Private" : "",
        difficulty: DEFAULT_DIFFICULTY_LABELS.moderate[loc],
        overnightStyle: "",
        summary: "",
        highlightsText: "",
        itinerary:
          loc === "en"
            ? [{ step: "Day 1", title: "", detail: "" }]
            : [],
        includedText: "",
        excludedText: "",
        goodToKnowText: "",
        gearChecklistText: "",
      };
    }
  }
  return result;
}

export default function ExcursionEditorForm({
  initialExcursion,
  adminCurrency,
  rates,
  currencyUnit,
  categoryOptions,
  demoMode,
  getAuthToken,
  onCancel,
  onSubmit,
}: ExcursionEditorFormProps) {
  const [activeLang, setActiveLang] = useState<Locale>("en");
  const [category, setCategory] = useState(
    initialExcursion?.category || categoryOptions[0].slug
  );
  const [priceDisplay, setPriceDisplay] = useState(() =>
    String(fromEur(initialExcursion?.priceEur ?? 75, adminCurrency, rates))
  );
  const [discountStepDisplay, setDiscountStepDisplay] = useState(() =>
    String(
      fromEur(
        initialExcursion?.groupDiscountStepEur ?? 15,
        adminCurrency,
        rates
      )
    )
  );
  const [soloExtraDisplay, setSoloExtraDisplay] = useState(() =>
    initialExcursion?.soloSupplementEur !== undefined
      ? String(
          fromEur(initialExcursion.soloSupplementEur, adminCurrency, rates)
        )
      : ""
  );
  const prevCurrencyRef = useRef<AdminCurrency>(adminCurrency);

  useEffect(() => {
    const prevCurrency = prevCurrencyRef.current;
    if (prevCurrency === adminCurrency) return;
    prevCurrencyRef.current = adminCurrency;
    const convertInput = (raw: string) => {
      const num = Number(raw);
      if (!raw.trim() || !Number.isFinite(num)) return raw;
      const eurVal = toEur(num, prevCurrency, rates);
      return String(fromEur(eurVal, adminCurrency, rates));
    };
    setPriceDisplay(convertInput);
    setDiscountStepDisplay(convertInput);
    setSoloExtraDisplay(convertInput);
  }, [adminCurrency, rates]);
  const [difficultyLevel, setDifficultyLevel] = useState<DifficultyLevel>(
    initialExcursion?.difficultyLevel || "moderate"
  );
  const [maxAltitudeMeters, setMaxAltitudeMeters] = useState(
    initialExcursion?.maxAltitudeMeters
      ? String(initialExcursion.maxAltitudeMeters)
      : ""
  );
  const [bestSeasons, setBestSeasons] = useState<SeasonKey[]>(
    initialExcursion?.bestSeasons && initialExcursion.bestSeasons.length > 0
      ? initialExcursion.bestSeasons
      : ["spring", "summer", "autumn"]
  );
  const [image, setImage] = useState(
    initialExcursion?.image ||
      "/images/gallery/mgoun-tarkeddit-base-camp-snow-peaks.jpg"
  );
  const [galleryImages, setGalleryImages] = useState<string[]>(
    Array.isArray(initialExcursion?.galleryImages)
      ? initialExcursion.galleryImages
      : []
  );
  const [featured, setFeatured] = useState(
    initialExcursion ? Boolean(initialExcursion.featured) : true
  );
  const [localeDrafts, setLocaleDrafts] = useState<
    Record<Locale, LocaleDraftText>
  >(() => buildInitialLocaleDrafts(initialExcursion));

  const [translating, setTranslating] = useState(false);
  const [translateStatus, setTranslateStatus] = useState("");
  const [saving, setSaving] = useState(false);

  const activeDraft = localeDrafts[activeLang];

  function updateActiveField<K extends keyof LocaleDraftText>(
    field: K,
    value: LocaleDraftText[K]
  ) {
    setLocaleDrafts((prev) => ({
      ...prev,
      [activeLang]: {
        ...prev[activeLang],
        [field]: value,
      },
    }));
  }

  function handleDifficultyChange(lvl: DifficultyLevel) {
    setDifficultyLevel(lvl);
    setLocaleDrafts((prev) => {
      const next = { ...prev };
      for (const loc of locales) {
        next[loc] = {
          ...next[loc],
          difficulty: DEFAULT_DIFFICULTY_LABELS[lvl][loc],
        };
      }
      return next;
    });
  }

  function toggleSeason(season: SeasonKey) {
    setBestSeasons((prev) => {
      const exists = prev.includes(season);
      const next = exists ? prev.filter((s) => s !== season) : [...prev, season];
      return next.length > 0 ? next : [season];
    });
  }

  function addItineraryStep() {
    const nextNum = activeDraft.itinerary.length + 1;
    const stepPrefix: Record<Locale, string> = {
      en: `Day ${nextNum}`,
      fr: `Jour ${nextNum}`,
      de: `Tag ${nextNum}`,
      es: `Día ${nextNum}`,
      zh: `第 ${nextNum} 天`,
    };
    updateActiveField("itinerary", [
      ...activeDraft.itinerary,
      { step: stepPrefix[activeLang], title: "", detail: "" },
    ]);
  }

  function updateItineraryStep(
    index: number,
    key: keyof AdminItineraryStep,
    val: string
  ) {
    const next = activeDraft.itinerary.map((item, i) =>
      i === index ? { ...item, [key]: val } : item
    );
    updateActiveField("itinerary", next);
  }

  function removeItineraryStep(index: number) {
    updateActiveField(
      "itinerary",
      activeDraft.itinerary.filter((_, i) => i !== index)
    );
  }

  function moveItineraryStep(index: number, direction: -1 | 1) {
    const target = index + direction;
    if (target < 0 || target >= activeDraft.itinerary.length) return;
    const copy = [...activeDraft.itinerary];
    const [moved] = copy.splice(index, 1);
    copy.splice(target, 0, moved);
    updateActiveField("itinerary", copy);
  }

  async function handleAutoTranslate() {
    const sourceFields = toLocaleFields(localeDrafts[activeLang]);
    if (!sourceFields.title && !sourceFields.summary) {
      setTranslateStatus("Write at least a title or summary before translating.");
      return;
    }

    if (demoMode) {
      setTranslateStatus(
        "Demo mode: auto-translate runs live when signed in with Admin Firebase auth."
      );
      return;
    }

    setTranslating(true);
    setTranslateStatus("");

    try {
      const token = await getAuthToken();
      const targetLocales = locales.filter((l) => l !== activeLang);
      const res = await fetch("/api/admin/excursions/translate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          sourceLocale: activeLang,
          targetLocales,
          fields: sourceFields,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        translations?: Partial<Record<Locale, AdminExcursionLocaleFields>>;
        fallbackLocales?: Locale[];
      };

      if (!res.ok || !data.translations) {
        setTranslateStatus(
          data.error ||
            "Could not reach translation service right now. Your text is safe."
        );
        return;
      }

      setLocaleDrafts((prev) => {
        const next = { ...prev };
        for (const loc of targetLocales) {
          const translated = data.translations?.[loc];
          if (translated) {
            next[loc] = fromLocaleFields(translated);
          }
        }
        return next;
      });

      const fallbackNote =
        data.fallbackLocales && data.fallbackLocales.length > 0
          ? ` (Some items kept original wording in ${data.fallbackLocales
              .map((l) => l.toUpperCase())
              .join(", ")} — please review.)`
          : "";
      setTranslateStatus(
        `Translated from ${activeLang.toUpperCase()} into ${targetLocales
          .map((l) => l.toUpperCase())
          .join(", ")}. Review any language tab, then click Save.${fallbackNote}`
      );
    } catch {
      setTranslateStatus(
        "Network error while translating. Your original text was not changed."
      );
    } finally {
      setTranslating(false);
    }
  }

  async function handleFormSubmit(e: FormEvent) {
    e.preventDefault();
    const enTitle =
      localeDrafts.en.title.trim() || localeDrafts[activeLang].title.trim();
    if (!enTitle) {
      setActiveLang("en");
      return;
    }

    const catObj =
      categoryOptions.find((c) => c.slug === category) || categoryOptions[0];
    const parsedAlt = Number(maxAltitudeMeters);

    const localized = {} as AdminExcursionLocalizedMap;
    for (const loc of locales) {
      localized[loc] = toLocaleFields(localeDrafts[loc]);
    }
    if (!localized.en.title) {
      localized.en = { ...localized[activeLang] };
    }

    setSaving(true);
    try {
      await onSubmit({
        category,
        categoryLabel: catObj.label,
        difficultyLevel,
        maxAltitudeMeters:
          Number.isFinite(parsedAlt) && parsedAlt > 0
            ? Math.round(parsedAlt)
            : undefined,
        bestSeasons,
        priceDisplay: Number(priceDisplay) || 0,
        groupDiscountStepDisplay: Math.max(0, Number(discountStepDisplay) || 0),
        soloSupplementDisplay:
          soloExtraDisplay.trim() !== ""
            ? Math.max(0, Number(soloExtraDisplay) || 0)
            : undefined,
        image,
        galleryImages,
        featured,
        localized,
      });
    } finally {
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={handleFormSubmit}
      className="space-y-6 rounded-2xl border border-gold/40 bg-white p-5 shadow-md sm:p-6"
    >
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-sand pb-4">
        <div>
          <h2 className="font-serif text-2xl font-medium text-forest">
            {initialExcursion
              ? `Edit Excursion: ${initialExcursion.title}`
              : "New Excursion or Private Tour"}
          </h2>
          <p className="mt-1 text-xs text-muted">
            Edit full itinerary days, included/excluded items, trip notes, photos, and all 5 languages.
          </p>
        </div>
        <button
          type="button"
          onClick={onCancel}
          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-sand text-muted transition hover:border-forest hover:text-forest"
          aria-label="Close editor"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* SECTION 1: Shared Settings */}
      <div className="space-y-4 rounded-2xl border border-sand bg-sand-soft/30 p-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
          1 · Shared Trip Settings (Applies to All Languages)
        </p>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-forest">
              Service Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-xl border border-sand bg-white px-3.5 py-2.5 text-sm text-forest"
            >
              {categoryOptions.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-forest">
              Starting Price ({currencyUnit})
            </label>
            <input
              type="number"
              min="0"
              value={priceDisplay}
              onChange={(e) => setPriceDisplay(e.target.value)}
              className="w-full rounded-xl border border-sand bg-white px-3.5 py-2.5 text-sm text-forest"
            />
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-forest">
              Difficulty Level
            </label>
            <select
              aria-label="Difficulty Level"
              value={difficultyLevel}
              onChange={(e) =>
                handleDifficultyChange(e.target.value as DifficultyLevel)
              }
              className="w-full rounded-xl border border-sand bg-white px-3.5 py-2.5 text-sm text-forest"
            >
              {VALID_DIFFICULTY_LEVELS.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl.charAt(0).toUpperCase() + lvl.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-forest">
              Max Altitude (meters)
            </label>
            <input
              type="number"
              min="0"
              max="4500"
              placeholder="e.g. 4068 (optional)"
              value={maxAltitudeMeters}
              onChange={(e) => setMaxAltitudeMeters(e.target.value)}
              className="w-full rounded-xl border border-sand bg-white px-3.5 py-2.5 text-sm text-forest"
            />
          </div>
        </div>

        {/* Option A: Group Size Discount Controls + Live 5-Tier Preview */}
        {(() => {
          const previewBaseEur = toEur(
            Number(priceDisplay) || 0,
            adminCurrency,
            rates
          );
          const previewStepEur = toEur(
            Math.max(0, Number(discountStepDisplay) || 0),
            adminCurrency,
            rates
          );
          const previewSoloEur =
            soloExtraDisplay.trim() !== ""
              ? toEur(Math.max(0, Number(soloExtraDisplay) || 0), adminCurrency, rates)
              : undefined;
          const fmt = (eur: number) =>
            formatAdminMoney(eur, adminCurrency, rates);
          const p1 = calculatePerPersonEur(
            previewBaseEur,
            1,
            previewStepEur,
            previewSoloEur
          );
          const p2 = calculatePerPersonEur(
            previewBaseEur,
            2,
            previewStepEur,
            previewSoloEur
          );
          const p34 = calculatePerPersonEur(
            previewBaseEur,
            3,
            previewStepEur,
            previewSoloEur
          );
          const p57 = calculatePerPersonEur(
            previewBaseEur,
            5,
            previewStepEur,
            previewSoloEur
          );
          const p8 = calculatePerPersonEur(
            previewBaseEur,
            8,
            previewStepEur,
            previewSoloEur
          );

          return (
            <div className="rounded-xl border border-gold/40 bg-white p-3.5 space-y-2.5">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-forest">
                    Discount per Group Tier ({currencyUnit})
                  </label>
                  <input
                    type="number"
                    min="0"
                    placeholder="Default 15€ (0 = no discount)"
                    value={discountStepDisplay}
                    onChange={(e) => setDiscountStepDisplay(e.target.value)}
                    className="w-full rounded-xl border border-sand bg-sand-soft/30 px-3 py-2 text-sm text-forest focus:border-forest focus:bg-white focus:outline-none"
                  />
                  <p className="mt-1 text-[10px] text-muted">
                    Reduces price per person by 1× (3–4 pax), 2× (5–7 pax), 3× (8+ pax). Set 0 for fixed pricing.
                  </p>
                </div>

                <div>
                  <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-forest">
                    Solo Traveler Extra ({currencyUnit} · Optional)
                  </label>
                  <input
                    type="number"
                    min="0"
                    placeholder="Blank = auto +15% (max €80), or 0"
                    value={soloExtraDisplay}
                    onChange={(e) => setSoloExtraDisplay(e.target.value)}
                    className="w-full rounded-xl border border-sand bg-sand-soft/30 px-3 py-2 text-sm text-forest focus:border-forest focus:bg-white focus:outline-none"
                  />
                  <p className="mt-1 text-[10px] text-muted">
                    Extra amount added when only 1 traveler books privately. Set 0 for same price as 2 travelers.
                  </p>
                </div>
              </div>

              {previewBaseEur > 0 && (
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-lg bg-sand-soft/60 px-3 py-2 text-[11px] font-semibold text-forest">
                  <span className="uppercase tracking-wider text-gold-dark">
                    Live Price Preview:
                  </span>
                  <span>1 pax: {fmt(p1)}</span>
                  <span className="text-sand">·</span>
                  <span>2 pax: {fmt(p2)}</span>
                  <span className="text-sand">·</span>
                  <span>3–4 pax: {fmt(p34)}</span>
                  <span className="text-sand">·</span>
                  <span>5–7 pax: {fmt(p57)}</span>
                  <span className="text-sand">·</span>
                  <span>8+ pax: {fmt(p8)}</span>
                </div>
              )}
            </div>
          );
        })()}

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-forest">
              Best Seasons
            </label>
            <div className="flex flex-wrap gap-2">
              {VALID_SEASONS.map((season) => {
                const active = bestSeasons.includes(season);
                return (
                  <button
                    key={season}
                    type="button"
                    onClick={() => toggleSeason(season)}
                    className={`rounded-full border px-3.5 py-1 text-xs font-semibold capitalize transition ${
                      active
                        ? "border-forest bg-forest text-gold"
                        : "border-sand bg-white text-forest hover:border-gold"
                    }`}
                  >
                    {season}
                  </button>
                );
              })}
            </div>
          </div>

          <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-sand bg-white px-3.5 py-2 text-xs font-semibold text-forest">
            <input
              type="checkbox"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
              className="accent-forest"
            />
            Featured Trip
          </label>
        </div>

        {/* Cover & Gallery Photos */}
        <div className="grid grid-cols-1 gap-4 pt-1 lg:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-forest">
              Cover Photo
            </label>
            <ImageUploader
              value={image}
              onChange={setImage}
              folder="zaki-tours/excursions"
              getAuthToken={getAuthToken}
              demoMode={demoMode}
            />
          </div>

          <div className="space-y-2.5 rounded-xl border border-sand bg-white p-3.5">
            <div className="flex items-center justify-between gap-2">
              <label className="text-[11px] font-semibold uppercase tracking-wider text-forest">
                Trip Gallery Photos ({galleryImages.length})
              </label>
              <span className="text-[11px] text-muted">Recommended: 6–7 photos</span>
            </div>

            {galleryImages.length > 0 && (
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                {galleryImages.map((imgUrl, idx) => (
                  <div
                    key={`${imgUrl}-${idx}`}
                    className="group relative aspect-[4/3] overflow-hidden rounded-lg border border-sand bg-forest"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={imgUrl}
                      alt={`Trip photo ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setGalleryImages((prev) => prev.filter((_, i) => i !== idx))
                      }
                      className="absolute right-1 top-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-white shadow hover:bg-red-700"
                      title="Remove photo"
                      aria-label="Remove photo"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <ImageUploader
              value=""
              onChange={(url) => {
                const clean = url.trim();
                if (!clean) return;
                setGalleryImages((prev) =>
                  prev.includes(clean) ? prev : [...prev, clean]
                );
              }}
              folder="zaki-tours/excursions"
              getAuthToken={getAuthToken}
              demoMode={demoMode}
            />
          </div>
        </div>
      </div>

      {/* LANGUAGE SWITCHER + KEYLESS AUTO-TRANSLATE BAR */}
      <div className="sticky top-2 z-20 space-y-2.5 rounded-2xl border border-gold/50 bg-forest px-4 py-3.5 text-white shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
              <Languages className="h-4 w-4" />
              Editing Language:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {locales.map((loc) => {
                const isSelected = activeLang === loc;
                const hasTitle = localeDrafts[loc].title.trim().length > 0;
                return (
                  <button
                    key={loc}
                    type="button"
                    onClick={() => setActiveLang(loc)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider transition ${
                      isSelected
                        ? "bg-gold text-forest shadow"
                        : "border border-white/25 bg-white/10 text-white hover:border-gold hover:text-gold"
                    }`}
                  >
                    <span>{localeMeta[loc].shortLabel}</span>
                    {hasTitle && (
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isSelected ? "bg-forest" : "bg-emerald-400"
                        }`}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            disabled={translating}
            onClick={handleAutoTranslate}
            className="inline-flex items-center gap-2 rounded-full bg-gold px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-forest shadow transition hover:bg-gold-light disabled:opacity-60"
          >
            {translating ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Sparkles className="h-3.5 w-3.5" />
            )}
            {translating
              ? "Translating..."
              : `Auto-Translate from ${activeLang.toUpperCase()} to Other 4`}
          </button>
        </div>

        <p className="text-[11px] text-sand/80">
          Edit in <strong>{localeMeta[activeLang].nativeName}</strong>, then optionally click Auto-Translate (no API key needed; Amazigh/Moroccan place names &amp; unknown words are kept safely as-is). Nothing goes live until you click Save.
        </p>

        {translateStatus && (
          <p className="flex items-center gap-1.5 rounded-xl bg-white/10 px-3 py-1.5 text-xs font-medium text-gold-light">
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
            <span>{translateStatus}</span>
          </p>
        )}
      </div>

      {/* SECTION 2: Core Localized Text */}
      <div className="space-y-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
          2 · Overview &amp; Highlights ({activeLang.toUpperCase()})
        </p>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-forest">
              Excursion Title ({activeLang.toUpperCase()}) *
            </label>
            <input
              required={activeLang === "en"}
              placeholder="e.g. 5-Day M'Goun & Rose Valley Trek"
              value={activeDraft.title}
              onChange={(e) => updateActiveField("title", e.target.value)}
              className="w-full rounded-xl border border-sand bg-sand-soft/40 px-3.5 py-2.5 text-sm font-medium text-forest focus:border-forest focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-forest">
              Duration
            </label>
            <input
              placeholder="e.g. 5 Days / 4 Nights"
              value={activeDraft.duration}
              onChange={(e) => updateActiveField("duration", e.target.value)}
              className="w-full rounded-xl border border-sand bg-sand-soft/40 px-3.5 py-2.5 text-sm text-forest focus:border-forest focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-forest">
              Region / Route Location
            </label>
            <input
              placeholder="e.g. Marrakech · Aït Bougmez · M'Goun Gorges"
              value={activeDraft.location}
              onChange={(e) => updateActiveField("location", e.target.value)}
              className="w-full rounded-xl border border-sand bg-sand-soft/40 px-3.5 py-2.5 text-sm text-forest focus:border-forest focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-forest">
              Group Type
            </label>
            <input
              placeholder="e.g. Private or Small Group"
              value={activeDraft.groupType}
              onChange={(e) => updateActiveField("groupType", e.target.value)}
              className="w-full rounded-xl border border-sand bg-sand-soft/40 px-3.5 py-2.5 text-sm text-forest focus:border-forest focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-forest">
              Overnight / Accommodation Style
            </label>
            <input
              placeholder="e.g. Mountain camps & local family guesthouse"
              value={activeDraft.overnightStyle}
              onChange={(e) =>
                updateActiveField("overnightStyle", e.target.value)
              }
              className="w-full rounded-xl border border-sand bg-sand-soft/40 px-3.5 py-2.5 text-sm text-forest focus:border-forest focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-forest">
            Short Editorial Description / Summary ({activeLang.toUpperCase()})
          </label>
          <textarea
            rows={3}
            placeholder="Describe the journey, landscapes, and experience..."
            value={activeDraft.summary}
            onChange={(e) => updateActiveField("summary", e.target.value)}
            className="w-full rounded-xl border border-sand bg-sand-soft/40 px-3.5 py-2.5 text-sm text-forest focus:border-forest focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-forest">
            Highlights (one per line)
          </label>
          <textarea
            rows={4}
            placeholder={"Explore Aït Bougmez Valley\nTrek through M'Goun Gorges\nShare a meal with a local Amazigh family"}
            value={activeDraft.highlightsText}
            onChange={(e) => updateActiveField("highlightsText", e.target.value)}
            className="w-full rounded-xl border border-sand bg-sand-soft/40 px-3.5 py-2.5 text-sm text-forest focus:border-forest focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {/* SECTION 3: Day-by-Day Itinerary */}
      <div className="space-y-3 rounded-2xl border border-sand bg-sand-soft/25 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
              3 · Day-by-Day Itinerary ({activeDraft.itinerary.length} steps ·{" "}
              {activeLang.toUpperCase()})
            </p>
            <p className="text-xs text-muted">
              Add, edit, reorder, or remove days and stages of the trip.
            </p>
          </div>
          <button
            type="button"
            onClick={addItineraryStep}
            className="inline-flex items-center gap-1.5 rounded-xl bg-forest px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-gold transition hover:bg-forest-deep"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Day / Step
          </button>
        </div>

        {activeDraft.itinerary.length === 0 ? (
          <div className="rounded-xl border border-dashed border-sand bg-white p-5 text-center text-xs text-muted">
            No itinerary days yet for {activeLang.toUpperCase()}. Click{" "}
            <strong>Add Day / Step</strong> above (or Auto-Translate from EN).
          </div>
        ) : (
          <div className="space-y-3">
            {activeDraft.itinerary.map((step, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-sand bg-white p-3.5 shadow-xs space-y-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-1 flex-wrap items-center gap-2">
                    <input
                      placeholder="Day 1"
                      value={step.step}
                      onChange={(e) =>
                        updateItineraryStep(idx, "step", e.target.value)
                      }
                      className="w-28 rounded-lg border border-sand bg-sand-soft/50 px-2.5 py-1.5 text-xs font-bold text-forest focus:border-forest focus:bg-white focus:outline-none"
                    />
                    <input
                      placeholder="Stage Title (e.g. Marrakech – Aït Bougmez – Aflafal)"
                      value={step.title}
                      onChange={(e) =>
                        updateItineraryStep(idx, "title", e.target.value)
                      }
                      className="min-w-[200px] flex-1 rounded-lg border border-sand bg-sand-soft/40 px-3 py-1.5 text-sm font-medium text-forest focus:border-forest focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => moveItineraryStep(idx, -1)}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-sand text-forest transition hover:border-forest disabled:opacity-35"
                      title="Move up"
                      aria-label="Move day up"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === activeDraft.itinerary.length - 1}
                      onClick={() => moveItineraryStep(idx, 1)}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-sand text-forest transition hover:border-forest disabled:opacity-35"
                      title="Move down"
                      aria-label="Move day down"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => removeItineraryStep(idx)}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-red-200 text-red-600 transition hover:bg-red-50"
                      title="Remove day"
                      aria-label="Remove day"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <textarea
                  rows={2}
                  placeholder="Describe walking hours, altitude, camps, meals, and highlights for this day..."
                  value={step.detail}
                  onChange={(e) =>
                    updateItineraryStep(idx, "detail", e.target.value)
                  }
                  className="w-full rounded-lg border border-sand bg-sand-soft/30 px-3 py-2 text-xs leading-relaxed text-forest focus:border-forest focus:bg-white focus:outline-none"
                />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* SECTION 4: Included & Excluded */}
      <div className="space-y-3">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
          4 · What&apos;s Included &amp; What&apos;s Not Included ({activeLang.toUpperCase()})
        </p>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-3.5">
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-emerald-900">
              What&apos;s Included (one item per line)
            </label>
            <textarea
              rows={6}
              placeholder={"Private transportation from Marrakech\nExperienced local mountain guide\nFull-board meals during the trek\nMule support & camping equipment"}
              value={activeDraft.includedText}
              onChange={(e) => updateActiveField("includedText", e.target.value)}
              className="w-full rounded-xl border border-emerald-200 bg-white px-3 py-2 text-xs leading-relaxed text-forest focus:border-forest focus:outline-none"
            />
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50/40 p-3.5">
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-amber-900">
              What&apos;s Not Included (one item per line)
            </label>
            <textarea
              rows={6}
              placeholder={"International flights\nTravel & mountain insurance\nPersonal drinks & expenses\nTips for guide, cook & mule team"}
              value={activeDraft.excludedText}
              onChange={(e) => updateActiveField("excludedText", e.target.value)}
              className="w-full rounded-xl border border-amber-200 bg-white px-3 py-2 text-xs leading-relaxed text-forest focus:border-forest focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* SECTION 5: Practical Notes (Good to Know) & Gear Checklist */}
      <div className="space-y-3">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
          5 · Practical Notes &amp; Gear Checklist ({activeLang.toUpperCase()})
        </p>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-forest">
              Trip Notes / Good to Know (one note per line)
            </label>
            <textarea
              rows={4}
              placeholder={"Best period: May to October\nBring warm layers for high camps\nWater purification or bottled water available"}
              value={activeDraft.goodToKnowText}
              onChange={(e) =>
                updateActiveField("goodToKnowText", e.target.value)
              }
              className="w-full rounded-xl border border-sand bg-sand-soft/40 px-3.5 py-2.5 text-xs leading-relaxed text-forest focus:border-forest focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-forest">
              Packing &amp; Gear Checklist (one item per line)
            </label>
            <textarea
              rows={4}
              placeholder={"Sturdy trekking boots\nDaypack (25–35L)\nHeadlamp & reusable water bottle\nLeave blank to use smart Atlas/Sahara defaults"}
              value={activeDraft.gearChecklistText}
              onChange={(e) =>
                updateActiveField("gearChecklistText", e.target.value)
              }
              className="w-full rounded-xl border border-sand bg-sand-soft/40 px-3.5 py-2.5 text-xs leading-relaxed text-forest focus:border-forest focus:bg-white focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Submit Bar */}
      <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-sand pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-xl border border-sand px-5 py-2.5 text-xs font-semibold text-forest transition hover:border-forest"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-xl bg-forest px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-gold shadow transition hover:bg-forest-deep disabled:opacity-60"
        >
          {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
          {initialExcursion
            ? "Save All Changes (5 Languages)"
            : "Create Excursion (5 Languages)"}
        </button>
      </div>
    </form>
  );
}
