import type { Locale } from "@/lib/i18n/config";

export type DifficultyLevel = "easy" | "moderate" | "challenging" | "expert";
export type SeasonKey = "spring" | "summer" | "autumn" | "winter";

export const VALID_DIFFICULTY_LEVELS: DifficultyLevel[] = [
  "easy",
  "moderate",
  "challenging",
  "expert",
];

export const VALID_SEASONS: SeasonKey[] = [
  "spring",
  "summer",
  "autumn",
  "winter",
];

export interface ExcursionReadinessDefaults {
  difficultyLevel: DifficultyLevel;
  maxAltitudeMeters?: number;
  bestSeasons: SeasonKey[];
}

export const EXCURSION_READINESS_BY_SLUG: Record<
  string,
  ExcursionReadinessDefaults
> = {
  "ait-bougmez-happy-valley-trek": {
    difficultyLevel: "moderate",
    maxAltitudeMeters: 2450,
    bestSeasons: ["spring", "summer", "autumn"],
  },
  "imlil-high-atlas-valleys-trek": {
    difficultyLevel: "challenging",
    maxAltitudeMeters: 2800,
    bestSeasons: ["spring", "summer", "autumn"],
  },
  "agafay-stone-desert-sunset-dinner": {
    difficultyLevel: "easy",
    maxAltitudeMeters: 520,
    bestSeasons: ["spring", "summer", "autumn", "winter"],
  },
  "merzouga-erg-chebbi-luxury-camp": {
    difficultyLevel: "easy",
    maxAltitudeMeters: 750,
    bestSeasons: ["spring", "autumn", "winter"],
  },
  "amazigh-village-immersion-cooking": {
    difficultyLevel: "easy",
    maxAltitudeMeters: 1850,
    bestSeasons: ["spring", "summer", "autumn"],
  },
  "marrakech-kasbahs-dades-sahara-4-days": {
    difficultyLevel: "easy",
    maxAltitudeMeters: 2260,
    bestSeasons: ["spring", "autumn", "winter"],
  },
  "grand-morocco-private-expedition-8-days": {
    difficultyLevel: "moderate",
    maxAltitudeMeters: 2260,
    bestSeasons: ["spring", "autumn", "winter"],
  },
  "marrakech-high-atlas-8-day-mountain-biking": {
    difficultyLevel: "challenging",
    bestSeasons: ["spring", "summer", "autumn"],
  },
  "mgoun-7-day-trek": {
    difficultyLevel: "challenging",
    maxAltitudeMeters: 4071,
    bestSeasons: ["spring", "summer", "autumn"],
  },
  "ait-bougmez-valley-discovery": {
    difficultyLevel: "moderate",
    maxAltitudeMeters: 2629,
    bestSeasons: ["spring", "summer", "autumn"],
  },
  "draa-valley-dunes-oasis": {
    difficultyLevel: "moderate",
    maxAltitudeMeters: 2260,
    bestSeasons: ["spring", "autumn", "winter"],
  },
  "draa-valley-5-day-sahara-trek": {
    difficultyLevel: "easy",
    maxAltitudeMeters: 2260,
    bestSeasons: ["spring", "autumn", "winter"],
  },
  "mgoun-valley-and-gorges-8-day-trek": {
    difficultyLevel: "moderate",
    maxAltitudeMeters: 2905,
    bestSeasons: ["spring", "summer", "autumn"],
  },
  "mgoun-summit-climb-ouzoud-8-days": {
    difficultyLevel: "challenging",
    maxAltitudeMeters: 4071,
    bestSeasons: ["spring", "summer", "autumn"],
  },
  "mgoun-rose-valley-5-day-trek": {
    difficultyLevel: "moderate",
    maxAltitudeMeters: 2900,
    bestSeasons: ["spring", "summer", "autumn"],
  },
  "mgoun-summit-4-day-trek": {
    difficultyLevel: "challenging",
    maxAltitudeMeters: 4071,
    bestSeasons: ["spring", "summer", "autumn"],
  },
  "essaouira-atlantic-coast-ramparts-trek": {
    difficultyLevel: "moderate",
    maxAltitudeMeters: 350,
    bestSeasons: ["spring", "summer", "autumn", "winter"],
  },
};

export function normalizeDifficultyLevel(raw?: unknown): DifficultyLevel {
  if (typeof raw === "string") {
    const lower = raw.toLowerCase().trim();
    if (
      lower === "easy" ||
      lower.includes("easy") ||
      lower.includes("facile") ||
      lower.includes("leicht") ||
      lower.includes("fácil") ||
      lower.includes("relaxed") ||
      lower.includes("轻松")
    ) {
      return "easy";
    }
    if (
      lower === "expert" ||
      lower.includes("expert") ||
      lower.includes("4000") ||
      lower.includes("summit") ||
      lower.includes("专业")
    ) {
      return "expert";
    }
    if (
      lower === "challenging" ||
      lower.includes("challeng") ||
      lower.includes("hard") ||
      lower.includes("soutenu") ||
      lower.includes("difficile") ||
      lower.includes("anspruch") ||
      lower.includes("exigente") ||
      lower.includes("挑战")
    ) {
      return "challenging";
    }
  }
  return "moderate";
}

export function normalizeSeasons(
  raw?: unknown,
  category?: string
): SeasonKey[] {
  if (Array.isArray(raw)) {
    const cleaned = raw
      .map((s) => String(s).toLowerCase().trim())
      .filter((s): s is SeasonKey =>
        (VALID_SEASONS as string[]).includes(s)
      );
    if (cleaned.length > 0) {
      return Array.from(new Set(cleaned));
    }
  }
  if (category === "desert-adventures" || category === "multiday-tours") {
    return ["spring", "autumn", "winter"];
  }
  return ["spring", "summer", "autumn"];
}

type GearCategoryKey = "mountain" | "desert" | "culture";

const LOCALIZED_GEAR: Record<GearCategoryKey, Record<Locale, string[]>> = {
  mountain: {
    en: [
      "Broken-in waterproof hiking boots with ankle support",
      "Layered breathable clothing (merino base + warm fleece)",
      "Lightweight windproof & waterproof shell jacket",
      "Daypack (25–30L) with rain cover",
      "Reusable water bottle or hydration bladder (2L)",
      "High-SPF sunscreen, UV sunglasses & sun hat",
      "Trekking poles (recommended for steep Atlas passes)",
      "Headlamp with spare batteries & personal first-aid kit",
    ],
    fr: [
      "Chaussures de randonnée montantes déjà rodées",
      "Vêtements techniques en couches (respirant + polaire chaude)",
      "Veste coupe-vent et imperméable légère",
      "Sac à dos de journée (25–30 L) avec housse pluie",
      "Gourde réutilisable ou poche à eau (2 L)",
      "Crème solaire SPF 50+, lunettes UV et chapeau",
      "Bâtons de marche (recommandés pour les cols de l'Atlas)",
      "Lampe frontale et petite trousse de secours personnelle",
    ],
    de: [
      "Eingelaufene, knöchelhohe Wanderschuhe mit Profil",
      "Zwiebellook-Funktionskleidung (Merino + warmes Fleece)",
      "Leichte wind- und wasserdichte Hardshell-Jacke",
      "Tagesrucksack (25–30 L) mit Regenhülle",
      "Trinkflasche oder Trinkblase (mind. 2 L)",
      "Sonnencreme LSF 50+, UV-Sonnenbrille & Sonnenhut",
      "Trekkingstöcke (empfohlen für steile Atlaspässe)",
      "Stirnlampe mit Ersatzbatterien & kleines Erste-Hilfe-Set",
    ],
    es: [
      "Botas de senderismo cómodas con buen agarre y soporte de tobillo",
      "Ropa por capas transpirable (camiseta técnica + forro polar)",
      "Chaqueta ligera cortavientos e impermeable",
      "Mochila de día (25–30 L) con funda impermeable",
      "Botella reutilizable o bolsa de hidratación (2 L)",
      "Protector solar SPF 50+, gafas UV y sombrero",
      "Bastones de trekking (recomendados para puertos del Atlas)",
      "Linterna frontal y pequeño botiquín personal",
    ],
    zh: [
      "已磨合的防滑高帮徒步鞋（护踝支撑）",
      "分层透气衣物（速干内层 + 保暖抓绒）",
      "轻便防风防水冲锋衣",
      "25–30L 徒步双肩包及防雨罩",
      "2L 保温水壶或徒步水袋",
      "高倍防晒霜、防紫外线墨镜与遮阳帽",
      "登山杖（高阿特拉斯山陡坡强烈推荐）",
      "头灯、备用电池及个人常备急救包",
    ],
  },
  desert: {
    en: [
      "Breathable linen or cotton layers for daytime sun",
      "Warm fleece or down layer for chilly Sahara nights",
      "Lightweight scarf / cheche for wind & sun protection",
      "Closed-toe walking shoes or trail sandals for dunes",
      "High-SPF sunscreen, lip balm & UV sunglasses",
      "Power bank for cameras & phones in desert bivouacs",
      "Reusable water bottle & moisturizing skin cream",
    ],
    fr: [
      "Vêtements légers en lin ou coton pour le soleil en journée",
      "Polaire ou doudoune légère pour les nuits fraîches du Sahara",
      "Chèche ou foulard léger contre le vent et le soleil",
      "Chaussures fermées confortables ou sandales de marche",
      "Crème solaire SPF 50+, baume à lèvres et lunettes UV",
      "Batterie externe pour téléphone et appareil photo au bivouac",
      "Gourde réutilisable et crème hydratante",
    ],
    de: [
      "Luftige Leinen- oder Baumwollkleidung für sonnige Tage",
      "Warmes Fleece oder leichte Daunenjacke für kühle Wüstennächte",
      "Leichtes Tuch / Cheche als Wind- und Sonnenschutz",
      "Bequeme geschlossene Schuhe oder Trekkingsandalen",
      "Sonnencreme LSF 50+, Lippenbalsam & UV-Sonnenbrille",
      "Powerbank für Kamera & Smartphone im Wüstencamp",
      "Trinkflasche & Feuchtigkeitscreme",
    ],
    es: [
      "Prendas transpirables de lino o algodón para el sol diurno",
      "Forro polar o chaqueta cálida para las noches frescas del Sáhara",
      "Pañuelo ligero o cheche contra el sol y la arena",
      "Calzado cerrado cómodo o sandalias de trekking",
      "Protector solar SPF 50+, bálsamo labial y gafas UV",
      "Batería externa (power bank) para móvil y cámara",
      "Botella reutilizable y crema hidratante",
    ],
    zh: [
      "白天透气亚麻或纯棉轻便防晒衣物",
      "撒哈拉夜晚防寒抓绒或轻薄羽绒服",
      "防风防晒轻便头巾/围巾（Cheche）",
      "适合沙丘行走的包头休闲鞋或徒步凉鞋",
      "高倍防晒霜、润唇膏与防紫外线墨镜",
      "沙漠星空营地备用充电宝",
      "环保水杯及保湿护肤霜",
    ],
  },
  culture: {
    en: [
      "Comfortable walking shoes for cobbled village trails",
      "Modest, breathable layers (shoulders & knees covered for villages)",
      "Light warm layer for cool mountain evenings",
      "Small daypack for water, camera & local crafts",
      "Sunscreen, sunglasses & sun hat",
      "Small Moroccan Dirham cash for artisan cooperatives",
    ],
    fr: [
      "Chaussures de marche confortables pour les sentiers de village",
      "Tenues respirantes et respectueuses (épaules et genoux couverts)",
      "Veste légère pour les soirées fraîches en montagne",
      "Petit sac à dos pour l'eau, l'appareil photo et vos achats",
      "Crème solaire, lunettes et chapeau",
      "Quelques dirhams en espèces pour les coopératives locales",
    ],
    de: [
      "Bequeme Wanderschuhe für Dorf- und Naturwege",
      "Atmungsaktive, respektvolle Kleidung (Schultern & Knie bedeckt)",
      "Leichte Jacke für kühle Abende im Bergtal",
      "Kleiner Tagesrucksack für Wasser, Kamera & Handwerk",
      "Sonnencreme, Sonnenbrille & Sonnenhut",
      "Etwas Bargeld in Dirham für lokale Kooperativen",
    ],
    es: [
      "Calzado cómodo para caminos rurales y aldeas",
      "Ropa transpirable y respetuosa (hombros y rodillas cubiertos)",
      "Prenda de abrigo ligera para las tardes frescas de montaña",
      "Mochila pequeña para agua, cámara y artesanía local",
      "Protector solar, gafas de sol y gorra",
      "Algo de efectivo en dirhams para cooperativas locales",
    ],
    zh: [
      "适合村庄石板路与山谷步道的舒适徒步鞋",
      "透气得体的衣物（走访村庄建议遮盖肩部与膝盖）",
      "山谷傍晚保暖轻薄外套",
      "装水、相机和纪念品的轻便小背包",
      "防晒霜、墨镜与遮阳帽",
      "少量摩洛哥迪拉姆现金（支持当地手工艺合作社）",
    ],
  },
};

export function getDefaultGearChecklist(
  category: string,
  locale: Locale = "en"
): string[] {
  const key: GearCategoryKey =
    category === "desert-adventures"
      ? "desert"
      : category === "amazigh-culture"
        ? "culture"
        : "mountain";
  return LOCALIZED_GEAR[key][locale] || LOCALIZED_GEAR[key].en;
}
