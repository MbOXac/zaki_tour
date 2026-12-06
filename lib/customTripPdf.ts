import { PDFDocument, StandardFonts, rgb, type PDFFont } from "pdf-lib";
import { siteConfig } from "@/data/siteConfig";
import type { CustomTripSpec } from "@/lib/mailer";

export interface CustomTripPdfInput {
  reference: string;
  fullName: string;
  email?: string;
  phone?: string;
  preferredContactMethod?: "email" | "whatsapp" | "both";
  preferredDate?: string;
  message?: string;
  createdAt?: string;
  customTripSpec: CustomTripSpec;
}

/**
 * Ensures text uses characters representable in WinAnsi (Helvetica/Times in pdf-lib)
 * while preserving French, German, and Spanish accented characters and Euro/dash symbols.
 */
function toPdfSafeText(value: string): string {
  const cleaned = value
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u2014/g, "-")
    .replace(/\u2013/g, "-")
    .replace(/\u2026/g, "...")
    .replace(/\u2192/g, "->")
    .replace(/\u00A0/g, " ")
    .replace(/\r\n/g, "\n");

  // Keep ASCII printable + WinAnsi Latin-1 supplement (0xA0..0xFF) + Euro (0x20AC)
  let out = "";
  for (const ch of cleaned) {
    const code = ch.codePointAt(0) ?? 32;
    if (
      ch === "\n" ||
      (code >= 0x20 && code <= 0x7e) ||
      (code >= 0xa0 && code <= 0xff) ||
      code === 0x20ac
    ) {
      out += ch;
    } else if (code > 0xff) {
      // Skip unsupported CJK/emoji glyphs cleanly instead of throwing
      out += "";
    }
  }
  return out.replace(/\s+\n/g, "\n").trim();
}

function wrapText(
  text: string,
  font: PDFFont,
  fontSize: number,
  maxWidth: number
): string[] {
  const safe = toPdfSafeText(text);
  if (!safe) return [];
  const paragraphs = safe.split("\n");
  const lines: string[] = [];

  for (const para of paragraphs) {
    const words = para.split(/\s+/).filter(Boolean);
    if (words.length === 0) continue;
    let current = words[0];

    for (let i = 1; i < words.length; i += 1) {
      const candidate = `${current} ${words[i]}`;
      if (font.widthOfTextAtSize(candidate, fontSize) <= maxWidth) {
        current = candidate;
      } else {
        lines.push(current);
        current = words[i];
      }
    }
    lines.push(current);
  }

  return lines;
}

function formatContactLabel(method?: string): string {
  if (method === "email") return "Email (PDF sent to inbox)";
  if (method === "whatsapp") return "WhatsApp";
  return "Email & WhatsApp";
}

export async function generateCustomTripPdf(
  input: CustomTripPdfInput
): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.create();
  pdfDoc.setTitle(`Zaki Tours Custom Trip Proposal - ${input.reference}`);
  pdfDoc.setAuthor(siteConfig.name);
  pdfDoc.setSubject("Tailor-Made Morocco Custom Trip Proposal");

  const page = pdfDoc.addPage([595.28, 841.89]); // A4 portrait
  const { width, height } = page.getSize();

  const fontSans = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const fontSerif = await pdfDoc.embedFont(StandardFonts.TimesRomanBold);

  const cForest = rgb(0.09, 0.24, 0.196); // #173D32
  const cForestDeep = rgb(0.063, 0.169, 0.137); // #102B23
  const cGold = rgb(0.835, 0.706, 0.427); // #D5B46D
  const cSandSoft = rgb(0.965, 0.945, 0.906); // #F6F1E7
  const cSandBorder = rgb(0.914, 0.871, 0.784); // #E9DEC8
  const cMuted = rgb(0.333, 0.4, 0.373); // #55665F
  const cWhite = rgb(1, 1, 1);

  const margin = 44;
  const contentWidth = width - margin * 2;

  // ================= TOP MASTHEAD BANNER =================
  const headerH = 118;
  page.drawRectangle({
    x: 0,
    y: height - headerH,
    width,
    height: headerH,
    color: cForest,
  });
  page.drawRectangle({
    x: 0,
    y: height - headerH,
    width,
    height: 4,
    color: cGold,
  });

  page.drawText("ZAKI TOURS & ADVENTURES", {
    x: margin,
    y: height - 42,
    size: 10,
    font: fontBold,
    color: cGold,
  });
  page.drawText("Custom Morocco Trip Proposal", {
    x: margin,
    y: height - 72,
    size: 24,
    font: fontSerif,
    color: cWhite,
  });
  page.drawText("Ait Bougmez · High Atlas · Sahara Desert", {
    x: margin,
    y: height - 94,
    size: 9.5,
    font: fontSans,
    color: rgb(0.91, 0.87, 0.78),
  });

  // Reference Badge (Top Right)
  const refBadgeW = 152;
  const refBadgeH = 44;
  page.drawRectangle({
    x: width - margin - refBadgeW,
    y: height - 80,
    width: refBadgeW,
    height: refBadgeH,
    color: cForestDeep,
    borderColor: cGold,
    borderWidth: 1,
  });
  page.drawText("PROPOSAL REFERENCE", {
    x: width - margin - refBadgeW + 12,
    y: height - 51,
    size: 7.5,
    font: fontBold,
    color: cGold,
  });
  page.drawText(toPdfSafeText(input.reference), {
    x: width - margin - refBadgeW + 12,
    y: height - 69,
    size: 13,
    font: fontBold,
    color: cWhite,
  });

  let cursorY = height - headerH - 26;

  // ================= TRAVELER SUMMARY CARD =================
  const travelerBoxH = 82;
  page.drawRectangle({
    x: margin,
    y: cursorY - travelerBoxH,
    width: contentWidth,
    height: travelerBoxH,
    color: cSandSoft,
    borderColor: cSandBorder,
    borderWidth: 1,
  });

  const colMid = margin + contentWidth / 2 + 6;
  page.drawText("TRAVELER DETAILS", {
    x: margin + 14,
    y: cursorY - 18,
    size: 8.5,
    font: fontBold,
    color: cGold,
  });

  const createdDateStr = (input.createdAt
    ? new Date(input.createdAt)
    : new Date()
  ).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
  page.drawText(`Prepared: ${createdDateStr}`, {
    x: width - margin - 125,
    y: cursorY - 18,
    size: 8.5,
    font: fontSans,
    color: cMuted,
  });

  const drawField = (
    x: number,
    y: number,
    label: string,
    val: string,
    maxW: number
  ) => {
    page.drawText(label, {
      x,
      y,
      size: 7.5,
      font: fontBold,
      color: cMuted,
    });
    const safeVal = toPdfSafeText(val || "Not provided");
    const clipped =
      wrapText(safeVal, fontBold, 9.5, maxW)[0] || safeVal.slice(0, 40);
    page.drawText(clipped, {
      x,
      y: y - 12,
      size: 9.5,
      font: fontBold,
      color: cForest,
    });
  };

  drawField(margin + 14, cursorY - 36, "NAME", input.fullName || "Traveler", 220);
  drawField(
    colMid,
    cursorY - 36,
    "PREFERRED CONTACT",
    formatContactLabel(input.preferredContactMethod),
    220
  );
  drawField(
    margin + 14,
    cursorY - 62,
    "EMAIL",
    input.email || "Not provided",
    220
  );
  drawField(
    colMid,
    cursorY - 62,
    "WHATSAPP / PHONE",
    input.phone || "Not provided",
    220
  );

  cursorY -= travelerBoxH + 24;

  // ================= CUSTOM TRIP SPECIFICATION SECTION =================
  page.drawText("TAILOR-MADE TRIP SPECIFICATION", {
    x: margin,
    y: cursorY,
    size: 11,
    font: fontBold,
    color: cForest,
  });
  page.drawRectangle({
    x: margin,
    y: cursorY - 6,
    width: 64,
    height: 2,
    color: cGold,
  });

  cursorY -= 24;

  const spec = input.customTripSpec;
  const groupSummary = `${spec.adults} adult${spec.adults === 1 ? "" : "s"}${
    spec.children > 0
      ? `, ${spec.children} child${spec.children === 1 ? "" : "ren"}`
      : ""
  }`;
  const timingSummary = [
    spec.travelMonth || input.preferredDate || "Flexible",
    spec.dateFlexibility ? `(${spec.dateFlexibility})` : "",
  ]
    .filter(Boolean)
    .join(" ");

  const rows: { label: string; value: string }[] = [
    { label: "Start / End Hub", value: spec.startEndHub || "Marrakech" },
    {
      label: "Destinations / Zones",
      value: spec.regions.join("  ·  ") || "High Atlas & Sahara",
    },
    {
      label: "Trip Duration",
      value: `${spec.durationDays} Days${
        spec.durationAdvisory ? `  (${spec.durationAdvisory})` : ""
      }`,
    },
    { label: "Timing & Flexibility", value: timingSummary },
    { label: "Pace & Activity Level", value: spec.pace || "Custom" },
    { label: "Accommodation Style", value: spec.accommodation || "Mixed" },
    { label: "Group Size", value: groupSummary },
  ];

  if (spec.dietaryNotes) {
    rows.push({ label: "Dietary Requirements", value: spec.dietaryNotes });
  }
  const extraNotes = spec.specialNotes || input.message || "";
  if (extraNotes.trim()) {
    rows.push({ label: "Special Wishes / Notes", value: extraNotes.trim() });
  }

  const labelColW = 148;
  const valueColW = contentWidth - labelColW - 18;

  for (const row of rows) {
    const valLines = wrapText(row.value || "-", fontSans, 10, valueColW);
    const displayLines = valLines.length > 0 ? valLines.slice(0, 4) : ["-"];
    const rowH = Math.max(24, displayLines.length * 14 + 10);

    // Subtle divider
    page.drawLine({
      start: { x: margin, y: cursorY - rowH + 4 },
      end: { x: width - margin, y: cursorY - rowH + 4 },
      thickness: 0.6,
      color: cSandBorder,
    });

    page.drawText(toPdfSafeText(row.label), {
      x: margin + 4,
      y: cursorY - 12,
      size: 9,
      font: fontBold,
      color: cMuted,
    });

    displayLines.forEach((line, idx) => {
      page.drawText(line, {
        x: margin + labelColW + 8,
        y: cursorY - 12 - idx * 14,
        size: 10,
        font: idx === 0 ? fontBold : fontSans,
        color: cForest,
      });
    });

    cursorY -= rowH + 2;
    if (cursorY < 185) break;
  }

  cursorY -= 12;

  // ================= PRELIMINARY ESTIMATE CALLOUT =================
  const estBoxH = 84;
  const estY = Math.max(92, cursorY - estBoxH);

  page.drawRectangle({
    x: margin,
    y: estY,
    width: contentWidth,
    height: estBoxH,
    color: cForest,
    borderColor: cGold,
    borderWidth: 1.2,
  });

  page.drawText("PRELIMINARY TOTAL ESTIMATE (EUR)", {
    x: margin + 18,
    y: estY + estBoxH - 22,
    size: 8.5,
    font: fontBold,
    color: cGold,
  });

  const minRounded = Math.round(spec.estimatedMinEur || 0).toLocaleString("en-US");
  const maxRounded = Math.round(spec.estimatedMaxEur || 0).toLocaleString("en-US");
  page.drawText(`EUR ${minRounded} - EUR ${maxRounded}`, {
    x: margin + 18,
    y: estY + estBoxH - 48,
    size: 20,
    font: fontSerif,
    color: cWhite,
  });

  const disclaimerLines = wrapText(
    "Preliminary indicative range based on duration, group size, pace, and stays. Your final bespoke itinerary and exact quote will be confirmed personally by Zaki Tours.",
    fontSans,
    8.5,
    contentWidth - 36
  );
  disclaimerLines.slice(0, 2).forEach((line, idx) => {
    page.drawText(line, {
      x: margin + 18,
      y: estY + 22 - idx * 11,
      size: 8.5,
      font: fontSans,
      color: rgb(0.91, 0.87, 0.78),
    });
  });

  // ================= BOTTOM FOOTER =================
  page.drawLine({
    start: { x: margin, y: 66 },
    end: { x: width - margin, y: 66 },
    thickness: 0.8,
    color: cGold,
  });

  page.drawText(
    `${siteConfig.name}  ·  Direct Local Agency in Ait Bougmez & Marrakech, Morocco`,
    {
      x: margin,
      y: 50,
      size: 8.5,
      font: fontBold,
      color: cForest,
    }
  );
  page.drawText(
    `WhatsApp / Phone: ${siteConfig.phoneDisplay}   |   Email: ${siteConfig.email}`,
    {
      x: margin,
      y: 36,
      size: 8.5,
      font: fontSans,
      color: cMuted,
    }
  );

  return pdfDoc.save();
}
