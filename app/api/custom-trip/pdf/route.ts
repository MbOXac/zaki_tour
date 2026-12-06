import { NextRequest, NextResponse } from "next/server";
import { getAdminDb } from "@/lib/firebaseAdmin";
import { generateCustomTripPdf } from "@/lib/customTripPdf";
import type { CustomTripSpec } from "@/lib/mailer";

export async function GET(request: NextRequest) {
  const ref = String(request.nextUrl.searchParams.get("ref") || "")
    .trim()
    .toUpperCase();

  if (!/^[A-Z0-9-]{4,24}$/.test(ref)) {
    return NextResponse.json(
      { error: "Invalid trip reference code." },
      { status: 400 }
    );
  }

  const db = getAdminDb();
  if (!db) {
    return NextResponse.json(
      { error: "PDF archive unavailable." },
      { status: 503 }
    );
  }

  try {
    const snap = await db.collection("inquiries").doc(ref).get();
    if (!snap.exists) {
      return NextResponse.json(
        { error: "Custom trip proposal not found." },
        { status: 404 }
      );
    }

    const data = snap.data() as Record<string, unknown>;
    const spec = data.customTripSpec as CustomTripSpec | undefined;
    if (!spec || !Array.isArray(spec.regions)) {
      return NextResponse.json(
        { error: "This inquiry does not contain a custom trip specification." },
        { status: 404 }
      );
    }

    const pdfBytes = await generateCustomTripPdf({
      reference: String(data.reference || ref),
      fullName: String(data.fullName || "Traveler"),
      email: typeof data.email === "string" ? data.email : undefined,
      phone: typeof data.phone === "string" ? data.phone : undefined,
      preferredContactMethod:
        data.preferredContactMethod === "email" ||
        data.preferredContactMethod === "whatsapp" ||
        data.preferredContactMethod === "both"
          ? data.preferredContactMethod
          : spec.preferredContactMethod,
      preferredDate:
        typeof data.preferredDate === "string" ? data.preferredDate : undefined,
      message: typeof data.message === "string" ? data.message : undefined,
      createdAt:
        typeof data.createdAt === "string" ? data.createdAt : undefined,
      customTripSpec: spec,
    });

    const filename = `Zaki-Tours-Custom-Trip-${ref}.pdf`;
    return new NextResponse(Buffer.from(pdfBytes), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Cache-Control": "private, max-age=300",
      },
    });
  } catch (error) {
    console.error("[api/custom-trip/pdf] Error:", error);
    return NextResponse.json(
      { error: "Failed to generate PDF proposal." },
      { status: 500 }
    );
  }
}
