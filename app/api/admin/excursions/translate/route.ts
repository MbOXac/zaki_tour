import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/adminAuth";
import { isValidLocale, locales, type Locale } from "@/lib/i18n/config";
import type {
  AdminExcursionLocaleFields,
  AdminItineraryStep,
} from "@/components/admin/AdminTypes";

const TIMEOUT_MS = 6500;

function toGoogleLang(locale: Locale): string {
  return locale === "zh" ? "zh-CN" : locale;
}

function toMyMemoryLang(locale: Locale): string {
  return locale === "zh" ? "zh-CN" : locale;
}

async function fetchWithTimeout(url: string): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    return await fetch(url, {
      signal: controller.signal,
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; ZakiToursAdmin/1.0)",
      },
      cache: "no-store",
    });
  } finally {
    clearTimeout(timer);
  }
}

async function translateViaGoogleGtx(
  text: string,
  source: Locale,
  target: Locale
): Promise<string | null> {
  const url =
    `https://translate.googleapis.com/translate_a/single?client=gtx` +
    `&sl=${encodeURIComponent(toGoogleLang(source))}` +
    `&tl=${encodeURIComponent(toGoogleLang(target))}` +
    `&dt=t&q=${encodeURIComponent(text)}`;

  const res = await fetchWithTimeout(url);
  if (!res.ok) return null;
  const data = (await res.json()) as unknown;
  if (!Array.isArray(data) || !Array.isArray(data[0])) return null;

  const segments = data[0] as unknown[];
  const combined = segments
    .map((seg) => (Array.isArray(seg) && typeof seg[0] === "string" ? seg[0] : ""))
    .join("")
    .trim();

  return combined.length > 0 ? combined : null;
}

async function translateViaMyMemory(
  text: string,
  source: Locale,
  target: Locale
): Promise<string | null> {
  if (text.length > 480) return null;
  const langpair = `${toMyMemoryLang(source)}|${toMyMemoryLang(target)}`;
  const url =
    `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}` +
    `&langpair=${encodeURIComponent(langpair)}`;

  const res = await fetchWithTimeout(url);
  if (!res.ok) return null;
  const data = (await res.json()) as {
    responseStatus?: number;
    responseData?: { translatedText?: string };
  };
  if (data.responseStatus !== 200) return null;
  const out = data.responseData?.translatedText?.trim();
  if (!out || /MYMEMORY WARNING/i.test(out)) return null;
  return out;
}

/**
 * Keyless safe single-string translator:
 * 1) Tries Google public gtx endpoint (preserves proper nouns & Amazigh place names cleanly)
 * 2) Falls back to MyMemory free endpoint
 * 3) Final fallback: returns original text untouched (never blanks or throws)
 */
async function translateTextSafe(
  rawText: string,
  source: Locale,
  target: Locale
): Promise<{ text: string; translated: boolean }> {
  const text = rawText.trim();
  if (!text || source === target) {
    return { text: rawText, translated: false };
  }

  try {
    const primary = await translateViaGoogleGtx(text, source, target);
    if (primary) return { text: primary, translated: true };
  } catch {
    // Fall through to secondary provider
  }

  try {
    const secondary = await translateViaMyMemory(text, source, target);
    if (secondary) return { text: secondary, translated: true };
  } catch {
    // Fall through to safe source fallback
  }

  return { text, translated: false };
}

/**
 * Translates a list of strings in chunks (using newline separation when possible,
 * falling back to per-item translation if line count drifts) so arrays always keep exact length.
 */
async function translateListSafe(
  items: string[],
  source: Locale,
  target: Locale
): Promise<{ items: string[]; anyFallback: boolean }> {
  if (items.length === 0) return { items: [], anyFallback: false };
  const cleaned = items.map((s) => s.replace(/\r?\n/g, " ").trim()).filter(Boolean);
  if (cleaned.length === 0) return { items: [], anyFallback: false };

  // Try batching short lists in 1 request first (much faster & fewer hits)
  const joined = cleaned.join("\n");
  if (joined.length <= 1600) {
    const batched = await translateTextSafe(joined, source, target);
    if (batched.translated) {
      const split = batched.text
        .split(/\r?\n/)
        .map((s) => s.trim())
        .filter(Boolean);
      if (split.length === cleaned.length) {
        return { items: split, anyFallback: false };
      }
    }
  }

  // Per-item fallback guarantees exact 1-to-1 length
  let anyFallback = false;
  const out: string[] = [];
  for (const item of cleaned) {
    const res = await translateTextSafe(item, source, target);
    if (!res.translated) anyFallback = true;
    out.push(res.text);
  }
  return { items: out, anyFallback };
}

async function translateLocalePayload(
  fields: AdminExcursionLocaleFields,
  source: Locale,
  target: Locale
): Promise<{ content: AdminExcursionLocaleFields; hadFallback: boolean }> {
  let hadFallback = false;

  // Translate short scalar fields together
  const scalarKeys: Array<
    keyof Pick<
      AdminExcursionLocaleFields,
      | "title"
      | "duration"
      | "location"
      | "groupType"
      | "difficulty"
      | "overnightStyle"
    >
  > = [
    "title",
    "duration",
    "location",
    "groupType",
    "difficulty",
    "overnightStyle",
  ];

  const nonEmptyScalarKeys = scalarKeys.filter(
    (k) => fields[k].trim().length > 0
  );
  const scalarRes = await translateListSafe(
    nonEmptyScalarKeys.map((k) => fields[k]),
    source,
    target
  );
  if (scalarRes.anyFallback) hadFallback = true;

  const translatedScalars: Record<string, string> = {
    title: "",
    duration: "",
    location: "",
    groupType: "",
    difficulty: "",
    overnightStyle: "",
  };
  nonEmptyScalarKeys.forEach((k, idx) => {
    translatedScalars[k] = scalarRes.items[idx] ?? fields[k];
  });

  // Translate summary + list sections in parallel
  const [summaryRes, highlightsRes, includedRes, excludedRes, notesRes, gearRes] =
    await Promise.all([
      translateTextSafe(fields.summary, source, target),
      translateListSafe(fields.highlights, source, target),
      translateListSafe(fields.included, source, target),
      translateListSafe(fields.excluded, source, target),
      translateListSafe(fields.goodToKnow, source, target),
      translateListSafe(fields.gearChecklist, source, target),
    ]);

  if (
    (fields.summary.trim() && !summaryRes.translated) ||
    highlightsRes.anyFallback ||
    includedRes.anyFallback ||
    excludedRes.anyFallback ||
    notesRes.anyFallback ||
    gearRes.anyFallback
  ) {
    hadFallback = true;
  }

  // Translate itinerary steps (step label, title, detail)
  const rawSteps = fields.itinerary || [];
  let translatedItinerary: AdminItineraryStep[] = [];
  if (rawSteps.length > 0) {
    const [stepsRes, titlesRes, detailsRes] = await Promise.all([
      translateListSafe(
        rawSteps.map((s) => s.step || ""),
        source,
        target
      ),
      translateListSafe(
        rawSteps.map((s) => s.title || ""),
        source,
        target
      ),
      // Translate each day detail individually so multi-sentence paragraphs stay intact
      Promise.all(
        rawSteps.map((s) => translateTextSafe(s.detail || "", source, target))
      ),
    ]);

    if (
      stepsRes.anyFallback ||
      titlesRes.anyFallback ||
      detailsRes.some((d, i) => rawSteps[i].detail.trim() && !d.translated)
    ) {
      hadFallback = true;
    }

    translatedItinerary = rawSteps.map((orig, idx) => ({
      step: orig.step.trim() ? stepsRes.items[idx] || orig.step : "",
      title: orig.title.trim() ? titlesRes.items[idx] || orig.title : "",
      detail: orig.detail.trim() ? detailsRes[idx]?.text || orig.detail : "",
    }));
  }

  return {
    content: {
      title: translatedScalars.title,
      duration: translatedScalars.duration,
      location: translatedScalars.location,
      groupType: translatedScalars.groupType,
      difficulty: translatedScalars.difficulty,
      overnightStyle: translatedScalars.overnightStyle,
      summary: summaryRes.text,
      highlights: highlightsRes.items,
      itinerary: translatedItinerary,
      included: includedRes.items,
      excluded: excludedRes.items,
      goodToKnow: notesRes.items,
      gearChecklist: gearRes.items,
    },
    hadFallback,
  };
}

export async function POST(request: NextRequest) {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  try {
    const body = (await request.json()) as {
      sourceLocale?: string;
      targetLocales?: string[];
      fields?: AdminExcursionLocaleFields;
    };

    const sourceLocale: Locale =
      body.sourceLocale && isValidLocale(body.sourceLocale)
        ? body.sourceLocale
        : "en";

    const requestedTargets = Array.isArray(body.targetLocales)
      ? body.targetLocales.filter((l): l is Locale => isValidLocale(l) && l !== sourceLocale)
      : locales.filter((l) => l !== sourceLocale);

    const fields = body.fields;
    if (!fields || typeof fields !== "object") {
      return NextResponse.json(
        { error: "Missing fields payload to translate." },
        { status: 400 }
      );
    }

    const sanitized: AdminExcursionLocaleFields = {
      title: String(fields.title || ""),
      duration: String(fields.duration || ""),
      location: String(fields.location || ""),
      groupType: String(fields.groupType || ""),
      difficulty: String(fields.difficulty || ""),
      overnightStyle: String(fields.overnightStyle || ""),
      summary: String(fields.summary || ""),
      highlights: Array.isArray(fields.highlights)
        ? fields.highlights.map(String)
        : [],
      itinerary: Array.isArray(fields.itinerary)
        ? fields.itinerary.map((step) => ({
            step: String(step?.step || ""),
            title: String(step?.title || ""),
            detail: String(step?.detail || ""),
          }))
        : [],
      included: Array.isArray(fields.included)
        ? fields.included.map(String)
        : [],
      excluded: Array.isArray(fields.excluded)
        ? fields.excluded.map(String)
        : [],
      goodToKnow: Array.isArray(fields.goodToKnow)
        ? fields.goodToKnow.map(String)
        : [],
      gearChecklist: Array.isArray(fields.gearChecklist)
        ? fields.gearChecklist.map(String)
        : [],
    };

    const entries = await Promise.all(
      requestedTargets.map(async (target) => {
        const res = await translateLocalePayload(sanitized, sourceLocale, target);
        return { target, ...res };
      })
    );

    const translations: Partial<Record<Locale, AdminExcursionLocaleFields>> = {};
    const fallbackLocales: Locale[] = [];

    for (const entry of entries) {
      translations[entry.target] = entry.content;
      if (entry.hadFallback) fallbackLocales.push(entry.target);
    }

    return NextResponse.json({
      ok: true,
      sourceLocale,
      translations,
      fallbackLocales,
    });
  } catch (error) {
    console.error("[api/admin/excursions/translate] POST error:", error);
    return NextResponse.json(
      { error: "Translation request failed. Your original text was kept safely." },
      { status: 500 }
    );
  }
}
