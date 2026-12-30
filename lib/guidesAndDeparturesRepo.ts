import { getAdminDb } from "@/lib/firebaseAdmin";

export interface PublicGuide {
  id: string;
  name: string;
  role: string;
  languages: string;
  region: string;
  photo?: string;
  bio?: string;
}

export interface GroupDeparture {
  id: string;
  excursionSlug: string;
  excursionTitle: string;
  startDate: string;
  endDate: string;
  priceEur: number;
  maxSpots: number;
  spotsLeft: number;
  guaranteed: boolean;
  active: boolean;
  notes?: string;
}

export async function getPublicGuides(): Promise<PublicGuide[]> {
  const db = getAdminDb();
  if (!db) return [];

  try {
    const snap = await db.collection("team").get();
    if (snap.empty) return [];

    return snap.docs
      .filter((doc) => doc.data().active !== false)
      .slice(0, 6)
      .map((doc) => {
        const d = doc.data();
        return {
          id: doc.id,
          name: String(d.name || "Local Guide"),
          role: String(d.role || "Licensed Mountain Guide"),
          languages: String(d.languages || "EN, FR, Amazigh"),
          region: String(d.region || "Aït Bougmez · High Atlas"),
          photo: typeof d.photo === "string" && d.photo.trim() ? d.photo.trim() : undefined,
          bio: typeof d.bio === "string" && d.bio.trim() ? d.bio.trim() : undefined,
        } satisfies PublicGuide;
      });
  } catch (error) {
    console.warn("[guidesAndDeparturesRepo] Team fallback:", error);
    return [];
  }
}

export async function getOpenDepartures(): Promise<GroupDeparture[]> {
  const db = getAdminDb();
  if (!db) return [];

  try {
    const snap = await db.collection("departures").get();
    if (snap.empty) return [];

    return snap.docs
      .filter((doc) => doc.data().active !== false)
      .map((doc) => {
        const d = doc.data();
        return {
          id: doc.id,
          excursionSlug: String(d.excursionSlug || "mgoun-7-day-trek"),
          excursionTitle: String(d.excursionTitle || "Morocco Group Departure"),
          startDate: String(d.startDate || ""),
          endDate: String(d.endDate || ""),
          priceEur: Number(d.priceEur || 0),
          maxSpots: Math.max(1, Number(d.maxSpots || 8)),
          spotsLeft: Math.max(0, Number(d.spotsLeft ?? 4)),
          guaranteed: Boolean(d.guaranteed),
          active: d.active !== false,
          notes: typeof d.notes === "string" ? d.notes : undefined,
        } satisfies GroupDeparture;
      })
      .sort((a, b) => a.startDate.localeCompare(b.startDate));
  } catch (error) {
    console.warn("[guidesAndDeparturesRepo] Departures fallback:", error);
    return [];
  }
}
