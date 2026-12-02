import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { requireAdmin, requireDb } from "@/lib/adminAuth";
import { isValidCategorySlug } from "@/data/excursions";
import { getLocalizedGallery } from "@/data/gallery";

function revalidateGallery() {
  revalidatePath("/", "layout");
}

function readAdminString(value: unknown, fallback = ""): string {
  if (typeof value === "string") return value;
  if (value && typeof value === "object") {
    const rec = value as Record<string, unknown>;
    if (typeof rec.en === "string") return rec.en;
  }
  return fallback;
}

export async function GET(request: NextRequest) {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  const db = requireDb();
  if (!db) {
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }

  try {
    const builtIn = getLocalizedGallery("en");
    const builtInIds = new Set(builtIn.map((b) => b.id));
    const snap = await db.collection("gallery").get();

    const hiddenIds = new Set<string>();
    const overrideMap = new Map<string, Record<string, unknown>>();
    const customItems: {
      id: string;
      image: string;
      title: string;
      description: string;
      location: string;
      category: string;
      orientation: "landscape" | "portrait";
      excursionSlug: string;
      active: boolean;
      order: number;
      createdAt: string;
    }[] = [];

    for (const doc of snap.docs) {
      const d = doc.data();
      if (d.active === false) {
        hiddenIds.add(doc.id);
        continue;
      }

      if (builtInIds.has(doc.id)) {
        overrideMap.set(doc.id, d);
      } else {
        customItems.push({
          id: doc.id,
          image: String(d.image || ""),
          title: readAdminString(d.title, "Morocco Photo"),
          description: readAdminString(d.description, ""),
          location: readAdminString(d.location, "Morocco"),
          category: String(d.category || "atlas-hiking"),
          orientation: d.orientation === "portrait" ? "portrait" : "landscape",
          excursionSlug: d.excursionSlug ? String(d.excursionSlug) : "",
          active: true,
          order: typeof d.order === "number" ? d.order : 10,
          createdAt: String(d.createdAt || ""),
        });
      }
    }

    customItems.sort((a, b) => {
      if (a.order !== b.order) return a.order - b.order;
      return b.createdAt.localeCompare(a.createdAt);
    });

    const builtInItems = builtIn
      .filter((b) => !hiddenIds.has(b.id))
      .map((b, idx) => {
        const ov = overrideMap.get(b.id);
        return {
          id: b.id,
          image: String(ov?.image || b.image),
          title: readAdminString(ov?.title, b.title),
          description: readAdminString(ov?.description, b.description),
          location: readAdminString(ov?.location, b.location),
          category: String(ov?.category || b.category),
          orientation:
            ov?.orientation === "portrait" || ov?.orientation === "landscape"
              ? ov.orientation
              : b.orientation,
          excursionSlug: String(ov?.excursionSlug || b.excursionSlug || ""),
          active: true,
          order: typeof ov?.order === "number" ? ov.order : 100 + idx,
          createdAt: "",
        };
      });

    return NextResponse.json({ items: [...customItems, ...builtInItems] });
  } catch (error) {
    console.error("[api/admin/gallery] GET error:", error);
    return NextResponse.json(
      { error: "Failed to load gallery photos." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  const db = requireDb();
  if (!db) {
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }

  try {
    const body = (await request.json()) as Record<string, unknown>;
    const image = String(body.image || "").trim();
    const title = String(body.title || "").trim();
    if (!image || !title) {
      return NextResponse.json(
        { error: "Image URL and title are required." },
        { status: 400 }
      );
    }

    const rawCat = String(body.category || "atlas-hiking");
    const category = isValidCategorySlug(rawCat) ? rawCat : "atlas-hiking";
    const now = new Date().toISOString();

    const record = {
      image,
      title,
      description: String(body.description || "").trim(),
      location: String(body.location || "High Atlas Mountains").trim(),
      category,
      orientation: body.orientation === "portrait" ? "portrait" : "landscape",
      excursionSlug: String(body.excursionSlug || "").trim() || null,
      active: body.active !== false,
      order: Number(body.order ?? 10),
      createdAt: now,
      updatedAt: now,
    };

    const docRef = await db.collection("gallery").add(record);
    revalidateGallery();

    return NextResponse.json(
      { ok: true, item: { id: docRef.id, ...record } },
      { status: 201 }
    );
  } catch (error) {
    console.error("[api/admin/gallery] POST error:", error);
    return NextResponse.json(
      { error: "Failed to add gallery photo." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  const db = requireDb();
  if (!db) {
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }

  try {
    const body = (await request.json()) as Record<string, unknown>;
    const id = String(body.id || "").trim();
    if (!id) {
      return NextResponse.json({ error: "Missing gallery ID." }, { status: 400 });
    }

    const update: Record<string, unknown> = {
      updatedAt: new Date().toISOString(),
    };
    for (const key of [
      "image",
      "title",
      "description",
      "location",
      "excursionSlug",
    ]) {
      if (typeof body[key] === "string") {
        update[key] = (body[key] as string).trim();
      }
    }
    if (typeof body.category === "string" && isValidCategorySlug(body.category)) {
      update.category = body.category;
    }
    if (body.orientation === "portrait" || body.orientation === "landscape") {
      update.orientation = body.orientation;
    }
    if (typeof body.active === "boolean") update.active = body.active;
    if (body.order !== undefined) update.order = Number(body.order);

    await db.collection("gallery").doc(id).set(update, { merge: true });
    revalidateGallery();

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[api/admin/gallery] PATCH error:", error);
    return NextResponse.json(
      { error: "Failed to update gallery photo." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  const db = requireDb();
  if (!db) {
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }

  const id = request.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Missing gallery ID." }, { status: 400 });
  }

  try {
    const builtInIds = new Set(getLocalizedGallery("en").map((b) => b.id));
    if (builtInIds.has(id)) {
      // Soft-hide built-in photo in Firestore so it stays removed on public site
      await db.collection("gallery").doc(id).set(
        {
          active: false,
          updatedAt: new Date().toISOString(),
        },
        { merge: true }
      );
    } else {
      await db.collection("gallery").doc(id).delete();
    }
    revalidateGallery();
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[api/admin/gallery] DELETE error:", error);
    return NextResponse.json(
      { error: "Failed to delete gallery photo." },
      { status: 500 }
    );
  }
}
