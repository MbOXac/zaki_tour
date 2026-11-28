import { createHash } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/adminAuth";

const ALLOWED_FOLDERS = new Set([
  "zaki-tours/excursions",
  "zaki-tours/trips",
  "zaki-tours/gallery",
]);

/**
 * Generates server-side SHA-1 Cloudinary upload signatures using node:crypto
 * for direct browser-to-Cloudinary uploads (mirroring tankech).
 */
export async function POST(request: NextRequest) {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;

  if (!cloudName || !apiKey || !apiSecret) {
    return NextResponse.json(
      {
        error:
          "Cloudinary environment variables are missing. Configure NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET.",
      },
      { status: 503 }
    );
  }

  try {
    const body = (await request.json().catch(() => ({}))) as {
      folder?: string;
    };
    const requestedFolder = body.folder || "zaki-tours/excursions";
    const folder = ALLOWED_FOLDERS.has(requestedFolder)
      ? requestedFolder
      : "zaki-tours/excursions";

    const timestamp = Math.floor(Date.now() / 1000);
    const paramsToSign = `folder=${folder}&timestamp=${timestamp}${apiSecret}`;
    const signature = createHash("sha1").update(paramsToSign).digest("hex");

    return NextResponse.json({
      cloudName,
      apiKey,
      folder,
      timestamp,
      signature,
    });
  } catch (error) {
    console.error("[api/admin/upload/sign] Error:", error);
    return NextResponse.json(
      { error: "Could not generate upload signature." },
      { status: 500 }
    );
  }
}
