import type { ExperienceCategorySlug } from "@/data/excursions";

export interface RouteWaypoint {
  name: string;
  dayLabel: string;
  lat: number;
  lng: number;
  altitudeM: number;
  note: string;
}

export const ROUTE_PROFILES_BY_SLUG: Record<string, RouteWaypoint[]> = {
  "mgoun-7-day-trek": [
    { name: "Marrakech", dayLabel: "Day 1", lat: 31.63, lng: -7.99, altitudeM: 466, note: "Private transfer east toward the Central High Atlas" },
    { name: "Aït Bougmez", dayLabel: "Day 1", lat: 31.66, lng: -6.44, altitudeM: 1850, note: "Happy Valley trailhead & muleteer rendezvous" },
    { name: "Azib N'Ikkis", dayLabel: "Day 1", lat: 31.58, lng: -6.46, altitudeM: 2300, note: "Opening +500 m ascent to alpine summer pastures" },
    { name: "Tarkedit Pass & Plateau", dayLabel: "Day 2", lat: 31.52, lng: -6.47, altitudeM: 3400, note: "Cross 3,400 m pass to camp on 2,900 m plateau" },
    { name: "Mount M'Goun Summit", dayLabel: "Day 3", lat: 31.51, lng: -6.44, altitudeM: 4071, note: "High Atlas summit push (+1,170 m / -1,470 m)" },
    { name: "Oulilimt & Imi N'Irkt", dayLabel: "Day 4", lat: 31.43, lng: -6.34, altitudeM: 2150, note: "Scenic river trek past Aflafel Spring (~4.5h)" },
    { name: "M'Goun Gorges & Aguerzegua", dayLabel: "Day 5", lat: 31.34, lng: -6.22, altitudeM: 1750, note: "Limestone gorge water crossings via Ifasfas (~5.5h)" },
    { name: "Kelaa M'Gouna", dayLabel: "Day 6–7", lat: 31.24, lng: -6.13, altitudeM: 1460, note: "Valley of Roses finish & scenic return via Ouarzazate" },
  ],
  "ait-bougmez-valley-discovery": [
    { name: "Marrakech", dayLabel: "Day 1", lat: 31.63, lng: -7.99, altitudeM: 466, note: "Morning departure toward the Central High Atlas" },
    { name: "Ouzoud Waterfalls", dayLabel: "Day 1", lat: 32.01, lng: -6.72, altitudeM: 1060, note: "Scenic waterfall visit & riverside break" },
    { name: "Aït Bougmez Villages", dayLabel: "Day 2", lat: 31.66, lng: -6.44, altitudeM: 1850, note: "Gentle guided walks through earthen Amazigh villages & orchards" },
    { name: "Sidi Moussa Granary", dayLabel: "Day 3", lat: 31.66, lng: -6.45, altitudeM: 1940, note: "Iconic hilltop collective granary & 360° Happy Valley panorama" },
    { name: "Ibakliwin Dinosaur Tracks", dayLabel: "Day 4", lat: 31.67, lng: -6.41, altitudeM: 1920, note: "Ancient dinosaur footprints walk & Amazigh village culture" },
    { name: "Aït Bouali, Aït Blal & Imi n'Ifri", dayLabel: "Day 5", lat: 31.72, lng: -6.97, altitudeM: 1080, note: "Scenic valleys & Demnate natural rock bridge return to Marrakech" },
  ],
  "draa-valley-dunes-oasis": [
    { name: "Marrakech", dayLabel: "Day 1", lat: 31.63, lng: -7.99, altitudeM: 466, note: "Departure south across the High Atlas" },
    { name: "Tizi n'Tichka Pass", dayLabel: "Day 1", lat: 31.28, lng: -7.38, altitudeM: 2260, note: "Dramatic Atlas crest crossing" },
    { name: "Ouarzazate & Draa Valley", dayLabel: "Day 1", lat: 30.92, lng: -6.91, altitudeM: 1160, note: "Gateway to Morocco's longest palm oasis" },
    { name: "Bani Ali & M'Hamid", dayLabel: "Day 1–2", lat: 29.82, lng: -5.72, altitudeM: 560, note: "Meet camel caravan team at the edge of the sands" },
    { name: "Nesrate & Rgabi Dunes", dayLabel: "Days 2–3", lat: 29.74, lng: -5.58, altitudeM: 590, note: "Camel-caravan desert trekking & starry bivouacs" },
    { name: "Oulad Driss Palm Grove", dayLabel: "Day 4", lat: 29.83, lng: -5.66, altitudeM: 565, note: "Shaded oasis finish & Saharan ksour heritage" },
    { name: "Tamgroute & Aït Ben Haddou", dayLabel: "Day 5", lat: 31.05, lng: -7.13, altitudeM: 1280, note: "Green pottery, UNESCO ksar & Ounila Valley gîte" },
    { name: "Kasbah Telouet", dayLabel: "Day 6", lat: 31.29, lng: -7.24, altitudeM: 1800, note: "Ounila highland crossing back to Marrakech" },
  ],
  "marrakech-high-atlas-8-day-mountain-biking": [
    { name: "Marrakech", dayLabel: "Day 1", lat: 31.63, lng: -7.99, altitudeM: 466, note: "Arrival, bike check & route briefing" },
    { name: "High Atlas Foothills", dayLabel: "Day 2", lat: 31.71, lng: -6.95, altitudeM: 1350, note: "Transfer & warm-up dirt track ride" },
    { name: "High Atlas Passes", dayLabel: "Day 3", lat: 31.72, lng: -6.55, altitudeM: 2450, note: "Mountain ascent toward Aït Bougmez" },
    { name: "Aït Bougmez Valley", dayLabel: "Day 4", lat: 31.66, lng: -6.44, altitudeM: 1850, note: "Full riding day across valley tracks & villages" },
    { name: "High Valley Loop", dayLabel: "Day 5", lat: 31.60, lng: -6.38, altitudeM: 2550, note: "Panoramic pass loop with local support crew" },
    { name: "Rugged Mountain Tracks", dayLabel: "Day 6", lat: 31.64, lng: -6.68, altitudeM: 1950, note: "Rural settlements & flowing Atlas descents" },
    { name: "Final Stage → Marrakech", dayLabel: "Days 7–8", lat: 31.63, lng: -7.99, altitudeM: 466, note: "Closing ride, return transfer & departure" },
  ],
  "ait-bougmez-happy-valley-trek": [
    { name: "Marrakech", dayLabel: "Day 1", lat: 31.63, lng: -7.99, altitudeM: 466, note: "Morning scenic transfer into the Central High Atlas" },
    { name: "Azilal Foothills", dayLabel: "Day 1", lat: 31.96, lng: -6.57, altitudeM: 1350, note: "Cedar ridges & panoramic mountain road" },
    { name: "Aït Bougmez Valley", dayLabel: "Day 2", lat: 31.66, lng: -6.44, altitudeM: 1850, note: "Guided walks across terraced orchards & gîtes" },
    { name: "Sidi Moussa & High Pastures", dayLabel: "Day 3", lat: 31.62, lng: -6.42, altitudeM: 2450, note: "Panoramic ridge trek & Amazigh tea hospitality" },
  ],
  "imlil-high-atlas-valleys-trek": [
    { name: "Marrakech", dayLabel: "Morning", lat: 31.63, lng: -7.99, altitudeM: 466, note: "Early departure toward Toubkal National Park" },
    { name: "Asni & Imlil", dayLabel: "Mid-Morning", lat: 31.14, lng: -7.92, altitudeM: 1740, note: "Meet local mountain guide in Imlil" },
    { name: "Aroumd & High Pass", dayLabel: "Midday", lat: 31.12, lng: -7.91, altitudeM: 2480, note: "Walnut groves, stone hamlets & Toubkal massif views" },
    { name: "Azzaden Valley", dayLabel: "Afternoon", lat: 31.15, lng: -7.96, altitudeM: 2100, note: "Red-earth villages & return to Marrakech" },
  ],
  "agafay-stone-desert-sunset-dinner": [
    { name: "Marrakech", dayLabel: "Late Afternoon", lat: 31.63, lng: -7.99, altitudeM: 466, note: "Private transfer to the rocky hills outside the city" },
    { name: "Agafay Stone Desert", dayLabel: "Sunset", lat: 31.47, lng: -8.25, altitudeM: 520, note: "Golden sunset walk, camel ride & lantern-lit dinner" },
  ],
  "merzouga-erg-chebbi-luxury-camp": [
    { name: "Marrakech", dayLabel: "Day 1", lat: 31.63, lng: -7.99, altitudeM: 466, note: "Departure across the High Atlas" },
    { name: "Aït Ben Haddou", dayLabel: "Day 1", lat: 31.05, lng: -7.13, altitudeM: 1280, note: "UNESCO earthen kasbah exploration" },
    { name: "Dades Valley", dayLabel: "Day 1–2", lat: 31.45, lng: -5.97, altitudeM: 1620, note: "Canyon switchbacks & Valley of Roses" },
    { name: "Merzouga (Erg Chebbi)", dayLabel: "Day 2–3", lat: 31.10, lng: -4.01, altitudeM: 750, note: "Sunset camel trek & luxury Sahara desert camp" },
  ],
  "amazigh-village-immersion-cooking": [
    { name: "Marrakech", dayLabel: "Morning", lat: 31.63, lng: -7.99, altitudeM: 466, note: "Private transfer into the High Atlas foothills" },
    { name: "Aït Bougmez / Atlas Village", dayLabel: "Midday", lat: 31.66, lng: -6.44, altitudeM: 1850, note: "Bread baking, tagine cooking & family lunch" },
  ],
  "marrakech-kasbahs-dades-sahara-4-days": [
    { name: "Marrakech", dayLabel: "Day 1", lat: 31.63, lng: -7.99, altitudeM: 466, note: "Cross Tizi n'Tichka Pass (2,260 m)" },
    { name: "Aït Ben Haddou & Ouarzazate", dayLabel: "Day 1", lat: 31.05, lng: -7.13, altitudeM: 1280, note: "Historic kasbahs & cinematic desert plateaus" },
    { name: "Dades & Todra Gorges", dayLabel: "Day 2", lat: 31.59, lng: -5.59, altitudeM: 1580, note: "300 m vertical limestone canyon walls" },
    { name: "Erg Chebbi Sahara", dayLabel: "Day 2–3", lat: 31.10, lng: -4.01, altitudeM: 750, note: "Camel caravan & starry desert bivouac" },
    { name: "Draa Valley Return", dayLabel: "Day 4", lat: 30.70, lng: -6.30, altitudeM: 1020, note: "Palm oasis corridor back to Marrakech" },
  ],
  "grand-morocco-private-expedition-8-days": [
    { name: "Marrakech", dayLabel: "Day 1", lat: 31.63, lng: -7.99, altitudeM: 466, note: "Imperial Red City start" },
    { name: "Aït Bougmez Valley", dayLabel: "Days 2–3", lat: 31.66, lng: -6.44, altitudeM: 1850, note: "High Atlas valleys & Amazigh hospitality" },
    { name: "Dades & Todra Gorges", dayLabel: "Day 4", lat: 31.59, lng: -5.59, altitudeM: 1580, note: "Dramatic canyons & kasbah oases" },
    { name: "Merzouga Sahara", dayLabel: "Days 5–6", lat: 31.10, lng: -4.01, altitudeM: 750, note: "Golden dunes & luxury desert nights" },
    { name: "Ouarzazate & Aït Ben Haddou", dayLabel: "Days 7–8", lat: 31.05, lng: -7.13, altitudeM: 1280, note: "High Atlas return to Marrakech" },
  ],
  "draa-valley-5-day-sahara-trek": [
    { name: "Marrakech", dayLabel: "Day 1", lat: 31.63, lng: -7.99, altitudeM: 466, note: "Morning departure south across the High Atlas" },
    { name: "Tizi n'Tichka & Ouarzazate", dayLabel: "Day 1", lat: 31.28, lng: -7.38, altitudeM: 2260, note: "High Atlas pass crossing toward the Draa Valley" },
    { name: "Zaouit Sidi Saleh", dayLabel: "Day 1", lat: 29.89, lng: -5.68, altitudeM: 590, note: "Meet camel caravan & 30-min walk to first desert camp" },
    { name: "Tidri & Erg Sahel Dunes", dayLabel: "Day 2", lat: 29.83, lng: -5.61, altitudeM: 610, note: "4–5h camel-supported trek (~12–15 km) to campfire bivouac" },
    { name: "Erg Abi Dunes", dayLabel: "Day 3", lat: 29.81, lng: -5.56, altitudeM: 605, note: "4–5h quiet Sahara dune & plateau walk (~12–14 km)" },
    { name: "Bounou Desert Village", dayLabel: "Day 4", lat: 29.82, lng: -5.66, altitudeM: 560, note: "3–4h final walk (~8–10 km) to earthen village & farewell camp" },
    { name: "Marrakech Return", dayLabel: "Day 5", lat: 31.63, lng: -7.99, altitudeM: 466, note: "Scenic drive north through Draa Valley & Ouarzazate" },
  ],
  "mgoun-valley-and-gorges-8-day-trek": [
    { name: "Marrakech → Aït Imi", dayLabel: "Day 1", lat: 31.65, lng: -6.46, altitudeM: 1850, note: "Transfer to Aït Bougmez Valley & village gîte stay" },
    { name: "Col d'Aït Imi & Tanwout", dayLabel: "Day 2", lat: 31.59, lng: -6.47, altitudeM: 2905, note: "High pass panorama of M'Goun & transhumant pasture camp" },
    { name: "Oulilimt & Aflafal", dayLabel: "Day 3", lat: 31.49, lng: -6.41, altitudeM: 2300, note: "Valley floor fairy chimneys & alpine springs bivouac" },
    { name: "Ouzighimt → Taghzout", dayLabel: "Day 4", lat: 31.42, lng: -6.31, altitudeM: 1980, note: "Terraced earthen villages to the M'Goun Gorges gateway" },
    { name: "Achaabou Gorges → Tighanimine", dayLabel: "Day 5", lat: 31.36, lng: -6.24, altitudeM: 1810, note: "Narrow river-bed gorge wading & afternoon swim" },
    { name: "Igharm Aqdim → Boutaghrar", dayLabel: "Day 6", lat: 31.32, lng: -6.17, altitudeM: 1580, note: "Warm southern valley oasis & cozy red-cliff gîte stay" },
    { name: "Valley of Roses → Marrakech", dayLabel: "Days 7–8", lat: 31.63, lng: -7.99, altitudeM: 466, note: "Return via Kelaat M'Gouna, Ouarzazate & Tichka Pass" },
  ],
  "mgoun-summit-climb-ouzoud-8-days": [
    { name: "Marrakech Medina", dayLabel: "Day 1", lat: 31.63, lng: -7.99, altitudeM: 466, note: "Arrival in Marrakech & overnight in a medina riad" },
    { name: "Arous Valley & Ikkis", dayLabel: "Day 2", lat: 31.60, lng: -6.46, altitudeM: 2300, note: "Drive to Aït Bougmez, meet muleteers & ascend to Ikkis camp" },
    { name: "Aghoury Pass & Tarkedit", dayLabel: "Day 3", lat: 31.52, lng: -6.47, altitudeM: 3400, note: "Cross 3,400 m pass to base camp on Tarkedit Plateau (2,900 m)" },
    { name: "Mount M'Goun Summit", dayLabel: "Day 4", lat: 31.51, lng: -6.44, altitudeM: 4071, note: "Panoramic ridge climb to 4,071 m summit & valley camp descent" },
    { name: "Shepherd Valley Camp", dayLabel: "Day 5", lat: 31.56, lng: -6.46, altitudeM: 2550, note: "Relaxed valley descent alongside flocks & transhumant huts" },
    { name: "Aït Imi Pass → Aït Bougmez", dayLabel: "Day 6", lat: 31.66, lng: -6.44, altitudeM: 2905, note: "Cross 2,905 m pass, spring lunch & Aït Bougmez village house" },
    { name: "Ouzoud Waterfalls → Marrakech", dayLabel: "Days 7–8", lat: 32.01, lng: -6.72, altitudeM: 1060, note: "Celebratory waterfall lunch, Marrakech riad & departure" },
  ],
  "mgoun-rose-valley-5-day-trek": [
    { name: "Marrakech → Ouzoud Waterfalls", dayLabel: "Day 1", lat: 32.01, lng: -6.72, altitudeM: 1060, note: "Morning departure & scenic waterfall stop" },
    { name: "Aït Bougmez & Tizi n'Aït Imi", dayLabel: "Day 1", lat: 31.59, lng: -6.47, altitudeM: 2900, note: "Happy Valley views & 2,900 m mountain pass to Aflafal camp" },
    { name: "M'Goun Valley → Imi n'Irkt", dayLabel: "Day 2", lat: 31.43, lng: -6.34, altitudeM: 2150, note: "Walnut groves, apple orchards & gorge gateway" },
    { name: "M'Goun Gorges → Ifasfas Springs", dayLabel: "Day 3", lat: 31.36, lng: -6.24, altitudeM: 1820, note: "River canyon wading through towering rock walls" },
    { name: "Agerzga Village Homestay", dayLabel: "Day 4", lat: 31.33, lng: -6.20, altitudeM: 1700, note: "Green terraces & homemade dinner with an Amazigh family" },
    { name: "Rose Valley & Aït Benhaddou → Marrakech", dayLabel: "Day 5", lat: 31.05, lng: -7.13, altitudeM: 1280, note: "Rose Valley, Ouarzazate & UNESCO ksar visit before return" },
  ],
  "mgoun-summit-4-day-trek": [
    { name: "Marrakech → Agouti (Aït Bougmez)", dayLabel: "Day 1", lat: 31.64, lng: -6.46, altitudeM: 1800, note: "Transfer via Azilal to meet guide & muleteers in Agouti" },
    { name: "Azib n'Ikkis Camp", dayLabel: "Day 1", lat: 31.58, lng: -6.46, altitudeM: 2300, note: "Opening village-trail climb to alpine shepherd camp" },
    { name: "Tizi n'Oughri Pass", dayLabel: "Day 2", lat: 31.53, lng: -6.47, altitudeM: 3400, note: "High 3,400 m pass overlooking the M'Goun Massif" },
    { name: "Tarkeddit Plateau Base Camp", dayLabel: "Day 2", lat: 31.51, lng: -6.48, altitudeM: 2900, note: "Camp near Tassaout Springs beneath snow-streaked peaks" },
    { name: "Mount M'Goun Summit", dayLabel: "Day 3", lat: 31.51, lng: -6.44, altitudeM: 4068, note: "Pre-dawn ridge ascent to 4,068 m (4,071 m) summit" },
    { name: "Oulilimt Valley Camp", dayLabel: "Day 3", lat: 31.48, lng: -6.41, altitudeM: 2700, note: "Rocky descent to tranquil nomad shepherd camps" },
    { name: "Tizi n'Aït Imi → Marrakech", dayLabel: "Day 4", lat: 31.59, lng: -6.47, altitudeM: 2905, note: "Final pass panorama, Aït Imi Springs lunch & return drive" },
  ],
  "essaouira-atlantic-coast-ramparts-trek": [
    { name: "Marrakech", dayLabel: "Day 1", lat: 31.63, lng: -7.99, altitudeM: 466, note: "Arrival in Marrakech & overnight in a city riad" },
    { name: "Tafdna Fishing Village", dayLabel: "Day 2", lat: 31.11, lng: -9.83, altitudeM: 25, note: "Transfer to the Atlantic coast & first coastal camp beside Tafdna" },
    { name: "Tagant Plateau & Tigart-n-Boufous", dayLabel: "Day 3", lat: 31.18, lng: -9.81, altitudeM: 320, note: "Argan forest ascent, secluded beach swim & corniche walk" },
    { name: "Sidi Ahmed Sayh Beach", dayLabel: "Day 3–4", lat: 31.24, lng: -9.81, altitudeM: 15, note: "Broad Atlantic beach bivouac beneath the local saint's shrine" },
    { name: "Sculpted Cliffs & Waterfall Bivouac", dayLabel: "Day 4", lat: 31.30, lng: -9.80, altitudeM: 140, note: "Balcony cliff trail to dunes & freshwater waterfall beside the sea" },
    { name: "Sidi Kaouki & Cap Sim", dayLabel: "Day 5", lat: 31.38, lng: -9.83, altitudeM: 65, note: "Beach-to-beach trek north to camp near the Cap Sim lighthouse" },
    { name: "Essaouira Medina & Ramparts", dayLabel: "Day 6", lat: 31.51, lng: -9.77, altitudeM: 12, note: "Eucalyptus & mimosa woods, grand beach arrival & historic medina stay" },
    { name: "Marrakech Return", dayLabel: "Days 7–8", lat: 31.63, lng: -7.99, altitudeM: 466, note: "Midday return to Marrakech, free afternoon & departure" },
  ],
};

export function getRouteWaypoints(
  slug: string,
  category: ExperienceCategorySlug
): RouteWaypoint[] {
  if (ROUTE_PROFILES_BY_SLUG[slug]) {
    return ROUTE_PROFILES_BY_SLUG[slug];
  }
  if (category === "desert-adventures") {
    return ROUTE_PROFILES_BY_SLUG["draa-valley-dunes-oasis"];
  }
  if (category === "amazigh-culture") {
    return ROUTE_PROFILES_BY_SLUG["amazigh-village-immersion-cooking"];
  }
  if (category === "multiday-tours") {
    return ROUTE_PROFILES_BY_SLUG["grand-morocco-private-expedition-8-days"];
  }
  return ROUTE_PROFILES_BY_SLUG["ait-bougmez-happy-valley-trek"];
}
