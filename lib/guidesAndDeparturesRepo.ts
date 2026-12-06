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

const DEFAULT_DEPARTURES: GroupDeparture[] = [
  {
    id: "dep-draa-spring",
    excursionSlug: "draa-valley-dunes-oasis",
    excursionTitle: "Draa Valley Dunes, Oasis & Kasbahs (6 Days)",
    startDate: "2027-03-14",
    endDate: "2027-03-19",
    priceEur: 590,
    maxSpots: 8,
    spotsLeft: 4,
    guaranteed: true,
    active: true,
  },
  {
    id: "dep-bougmez-spring",
    excursionSlug: "ait-bougmez-valley-discovery",
    excursionTitle: "6-Day Aït Bougmez Valley & Waterfalls Discovery",
    startDate: "2027-04-18",
    endDate: "2027-04-23",
    priceEur: 495,
    maxSpots: 10,
    spotsLeft: 5,
    guaranteed: true,
    active: true,
  },
  {
    id: "dep-mgoun-summer",
    excursionSlug: "mgoun-7-day-trek",
    excursionTitle: "7-Day M'Goun Trekking Adventure (4,071 m)",
    startDate: "2027-06-12",
    endDate: "2027-06-18",
    priceEur: 640,
    maxSpots: 10,
    spotsLeft: 3,
    guaranteed: true,
    active: true,
  },
  {
    id: "dep-mtb-autumn",
    excursionSlug: "marrakech-high-atlas-8-day-mountain-biking",
    excursionTitle: "8-Day Marrakech & High Atlas Mountain Biking Tour",
    startDate: "2027-10-09",
    endDate: "2027-10-16",
    priceEur: 980,
    maxSpots: 8,
    spotsLeft: 5,
    guaranteed: false,
    active: true,
  },
];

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
  if (!db) return DEFAULT_DEPARTURES;

  try {
    const snap = await db.collection("departures").get();
    if (snap.empty) return DEFAULT_DEPARTURES;

    const live = snap.docs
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

    return live.length > 0 ? live : DEFAULT_DEPARTURES;
  } catch (error) {
    console.warn("[guidesAndDeparturesRepo] Departures fallback:", error);
    return DEFAULT_DEPARTURES;
  }
}
