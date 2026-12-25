import { getLocalizedExcursions } from "@/data/excursions";
import { getLocalizedTestimonials } from "@/data/testimonials";
import { locales, type Locale } from "@/lib/i18n/config";
import type {
  AdminBooking,
  AdminExcursion,
  AdminExcursionLocalizedMap,
  AdminExpense,
  AdminInquiry,
  AdminTeamMember,
  AdminTestimonial,
} from "@/components/admin/AdminTypes";

export const demoInquiries: AdminInquiry[] = [
  {
    id: "ZAKI-8K4M2P",
    reference: "ZAKI-8K4M2P",
    fullName: "Claire Moreau",
    email: "claire.moreau@example.fr",
    phone: "+33 6 45 12 88 90",
    category: "Atlas Hiking & Trekking",
    excursionTitle: "Aït Bougmez “Happy Valley” & Mountain Villages Trek",
    preferredDate: "2026-12-18",
    travelers: 4,
    message: "We would love a slow-paced 2-day walk in Aït Bougmez with family lunch.",
    status: "new",
    createdAt: "2026-11-27T09:15:00.000Z",
  },
  {
    id: "ZAKI-3P9Q7R",
    reference: "ZAKI-3P9Q7R",
    fullName: "Lukas Weber",
    email: "l.weber@example.de",
    phone: "+49 170 9823412",
    category: "Multi-Day Tours & Private Trips",
    excursionTitle: "Kasbahs, Valleys & Sahara Private Circuit (4 Days)",
    preferredDate: "2026-12-26",
    travelers: 2,
    message: "Pickup from Riad in Marrakech Medina. Looking for quiet boutique stays.",
    status: "contacted",
    createdAt: "2026-11-26T16:40:00.000Z",
  },
  {
    id: "ZAKI-5N2T4W",
    reference: "ZAKI-5N2T4W",
    fullName: "Lin Siyuan",
    email: "siyuan.lin@example.com",
    phone: "+86 138 0013 8000",
    category: "Desert Adventures",
    excursionTitle: "Agafay Desert Sunset Camel Ride & Dinner",
    preferredDate: "2026-12-08",
    travelers: 3,
    message: "Private transfer for 3 guests, vegetarian tagine option if possible.",
    status: "confirmed",
    bookingCode: "ZT-4829KM",
    createdAt: "2026-11-25T11:20:00.000Z",
  },
];

export const demoBookings: AdminBooking[] = [
  {
    id: "ZT-4829KM",
    code: "ZT-4829KM",
    pin: "4821",
    travelerName: "Lin Siyuan",
    email: "siyuan.lin@example.com",
    phone: "+86 138 0013 8000",
    excursionTitle: "Agafay Desert Sunset Camel Ride & Dinner",
    category: "Desert Adventures",
    startDate: "2026-12-08",
    endDate: "2026-12-08",
    travelers: 3,
    assignedGuide: "Youssef Zaki",
    totalEur: 240,
    depositEur: 100,
    spentEur: 95,
    status: "confirmed",
    notes: "1 vegetarian guest. Pickup 15:30 Marrakech.",
    createdAt: "2026-11-25T14:00:00.000Z",
  },
  {
    id: "ZT-7391AB",
    code: "ZT-7391AB",
    pin: "7390",
    travelerName: "Sofía & Elena Martínez",
    email: "sofia.m@example.es",
    phone: "+34 612 345 678",
    excursionTitle: "Kasbahs, Valleys & Sahara Private Circuit",
    category: "Multi-Day Tours & Private Trips",
    startDate: "2026-12-12",
    endDate: "2026-12-15",
    travelers: 2,
    assignedGuide: "Hassan Aït Ali",
    totalEur: 980,
    depositEur: 350,
    spentEur: 410,
    status: "in_progress",
    notes: "Spanish-speaking driver confirmed. Merzouga ensuite tent reserved.",
    createdAt: "2026-11-20T10:00:00.000Z",
  },
];

const demoByLocale = Object.fromEntries(
  locales.map((loc) => [
    loc,
    Object.fromEntries(getLocalizedExcursions(loc).map((it) => [it.slug, it])),
  ])
) as Record<
  Locale,
  Record<string, ReturnType<typeof getLocalizedExcursions>[number]>
>;

export const demoExcursions: AdminExcursion[] = getLocalizedExcursions("en").map(
  (item, idx) => {
    const localized = {} as AdminExcursionLocalizedMap;
    for (const loc of locales) {
      const l = demoByLocale[loc][item.slug] || item;
      localized[loc] = {
        title: l.title,
        duration: l.duration,
        location: l.location,
        groupType: l.groupType,
        difficulty: l.difficulty,
        overnightStyle: l.overnightStyle || "",
        summary: l.summary,
        highlights: l.highlights || [],
        itinerary: l.itinerary || [],
        included: l.included || [],
        excluded: l.excluded || [],
        goodToKnow: l.goodToKnow || [],
        gearChecklist: l.gearChecklist || [],
      };
    }

    return {
      id: item.slug,
      slug: item.slug,
      title: item.title,
      category: item.category,
      categoryLabel: item.categoryLabel,
      duration: item.duration,
      location: item.location,
      groupType: item.groupType,
      difficulty: item.difficulty,
      difficultyLevel: item.difficultyLevel,
      overnightStyle: item.overnightStyle || "",
      maxAltitudeMeters: item.maxAltitudeMeters,
      bestSeasons: item.bestSeasons,
      gearChecklist: item.gearChecklist,
      priceEur: item.priceEur,
      image: item.image,
      galleryImages: item.galleryImages || [],
      summary: item.summary,
      highlights: item.highlights,
      itinerary: item.itinerary || [],
      included: item.included || [],
      excluded: item.excluded || [],
      goodToKnow: item.goodToKnow || [],
      localized,
      active: true,
      featured: Boolean(item.featured),
      order: idx + 1,
    };
  }
);

export const demoTeam: AdminTeamMember[] = [
  {
    id: "team-1",
    name: "Youssef Zaki",
    role: "Lead Mountain Guide",
    phone: "+212 6 00 00 00 01",
    languages: "EN, FR, Amazigh, AR",
    dailyRateEur: 65,
    region: "Aït Bougmez / High Atlas",
    active: true,
  },
  {
    id: "team-2",
    name: "Hassan Aït Ali",
    role: "Private Driver & Tour Leader",
    phone: "+212 6 00 00 00 02",
    languages: "EN, FR, ES, AR",
    dailyRateEur: 75,
    region: "Marrakech / Sahara",
    active: true,
  },
  {
    id: "team-3",
    name: "Brahim Ouhmad",
    role: "Muleteer & Valley Cook",
    phone: "+212 6 00 00 00 03",
    languages: "Amazigh, FR, AR",
    dailyRateEur: 45,
    region: "Aït Bougmez",
    active: true,
  },
];

export const demoExpenses: AdminExpense[] = [
  {
    id: "exp-1",
    label: "Agafay Camp Dinner & Camels (3 pax)",
    category: "Camp / Riad",
    amountEur: 95,
    bookingCode: "ZT-4829KM",
    date: "2026-11-26",
    notes: "Confirmed with Agafay camp host",
  },
  {
    id: "exp-2",
    label: "Dadès Riad & Merzouga Camp Half-Board",
    category: "Camp / Riad",
    amountEur: 260,
    bookingCode: "ZT-7391AB",
    date: "2026-11-24",
    notes: "2 nights boutique riad + 1 night luxury tent",
  },
  {
    id: "exp-3",
    label: "4x4 Fuel & Highway Tolls",
    category: "Transport",
    amountEur: 150,
    bookingCode: "ZT-7391AB",
    date: "2026-11-24",
    notes: "Marrakech → Merzouga round-trip",
  },
];

export const demoTestimonials: AdminTestimonial[] = getLocalizedTestimonials(
  "en"
).map((item) => ({
  ...item,
  published: true,
}));
