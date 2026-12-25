import type { Locale } from "@/lib/i18n/config";
import {
  EXCURSION_READINESS_BY_SLUG,
  getDefaultGearChecklist,
  normalizeDifficultyLevel,
  normalizeSeasons,
  type DifficultyLevel,
  type SeasonKey,
} from "@/lib/readiness";

export type ExperienceCategorySlug =
  | "atlas-hiking"
  | "desert-adventures"
  | "amazigh-culture"
  | "multiday-tours";

export const experienceCategorySlugs: ExperienceCategorySlug[] = [
  "atlas-hiking",
  "desert-adventures",
  "amazigh-culture",
  "multiday-tours",
];

export function isValidCategorySlug(
  value: string
): value is ExperienceCategorySlug {
  return (experienceCategorySlugs as string[]).includes(value);
}

export interface LocalizedText {
  en: string;
  fr: string;
  de: string;
  es: string;
  zh: string;
}

export interface LocalizedList {
  en: string[];
  fr: string[];
  de: string[];
  es: string[];
  zh: string[];
}

export interface ExperiencePillar {
  slug: ExperienceCategorySlug;
  title: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  seoDescription: string;
  image: string;
  highlights: string[];
  startingDuration: string;
}

export interface ExcursionItineraryStep {
  step: string;
  title: string;
  detail: string;
}

export interface ExcursionItem {
  id: string;
  slug: string;
  title: string;
  category: ExperienceCategorySlug;
  categoryLabel: string;
  duration: string;
  location: string;
  groupType: string;
  difficulty: string;
  difficultyLevel: DifficultyLevel;
  overnightStyle?: string;
  maxAltitudeMeters?: number;
  bestSeasons: SeasonKey[];
  gearChecklist?: string[];
  priceEur: number;
  image: string;
  galleryImages?: string[];
  summary: string;
  seoDescription: string;
  highlights: string[];
  itinerary: ExcursionItineraryStep[];
  included: string[];
  excluded: string[];
  goodToKnow?: string[];
  featured?: boolean;
}

interface RawPillar {
  slug: ExperienceCategorySlug;
  image: string;
  title: LocalizedText;
  shortTitle: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  seoDescription: LocalizedText;
  highlights: LocalizedList;
  startingDuration: LocalizedText;
}

interface RawExcursion {
  id: string;
  slug: string;
  category: ExperienceCategorySlug;
  priceEur: number;
  image: string;
  galleryImages?: string[];
  featured?: boolean;
  title: LocalizedText;
  duration: LocalizedText;
  location: LocalizedText;
  groupType: LocalizedText;
  difficulty: LocalizedText;
  overnightStyle?: LocalizedText;
  summary: LocalizedText;
  highlights: LocalizedList;
  itinerary: Record<Locale, ExcursionItineraryStep[]>;
  included: LocalizedList;
  excluded: LocalizedList;
  goodToKnow?: LocalizedList;
  gearChecklist?: LocalizedList;
}

const rawPillars: RawPillar[] = [
  {
    slug: "atlas-hiking",
    image: "/images/gallery/mgoun-tarkeddit-base-camp-snow-peaks.jpg",
    title: {
      en: "Atlas Hiking & Trekking",
      fr: "Randonnée & Trekking dans l’Atlas",
      de: "Atlas-Wandern & Trekking",
      es: "Senderismo y Trekking en el Atlas",
      zh: "阿特拉斯山徒步与登山",
    },
    shortTitle: {
      en: "Atlas Hiking",
      fr: "Trekking Atlas",
      de: "Atlas-Wandern",
      es: "Senderismo Atlas",
      zh: "阿特拉斯徒步",
    },
    subtitle: {
      en: "Aït Bougmez, High Passes & Valleys",
      fr: "Aït Bougmez, Cols & Vallées",
      de: "Aït Bougmez, Pässe & Täler",
      es: "Aït Bougmez, Puertos y Valles",
      zh: "艾特布格梅兹、高山垭口与河谷",
    },
    description: {
      en: "Walk old mule trails through walnut orchards, red-earth mountain villages, and quiet High Atlas ridges with local guides born in these valleys.",
      fr: "Marchez sur d’anciens sentiers muletiers entre vergers de noyers, villages en terre rouge et crêtes paisibles du Haut Atlas avec des guides nés dans ces vallées.",
      de: "Wandern Sie auf alten Maultierpfaden durch Walnussgärten, rote Bergdörfer und ruhige Höhenzüge des Hohen Atlas mit einheimischen Guides.",
      es: "Recorre antiguos senderos de herradura entre nogales, aldeas de tierra roja y crestas tranquilas del Alto Atlas junto a guías locales.",
      zh: "跟随成长于山谷的当地向导，沿着古老骡道穿行于核桃林、红土村落与宁静的高阿特拉斯山脊之间。",
    },
    seoDescription: {
      en: "Guided Atlas hiking and trekking in Aït Bougmez, Imlil, and Toubkal with local Amazigh mountain guides from Zaki Tours & Adventures.",
      fr: "Randonnées et treks guidés dans le Haut Atlas, Aït Bougmez, Imlil et Toubkal avec les guides amazighs de Zaki Tours & Adventures.",
      de: "Geführtes Wandern und Trekking im Hohen Atlas, in Aït Bougmez, Imlil und am Toubkal mit lokalen Amazigh-Bergführern.",
      es: "Senderismo y trekking guiado en el Alto Atlas, Aït Bougmez, Imlil y Toubkal con guías de montaña amazigh de Zaki Tours.",
      zh: "与 Zaki Tours 当地阿马齐格山地向导一起探索艾特布格梅兹、伊姆利尔与图卜卡勒峰的高阿特拉斯徒步路线。",
    },
    highlights: {
      en: ["Aït Bougmez & Imlil Valleys", "Mount Toubkal & M’Goun Routes", "Licensed Local Guides"],
      fr: ["Vallées d’Aït Bougmez & Imlil", "Routes du Toubkal & M’Goun", "Guides Locaux Diplômés"],
      de: ["Aït Bougmez & Imlil-Täler", "Toubkal- & M’Goun-Routen", "Lizenzierte Bergführer"],
      es: ["Valles de Aït Bougmez e Imlil", "Rutas del Toubkal y M’Goun", "Guías Locales Titulados"],
      zh: ["艾特布格梅兹与伊姆利尔山谷", "图卜卡勒峰与姆古恩山路线", "持证当地山地向导"],
    },
    startingDuration: {
      en: "1 Day · Multi-Day",
      fr: "1 Jour · Plusieurs Jours",
      de: "1 Tag · Mehrtägig",
      es: "1 Día · Varios Días",
      zh: "一日 · 多日徒步",
    },
  },
  {
    slug: "desert-adventures",
    image: "/images/gallery/sahara-camel-caravan-dusk-dunes.jpg",
    title: {
      en: "Desert Adventures",
      fr: "Aventures dans le Désert",
      de: "Wüstenabenteuer",
      es: "Aventuras en el Desierto",
      zh: "撒哈拉沙漠探险",
    },
    shortTitle: {
      en: "Desert Adventures",
      fr: "Désert & Sahara",
      de: "Wüstenabenteuer",
      es: "Desierto",
      zh: "沙漠探险",
    },
    subtitle: {
      en: "Golden Dunes, Camels & Quiet Camps",
      fr: "Dunes Dorées, Dromadaires & Bivouacs",
      de: "Goldene Dünen, Kamele & Ruhige Camps",
      es: "Dunas Doradas, Camellos y Campamentos",
      zh: "金色沙丘、骆驼骑行与星空营地",
    },
    description: {
      en: "Cross the sweeping dunes of Erg Chebbi or the stone hills of Agafay at sunset, share dinner by lantern light, and wake to clear desert silence.",
      fr: "Traversez les grandes dunes d’Erg Chebbi ou les collines d’Agafay au coucher du soleil, dînez à la lueur des lanternes et réveillez-vous dans le calme du désert.",
      de: "Erleben Sie den Sonnenuntergang über den Dünen von Erg Chebbi oder den Hügeln von Agafay, ein Abendessen bei Laternenlicht und die Stille der Wüste.",
      es: "Recorre las dunas de Erg Chebbi o las colinas de Agafay al atardecer, cena a la luz de los faroles y despierta en la calma del desierto.",
      zh: "在日落时分穿行于梅尔祖卡金色沙丘或阿加菲石漠，在灯笼微光下享用晚餐，清晨在静谧的沙漠中苏醒。",
    },
    seoDescription: {
      en: "Private Sahara desert trips to Merzouga Erg Chebbi and Agafay sunset camps with camel trekking and handpicked desert lodges.",
      fr: "Excursions privées dans le désert du Sahara à Merzouga Erg Chebbi et couchers de soleil à Agafay avec bivouacs soigneusement choisis.",
      de: "Private Sahara-Wüstentouren nach Merzouga Erg Chebbi und Sonnenuntergangs-Camps in Agafay mit Kamelritt und sorgfältig ausgewählten Camps.",
      es: "Viajes privados al desierto del Sáhara en Merzouga Erg Chebbi y atardeceres en Agafay con paseo en camello y campamentos seleccionados.",
      zh: "梅尔祖卡撒哈拉沙漠与阿加菲日落营地私人之旅，包含骑骆驼穿越沙丘与精选星空营地住宿。",
    },
    highlights: {
      en: ["Erg Chebbi & Zagora Dunes", "Agafay Sunset & Dinner", "Private 4x4 & Camel Rides"],
      fr: ["Dunes d’Erg Chebbi & Zagora", "Coucher de Soleil à Agafay", "4x4 Privé & Dromadaires"],
      de: ["Dünen von Erg Chebbi & Zagora", "Agafay Sonnenuntergang & Dinner", "Privater 4x4 & Kamelritt"],
      es: ["Dunas de Erg Chebbi y Zagora", "Atardecer y Cena en Agafay", "4x4 Privado y Camellos"],
      zh: ["梅尔祖卡与扎戈拉沙丘", "阿加菲日落晚餐", "私人越野车与骑骆驼"],
    },
    startingDuration: {
      en: "Half Day · 4 Days",
      fr: "Demi-Journée · 4 Jours",
      de: "Halbtag · 4 Tage",
      es: "Medio Día · 4 Días",
      zh: "半日 · 4日",
    },
  },
  {
    slug: "amazigh-culture",
    image: "/images/gallery/ait-bougmez-happy-valley-overlook.jpg",
    title: {
      en: "Amazigh Culture & Local Experiences",
      fr: "Culture Amazighe & Expériences Locales",
      de: "Amazigh-Kultur & Lokale Begegnungen",
      es: "Cultura Amazigh y Experiencias Locales",
      zh: "阿马齐格文化与当地体验",
    },
    shortTitle: {
      en: "Amazigh Culture",
      fr: "Culture Amazighe",
      de: "Amazigh-Kultur",
      es: "Cultura Amazigh",
      zh: "阿马齐格文化",
    },
    subtitle: {
      en: "Mint Tea, Village Tables & Craftsmanship",
      fr: "Thé à la Menthe, Tables Familiales & Artisanat",
      de: "Minztee, Dorfküche & Handwerkskunst",
      es: "Té a la Menta, Mesas Familiares y Artesanía",
      zh: "薄荷茶、村落家宴与传统手作",
    },
    description: {
      en: "Spend real time in welcoming Amazigh homes: bake bread in a clay oven, prepare a slow-cooked family tagine, and meet local weavers and farmers.",
      fr: "Partagez un moment vrai dans des foyers amazighs : cuisez le pain au four en terre, préparez un tajine en famille et rencontrez les tisserandes locales.",
      de: "Verbringen Sie echte Zeit in gastfreundlichen Amazigh-Häusern: Brotbacken im Lehmofen, gemeinsames Tajine-Kochen und Begegnungen mit lokalen Weberinnen.",
      es: "Comparte tiempo real en hogares amazigh: hornea pan en horno de barro, cocina un tajín familiar y conoce a tejedoras y agricultores locales.",
      zh: "走进热情好客的阿马齐格家庭，在土窑烤制传统面包、亲手烹制塔吉锅家宴，并与当地织毯手艺人交流。",
    },
    seoDescription: {
      en: "Authentic Amazigh cultural experiences in Morocco: village lunches, Berber cooking classes, weekly souks, and artisan cooperatives.",
      fr: "Expériences culturelles amazighes authentiques au Maroc : déjeuners chez l’habitant, cours de cuisine berbère, souks locaux et coopératives.",
      de: "Authentische Amazigh-Kulturerlebnisse in Marokko: Mittagessen in Familien, Kochkurse, Wochenmärkte und Handwerkskooperativen.",
      es: "Experiencias culturales amazigh auténticas en Marruecos: comidas en familia, clases de cocina, mercados semanales y cooperativas locales.",
      zh: "真实摩洛哥阿马齐格文化体验：村落家庭午餐、传统烹饪课、乡村集市与手工艺合作社探访。",
    },
    highlights: {
      en: ["Family-Hosted Village Lunch", "Clay Oven Bread & Tagine", "Artisan & Souk Visits"],
      fr: ["Déjeuner en Famille au Village", "Pain au Feu de Bois & Tajine", "Visite de Souks & Artisans"],
      de: ["Mittagessen Bei Einer Familie", "Lehmofenbrot & Tajine", "Wochenmärkte & Handwerker"],
      es: ["Comida en Familia Local", "Pan en Horno de Barro y Tajín", "Zocos y Artesanos Locales"],
      zh: ["村落家庭午餐", "土窑烤面包与塔吉锅烹饪", "乡村集市与手艺人拜访"],
    },
    startingDuration: {
      en: "Half · Full Day",
      fr: "Demi-Journée · Journée",
      de: "Halb- · Ganztag",
      es: "Medio Día · Día Completo",
      zh: "半日 · 一日",
    },
  },
  {
    slug: "multiday-tours",
    image: "/images/gallery/mgoun-boutaghrar-red-cliffs-valley.jpg",
    title: {
      en: "Multi-Day Tours & Private Trips",
      fr: "Circuits Plusieurs Jours & Voyages Privés",
      de: "Mehrtagesreisen & Privattouren",
      es: "Tours de Varios Días y Viajes Privados",
      zh: "多日深度游与私人定制",
    },
    shortTitle: {
      en: "Multi-Day & Private",
      fr: "Circuits Privés",
      de: "Mehrtagesreisen",
      es: "Viajes Privados",
      zh: "私人多日游",
    },
    subtitle: {
      en: "Kasbahs, Valleys, Sahara & Imperial Cities",
      fr: "Kasbahs, Vallées, Sahara & Villes Impériales",
      de: "Kasbahs, Täler, Sahara & Königsstädte",
      es: "Kasbahs, Valles, Sáhara y Ciudades Imperiales",
      zh: "古堡、峡谷、撒哈拉与皇城环线",
    },
    description: {
      en: "Travel across Morocco at your own pace with a private driver and guide, linking Marrakech, Aït Benhaddou, Dadès Valley, Merzouga, Fes, and the Atlantic coast.",
      fr: "Traversez le Maroc à votre rythme avec chauffeur et guide privés, de Marrakech à Aït Benhaddou, la vallée du Dadès, Merzouga, Fès et la côte atlantique.",
      de: "Reisen Sie im eigenen Tempo mit privatem Fahrer und Guide von Marrakesch über Aït Benhaddou, das Dadès-Tal und Merzouga bis nach Fès und an den Atlantik.",
      es: "Recorre Marruecos a tu ritmo con conductor y guía privado, uniendo Marrakech, Aït Benhaddou, el Valle del Dadès, Merzouga, Fez y la costa atlántica.",
      zh: "配备专属司机与向导，按自己的步调串联马拉喀什、阿伊特本哈杜、达德斯峡谷、梅尔祖卡、菲斯与大西洋海岸。",
    },
    seoDescription: {
      en: "Tailor-made multi-day private tours in Morocco connecting Marrakech, High Atlas kasbahs, Sahara desert, Fes, and Essaouira.",
      fr: "Circuits privés sur mesure de plusieurs jours au Maroc reliant Marrakech, les kasbahs du Haut Atlas, le Sahara, Fès et Essaouira.",
      de: "Maßgeschneiderte private Mehrtagesreisen durch Marokko von Marrakesch über Kasbahs und die Sahara bis nach Fès und Essaouira.",
      es: "Circuitos privados a medida de varios días por Marruecos uniendo Marrakech, kasbahs del Atlas, Sáhara, Fez y Essaouira.",
      zh: "摩洛哥私人定制多日深度环线，连接马拉喀什、高阿特拉斯古堡、撒哈拉沙漠、菲斯与索维拉。",
    },
    highlights: {
      en: ["100% Private & Flexible", "Handpicked Riads & Camps", "Dedicated Local Driver"],
      fr: ["100% Privé & Flexible", "Riads & Camps Choisis", "Chauffeur Local Dédié"],
      de: ["100% Privat & Flexibel", "Handverlesene Riads & Camps", "Eigener Lokaler Fahrer"],
      es: ["100% Privado y Flexible", "Riads y Campamentos Seleccionados", "Conductor Local Dedicado"],
      zh: ["100% 私密灵活", "精选里亚德与沙漠营地", "专属当地司机向导"],
    },
    startingDuration: {
      en: "3 – 12 Days",
      fr: "3 – 12 Jours",
      de: "3 – 12 Tage",
      es: "3 – 12 Días",
      zh: "3 – 12天",
    },
  },
];

const defaultIncluded: LocalizedList = {
  en: [
    "Private air-conditioned transport from your riad or hotel",
    "Licensed local Amazigh guide from our family team",
    "Freshly prepared traditional meal & Moroccan mint tea",
    "Flexible stops and direct WhatsApp support",
  ],
  fr: [
    "Transport privé climatisé depuis votre riad ou hôtel",
    "Guide local amazigh diplômé de notre équipe familiale",
    "Repas traditionnel fraîchement préparé & thé à la menthe",
    "Arrêts flexibles et suivi WhatsApp direct",
  ],
  de: [
    "Privater klimatisierter Transfer ab Ihrem Riad oder Hotel",
    "Lizenzierter lokaler Amazigh-Guide aus unserem Familienteam",
    "Frisch zubereitete traditionelle Mahlzeit & marokkanischer Minztee",
    "Flexible Stopps und direkter WhatsApp-Kontakt",
  ],
  es: [
    "Transporte privado con aire acondicionado desde tu riad u hotel",
    "Guía local amazigh titulado de nuestro equipo familiar",
    "Comida tradicional recién hecha y té marroquí a la menta",
    "Paradas flexibles y apoyo directo por WhatsApp",
  ],
  zh: [
    "里亚德/酒店往返私人空调专车接送",
    "家族团队持证当地阿马齐格向导全程陪同",
    "现做摩洛哥传统餐食与山间薄荷茶",
    "沿途灵活停靠与全程 WhatsApp 贴心联络",
  ],
};

const defaultExcluded: LocalizedList = {
  en: ["Personal travel insurance", "Optional drinks & personal purchases", "Gratuities (always optional)"],
  fr: ["Assurance voyage personnelle", "Boissons hors repas & achats personnels", "Pourboires (toujours libres)"],
  de: ["Persönliche Reiseversicherung", "Zusätzliche Getränke & persönliche Ausgaben", "Trinkgelder (freiwillig)"],
  es: ["Seguro personal de viaje", "Bebidas adicionales y gastos personales", "Propinas (siempre opcionales)"],
  zh: ["个人旅行保险", "额外饮品与个人消费", "小费（自愿原则）"],
};

const rawExcursions: RawExcursion[] = [
  {
    id: "exc-ait-bougmez-valley",
    slug: "ait-bougmez-happy-valley-trek",
    category: "atlas-hiking",
    priceEur: 220,
    image: "/images/excursions/ait-bougmez-happy-valley-trek.jpg",
    galleryImages: [
      "/images/gallery/sidi-moussa-hilltop-granary-valley.jpg",
      "/images/gallery/sidi-moussa-ighrem-granary-closeup.jpg",
      "/images/gallery/ait-bougmez-happy-valley-overlook.jpg",
      "/images/gallery/ait-bougmez-valley-floor-trekkers.jpg",
      "/images/gallery/ait-bougmez-earthen-village-homes.jpg",
      "/images/gallery/ait-bougmez-traditional-kasbah-tower.jpg",
      "/images/gallery/ait-bougmez-mudbrick-village-alley.jpg",
    ],
    featured: true,
    title: {
      en: "Aït Bougmez “Happy Valley” & Mountain Villages Trek",
      fr: "Trek dans la Vallée Heureuse d’Aït Bougmez",
      de: "Wanderung im „Glücklichen Tal“ von Aït Bougmez",
      es: "Trekking en el Valle Feliz de Aït Bougmez",
      zh: "艾特布格梅兹“幸福山谷”村落徒步",
    },
    duration: {
      en: "2 Days / 1 Night",
      fr: "2 Jours / 1 Nuit",
      de: "2 Tage / 1 Nacht",
      es: "2 Días / 1 Noche",
      zh: "2天1晚",
    },
    location: {
      en: "Aït Bougmez · Central High Atlas",
      fr: "Aït Bougmez · Haut Atlas Central",
      de: "Aït Bougmez · Zentraler Hoher Atlas",
      es: "Aït Bougmez · Alto Atlas Central",
      zh: "高阿特拉斯中部 · 艾特布格梅兹",
    },
    groupType: {
      en: "Private",
      fr: "Privé",
      de: "Privat",
      es: "Privado",
      zh: "私人团",
    },
    difficulty: {
      en: "Moderate",
      fr: "Modéré",
      de: "Mittel",
      es: "Moderado",
      zh: "中等",
    },
    summary: {
      en: "Walk through our home valley in the Central High Atlas, visiting terraced walnut fields, historic Sidi Moussa granary, and staying in a warm family gîte.",
      fr: "Découvrez notre vallée natale au cœur du Haut Atlas central : champs en terrasses, grenier collectif de Sidi Moussa et nuit dans un gîte familial chaleureux.",
      de: "Erwandern Sie unser Heimattal im zentralen Hohen Atlas mit Walnussterrassen, dem historischen Speicher von Sidi Moussa und Übernachtung in einem familiären Gästehaus.",
      es: "Camina por nuestro valle natal en el Alto Atlas central, visitando terrazas de nogales, el granero de Sidi Moussa y alojándote en una casa rural familiar.",
      zh: "走进我们家族世代生活的高阿特拉斯山谷，探访核桃梯田、古老的西迪穆萨山顶粮仓，并入住温暖的家族山谷客栈。",
    },
    highlights: {
      en: [
        "Guided walk through our home valley of Aït Bougmez",
        "Climb to the centuries-old Sidi Moussa hilltop granary",
        "Dinner and overnight stay in a traditional family mountain house",
      ],
      fr: [
        "Randonnée guidée dans notre vallée natale d’Aït Bougmez",
        "Montée au grenier historique de Sidi Moussa",
        "Dîner maison et nuit dans un gîte familial de montagne",
      ],
      de: [
        "Geführte Wanderung durch unser Heimattal Aït Bougmez",
        "Aufstieg zum historischen Bergspeicher Sidi Moussa",
        "Hausgemachtes Abendessen und Übernachtung im familiären Berggästehaus",
      ],
      es: [
        "Caminata guiada por nuestro valle natal de Aït Bougmez",
        "Subida al histórico granero de Sidi Moussa",
        "Cena casera y noche en una casa de montaña familiar",
      ],
      zh: [
        "深度漫步家族家乡艾特布格梅兹山谷",
        "登顶俯瞰数百年历史的西迪穆萨山顶粮仓",
        "在传统山谷家庭客栈享用晚餐并过夜",
      ],
    },
    itinerary: {
      en: [
        { step: "Day 1", title: "Marrakech to Aït Bougmez Valley", detail: "Scenic drive through Azilal into the Happy Valley, welcome mint tea, and an afternoon walk through earthen villages and apple orchards." },
        { step: "Day 2", title: "Sidi Moussa Granary & Ridge Trail", detail: "Morning climb to the ancient hilltop granary with wide mountain views, family tagine lunch, and relaxed return toward Marrakech." },
      ],
      fr: [
        { step: "Jour 1", title: "De Marrakech à la vallée d’Aït Bougmez", detail: "Route panoramique par Azilal jusqu’à la Vallée Heureuse, thé de bienvenue et balade entre villages de terre et vergers." },
        { step: "Jour 2", title: "Grenier de Sidi Moussa & Sentiers de Crête", detail: "Montée matinale au grenier historique avec vue panoramique sur la vallée, déjeuner familial puis retour paisible vers Marrakech." },
      ],
      de: [
        { step: "Tag 1", title: "Von Marrakesch ins Tal von Aït Bougmez", detail: "Panoramafahrt über Azilal ins Glückliche Tal, Begrüßungstee und Nachmittagsspaziergang durch Lehmdörfer und Obstgärten." },
        { step: "Tag 2", title: "Sidi Moussa Speicher & Höhenweg", detail: "Morgendlicher Aufstieg zum historischen Speicher mit weitem Bergblick, Familienessen und entspannte Rückfahrt nach Marrakesch." },
      ],
      es: [
        { step: "Día 1", title: "De Marrakech al Valle de Aït Bougmez", detail: "Ruta escénica por Azilal hasta el Valle Feliz, té de bienvenida y paseo por aldeas de adobe y huertos de manzanos." },
        { step: "Día 2", title: "Granero de Sidi Moussa y Sendero de Altura", detail: "Subida por la mañana al antiguo granero con vistas al valle, comida familiar y regreso tranquilo hacia Marrakech." },
      ],
      zh: [
        { step: "第1天", title: "马拉喀什前往艾特布格梅兹山谷", detail: "经阿齐拉勒沿观景山路进入幸福山谷，品尝欢迎薄荷茶，午后漫步夯土村落与果园。" },
        { step: "第2天", title: "西迪穆萨古粮仓与山脊小径", detail: "清晨徒步登顶百年粮仓俯瞰全谷风光，享用山谷家宴后轻松返回马拉喀什。" },
      ],
    },
    included: defaultIncluded,
    excluded: defaultExcluded,
  },
  {
    id: "exc-imlil-valleys",
    slug: "imlil-high-atlas-valleys-trek",
    category: "atlas-hiking",
    priceEur: 85,
    image: "/images/excursions/imlil-high-atlas-valleys-trek.jpg",
    galleryImages: [
      "/images/excursions/imlil-high-atlas-valleys-trek.jpg",
      "/images/gallery/high-atlas-mountain-guide-trail.jpg",
      "/images/gallery/high-atlas-green-terraced-valley.jpg",
      "/images/gallery/high-atlas-loaded-white-pack-mule.jpg",
      "/images/gallery/atlas-guide-scouting-binoculars.jpg",
      "/images/gallery/high-atlas-ridge-panorama.jpg",
    ],
    featured: true,
    title: {
      en: "Imlil & Three Valleys Day Trek",
      fr: "Randonnée d’une Journée à Imlil & Trois Vallées",
      de: "Tageswanderung Imlil & Drei Täler",
      es: "Excursión de Senderismo por Imlil y Tres Valles",
      zh: "伊姆利尔与高阿特拉斯三谷一日徒步",
    },
    duration: {
      en: "1 Full Day",
      fr: "1 Journée",
      de: "1 Ganzer Tag",
      es: "1 Día Completo",
      zh: "1天",
    },
    location: {
      en: "Imlil · High Atlas Foothills",
      fr: "Imlil · Haut Atlas",
      de: "Imlil · Hoher Atlas",
      es: "Imlil · Alto Atlas",
      zh: "高阿特拉斯 · 伊姆利尔",
    },
    groupType: {
      en: "Private / Small Group",
      fr: "Privé / Petit Groupe",
      de: "Privat / Kleingruppe",
      es: "Privado / Grupo Pequeño",
      zh: "私人 / 小团",
    },
    difficulty: {
      en: "Moderate",
      fr: "Modéré",
      de: "Mittel",
      es: "Moderado",
      zh: "中等",
    },
    summary: {
      en: "Hike terraced mountain paths beneath Mount Toubkal, pass waterfalls and juniper ridges, and share a fresh tagine lunch on a quiet Amazigh rooftop.",
      fr: "Marchez sur les sentiers en terrasses au pied du Toubkal, passez près des cascades et savourez un tajine maison sur une terrasse amazighe.",
      de: "Wandern Sie auf Terrassenwegen unterhalb des Toubkal vorbei an Wasserfällen und genießen Sie eine frische Tajine auf einer ruhigen Dachterrasse.",
      es: "Camina por senderos en terrazas bajo el monte Toubkal, cruza cascadas y disfruta de un tajín recién hecho en una terraza amazigh.",
      zh: "在图卜卡勒峰脚下徒步穿行于梯田山道与清泉瀑布之间，在安静的阿马齐格露台享用现做塔吉锅午餐。",
    },
    highlights: {
      en: ["Direct pickup from Marrakech", "Certified mountain guide", "Panoramic village terrace lunch"],
      fr: ["Prise en charge depuis Marrakech", "Guide de montagne diplômé", "Déjeuner sur terrasse panoramique"],
      de: ["Abholung direkt in Marrakesch", "Zertifizierter Bergführer", "Mittagessen auf einer Panoramaterrasse"],
      es: ["Recogida directa en Marrakech", "Guía de montaña titulado", "Almuerzo en terraza panorámica"],
      zh: ["马拉喀什酒店专车接送", "持证山地向导陪同", "山村全景露台传统午餐"],
    },
    itinerary: {
      en: [
        { step: "Morning", title: "Drive to Imlil & Valley Trail", detail: "Depart Marrakech at 8:30 AM, pass Tahanaout and Asni valleys, then meet your local guide in Imlil for a scenic hike through Armed and Tizi Mzik trails." },
        { step: "Afternoon", title: "Rooftop Tagine & Quiet Return", detail: "Enjoy mint tea and a freshly cooked family lunch facing the peaks before walking down through walnut groves and returning to Marrakech by late afternoon." },
      ],
      fr: [
        { step: "Matin", title: "Route vers Imlil & Sentiers de Vallée", detail: "Départ de Marrakech à 8h30 par Tahanaout et Asni, rencontre avec votre guide à Imlil puis marche sur les sentiers d’Aremd." },
        { step: "Après-midi", title: "Tajine en Terrasse & Retour", detail: "Thé à la menthe et déjeuner familial face aux sommets avant de redescendre sous les noyers et rentrer à Marrakech en fin d’après-midi." },
      ],
      de: [
        { step: "Vormittag", title: "Fahrt nach Imlil & Bergpfade", detail: "Abfahrt um 8:30 Uhr in Marrakesch über Tahanaout und Asni nach Imlil, geführte Wanderung durch Bergdörfer und Pässe." },
        { step: "Nachmittag", title: "Dachterrassen-Lunch & Rückfahrt", detail: "Minztee und frische Tajine mit Gipfelblick, anschließend gemütlicher Abstieg durch Walnussgärten zurück nach Marrakesch." },
      ],
      es: [
        { step: "Mañana", title: "Camino a Imlil y Senderos de Montaña", detail: "Salida de Marrakech a las 8:30 por Tahanaout y Asni, encuentro con tu guía en Imlil y caminata entre aldeas de montaña." },
        { step: "Tarde", title: "Almuerzo en Terraza y Regreso", detail: "Té a la menta y almuerzo casero frente a las cumbres antes de descender entre nogales y volver a Marrakech por la tarde." },
      ],
      zh: [
        { step: "上午", title: "前往伊姆利尔与山谷徒步", detail: "上午8:30自马拉喀什出发，经阿斯尼河谷抵达伊姆利尔，在向导带领下沿山谷与村落小径徒步。" },
        { step: "下午", title: "露台塔吉锅午餐与返程", detail: "面向群峰享用薄荷茶与新鲜家常午餐，午后穿过核桃林缓缓下山并返回马拉喀什。" },
      ],
    },
    included: defaultIncluded,
    excluded: defaultExcluded,
  },
  {
    id: "exc-agafay-sunset",
    slug: "agafay-stone-desert-sunset-dinner",
    category: "desert-adventures",
    priceEur: 95,
    image: "/images/excursions/agafay-stone-desert-sunset-dinner.jpg",
    galleryImages: [
      "/images/excursions/agafay-stone-desert-sunset-dinner.jpg",
      "/images/gallery/sahara-camel-caravan-dusk-dunes.jpg",
      "/images/gallery/sahara-guide-walking-with-camels.jpg",
      "/images/gallery/moroccan-group-outdoor-feast-table.jpg",
      "/images/gallery/moroccan-outdoor-carpet-meal-sharing.jpg",
      "/images/gallery/moroccan-rug-salon-group-gathering.jpg",
    ],
    featured: true,
    title: {
      en: "Agafay Desert Sunset Camel Ride & Dinner",
      fr: "Coucher de Soleil, Dromadaire & Dîner à Agafay",
      de: "Agafay-Wüste Sonnenuntergang, Kamelritt & Dinner",
      es: "Atardecer en el Desierto de Agafay con Camello y Cena",
      zh: "阿加菲沙漠日落骑骆驼与星空晚餐",
    },
    duration: {
      en: "Half Day (Evening)",
      fr: "Demi-Journée (Soirée)",
      de: "Halbtag (Abend)",
      es: "Medio Día (Tarde-Noche)",
      zh: "半日（傍晚）",
    },
    location: {
      en: "Agafay Desert · Near Marrakech",
      fr: "Désert d’Agafay · Près de Marrakech",
      de: "Agafay-Wüste · Bei Marrakesch",
      es: "Desierto de Agafay · Cerca de Marrakech",
      zh: "马拉喀什近郊 · 阿加菲石漠",
    },
    groupType: {
      en: "Private / Small Group",
      fr: "Privé / Petit Groupe",
      de: "Privat / Kleingruppe",
      es: "Privado / Grupo Pequeño",
      zh: "私人 / 小团",
    },
    difficulty: {
      en: "Easy",
      fr: "Facile",
      de: "Leicht",
      es: "Fácil",
      zh: "轻松",
    },
    summary: {
      en: "Leave Marrakech for the quiet stone hills of Agafay facing the High Atlas, ride camels in golden light, and share a lantern-lit dinner around the fire.",
      fr: "Quittez Marrakech pour les collines calmes d’Agafay face au Haut Atlas, balade à dos de dromadaire au coucher du soleil et dîner aux lanternes près du feu.",
      de: "Entfliehen Sie Marrakesch in die stillen Steinhügel von Agafay mit Blick auf den Hohen Atlas, Kamelritt im Abendlicht und Abendessen am Lagerfeuer.",
      es: "Sal de Marrakech hacia las colinas serenas de Agafay frente al Alto Atlas, paseo en camello al caer el sol y cena junto al fuego bajo las estrellas.",
      zh: "远离马拉喀什喧嚣，前往遥望高阿特拉斯山脉的阿加菲荒漠，在金色余晖中骑骆驼漫步，并在篝火灯笼旁共享摩洛哥晚餐。",
    },
    highlights: {
      en: ["Golden-hour camel ride", "3-course traditional Moroccan dinner", "Fireside stargazing & local music"],
      fr: ["Balade en dromadaire au coucher du soleil", "Dîner marocain traditionnel 3 plats", "Veillée autour du feu sous les étoiles"],
      de: ["Kamelritt zum Sonnenuntergang", "Traditionelles 3-Gänge-Abendessen", "Sternenhimmel und Lagerfeuer"],
      es: ["Paseo en camello al atardecer", "Cena tradicional marroquí de 3 platos", "Velada junto al fuego bajo las estrellas"],
      zh: ["日落黄金时段骑骆驼", "三道式传统摩洛哥晚餐", "篝火观星与当地民谣"],
    },
    itinerary: {
      en: [
        { step: "Late Afternoon", title: "Escape to Agafay Hills", detail: "45-minute private drive from Marrakech into quiet desert plateaus, welcomed with mint tea as the sun lowers over the Atlas." },
        { step: "Evening", title: "Sunset Ride & Lantern Dinner", detail: "Gentle camel walk across the ridge followed by a three-course dinner by the fire under a clear evening sky." },
      ],
      fr: [
        { step: "Fin d’après-midi", title: "Départ vers les collines d’Agafay", detail: "45 minutes de route privée depuis Marrakech, accueil au thé à la menthe face au soleil déclinant sur l’Atlas." },
        { step: "Soirée", title: "Balade au Coucher du Soleil & Dîner", detail: "Promenade paisible en dromadaire suivie d’un dîner traditionnel autour du feu sous le ciel étoilé." },
      ],
      de: [
        { step: "Spätnachmittag", title: "Fahrt in die Hügel von Agafay", detail: "45 Minuten Privatfahrt ab Marrakesch, Empfang mit Minztee, während die Sonne über dem Atlas sinkt." },
        { step: "Abend", title: "Kamelritt & Abendessen am Feuer", detail: "Ruhiger Kamelritt über die Hügel und anschließendes Drei-Gänge-Dinner im Laternenlicht unter Sternen." },
      ],
      es: [
        { step: "Final de la tarde", title: "Rumbo a las colinas de Agafay", detail: "45 minutos en vehículo privado desde Marrakech y bienvenida con té a la menta mientras cae la tarde sobre el Atlas." },
        { step: "Noche", title: "Paseo al Atardecer y Cena junto al Fuego", detail: "Paseo tranquilo en camello seguido de una cena tradicional de tres platos bajo un cielo estrellado." },
      ],
      zh: [
        { step: "傍晚", title: "前往阿加菲荒漠丘陵", detail: "从马拉喀什乘专车约45分钟抵达静谧营地，伴着阿特拉斯日落品尝欢迎薄荷茶。" },
        { step: "夜晚", title: "日落骑行与篝火星空晚宴", detail: "骑骆驼轻缓穿行沙石丘陵，随后在点点灯光与篝火旁享用三道式摩洛哥晚宴。" },
      ],
    },
    included: defaultIncluded,
    excluded: defaultExcluded,
  },
  {
    id: "exc-merzouga-sahara",
    slug: "merzouga-erg-chebbi-luxury-camp",
    category: "desert-adventures",
    priceEur: 420,
    image: "/images/excursions/merzouga-erg-chebbi-luxury-camp.jpg",
    galleryImages: [
      "/images/gallery/sahara-sculpted-golden-sand-dunes.jpg",
      "/images/gallery/merzouga-camel-caravan-long-shadows.jpg",
      "/images/gallery/merzouga-camel-caravan-twilight-dunes.jpg",
      "/images/gallery/merzouga-camels-golden-sunrise-dunes.jpg",
      "/images/gallery/merzouga-camels-resting-orange-dunes.jpg",
      "/images/gallery/sahara-footprints-along-dune-ridge.jpg",
      "/images/gallery/sahara-camel-caravan-dusk-dunes.jpg",
    ],
    featured: true,
    title: {
      en: "Merzouga Erg Chebbi Sahara & Desert Camp",
      fr: "Sahara d’Erg Chebbi à Merzouga & Camp de Charme",
      de: "Merzouga Erg Chebbi Sahara & Wüstencamp",
      es: "Sáhara de Erg Chebbi en Merzouga y Campamento",
      zh: "梅尔祖卡撒哈拉沙丘与星空营地三日游",
    },
    duration: {
      en: "3 Days / 2 Nights",
      fr: "3 Jours / 2 Nuits",
      de: "3 Tage / 2 Nächte",
      es: "3 Días / 2 Noches",
      zh: "3天2晚",
    },
    location: {
      en: "Merzouga · Erg Chebbi Sahara",
      fr: "Merzouga · Sahara d’Erg Chebbi",
      de: "Merzouga · Erg Chebbi Sahara",
      es: "Merzouga · Sáhara de Erg Chebbi",
      zh: "梅尔祖卡 · 撒哈拉大沙漠",
    },
    groupType: {
      en: "Private",
      fr: "Privé",
      de: "Privat",
      es: "Privado",
      zh: "私人团",
    },
    difficulty: {
      en: "All Levels",
      fr: "Tous Niveaux",
      de: "Alle Niveaus",
      es: "Todos los Niveles",
      zh: "适合所有人群",
    },
    summary: {
      en: "Cross the Tizi n’Tichka pass, kasbah valleys, and Todra Gorge to reach the golden dunes of Erg Chebbi for camel trekking and a comfortable ensuite desert camp.",
      fr: "Franchissez le col du Tizi n’Tichka, les vallées de kasbahs et les gorges du Todra jusqu’aux dunes dorées d’Erg Chebbi pour une nuit en camp tout confort.",
      de: "Überqueren Sie den Tizi-n’Tichka-Pass, Kasbah-Täler und die Todra-Schlucht bis zu den goldenen Dünen von Erg Chebbi mit komfortablem Wüstencamp.",
      es: "Cruza el puerto de Tizi n’Tichka, los valles de kasbahs y las gargantas del Todra hasta las dunas de Erg Chebbi con campamento privado.",
      zh: "翻越提济恩提什卡山口，途经古堡河谷与托德拉峡谷，深入梅尔祖卡金色沙丘体验骑骆驼与独立卫浴星空营地。",
    },
    highlights: {
      en: ["Private comfortable vehicle & driver", "Sunset camel ride into Erg Chebbi", "Private ensuite tent & sunrise views"],
      fr: ["Véhicule privé confortable & chauffeur", "Dromadaire au coucher du soleil", "Tente privée avec salle de bain & lever du soleil"],
      de: ["Komfortables Privatfahrzeug & Fahrer", "Kamelritt in die Dünen von Erg Chebbi", "Privates Zelt mit Bad & Sonnenaufgang"],
      es: ["Vehículo privado y conductor", "Paseo en camello en Erg Chebbi", "Tienda privada con baño y amanecer"],
      zh: ["全程私人专车与司机向导", "骑骆驼深入梅尔祖卡沙丘看日落", "独立卫浴帐篷营地与沙漠日出"],
    },
    itinerary: {
      en: [
        { step: "Day 1", title: "High Atlas, Aït Benhaddou & Dadès Valley", detail: "Cross the High Atlas pass, explore the earthen ksar of Aït Benhaddou, and spend the night in a quiet valley guesthouse." },
        { step: "Day 2", title: "Todra Gorge to Erg Chebbi Dunes", detail: "Walk beneath the towering canyon walls of Todra before reaching Merzouga for a sunset camel trek into your desert camp." },
        { step: "Day 3", title: "Sahara Sunrise & Scenic Return", detail: "Wake early for sunrise over the dunes, enjoy breakfast in camp, and return smoothly to Marrakech or onward to Fes." },
      ],
      fr: [
        { step: "Jour 1", title: "Haut Atlas, Aït Benhaddou & Vallée du Dadès", detail: "Passage par le Haut Atlas, visite du ksar d’Aït Benhaddou et nuit dans une maison d’hôtes paisible dans la vallée." },
        { step: "Jour 2", title: "Gorges du Todra & Dunes d’Erg Chebbi", detail: "Balade dans les gorges du Todra puis arrivée à Merzouga pour rejoindre votre camp en dromadaire au coucher du soleil." },
        { step: "Jour 3", title: "Lever du Soleil au Sahara & Retour", detail: "Lever du soleil sur les dunes, petit-déjeuner au camp puis retour vers Marrakech ou continuation vers Fès." },
      ],
      de: [
        { step: "Tag 1", title: "Hoher Atlas, Aït Benhaddou & Dadès-Tal", detail: "Fahrt über den Hohen Atlas, Besuch der Lehmfestung Aït Benhaddou und Übernachtung in einem ruhigen Gästehaus im Tal." },
        { step: "Tag 2", title: "Todra-Schlucht bis Erg Chebbi", detail: "Spaziergang durch die hohen Felswände von Todra und Weiterfahrt nach Merzouga zum Kamelritt ins Wüstencamp." },
        { step: "Tag 3", title: "Sonnenaufgang in der Sahara & Rückfahrt", detail: "Früher Sonnenaufgang über den Dünen, Frühstück im Camp und entspannte Rückreise nach Marrakesch oder weiter nach Fès." },
      ],
      es: [
        { step: "Día 1", title: "Alto Atlas, Aït Benhaddou y Valle del Dadès", detail: "Cruce del Alto Atlas, visita a la kasbah de Aït Benhaddou y noche en un alojamiento tranquilo en el valle." },
        { step: "Día 2", title: "Gargantas del Todra y Dunas de Erg Chebbi", detail: "Paseo entre los acantilados del Todra y llegada a Merzouga para adentrarte en camello hasta tu campamento." },
        { step: "Día 3", title: "Amanecer en el Sáhara y Regreso", detail: "Amanecer sobre las dunas, desayuno en el campamento y regreso a Marrakech o continuación hacia Fez." },
      ],
      zh: [
        { step: "第1天", title: "高阿特拉斯、阿伊特本哈杜与达德斯河谷", detail: "翻越山路探访世界遗产夯土古堡阿伊特本哈杜，当晚入住宁静的河谷特色客栈。" },
        { step: "第2天", title: "托德拉峡谷前往梅尔祖卡沙丘", detail: "漫步壮观的托德拉红岩峡谷，傍晚抵达梅尔祖卡骑骆驼进入沙漠营地。" },
        { step: "第3天", title: "撒哈拉日出与返程", detail: "清晨欣赏沙丘日出并享用营地早餐，随后舒适返回马拉喀什或前往菲斯。" },
      ],
    },
    included: defaultIncluded,
    excluded: defaultExcluded,
  },
  {
    id: "exc-amazigh-table",
    slug: "amazigh-village-immersion-cooking",
    category: "amazigh-culture",
    priceEur: 85,
    image: "/images/excursions/amazigh-village-immersion-cooking.jpg",
    galleryImages: [
      "/images/excursions/amazigh-village-immersion-cooking.jpg",
      "/images/gallery/ait-bougmez-amazigh-woman-smile.jpg",
      "/images/gallery/amazigh-village-street-welcome.jpg",
      "/images/gallery/moroccan-group-outdoor-feast-table.jpg",
      "/images/gallery/moroccan-rug-salon-group-gathering.jpg",
      "/images/gallery/high-atlas-carved-wooden-stone-door.jpg",
    ],
    featured: true,
    title: {
      en: "Amazigh Village Immersion & Family Cooking",
      fr: "Immersion en Village Amazigh & Cuisine en Famille",
      de: "Amazigh-Dorfbegegnung & Familien-Kochkurs",
      es: "Inmersión en Aldea Amazigh y Cocina Familiar",
      zh: "阿马齐格村落深度体验与家庭烹饪课",
    },
    duration: {
      en: "1 Full Day",
      fr: "1 Journée",
      de: "1 Ganzer Tag",
      es: "1 Día Completo",
      zh: "1天",
    },
    location: {
      en: "High Atlas Villages · Ourika & Asni",
      fr: "Villages du Haut Atlas · Ourika & Asni",
      de: "Dörfer im Hohen Atlas · Ourika & Asni",
      es: "Aldeas del Alto Atlas · Ourika y Asni",
      zh: "高阿特拉斯山村 · 乌里卡与阿斯尼",
    },
    groupType: {
      en: "Private",
      fr: "Privé",
      de: "Privat",
      es: "Privado",
      zh: "私人团",
    },
    difficulty: {
      en: "Easy",
      fr: "Facile",
      de: "Leicht",
      es: "Fácil",
      zh: "轻松",
    },
    summary: {
      en: "Walk a lively local weekly souk, bake tafarnout bread in a traditional clay oven, pour mountain mint tea, and cook a clay-pot tagine with an Amazigh family.",
      fr: "Parcourez un souk rural animé, cuisez le pain tafarnout au four en terre, préparez le thé à la menthe et cuisinez un tajine avec une famille amazighe.",
      de: "Besuchen Sie einen lebendigen Wochenmarkt, backen Sie Tafarnout-Brot im Lehmofen und kochen Sie gemeinsam mit einer Amazigh-Familie eine Tajine.",
      es: "Recorre un zoco semanal local, hornea pan tafarnout en horno de barro, prepara té a la menta y cocina un tajín con una familia amazigh.",
      zh: "逛一逛充满烟火气的当地乡村集市，在土窑烤制传统面包，与阿马齐格家庭一同沏山间薄荷茶并烹制陶锅塔吉锅。",
    },
    highlights: {
      en: ["Local market & spice walk", "Hands-on bread & tagine cooking", "Women’s argan cooperative visit"],
      fr: ["Visite du souk local", "Atelier pain traditionnel & tajine", "Coopérative féminine d’argan"],
      de: ["Besuch eines lokalen Wochenmarkts", "Gemeinsames Brotbacken & Tajine-Kochen", "Frauen-Argankooperative"],
      es: ["Recorrido por el mercado local", "Taller de pan tradicional y tajín", "Visita a cooperativa femenina de argán"],
      zh: ["当地市集采买体验", "手工烤面包与塔吉锅烹饪", "探访当地女性阿甘油合作社"],
    },
    itinerary: {
      en: [
        { step: "Morning", title: "Village Market & Family Welcome", detail: "Pick up fresh seasonal vegetables at a rural souk, then arrive at an Amazigh family courtyard overlooking the peaks for warm mint tea." },
        { step: "Afternoon", title: "Cooking Together & Slow Tea", detail: "Bake traditional bread, cook your clay-pot tagine together, share lunch on woven rugs, and stroll quietly through the village lanes." },
      ],
      fr: [
        { step: "Matin", title: "Souk Rural & Accueil en Famille", detail: "Achat de légumes de saison au marché local puis accueil au thé à la menthe dans une cour amazighe face aux montagnes." },
        { step: "Après-midi", title: "Cuisine Partagée & Balade au Village", detail: "Préparation du pain et du tajine en terre cuite, repas partagé sur des tapis tissés puis promenade tranquille dans le village." },
      ],
      de: [
        { step: "Vormittag", title: "Wochenmarkt & Empfang bei der Familie", detail: "Gemeinsamer Einkauf frischer Zutaten auf dem Dorfmarkt, danach Minztee im sonnigen Innenhof einer Amazigh-Familie." },
        { step: "Nachmittag", title: "Gemeinsames Kochen & Dorfspaziergang", detail: "Brotbacken und Tajine-Kochen, gemeinsames Essen auf handgewebten Teppichen und ein ruhiger Spaziergang durch das Dorf." },
      ],
      es: [
        { step: "Mañana", title: "Mercado Rural y Bienvenida Familiar", detail: "Compra de verduras frescas en un zoco local y llegada al patio de una familia amazigh con vistas a las montañas." },
        { step: "Tarde", title: "Cocina Compartida y Paseo por la Aldea", detail: "Elaboración de pan y tajín en barro, almuerzo compartido y paseo relajado por los callejones de la aldea." },
      ],
      zh: [
        { step: "上午", title: "乡村集市与农家欢迎茶", detail: "在当地乡村集市挑选新鲜时蔬，随后前往面向群山的阿马齐格农家小院品茶歇息。" },
        { step: "下午", title: "亲手烹制家宴与村落漫步", detail: "体验土窑烤面包与慢炖塔吉锅，围坐手工织毯共进午餐，午后悠闲散步村间小巷。" },
      ],
    },
    included: defaultIncluded,
    excluded: defaultExcluded,
  },
  {
    id: "exc-kasbahs-sahara",
    slug: "marrakech-kasbahs-dades-sahara-4-days",
    category: "multiday-tours",
    priceEur: 560,
    image: "/images/excursions/marrakech-kasbahs-dades-sahara-4-days.jpg",
    galleryImages: [
      "/images/excursions/marrakech-kasbahs-dades-sahara-4-days.jpg",
      "/images/gallery/high-atlas-earthen-kasbah-towers.jpg",
      "/images/gallery/high-atlas-stone-lane-kasbah.jpg",
      "/images/gallery/sahara-loaded-camels-dune-crest.jpg",
      "/images/gallery/sahara-desert-4x4-expedition-crew.jpg",
      "/images/gallery/sahara-sculpted-golden-sand-dunes.jpg",
      "/images/gallery/morocco-valley-shade-group-picnic.jpg",
    ],
    featured: true,
    title: {
      en: "Kasbahs, Valleys & Sahara Private Circuit",
      fr: "Circuit Privé Kasbahs, Vallées & Sahara",
      de: "Private Rundreise Kasbahs, Täler & Sahara",
      es: "Circuito Privado de Kasbahs, Valles y Sáhara",
      zh: "古堡、河谷与撒哈拉4日私人环线",
    },
    duration: {
      en: "4 Days / 3 Nights",
      fr: "4 Jours / 3 Nuits",
      de: "4 Tage / 3 Nächte",
      es: "4 Días / 3 Noches",
      zh: "4天3晚",
    },
    location: {
      en: "Marrakech · Aït Benhaddou · Dadès · Sahara",
      fr: "Marrakech · Aït Benhaddou · Dadès · Sahara",
      de: "Marrakesch · Aït Benhaddou · Dadès · Sahara",
      es: "Marrakech · Aït Benhaddou · Dadès · Sáhara",
      zh: "马拉喀什 · 阿伊特本哈杜 · 达德斯 · 撒哈拉",
    },
    groupType: {
      en: "Private",
      fr: "Privé",
      de: "Privat",
      es: "Privado",
      zh: "私人团",
    },
    difficulty: {
      en: "All Levels",
      fr: "Tous Niveaux",
      de: "Alle Niveaus",
      es: "Todos los Niveles",
      zh: "适合所有人群",
    },
    summary: {
      en: "An unhurried four-day private journey linking UNESCO Kasbah Aït Benhaddou, Rose Valley, Todra Gorge, palm oases, and the golden dunes of Merzouga.",
      fr: "Un voyage privé de quatre jours sans précipitation reliant Aït Benhaddou, la vallée des Roses, les gorges du Todra, les palmeraies et Merzouga.",
      de: "Eine entspannte viertägige Privatreise durch Aït Benhaddou, das Rosental, die Todra-Schlucht, Palmenoasen und die Dünen von Merzouga.",
      es: "Un viaje privado de cuatro días sin prisas uniendo Aït Benhaddou, el Valle de las Rosas, Todra, los palmerales y las dunas de Merzouga.",
      zh: "从容不迫的四天私人专车之旅，串联世界遗产阿伊特本哈杜古堡、玫瑰谷、托德拉峡谷、棕榈绿洲与梅尔祖卡沙丘。",
    },
    highlights: {
      en: ["Handpicked kasbah riads & desert camp", "Private English/French/Spanish-speaking driver", "Unrushed daily pace through southern oases"],
      fr: ["Riads de charme & camp dans le désert", "Chauffeur privé francophone / anglophone", "Rythme serein à travers les oasis du sud"],
      de: ["Ausgewählte Kasbah-Riads & Wüstencamp", "Privater mehrsprachiger Fahrer", "Entspanntes Reisetempo durch die Oasen des Südens"],
      es: ["Riads con encanto y campamento privado", "Conductor privado en español, inglés o francés", "Ritmo tranquilo por los oasis del sur"],
      zh: ["精选古堡特色里亚德与沙漠营地", "专属多语司机全程服务", "节奏舒适深入摩洛哥南方绿洲"],
    },
    itinerary: {
      en: [
        { step: "Day 1", title: "High Atlas & Kasbah Aït Benhaddou", detail: "Drive over the High Atlas mountain pass with tea stops, exploring the historic earthen fortress of Aït Benhaddou." },
        { step: "Day 2", title: "Rose Valley & Dadès Gorge", detail: "Continue through Skoura palm groves and Rose Valley into dramatic red canyon scenery for a quiet night in Dadès." },
        { step: "Day 3", title: "Todra Canyon & Merzouga Dunes", detail: "Stroll along Todra River oasis before entering Erg Chebbi dunes by camel for dinner and a starry night in camp." },
        { step: "Day 4", title: "Draa Oasis Route & Return", detail: "Sunrise over the dunes and scenic drive via Alnif and Draa palm valleys back to Marrakech." },
      ],
      fr: [
        { step: "Jour 1", title: "Haut Atlas & Kasbah d’Aït Benhaddou", detail: "Traversée du Haut Atlas avec pauses panoramiques puis visite du célèbre ksar d’Aït Benhaddou." },
        { step: "Jour 2", title: "Vallée des Roses & Gorges du Dadès", detail: "Palmeraie de Skoura, vallée des Roses et canyons rouges du Dadès pour une soirée calme." },
        { step: "Jour 3", title: "Todra & Dunes de Merzouga", detail: "Promenade dans l’oasis du Todra puis arrivée à Merzouga pour une nuit étoilée en bivouac." },
        { step: "Jour 4", title: "Vallée du Draa & Retour", detail: "Lever du soleil sur les dunes puis retour panoramique par les palmeraies du Draa jusqu’à Marrakech." },
      ],
      de: [
        { step: "Tag 1", title: "Hoher Atlas & Kasbah Aït Benhaddou", detail: "Über den Gebirgspass des Hohen Atlas bis zur historischen Lehmfestung Aït Benhaddou." },
        { step: "Tag 2", title: "Rosental & Dadès-Schlucht", detail: "Durch die Palmenoase von Skoura und das Rosental in die roten Felslandschaften des Dadès." },
        { step: "Tag 3", title: "Todra-Schlucht & Merzouga", detail: "Spaziergang an der Todra-Oase, danach Kamelritt in die Dünen von Erg Chebbi und Nacht im Wüstencamp." },
        { step: "Tag 4", title: "Draa-Tal & Rückfahrt", detail: "Sonnenaufgang über den Dünen und landschaftlich reizvolle Rückreise durch das Draa-Tal nach Marrakesch." },
      ],
      es: [
        { step: "Día 1", title: "Alto Atlas y Kasbah Aït Benhaddou", detail: "Ruta por el puerto de montaña del Alto Atlas hasta la histórica fortaleza de adobe de Aït Benhaddou." },
        { step: "Día 2", title: "Valle de las Rosas y Gargantas del Dadès", detail: "Paso por el palmeral de Skoura y el Valle de las Rosas hasta los cañones rojizos del Dadès." },
        { step: "Día 3", title: "Todra y Dunas de Merzouga", detail: "Paseo por el oasis del Todra y entrada en camello a Erg Chebbi para cenar y dormir bajo las estrellas." },
        { step: "Día 4", title: "Valle del Draa y Regreso", detail: "Amanecer sobre las dunas y regreso panorámico por los palmerales del Draa hacia Marrakech." },
      ],
      zh: [
        { step: "第1天", title: "高阿特拉斯与阿伊特本哈杜古堡", detail: "沿高阿特拉斯盘山公路前行，探访著名夯土村落阿伊特本哈杜。" },
        { step: "第2天", title: "玫瑰谷与达德斯峡谷", detail: "穿过斯库拉棕榈绿洲与玫瑰谷，入住红岩环抱的达德斯河谷。" },
        { step: "第3天", title: "托德拉峡谷与梅尔祖卡沙丘", detail: "漫步托德拉绿洲峡谷，傍晚骑骆驼深入撒哈拉沙丘享用星空晚宴。" },
        { step: "第4天", title: "德拉河谷绿洲返程", detail: "欣赏沙漠日出后经德拉河谷绵延的棕榈绿洲返回马拉喀什。" },
      ],
    },
    included: defaultIncluded,
    excluded: defaultExcluded,
  },
  {
    id: "exc-grand-morocco",
    slug: "grand-morocco-private-expedition-8-days",
    category: "multiday-tours",
    priceEur: 1290,
    image: "/images/excursions/grand-morocco-private-expedition-8-days.jpg",
    galleryImages: [
      "/images/excursions/grand-morocco-private-expedition-8-days.jpg",
      "/images/gallery/ait-bougmez-happy-valley-panorama.jpg",
      "/images/gallery/mgoun-boutaghrar-red-cliffs-valley.jpg",
      "/images/gallery/sahara-camel-caravan-dusk-dunes.jpg",
      "/images/gallery/sahara-traveler-overlooking-dunes.jpg",
      "/images/gallery/morocco-atlantic-coastal-cliff-trek.jpg",
      "/images/gallery/morocco-coastal-dunes-caidal-camp.jpg",
    ],
    featured: false,
    title: {
      en: "Grand Morocco Private Tour: Atlas, Sahara & Cities",
      fr: "Grand Voyage Privé au Maroc : Atlas, Sahara & Cités",
      de: "Große Marokko-Privatreise: Atlas, Sahara & Städte",
      es: "Gran Viaje Privado por Marruecos: Atlas, Sáhara y Ciudades",
      zh: "摩洛哥8日私人全景深度之旅",
    },
    duration: {
      en: "8 Days / 7 Nights",
      fr: "8 Jours / 7 Nuits",
      de: "8 Tage / 7 Nächte",
      es: "8 Días / 7 Noches",
      zh: "8天7晚",
    },
    location: {
      en: "Marrakech · Aït Bougmez · Sahara · Fes · Essaouira",
      fr: "Marrakech · Aït Bougmez · Sahara · Fès · Essaouira",
      de: "Marrakesch · Aït Bougmez · Sahara · Fès · Essaouira",
      es: "Marrakech · Aït Bougmez · Sáhara · Fez · Essaouira",
      zh: "马拉喀什 · 艾特布格梅兹 · 撒哈拉 · 菲斯 · 索维拉",
    },
    groupType: {
      en: "Private",
      fr: "Privé",
      de: "Privat",
      es: "Privado",
      zh: "私人团",
    },
    difficulty: {
      en: "All Levels",
      fr: "Tous Niveaux",
      de: "Alle Niveaus",
      es: "Todos los Niveles",
      zh: "适合所有人群",
    },
    summary: {
      en: "Our flagship private itinerary uniting High Atlas mountain valleys, Sahara dunes, historic Fes medina, and the breezy Atlantic ramparts of Essaouira.",
      fr: "Notre grand circuit privé réunissant les vallées du Haut Atlas, les dunes du Sahara, la médina historique de Fès et la brise atlantique d’Essaouira.",
      de: "Unsere umfassende Privatreise verbindet die Täler des Hohen Atlas, die Dünen der Sahara, die Altstadt von Fès und die Atlantikküste von Essaouira.",
      es: "Nuestro gran viaje privado que combina los valles del Alto Atlas, las dunas del Sáhara, la medina histórica de Fez y la brisa atlántica de Essaouira.",
      zh: "将高阿特拉斯山谷、撒哈拉沙漠、菲斯千年古城与大西洋海风之城索维拉融为一体的旗舰级私人定制行程。",
    },
    highlights: {
      en: ["Custom itinerary built around your flights", "Boutique riads & private desert camp", "Seamless Atlas, desert & coastal variety"],
      fr: ["Itinéraire adapté à vos vols", "Riads de charme & camp privé au désert", "Équilibre entre montagne, désert et océan"],
      de: ["Abgestimmt auf Ihre Flugzeiten", "Handverlesene Riads & privates Wüstencamp", "Vielfalt aus Gebirge, Wüste und Küste"],
      es: ["Itinerario adaptado a tus vuelos", "Riads seleccionados y campamento privado", "Equilibrio entre montaña, desierto y océano"],
      zh: ["根据航班灵活定制行程", "精选精品里亚德与私人沙漠营地", "一次饱览高山、沙漠、古城与海岸"],
    },
    itinerary: {
      en: [
        { step: "Days 1–2", title: "Marrakech & High Atlas Valleys", detail: "Settle into a serene Marrakech riad, then spend a full day walking and dining in the High Atlas." },
        { step: "Days 3–5", title: "Kasbah Road to Erg Chebbi Sahara", detail: "Journey via Aït Benhaddou and Dadès Gorge into the Sahara dunes for two unforgettable southern evenings." },
        { step: "Days 6–8", title: "Fes Medina or Atlantic Essaouira", detail: "Tailor your final days between Fes’s artisan medina or the relaxed coastal alleys of Essaouira before departure." },
      ],
      fr: [
        { step: "Jours 1–2", title: "Marrakech & Vallées du Haut Atlas", detail: "Installation dans un riad calme à Marrakech puis journée de marche et déjeuner en montagne." },
        { step: "Jours 3–5", title: "Route des Kasbahs jusqu’au Sahara", detail: "Traversée par Aït Benhaddou et le Dadès jusqu’aux dunes d’Erg Chebbi pour deux soirées inoubliables dans le sud." },
        { step: "Jours 6–8", title: "Médina de Fès ou Essaouira sur l’Atlantique", detail: "Terminez selon vos envies entre la médina artisanale de Fès ou la douceur côtière d’Essaouira." },
      ],
      de: [
        { step: "Tage 1–2", title: "Marrakesch & Täler des Hohen Atlas", detail: "Ankunft in einem ruhigen Riad in Marrakesch und ein ganzer Tag beim Wandern und Essen im Hohen Atlas." },
        { step: "Tage 3–5", title: "Straße der Kasbahs bis in die Sahara", detail: "Über Aït Benhaddou und das Dadès-Tal bis in die Dünen von Erg Chebbi." },
        { step: "Tage 6–8", title: "Altstadt von Fès oder Küstenstadt Essaouira", detail: "Gestalten Sie Ihre letzten Tage nach Wunsch zwischen der historischen Medina von Fès oder der Atlantikküste von Essaouira." },
      ],
      es: [
        { step: "Días 1–2", title: "Marrakech y Valles del Alto Atlas", detail: "Llegada a un riad tranquilo en Marrakech y jornada completa caminando y comiendo en el Alto Atlas." },
        { step: "Días 3–5", title: "Ruta de las Kasbahs hasta el Sáhara", detail: "Viaje por Aït Benhaddou y el Dadès hasta las dunas de Erg Chebbi." },
        { step: "Días 6–8", title: "Medina de Fez o Costa de Essaouira", detail: "Adapta los últimos días entre los artesanos de Fez o el ambiente marinero de Essaouira." },
      ],
      zh: [
        { step: "第1–2天", title: "马拉喀什与高阿特拉斯山谷", detail: "入住静谧的马拉喀什里亚德，并安排一整天深入高阿特拉斯徒步与品尝农家料理。" },
        { step: "第3–5天", title: "古堡大道前往撒哈拉沙丘", detail: "经阿伊特本哈杜与达德斯峡谷进入梅尔祖卡，体验两晚难忘的摩洛哥南方风情。" },
        { step: "第6–8天", title: "菲斯古城或大西洋索维拉", detail: "收官行程可在菲斯传统手工艺老城与海风徐徐的索维拉之间自由搭配。" },
      ],
    },
    included: defaultIncluded,
    excluded: defaultExcluded,
  },
  {
    id: "marrakech-high-atlas-8-day-mountain-biking",
    slug: "marrakech-high-atlas-8-day-mountain-biking",
    category: "multiday-tours",
    priceEur: 1150,
    image: "/images/excursions/marrakech-high-atlas-8-day-mountain-biking.jpg",
    galleryImages: [
      "/images/excursions/marrakech-high-atlas-8-day-mountain-biking.jpg",
      "/images/gallery/morocco-outdoor-adventure-group-helmets.jpg",
      "/images/gallery/high-atlas-alpine-plateau.jpg",
      "/images/gallery/atlas-canyon-stone-ledge-trail.jpg",
      "/images/gallery/high-atlas-green-terraced-valley.jpg",
      "/images/gallery/atlas-peak-golden-sunset-clouds.jpg",
    ],
    featured: true,
    title: {
      en: "8-Day Marrakech & High Atlas Mountain Biking Tour",
      fr: "Circuit VTT 8 Jours : Marrakech & Haut Atlas",
      de: "8-tägige Mountainbike-Tour: Marrakesch & Hoher Atlas",
      es: "Tour en Bicicleta de Montaña de 8 Días: Marrakech y Alto Atlas",
      zh: "马拉喀什与高阿特拉斯8日山地骑行之旅",
    },
    duration: {
      en: "8 Days",
      fr: "8 Jours",
      de: "8 Tage",
      es: "8 Días",
      zh: "8天",
    },
    location: {
      en: "Marrakech · High Atlas & Aït Bougmez Valley",
      fr: "Marrakech · Haut Atlas & Vallée d’Aït Bougmez",
      de: "Marrakesch · Hoher Atlas & Aït-Bougmez-Tal",
      es: "Marrakech · Alto Atlas y Valle de Aït Bougmez",
      zh: "马拉喀什 · 高阿特拉斯与艾特布格梅兹山谷",
    },
    groupType: {
      en: "Private · Customizable per Group Size",
      fr: "Privé · Tarif Modulable Selon le Groupe",
      de: "Privat · Anpassbar nach Gruppengröße",
      es: "Privado · Personalizable según Grupo",
      zh: "私人团 · 按人数灵活定制报价",
    },
    difficulty: {
      en: "Challenging",
      fr: "Soutenu",
      de: "Anspruchsvoll",
      es: "Exigente",
      zh: "挑战级",
    },
    summary: {
      en: "A guided 8-day mountain biking journey starting in Marrakech and crossing into the High Atlas and Aït Bougmez Valley. Ride mountain passes, rural tracks, and Amazigh village trails with local support, traditional mountain guesthouses (gîtes) or camps, and authentic Moroccan meals. Base rate is customizable per group size.",
      fr: "Un itinéraire VTT guidé de 8 jours au départ de Marrakech vers le Haut Atlas et la vallée d’Aït Bougmez. Parcourez cols de montagne, pistes rurales et sentiers de villages amazighs avec encadrement local, nuits en gîtes de montagne ou bivouacs et repas marocains authentiques. Tarif de base modulable selon la taille du groupe.",
      de: "Eine geführte 8-tägige Mountainbike-Reise ab Marrakesch in den Hohen Atlas und das Aït-Bougmez-Tal. Fahren Sie über Gebirgspässe, Naturpisten und Wege durch Amazigh-Dörfer mit lokaler Begleitung, Übernachtungen in traditionellen Berggîtes oder Camps sowie authentischer marokkanischer Küche. Basispreis flexibel je nach Gruppengröße.",
      es: "Una travesía guiada de 8 días en bicicleta de montaña con salida desde Marrakech hacia el Alto Atlas y el valle de Aït Bougmez. Pedalea por puertos de montaña, pistas rurales y senderos entre aldeas amazigh con apoyo local, estancias en gîtes tradicionales o campamentos y comidas locales auténticas. Tarifa base personalizable según el tamaño del grupo.",
      zh: "从马拉喀什出发、深入高阿特拉斯山脉与艾特布格梅兹山谷的8日向导山地骑行之旅。在本地团队保障下穿越高山山口、乡间土路与阿马齐格村落步道，入住传统山地旅舍（Gîtes）或营地并品尝地道摩洛哥餐食。基础价格可根据团队人数灵活定制。",
    },
    highlights: {
      en: [
        "Guided 8-day mountain biking expedition starting from Marrakech into the High Atlas and Aït Bougmez Valley",
        "Ride scenic mountain passes, rural dirt tracks, and traditional Amazigh village trails with local route support",
        "Stay in authentic mountain guesthouses (gîtes) or camps and enjoy freshly prepared Moroccan meals",
        "Flexible private departure with pricing customizable according to your group size",
      ],
      fr: [
        "Expédition VTT guidée de 8 jours au départ de Marrakech vers le Haut Atlas et la vallée d’Aït Bougmez",
        "Parcours sur cols d’altitude, pistes rurales et sentiers de villages amazighs avec accompagnement local",
        "Séjours en gîtes de montagne traditionnels ou campements avec repas locaux authentiques",
        "Départ privé modulable avec tarif ajusté selon la taille de votre groupe",
      ],
      de: [
        "Geführte 8-tägige Mountainbike-Expedition ab Marrakesch in den Hohen Atlas und das Aït-Bougmez-Tal",
        "Abwechslungsreiche Gebirgspässe, ländliche Naturpisten und Pfade durch Amazigh-Dörfer mit lokalem Support",
        "Übernachtungen in traditionellen Berggîtes oder Camps mit authentischen marokkanischen Mahlzeiten",
        "Flexibler Privattermin mit individuell an die Gruppengröße angepasstem Preis",
      ],
      es: [
        "Travesía guiada de 8 días en MTB desde Marrakech hacia el Alto Atlas y el valle de Aït Bougmez",
        "Recorridos por puertos de montaña, pistas rurales y senderos entre pueblos amazigh con apoyo local",
        "Alojamiento en gîtes tradicionales de montaña o campamentos con auténtica gastronomía local",
        "Salida privada flexible con precio personalizable según el número de participantes",
      ],
      zh: [
        "从马拉喀什启程、深入高阿特拉斯山与艾特布格梅兹山谷的8日向导山地骑行",
        "在本地后勤保障下骑行高山山口、乡野土路与传统阿马齐格村落小径",
        "入住原生态山地旅舍（Gîtes）或营地，享用新鲜烹制的地道摩洛哥料理",
        "灵活私人成团，报价可根据您的团队人数定制调整",
      ],
    },
    itinerary: {
      en: [
        {
          step: "Day 1",
          title: "Arrival in Marrakech & Trip Briefing",
          detail: "Meet our team in Marrakech for your welcome, route briefing, and bike and gear preparation ahead of the mountain stages.",
        },
        {
          step: "Day 2",
          title: "Transfer to High Atlas Foothills & Warm-Up Ride",
          detail: "Leave Marrakech by vehicle toward the High Atlas foothills, unload bikes, and enjoy an initial warm-up ride on rural mountain tracks.",
        },
        {
          step: "Day 3",
          title: "Riding Across High Atlas Scenery Toward Aït Bougmez",
          detail: "Climb and ride through sweeping High Atlas mountain landscapes along quiet tracks connecting toward the Aït Bougmez area.",
        },
        {
          step: "Day 4",
          title: "Aït Bougmez Valley Trails & Traditional Villages",
          detail: "Spend a full day riding across the terraced tracks and earthen Amazigh villages of the Aït Bougmez Valley, with time for local tea and lunch.",
        },
        {
          step: "Day 5",
          title: "High-Altitude Pass & Panoramic Valley Loop",
          detail: "Tackle a rewarding high-altitude pass and mountain valley loop offering wide panoramic views over the surrounding Atlas peaks.",
        },
        {
          step: "Day 6",
          title: "Rugged Mountain Terrain & Rural Settlements",
          detail: "Continue along scenic off-road mountain stages winding through rugged highland terrain and remote rural settlements.",
        },
        {
          step: "Day 7",
          title: "Final Riding Stage & Return Transfer to Marrakech",
          detail: "Complete your final riding stage through the Atlas foothills before transferring back by road to Marrakech for the evening.",
        },
        {
          step: "Day 8",
          title: "Departure or Onward Transfer from Marrakech",
          detail: "Enjoy a relaxed morning in Marrakech followed by your departure or onward transfer as planned.",
        },
      ],
      fr: [
        {
          step: "Jour 1",
          title: "Arrivée à Marrakech & Briefing",
          detail: "Accueil par notre équipe à Marrakech, présentation de l’itinéraire et préparation des vélos et de l’équipement avant le départ.",
        },
        {
          step: "Jour 2",
          title: "Transfert vers les Contreforts du Haut Atlas & Mise en Jambes",
          detail: "Transfert routier depuis Marrakech vers les premiers reliefs du Haut Atlas, suivi d’une première sortie VTT d’échauffement sur pistes rurales.",
        },
        {
          step: "Jour 3",
          title: "Ascension dans le Haut Atlas vers Aït Bougmez",
          detail: "Progression à VTT à travers les grands paysages de montagne du Haut Atlas en direction de la région d’Aït Bougmez.",
        },
        {
          step: "Jour 4",
          title: "Pistes & Villages Traditionnels d’Aït Bougmez",
          detail: "Journée complète de VTT à la découverte des sentiers et villages amazighs traditionnels de la vallée d’Aït Bougmez.",
        },
        {
          step: "Jour 5",
          title: "Col d’Altitude & Boucle Panoramique",
          detail: "Étape sportive sur un col d’altitude et une boucle de vallée offrant des panoramas ouverts sur les reliefs de l’Atlas.",
        },
        {
          step: "Jour 6",
          title: "Reliefs Montagneux & Hameaux Ruraux",
          detail: "Continuation scénique à travers des terrains montagneux escarpés et des hameaux reculés sur pistes tout-terrain.",
        },
        {
          step: "Jour 7",
          title: "Dernière Étape VTT & Retour vers Marrakech",
          detail: "Dernière sortie à vélo dans les contreforts de l’Atlas puis transfert retour par la route vers Marrakech.",
        },
        {
          step: "Jour 8",
          title: "Départ ou Transfert depuis Marrakech",
          detail: "Matinée libre puis transfert de départ ou poursuite de votre séjour depuis Marrakech.",
        },
      ],
      de: [
        {
          step: "Tag 1",
          title: "Ankunft in Marrakesch & Briefing",
          detail: "Begrüßung durch unser Team in Marrakesch, Tourenbesprechung sowie Vorbereitung von Bikes und Ausrüstung.",
        },
        {
          step: "Tag 2",
          title: "Transfer in die Ausläufer des Hohen Atlas & Einfahrtour",
          detail: "Transfer von Marrakesch in die Ausläufer des Hohen Atlas und erste gemeinsame Warm-up-Etappe auf ländlichen Pisten.",
        },
        {
          step: "Tag 3",
          title: "Durch den Hohen Atlas Richtung Aït Bougmez",
          detail: "Anspruchsvoller Anstieg und abwechslungsreiche Etappe durch eindrucksvolle Gebirgslandschaften Richtung Aït Bougmez.",
        },
        {
          step: "Tag 4",
          title: "Trails & Dörfer im Aït-Bougmez-Tal",
          detail: "Ganztägige Mountainbike-Etappe über Pisten und Pfade durch die traditionellen Amazigh-Dörfer des Aït-Bougmez-Tals.",
        },
        {
          step: "Tag 5",
          title: "Hochgebirgspass & Panorama-Rundtour",
          detail: "Fordernde Pass- und Talschleife mit weiten Panoramablicken über die umliegenden Gipfel des Hohen Atlas.",
        },
        {
          step: "Tag 6",
          title: "Schroffes Bergterrain & Ländliche Siedlungen",
          detail: "Landschaftlich reizvolle Fortsetzung über raue Gebirgspisten und abgelegene Bergdörfer.",
        },
        {
          step: "Tag 7",
          title: "Abschlussetappe & Rücktransfer nach Marrakesch",
          detail: "Letzte Fahretappe durch das Vorgebirge des Atlas, anschließend Rücktransfer auf der Straße nach Marrakesch.",
        },
        {
          step: "Tag 8",
          title: "Abreise oder Weiterreise ab Marrakesch",
          detail: "Entspannter Ausklang in Marrakesch und geplanter Transfer zur Abreise oder Weiterreise.",
        },
      ],
      es: [
        {
          step: "Día 1",
          title: "Llegada a Marrakech y Sesión Informativa",
          detail: "Encuentro con nuestro equipo en Marrakech, presentación de la ruta y preparación del equipo y las bicicletas.",
        },
        {
          step: "Día 2",
          title: "Traslado al Pie del Alto Atlas y Ruta Inicial",
          detail: "Traslado por carretera desde Marrakech hacia las estribaciones del Alto Atlas y primera etapa de calentamiento por pistas rurales.",
        },
        {
          step: "Día 3",
          title: "Ascenso por el Alto Atlas hacia Aït Bougmez",
          detail: "Jornada de ascenso y pedaleo entre amplios paisajes montañosos del Alto Atlas rumbo a la zona de Aït Bougmez.",
        },
        {
          step: "Día 4",
          title: "Senderos y Aldeas del Valle de Aït Bougmez",
          detail: "Día completo recorriendo las pistas del valle de Aït Bougmez y sus aldeas amazigh tradicionales.",
        },
        {
          step: "Día 5",
          title: "Puerto de Altura y Ruta Circular Panorámica",
          detail: "Etapa exigente por un paso de montaña y recorrido circular con amplias vistas panorámicas del Atlas.",
        },
        {
          step: "Día 6",
          title: "Terreno Montañoso y Poblados Rurales",
          detail: "Continuación escénica atravesando terreno abrupto de montaña y tranquilos asentamientos rurales.",
        },
        {
          step: "Día 7",
          title: "Última Etapa y Regreso a Marrakech",
          detail: "Última jornada de ciclismo de montaña seguida del traslado de vuelta por carretera hacia Marrakech.",
        },
        {
          step: "Día 8",
          title: "Salida o Traslado desde Marrakech",
          detail: "Despedida y salida o traslado posterior desde Marrakech según tu itinerario.",
        },
      ],
      zh: [
        {
          step: "第1天",
          title: "抵达马拉喀什与行程说明",
          detail: "在马拉喀什与本地向导团队会合，进行路线讲解、骑行装备检查与出发前准备。",
        },
        {
          step: "第2天",
          title: "乘车前往高阿特拉斯山麓与热身骑行",
          detail: "乘车离开马拉喀什进入高阿特拉斯山麓，随后在乡间山地土路上开展首日热身骑行。",
        },
        {
          step: "第3天",
          title: "骑行穿越高阿特拉斯前往艾特布格梅兹方向",
          detail: "沿静谧山道爬升骑行，穿梭于壮阔的高阿特拉斯山地风光中，逐步驶向艾特布格梅兹地区。",
        },
        {
          step: "第4天",
          title: "艾特布格梅兹山谷步道与传统村落骑行",
          detail: "全天深入艾特布格梅兹山谷土路与传统阿马齐格夯土村落，途中享用当地薄荷茶与午餐。",
        },
        {
          step: "第5天",
          title: "高海拔山口与山谷全景环线",
          detail: "挑战高海拔山口与山谷环线骑行，饱览高阿特拉斯连绵群峰的开阔全景。",
        },
        {
          step: "第6天",
          title: "崎岖山地路段与偏远乡野聚落",
          detail: "继续沿风景壮丽的越野山道前行，穿行于崎岖高地与宁静的乡村聚落之间。",
        },
        {
          step: "第7天",
          title: "收官骑行赛段与乘车返回马拉喀什",
          detail: "完成阿特拉斯山麓的最后一段骑行后，乘车沿公路返回马拉喀什休息。",
        },
        {
          step: "第8天",
          title: "马拉喀什送行或继续后续行程",
          detail: "在马拉喀什轻松用完早餐后，按计划安排返程或前往下一站。",
        },
      ],
    },
    included: {
      en: [
        "Experienced local mountain biking & Atlas guide",
        "Planned ground transfers from and back to Marrakech",
        "Accommodations in traditional mountain guesthouses (gîtes) / camps during the tour",
        "Meals specified in the itinerary package",
      ],
      fr: [
        "Guide local expérimenté de montagne et VTT",
        "Transferts routiers prévus au départ et au retour de Marrakech",
        "Hébergements en gîtes de montagne traditionnels ou campements pendant le circuit",
        "Repas prévus dans le programme",
      ],
      de: [
        "Erfahrener lokaler Berg- und Mountainbike-Guide",
        "Geplante Transfers ab und zurück nach Marrakesch",
        "Übernachtungen in traditionellen Berggîtes oder Camps während der Tour",
        "Im Paket enthaltene Mahlzeiten laut Reiseplan",
      ],
      es: [
        "Guía local experimentado de montaña y MTB",
        "Traslados terrestres planificados desde y hacia Marrakech",
        "Alojamiento en gîtes tradicionales de montaña o campamentos durante el recorrido",
        "Comidas especificadas en el paquete",
      ],
      zh: [
        "经验丰富的本地高山与山地骑行向导",
        "行程规划内的马拉喀什往返地面接送交通",
        "行程期间的传统山地旅舍（Gîtes）或营地住宿",
        "行程套餐内注明的餐饮安排",
      ],
    },
    excluded: {
      en: [
        "International or domestic flights",
        "Travel, medical, and mountain biking / off-road activity insurance",
        "Personal expenses and gratuities / tips",
        "Mountain bike rental and personal riding gear (unless explicitly arranged in your package)",
      ],
      fr: [
        "Vols internationaux ou intérieurs",
        "Assurance voyage, médicale et couverture VTT / sports de montagne",
        "Dépenses personnelles et pourboires",
        "Location de VTT et équipement cycliste personnel (sauf inclusion explicite sur demande)",
      ],
      de: [
        "Internationale oder nationale Flüge",
        "Reise-, Kranken- und Mountainbike-/Outdoor-Unfallversicherung",
        "Persönliche Ausgaben und Trinkgelder",
        "Mountainbike-Miete und persönliche Radausrüstung (sofern nicht ausdrücklich im Paket vereinbart)",
      ],
      es: [
        "Vuelos internacionales o nacionales",
        "Seguro de viaje, médico y de cobertura para ciclismo de montaña",
        "Gastos personales y propinas",
        "Alquiler de bicicleta de montaña y equipo personal (salvo que se incluya expresamente)",
      ],
      zh: [
        "国际及摩洛哥境内航班机票",
        "旅行保险、医疗保险及山地骑行/越野运动专项保险",
        "个人消费及向导/后勤小费",
        "山地自行车租赁与个人骑行装备（除非在定制方案中明确包含）",
      ],
    },
    goodToKnow: {
      en: [
        "Good physical fitness and prior off-road / mountain biking experience are strongly recommended.",
        "Weather and trail conditions in the High Atlas can change quickly at altitude; layered riding apparel is essential.",
        "Base price shown is indicative and customizable per group size — contact us for a tailored quote or bike rental coordination.",
      ],
      fr: [
        "Une bonne condition physique et une expérience préalable du VTT tout-terrain sont vivement recommandées.",
        "La météo et l’état des pistes dans le Haut Atlas peuvent évoluer rapidement en altitude : prévoyez des vêtements en couches.",
        "Le tarif de base affiché est indicatif et modulable selon la taille du groupe — contactez-nous pour un devis sur mesure ou la location de vélos.",
      ],
      de: [
        "Gute körperliche Kondition sowie vorherige Offroad- bzw. Mountainbike-Erfahrung werden ausdrücklich empfohlen.",
        "Wetter und Wegbedingungen im Hohen Atlas können sich in der Höhe rasch ändern – Funktionskleidung im Zwiebellook ist unerlässlich.",
        "Der angegebene Basispreis ist ein Richtwert und richtet sich nach der Gruppengröße – kontaktieren Sie uns für ein individuelles Angebot oder Bike-Verleih.",
      ],
      es: [
        "Se recomienda buena condición física y experiencia previa en ciclismo de montaña / terreno off-road.",
        "El clima y el estado de las pistas en el Alto Atlas pueden cambiar con rapidez en altura; es imprescindible llevar ropa por capas.",
        "El precio base es orientativo y personalizable según el tamaño del grupo; contáctanos para un presupuesto a medida o alquiler de bicicletas.",
      ],
      zh: [
        "强烈建议具备良好的体能储备及越野/山地骑行经验。",
        "高阿特拉斯山区海拔较高，天气与路况变化较快，请务必携带分层骑行防风保暖衣物。",
        "所示基础价格为参考价，可根据团队人数灵活定制；如需团体报价或协调山地车租赁，欢迎直接联系我们。",
      ],
    },
    gearChecklist: {
      en: [
        "Certified mountain biking helmet & full-finger MTB gloves",
        "Padded cycling shorts and breathable moisture-wicking jerseys",
        "Sturdy trail cycling shoes (flat or clipless per your pedals)",
        "Lightweight windproof & rain shell plus warm fleece for cool mountain evenings",
        "Hydration pack or water bottles (2L+ capacity)",
        "UV cycling sunglasses, high-SPF sunscreen & lip balm",
        "Personal spare tubes, multi-tool & energy snacks (if bringing your own bike)",
        "Small personal first-aid kit & valid travel/MTB insurance details",
      ],
      fr: [
        "Casque VTT homologué et gants longs de VTT",
        "Cuissard rembourré et maillots techniques respirants",
        "Chaussures VTT robustes adaptées à vos pédales",
        "Veste coupe-vent/imperméable légère et polaire chaude pour les soirées en altitude",
        "Sac d’hydratation ou bidons (capacité 2 L+)",
        "Lunettes de soleil UV, crème solaire SPF 50+ et baume à lèvres",
        "Chambres à air de rechange, multi-outil et barres énergétiques (si vélo personnel)",
        "Petite trousse de secours personnelle et attestation d’assurance VTT",
      ],
      de: [
        "Geprüfter Mountainbike-Helm & Langfinger-MTB-Handschuhe",
        "Gepolsterte Radhosen und atmungsaktive Funktions-Trikots",
        "Robuste MTB-Schuhe passend zu Ihren Pedalen",
        "Leichte Wind-/Regenjacke sowie warmes Fleece für kühle Bergabende",
        "Trinkrucksack oder Trinkflaschen (mind. 2 L)",
        "UV-Sportbrille, Sonnencreme LSF 50+ & Lippenbalsam",
        "Ersatzschläuche, Multitool & Energiesnacks (bei eigenem Bike)",
        "Kleines Erste-Hilfe-Set & Nachweis der Reise-/MTB-Versicherung",
      ],
      es: [
        "Casco homologado de MTB y guantes largos de ciclismo",
        "Culote acolchado y maillots técnicos transpirables",
        "Zapatillas resistentes de MTB acordes a tus pedales",
        "Chaqueta ligera cortavientos/impermeable y forro polar para las tardes frescas",
        "Mochila de hidratación o bidones (capacidad 2 L+)",
        "Gafas deportivas UV, protector solar SPF 50+ y bálsamo labial",
        "Cámaras de repuesto, multiherramienta y barritas energéticas (si traes tu bici)",
        "Pequeño botiquín personal y documentación del seguro de viaje/MTB",
      ],
      zh: [
        "认证山地骑行头盔与全指 MTB 骑行手套",
        "带垫骑行短裤与透气速干骑行服",
        "坚固耐穿的山地骑行鞋（适配您的脚踏）",
        "轻便防风防雨外套与高山傍晚保暖抓绒衣",
        "2L 以上容量水袋背包或水壶",
        "防紫外线骑行墨镜、高倍防晒霜与润唇膏",
        "个人备用内胎、便携组合工具及能量补给（若自带车辆）",
        "个人常备急救包及旅行/山地骑行保险凭证",
      ],
    },
  },
  {
    id: "ex-9",
    slug: "mgoun-7-day-trek",
    category: "atlas-hiking",
    priceEur: 620,
    image: "/images/excursions/mgoun-7-day-trek.jpg",
    galleryImages: [
      "/images/excursions/mgoun-7-day-trek.jpg",
      "/images/gallery/mgoun-tarkeddit-base-camp-snow-peaks.jpg",
      "/images/gallery/mgoun-summit-4071m-twin-marker.jpg",
      "/images/gallery/mgoun-summit-ridge-trekkers-ascent.jpg",
      "/images/gallery/mgoun-gorges-narrow-river-canyon.jpg",
      "/images/gallery/mgoun-gorges-trekkers-river-crossing.jpg",
      "/images/gallery/mgoun-gorges-towering-canyon-corridor.jpg",
    ],
    featured: true,
    title: {
      en: "7-Day M'Goun Trekking Adventure",
      fr: "Trek du M'Goun en 7 Jours (4 071 m)",
      de: "7-Tage-M'Goun-Trekking-Abenteuer (4.071 m)",
      es: "Trekking al Monte M'Goun en 7 Días (4.071 m)",
      zh: "姆贡峰 7 天高阿特拉斯山穿越徒步（4,071米）",
    },
    duration: {
      en: "7 Days / 6 Nights",
      fr: "7 Jours / 6 Nuits",
      de: "7 Tage / 6 Nächte",
      es: "7 Días / 6 Noches",
      zh: "7 天 / 6 晚",
    },
    location: {
      en: "Marrakech · Aït Bougmez · M'Goun (4,071 m) · M'Goun Gorges",
      fr: "Marrakech · Aït Bougmez · M'Goun (4 071 m) · Gorges du M'Goun",
      de: "Marrakesch · Aït Bougmez · M'Goun (4.071 m) · M'Goun-Schlucht",
      es: "Marrakech · Aït Bougmez · M'Goun (4.071 m) · Gargantas del M'Goun",
      zh: "马拉喀什 · 艾特布格梅兹 · 姆贡峰（4,071米）· 姆贡峡谷",
    },
    groupType: {
      en: "Private or Small Group",
      fr: "Privé ou Petit Groupe",
      de: "Privat oder Kleingruppe",
      es: "Privado o Grupo Reducido",
      zh: "私人或精品小团",
    },
    difficulty: {
      en: "Challenging",
      fr: "Soutenu",
      de: "Anspruchsvoll",
      es: "Exigente",
      zh: "挑战级",
    },
    overnightStyle: {
      en: "Mountain Bivouac Camps (Tents)",
      fr: "Bivouacs en Montagne (Tentes)",
      de: "Berg-Biwakcamps (Zelte)",
      es: "Campamentos de Montaña (Tiendas)",
      zh: "高山露营营地（双人帐篷）",
    },
    summary: {
      en: "Cross the Central High Atlas from Aït Bougmez to the Valley of Roses, summiting Mount M'Goun (4,071 m) and wading through the dramatic limestone canyons of the M'Goun Gorges with full muleteer and camp support.",
      fr: "Traversez le Haut Atlas central d'Aït Bougmez à la Vallée des Roses, gravissez le sommet du M'Goun (4 071 m) et parcourez les spectaculaires gorges du M'Goun avec équipe muletière et bivouacs organisés.",
      de: "Durchqueren Sie den zentralen Hohen Atlas von Aït Bougmez bis ins Rosental, besteigen Sie den M'Goun (4.071 m) und wandern Sie mit Maultier- und Camp-Unterstützung durch die beeindruckenden M'Goun-Schluchten.",
      es: "Cruza el Alto Atlas Central desde Aït Bougmez hasta el Valle de las Rosas, coronando el Monte M'Goun (4.071 m) y recorriendo las espectaculares gargantas del M'Goun con equipo de muleros y campamentos.",
      zh: "从艾特布格梅兹“幸福山谷”纵贯高阿特拉斯山脉至玫瑰谷，登顶摩洛哥著名高峰姆贡峰（4,071米），涉水穿越壮丽的姆贡大峡谷，全程配备骡队与高山营地后勤。",
    },
    highlights: {
      en: [
        "Summit Mount M'Goun (4,071 m) from the high Tarkedit Plateau (2,900 m)",
        "Cross Tarkedit Pass (3,400 m) after ascending from Aït Bougmez ('Happy Valley')",
        "Walk the scenic M'Goun Valley past Oulilimt, Aflafel Spring, and Imi N'Irkt",
        "Wade through the limestone M'Goun Gorges via Ifasfas Spring to Aguerzegua",
        "Descend into Kelaa M'Gouna (Valley of Roses) and return via Ouarzazate",
      ],
      fr: [
        "Ascension du sommet du M'Goun (4 071 m) depuis le plateau de Tarkedit (2 900 m)",
        "Franchissement du col de Tarkedit (3 400 m) depuis la vallée heureuse d'Aït Bougmez",
        "Descente de la vallée du M'Goun via Oulilimt, la source d'Aflafel et Imi N'Irkt",
        "Traversée aquatique des gorges du M'Goun par la source d'Ifasfas jusqu'à Aguerzegua",
        "Arrivée dans la Vallée des Roses (Kelaa M'Gouna) et retour via Ouarzazate",
      ],
      de: [
        "Gipfelbesteigung des M'Goun (4.071 m) vom Hochplateau Tarkedit (2.900 m)",
        "Überquerung des Tarkedit-Passes (3.400 m) ab dem Tal von Aït Bougmez",
        "Wanderung durch das M'Goun-Tal über Oulilimt, die Aflafel-Quelle und Imi N'Irkt",
        "Durchquerung der M'Goun-Schlucht mit Flussquerungen über die Ifasfas-Quelle nach Aguerzegua",
        "Abstieg nach Kelaa M'Gouna (Rosental) und Rückfahrt über Ouarzazate",
      ],
      es: [
        "Cumbre del Monte M'Goun (4.071 m) desde la meseta de Tarkedit (2.900 m)",
        "Paso del collado de Tarkedit (3.400 m) saliendo desde el valle de Aït Bougmez",
        "Recorrido por el valle del M'Goun pasando por Oulilimt, la fuente de Aflafel e Imi N'Irkt",
        "Travesía fluvial por las gargantas del M'Goun vía la fuente de Ifasfas hasta Aguerzegua",
        "Descenso hacia Kelaa M'Gouna (Valle de las Rosas) y regreso por Ouarzazate",
      ],
      zh: [
        "从塔尔凯迪特高原（2,900米）冲顶海拔 4,071 米的姆贡主峰",
        "自“幸福山谷”艾特布格梅兹出发，翻越海拔 3,400 米的塔尔凯迪特山口",
        "徒步风景如画的姆贡河谷，途经乌利利姆特、阿夫拉菲尔泉与伊米恩伊尔克特",
        "涉水穿越壮观的姆贡石灰岩峡谷，经伊法斯法斯泉抵达阿盖尔泽瓜",
        "步入玫瑰谷凯拉姆古纳，并经瓦尔扎扎特风景公路返回马拉喀什",
      ],
    },
    itinerary: {
      en: [
        {
          step: "Day 1",
          title: "Marrakech → Aït Bougmez → Azib N'Ikkis (+500 m)",
          detail:
            "Morning transfer from Marrakech via Azilal and the Tizi N'Tirghist Pass into Aït Bougmez ('Happy Valley'). Meet your local muleteer team and begin the opening hike up to the summer pastures of Azib N'Ikkis (Ikkis n'Arous), climbing +500 m. Overnight in mountain camp.",
        },
        {
          step: "Day 2",
          title: "Azib N'Ikkis → Tarkedit Pass (3,400 m) → Tarkedit Plateau (2,900 m)",
          detail:
            "Steady climb along rocky trails to the sweeping Tarkedit Pass (3,400 m) with commanding panoramas of the M'Goun ridge, followed by a descent to the broad high-altitude Tarkedit Plateau (2,900 m). Elevation: +1,050 m / -500 m. Overnight in camp.",
        },
        {
          step: "Day 3",
          title: "Mount M'Goun Summit (4,071 m) → Oulilimt Valley & Aflafel Spring",
          detail:
            "Early pre-dawn start for the ridge ascent to the summit of Mount M'Goun (4,071 m), rewarded by vast Central High Atlas and desert-horizon vistas. Long, scenic descent into the Oulilimt Valley near the Aflafel Spring. Elevation: +1,170 m / -1,470 m. Overnight in camp.",
        },
        {
          step: "Day 4",
          title: "Oulilimt Valley → M'Goun Valley → Imi N'Irkt (~4.5h)",
          detail:
            "Follow the crystalline streams down the M'Goun Valley past nomad camps, terraced fields, and traditional mud-brick hamlets to reach Imi N'Irkt. Walking time: ~4.5h. Overnight in camp.",
        },
        {
          step: "Day 5",
          title: "Imi N'Irkt → M'Goun Gorges & Ifasfas Spring → Aguerzegua (~5.5h)",
          detail:
            "Enter the dramatic limestone corridor of the M'Goun Gorges with refreshing riverbed water crossings along towering canyon walls, passing the clear Ifasfas Spring before emerging at the village of Aguerzegua. Walking time: ~5.5h. Overnight in camp.",
        },
        {
          step: "Day 6",
          title: "Aguerzegua → Valley of Roses & Kelaa M'Gouna (~6h / -500 m)",
          detail:
            "Final trekking stage descending gently along irrigated valley gardens, earthen kasbahs, and rose hedges toward Kelaa M'Gouna in the Valley of Roses. Walking time: ~6h, descent -500 m. Overnight in camp or valley guesthouse.",
        },
        {
          step: "Day 7",
          title: "Kelaa M'Gouna → Ouarzazate → Marrakech (~6.5h drive)",
          detail:
            "Bid farewell to your mountain crew and enjoy the scenic return drive via Ouarzazate and over the High Atlas mountains back to your hotel or riad in Marrakech (~6.5h drive).",
        },
      ],
      fr: [
        {
          step: "Jour 1",
          title: "Marrakech → Aït Bougmez → Azib N'Ikkis (+500 m)",
          detail:
            "Départ matinal de Marrakech via Azilal et le col de Tizi N'Tirghist vers Aït Bougmez (la « Vallée Heureuse »). Rencontre avec l'équipe muletière et première montée vers les bergeries d'Azib N'Ikkis (Ikkis n'Arous), +500 m de dénivelé. Nuit sous tente au campement.",
        },
        {
          step: "Jour 2",
          title: "Azib N'Ikkis → Col de Tarkedit (3 400 m) → Plateau de Tarkedit (2 900 m)",
          detail:
            "Montée régulière jusqu'au col de Tarkedit (3 400 m) offrant une vue majestueuse sur la crête du M'Goun, suivie de la descente vers le vaste plateau d'altitude de Tarkedit (2 900 m). Dénivelé : +1 050 m / -500 m. Nuit en bivouac.",
        },
        {
          step: "Jour 3",
          title: "Sommet du M'Goun (4 071 m) → Vallée d'Oulilimt & Source d'Aflafel",
          detail:
            "Départ matinal pour l'ascension par la crête jusqu'au sommet du M'Goun (4 071 m), avec panorama grandiose sur le Haut Atlas et les confins sahariens. Longue descente vers la vallée d'Oulilimt et la source d'Aflafel. Dénivelé : +1 170 m / -1 470 m. Nuit en bivouac.",
        },
        {
          step: "Jour 4",
          title: "Vallée d'Oulilimt → Vallée du M'Goun → Imi N'Irkt (~4h30)",
          detail:
            "Descente au fil de l'eau dans la vallée du M'Goun entre campements nomades, cultures en terrasses et villages de terre jusqu'à Imi N'Irkt. Marche : ~4h30. Nuit en bivouac.",
        },
        {
          step: "Jour 5",
          title: "Imi N'Irkt → Gorges du M'Goun & Source d'Ifasfas → Aguerzegua (~5h30)",
          detail:
            "Traversée spectaculaire des gorges du M'Goun, les pieds dans l'eau entre d'immenses parois calcaires, en passant par la source d'Ifasfas jusqu'au village d'Aguerzegua. Marche : ~5h30. Nuit en bivouac.",
        },
        {
          step: "Jour 6",
          title: "Aguerzegua → Vallée des Roses & Kelaa M'Gouna (~6h / -500 m)",
          detail:
            "Dernière étape à pied longeant les jardins irrigués, les kasbahs en pisé et les haies de rosiers en direction de Kelaa M'Gouna dans la Vallée des Roses. Marche : ~6h, dénivelé -500 m. Nuit en bivouac ou en gîte de vallée.",
        },
        {
          step: "Jour 7",
          title: "Kelaa M'Gouna → Ouarzazate → Marrakech (~6h30 de route)",
          detail:
            "Au revoir à l'équipe locale puis transfert retour panoramique via Ouarzazate et la chaîne du Haut Atlas jusqu'à Marrakech (~6h30 de route).",
        },
      ],
      de: [
        {
          step: "Tag 1",
          title: "Marrakesch → Aït Bougmez → Azib N'Ikkis (+500 m)",
          detail:
            "Morgendlicher Transfer von Marrakesch über Azilal und den Tizi N'Tirghist-Pass ins Aït Bougmez-Tal („Glückliches Tal“). Treffen mit der Maultier-Crew und erster Aufstieg zu den Sommerweiden von Azib N'Ikkis (Ikkis n'Arous), +500 Hm. Übernachtung im Bergcamp.",
        },
        {
          step: "Tag 2",
          title: "Azib N'Ikkis → Tarkedit-Pass (3.400 m) → Tarkedit-Plateau (2.900 m)",
          detail:
            "Stetiger Aufstieg zum Tarkedit-Pass (3.400 m) mit weitem Blick auf das M'Goun-Massiv, anschließend Abstieg auf das Hochplateau von Tarkedit (2.900 m). Höhenmeter: +1.050 m / -500 m. Übernachtung im Biwak.",
        },
        {
          step: "Tag 3",
          title: "M'Goun-Gipfel (4.071 m) → Oulilimt-Tal & Aflafel-Quelle",
          detail:
            "Früher Aufbruch zur Gipfelbesteigung über den langen Grat zum Mount M'Goun (4.071 m) mit beeindruckendem Rundumblick. Langer Abstieg ins Oulilimt-Tal nahe der Aflafel-Quelle. Höhenmeter: +1.170 m / -1.470 m. Übernachtung im Biwak.",
        },
        {
          step: "Tag 4",
          title: "Oulilimt-Tal → M'Goun-Tal → Imi N'Irkt (~4,5 Std.)",
          detail:
            "Entlang des Flusses durch das malerische M'Goun-Tal, vorbei an Nomadenlagern, Terrassenfeldern und Lehmdörfern bis nach Imi N'Irkt. Gehzeit: ~4,5 Std. Übernachtung im Biwak.",
        },
        {
          step: "Tag 5",
          title: "Imi N'Irkt → M'Goun-Schlucht & Ifasfas-Quelle → Aguerzegua (~5,5 Std.)",
          detail:
            "Spektakuläre Wanderung durch die engen Kalksteinwände der M'Goun-Schlucht mit erfrischenden Flussdurchquerungen, vorbei an der Ifasfas-Quelle bis nach Aguerzegua. Gehzeit: ~5,5 Std. Übernachtung im Biwak.",
        },
        {
          step: "Tag 6",
          title: "Aguerzegua → Rosental & Kelaa M'Gouna (~6 Std. / -500 m)",
          detail:
            "Letzte Etappe durch grüne Gärten, Lehmkasbahs und Rosenhecken Richtung Kelaa M'Gouna im Rosental. Gehzeit: ~6 Std., Abstieg -500 m. Übernachtung im Camp oder Tal-Gästehaus.",
        },
        {
          step: "Tag 7",
          title: "Kelaa M'Gouna → Ouarzazate → Marrakesch (~6,5 Std. Fahrt)",
          detail:
            "Abschied von den Maultierführern und landschaftlich reizvolle Rückfahrt über Ouarzazate und den Hohen Atlas zurück nach Marrakesch (~6,5 Std. Fahrt).",
        },
      ],
      es: [
        {
          step: "Día 1",
          title: "Marrakech → Aït Bougmez → Azib N'Ikkis (+500 m)",
          detail:
            "Traslado matutino desde Marrakech vía Azilal y el puerto de Tizi N'Tirghist hacia Aït Bougmez («Valle Feliz»). Encuentro con el equipo de muleros y primera subida hasta los pastos de Azib N'Ikkis (Ikkis n'Arous), +500 m de desnivel. Noche en campamento.",
        },
        {
          step: "Día 2",
          title: "Azib N'Ikkis → Collado de Tarkedit (3.400 m) → Meseta de Tarkedit (2.900 m)",
          detail:
            "Ascenso constante hasta el collado de Tarkedit (3.400 m) con amplias vistas del macizo del M'Goun, seguido del descenso a la meseta de altura de Tarkedit (2.900 m). Desnivel: +1.050 m / -500 m. Noche en campamento.",
        },
        {
          step: "Día 3",
          title: "Cumbre del Monte M'Goun (4.071 m) → Valle de Oulilimt y Fuente de Aflafel",
          detail:
            "Salida antes del amanecer por la larga cresta hasta la cima del Monte M'Goun (4.071 m), con panorámicas excepcionales del Alto Atlas. Largo descenso hacia el valle de Oulilimt junto a la fuente de Aflafel. Desnivel: +1.170 m / -1.470 m. Noche en campamento.",
        },
        {
          step: "Día 4",
          title: "Valle de Oulilimt → Valle del M'Goun → Imi N'Irkt (~4,5 h)",
          detail:
            "Recorrido siguiendo el río por el valle del M'Goun, pasando por asentamientos nómadas, terrazas cultivadas y aldeas de adobe hasta Imi N'Irkt. Marcha: ~4,5 h. Noche en campamento.",
        },
        {
          step: "Día 5",
          title: "Imi N'Irkt → Gargantas del M'Goun y Fuente de Ifasfas → Aguerzegua (~5,5 h)",
          detail:
            "Travesía espectacular por el interior de las gargantas del M'Goun con cruces de río entre altas paredes calizas, pasando por la fuente de Ifasfas hasta Aguerzegua. Marcha: ~5,5 h. Noche en campamento.",
        },
        {
          step: "Día 6",
          title: "Aguerzegua → Valle de las Rosas y Kelaa M'Gouna (~6 h / -500 m)",
          detail:
            "Última etapa a pie descendiendo entre huertos, kasbahs de adobe y setos de rosales hacia Kelaa M'Gouna en el Valle de las Rosas. Marcha: ~6 h, descenso -500 m. Noche en campamento o casa rural del valle.",
        },
        {
          step: "Día 7",
          title: "Kelaa M'Gouna → Ouarzazate → Marrakech (~6,5 h de traslado)",
          detail:
            "Despedida del equipo de montaña y regreso por carretera panorámica pasando por Ouarzazate y cruzando el Alto Atlas hasta Marrakech (~6,5 h de trayecto).",
        },
      ],
      zh: [
        {
          step: "第 1 天",
          title: "马拉喀什 → 艾特布格梅兹 → 阿齐布恩伊基斯（+500米）",
          detail:
            "清晨从马拉喀什出发，经阿齐拉勒与蒂齐恩提尔吉斯特山口进入“幸福山谷”艾特布格梅兹。与当地骡夫团队汇合后开启首日徒步，攀升 +500 米至阿齐布恩伊基斯（Ikkis n'Arous）高山牧场。夜宿高山营地。",
        },
        {
          step: "第 2 天",
          title: "阿齐布恩伊基斯 → 塔尔凯迪特山口（3,400米）→ 塔尔凯迪特高原（2,900米）",
          detail:
            "沿山地步道稳步攀升至海拔 3,400 米的塔尔凯迪特山口，远眺宏伟的姆贡山脊全景，随后下降至海拔 2,900 米的开阔塔尔凯迪特高原。累计升降：+1,050 米 / -500 米。夜宿高原营地。",
        },
        {
          step: "第 3 天",
          title: "登顶姆贡峰（4,071米）→ 乌利利姆特河谷与阿夫拉菲尔泉",
          detail:
            "黎明前出发，沿壮阔山脊向海拔 4,071 米的姆贡主峰发起冲顶，饱览高阿特拉斯群峰与南方荒漠天际线；随后长距离下撤至阿夫拉菲尔泉旁的乌利利姆特河谷。累计升降：+1,170 米 / -1,470 米。夜宿营地。",
        },
        {
          step: "第 4 天",
          title: "乌利利姆特河谷 → 姆贡河谷 → 伊米恩伊尔克特（约 4.5 小时）",
          detail:
            "沿清澈溪流穿行于风景如画的姆贡河谷，途经游牧营地、山间梯田与传统夯土村庄，抵达伊米恩伊尔克特（Imi N'Irkt）。徒步约 4.5 小时。夜宿营地。",
        },
        {
          step: "第 5 天",
          title: "伊米恩伊尔克特 → 姆贡大峡谷与伊法斯法斯泉 → 阿盖尔泽瓜（约 5.5 小时）",
          detail:
            "进入高耸石灰岩峭壁夹峙的姆贡大峡谷，在清凉河床间多次涉水前行，经过清冽的伊法斯法斯泉后走出峡谷抵达阿盖尔泽瓜。徒步约 5.5 小时。夜宿营地。",
        },
        {
          step: "第 6 天",
          title: "阿盖尔泽瓜 → 玫瑰谷与凯拉姆古纳（约 6 小时 / -500米）",
          detail:
            "最后一日徒步，沿着灌溉农田、夯土古堡与芬芳玫瑰花篱一路下行至玫瑰谷核心城镇凯拉姆古纳。徒步约 6 小时，累计下降 -500 米。夜宿营地或河谷民宿。",
        },
        {
          step: "第 7 天",
          title: "凯拉姆古纳 → 瓦尔扎扎特 → 马拉喀什（约 6.5 小时车程）",
          detail:
            "告别随行骡夫与向导团队，乘车沿千堡之路经瓦尔扎扎特翻越高阿特拉斯山脉返回马拉喀什酒店或传统庭院（车程约 6.5 小时）。",
        },
      ],
    },
    included: {
      en: [
        "Certified local Amazigh mountain guide",
        "Muleteers and pack mules carrying main luggage & camping equipment",
        "Expedition mountain cook and full-board meals during the trek",
        "2-person trekking tents, mess tent, kitchen gear & foam sleeping mats",
        "Private ground transfers from Marrakech to Aït Bougmez and back from Kelaa M'Gouna",
      ],
      fr: [
        "Guide de montagne amazigh local diplômé",
        "Muletiers et mules pour le transport des bagages et du matériel de bivouac",
        "Cuisinier de montagne et pension complète durant tout le trek",
        "Tentes biplaces, tente mess, matériel de cuisine et matelas mousse",
        "Transferts privés depuis Marrakech vers Aït Bougmez et retour depuis Kelaa M'Gouna",
      ],
      de: [
        "Zertifizierter lokaler Amazigh-Bergführer",
        "Maultierführer und Packmaultiere für Hauptgepäck & Campingausrüstung",
        "Expeditionskoch und Vollpension während der gesamten Trekkingtage",
        "2-Personen-Trekkingzelte, Essenszelt, Küchenausrüstung & Isomatten",
        "Private Transfers von Marrakesch nach Aït Bougmez und zurück ab Kelaa M'Gouna",
      ],
      es: [
        "Guía local amazigh de montaña titulado",
        "Muleros y mulas de carga para el equipaje principal y el equipo de campamento",
        "Cocinero de montaña y pensión completa durante toda la travesía",
        "Tiendas dobles de trekking, tienda comedor, equipo de cocina y colchonetas",
        "Traslados privados desde Marrakech a Aït Bougmez y regreso desde Kelaa M'Gouna",
      ],
      zh: [
        "摩洛哥持证当地阿马齐格高山向导",
        "专业骡夫团队及驮运大件行李与露营装备的骡队",
        "随队高山厨师及徒步期间全程三餐与热饮",
        "双人徒步帐篷、用餐大帐、炊具及防潮睡垫",
        "马拉喀什至艾特布格梅兹及凯拉姆古纳返程私人专车接送",
      ],
    },
    excluded: {
      en: [
        "International flights & Marrakech hotel/riad nights before or after the trek",
        "Travel, medical, and high-altitude mountain rescue insurance",
        "Personal sleeping bag, trekking poles & water-crossing footwear",
        "Bottled drinks, personal expenses & gratuities for the local crew",
      ],
      fr: [
        "Vols internationaux et nuits d'hôtel/riad à Marrakech avant ou après le trek",
        "Assurance voyage, médicale et secours en montagne",
        "Sac de couchage personnel, bâtons et chaussures pour la traversée des gorges",
        "Boissons en bouteille, dépenses personnelles et pourboires de l'équipe locale",
      ],
      de: [
        "Internationale Flüge & Hotel-/Riad-Nächte in Marrakesch vor/nach dem Trek",
        "Reise-, Kranken- und Bergrettungsversicherung",
        "Persönlicher Schlafsack, Trekkingstöcke & Wasserschuhe für die Schlucht",
        "Abgefüllte Getränke, persönliche Ausgaben & Trinkgelder für das Team",
      ],
      es: [
        "Vuelos internacionales y noches de hotel/riad en Marrakech antes o después",
        "Seguro de viaje, médico y de rescate en montaña",
        "Saco de dormir personal, bastones y calzado acuático para las gargantas",
        "Bebidas embotelladas, gastos personales y propinas para el equipo local",
      ],
      zh: [
        "国际往返机票及徒步前后马拉喀什酒店/庭院住宿",
        "旅行保险、医疗险及高海拔山地救援保险",
        "个人睡袋、登山杖及峡谷涉水凉鞋/溯溪鞋",
        "瓶装饮料、个人消费及当地向导与骡夫团队小费",
      ],
    },
    goodToKnow: {
      en: [
        "Best suited for fit, experienced hikers comfortable with 4.5–8 hour walking days and high-altitude summit terrain up to 4,071 m.",
        "Bring sturdy water sandals or old trainers for Day 5 riverbed crossings inside the M'Goun Gorges.",
        "Nights on the Tarkedit Plateau (2,900 m) can be very cold even in summer—pack a warm sleeping bag and thermal layers.",
        "Base EUR price is indicative per traveler and adjusts cleanly according to your private group size.",
      ],
      fr: [
        "Idéal pour des randonneurs entraînés habitués à des étapes de 4h30 à 8h et à la haute altitude jusqu'à 4 071 m.",
        "Prévoyez des sandales d'eau ou vieilles baskets pour la marche aquatique du Jour 5 dans les gorges du M'Goun.",
        "Les nuits sur le plateau de Tarkedit (2 900 m) restent fraîches même en été : prévoyez un bon sac de couchage et des couches chaudes.",
        "Le tarif de base en EUR est indicatif par personne et s'adapte à la taille de votre groupe.",
      ],
      de: [
        "Empfohlen für konditionsstarke Wanderer mit Erfahrung auf 4,5–8-stündigen Etappen bis auf 4.071 m Höhe.",
        "Für die Flussquerungen in der M'Goun-Schlucht an Tag 5 bitte robuste Wassersandalen oder alte Turnschuhe einpacken.",
        "Die Nächte auf dem Tarkedit-Plateau (2.900 m) können selbst im Sommer sehr kalt sein – warmer Schlafsack und Zwiebellook sind wichtig.",
        "Der EUR-Basispreis gilt als Richtwert pro Person und wird je nach Gruppengröße angepasst.",
      ],
      es: [
        "Recomendado para senderistas en buena forma física acostumbrados a jornadas de 4,5 a 8 horas y altitud de hasta 4.071 m.",
        "Lleva sandalias de agua o zapatillas viejas para los cruces de río del Día 5 en las gargantas del M'Goun.",
        "Las noches en la meseta de Tarkedit (2.900 m) son frías incluso en verano; se aconseja saco cálido y ropa térmica.",
        "El precio base en EUR es orientativo por viajero y se ajusta según el tamaño del grupo.",
      ],
      zh: [
        "适合体能良好、有徒步经验的旅行者，需适应每日 4.5 至 8 小时徒步及最高 4,071 米海拔。",
        "第 5 天姆贡大峡谷需多次涉水过河，请务必携带防滑溯溪鞋或旧运动鞋。",
        "塔尔凯迪特高原（2,900米）即便夏季夜间也十分寒冷，请备好保暖睡袋与羽绒/抓绒衣物。",
        "所示欧元基准价供参考，实际报价将根据您的同行人数灵活调整。",
      ],
    },
    gearChecklist: {
      en: [
        "Broken-in waterproof hiking boots with strong ankle support",
        "Water sandals or old grippy trainers for Day 5 M'Goun Gorge river crossings",
        "Warm sleeping bag (comfort rating around 0°C to -5°C for Tarkedit camp)",
        "Layered thermal base, warm fleece & windproof/waterproof shell jacket",
        "Headlamp with spare batteries for the pre-dawn summit push",
        "Trekking poles, 25–30L daypack & soft duffel bag for mule transport",
        "Reusable water bottles or bladder (2–3L capacity) & water purification tablets",
        "High-SPF sunscreen, UV sunglasses, sun hat & personal first-aid kit",
      ],
      fr: [
        "Chaussures de randonnée montantes déjà rodées avec bonne accroche",
        "Sandales d'eau ou vieilles baskets pour les traversées de rivière du Jour 5",
        "Sac de couchage chaud (confort 0 °C à -5 °C pour le bivouac de Tarkedit)",
        "Sous-couches thermiques, polaire chaude et veste coupe-vent/imperméable",
        "Lampe frontale avec piles de rechange pour le départ matinal vers le sommet",
        "Bâtons de marche, sac à dos 25–30 L et sac souple pour le transport à dos de mule",
        "Gourdes ou poche à eau (2 à 3 L) et pastilles purifiantes",
        "Crème solaire SPF 50+, lunettes UV, chapeau et trousse de secours personnelle",
      ],
      de: [
        "Eingelaufene, knöchelhohe Wanderschuhe mit griffigem Profil",
        "Wassersandalen oder alte Turnschuhe für Flussquerungen in der M'Goun-Schlucht",
        "Warmer Schlafsack (Komfortbereich ca. 0 °C bis -5 °C für das Tarkedit-Camp)",
        "Thermounterwäsche, warmes Fleece & wind-/wasserdichte Hardshell-Jacke",
        "Stirnlampe mit Ersatzbatterien für den frühen Gipfelaufstieg",
        "Trekkingstöcke, 25–30 L Tagesrucksack & weiche Reisetasche für den Maultiertransport",
        "Trinkflaschen oder Trinkblase (2–3 L) & Wasserentkeimungstabletten",
        "Sonnencreme LSF 50+, UV-Sonnenbrille, Sonnenhut & persönliches Erste-Hilfe-Set",
      ],
      es: [
        "Botas de montaña impermeables ya domadas con buen soporte de tobillo",
        "Sandalias acuáticas o zapatillas viejas con agarre para el Día 5 en las gargantas",
        "Saco de dormir cálido (confort entre 0 °C y -5 °C para el campamento de Tarkedit)",
        "Capas térmicas, forro polar cálido y chaqueta cortavientos/impermeable",
        "Linterna frontal con pilas de repuesto para la subida de madrugada a la cumbre",
        "Bastones de trekking, mochila de día (25–30 L) y petate flexible para las mulas",
        "Botellas o bolsa de hidratación (2–3 L) y pastillas potabilizadoras",
        "Protector solar SPF 50+, gafas UV, gorra y botiquín personal",
      ],
      zh: [
        "已磨合的高帮防水徒步鞋（强力护踝与防滑大底）",
        "第 5 天姆贡峡谷涉水专用防滑溯溪鞋或旧运动鞋",
        "保暖睡袋（舒适温标约 0°C 至 -5°C，适应塔尔凯迪特高原营地）",
        "速干保暖内衣、厚抓绒/轻薄羽绒与防风防水冲锋衣",
        "头灯及备用电池（冲顶日凌晨出发必备）",
        "登山杖、25–30L 随身徒步包及便于骡队驮运的软质驮包",
        "2–3L 饮水容器/水袋及净水片",
        "高倍防晒霜、防紫外线墨镜、遮阳帽及个人常备急救包",
      ],
    },
  },
  {
    id: "ex-10",
    slug: "ait-bougmez-valley-discovery",
    category: "atlas-hiking",
    priceEur: 580,
    image: "/images/excursions/ait-bougmez-valley-discovery.jpg",
    galleryImages: [
      "/images/gallery/sidi-moussa-hilltop-granary-valley.jpg",
      "/images/gallery/sidi-moussa-ighrem-granary-closeup.jpg",
      "/images/gallery/ouzoud-waterfalls-boats-plunge-pool.jpg",
      "/images/gallery/ouzoud-waterfalls-barbary-macaque-view.jpg",
      "/images/gallery/ouzoud-waterfalls-multi-tier-cliffs.jpg",
      "/images/gallery/ait-bougmez-happy-valley-overlook.jpg",
      "/images/gallery/ait-bougmez-amazigh-woman-smile.jpg",
    ],
    featured: true,
    title: {
      en: "6-Day Aït Bougmez Valley & Waterfalls Discovery",
      fr: "Découverte d'Aït Bougmez & Cascades en 6 Jours",
      de: "6-Tage-Entdeckungsreise Aït Bougmez-Tal & Wasserfälle",
      es: "Descubrimiento del Valle de Aït Bougmez y Cascadas en 6 Días",
      zh: "艾特布格梅兹“幸福山谷”与瀑布 6 天深度漫游",
    },
    duration: {
      en: "6 Days / 5 Nights",
      fr: "6 Jours / 5 Nuits",
      de: "6 Tage / 5 Nächte",
      es: "6 Días / 5 Noches",
      zh: "6 天 / 5 晚",
    },
    location: {
      en: "Marrakech · Ouzoud · Aït Bougmez · Imi n'Ifri (Demnate)",
      fr: "Marrakech · Ouzoud · Aït Bougmez · Imi n'Ifri (Demnate)",
      de: "Marrakesch · Ouzoud · Aït Bougmez · Imi n'Ifri (Demnate)",
      es: "Marrakech · Ouzoud · Aït Bougmez · Imi n'Ifri (Demnate)",
      zh: "马拉喀什 · 乌祖德瀑布 · 艾特布格梅兹 · 德姆纳特天然石桥",
    },
    groupType: {
      en: "Private or Small Group",
      fr: "Privé ou Petit Groupe",
      de: "Privat oder Kleingruppe",
      es: "Privado o Grupo Reducido",
      zh: "私人或家庭小团",
    },
    difficulty: {
      en: "Easy to Moderate",
      fr: "Facile à Modéré",
      de: "Leicht bis Mittel",
      es: "Fácil a Moderado",
      zh: "轻松至中等",
    },
    overnightStyle: {
      en: "Traditional Amazigh Auberge & Village Gîtes",
      fr: "Auberge Amazighe & Gîtes de Village",
      de: "Traditionelle Amazigh-Auberge & Dorfgîtes",
      es: "Albergue Amazigh y Casas Rurales (Gîtes)",
      zh: "传统阿马齐格乡村旅舍与山谷民宿",
    },
    summary: {
      en: "Journey from Marrakech past the Ouzoud Waterfalls and Tizi N'Tirghist Pass (2,629 m) for three unhurried days of village walks in Aït Bougmez—exploring the Sidi Moussa granary, dinosaur tracks, and pisé hamlets—before returning via Aït Bouali, Aït Blal, and Imi n'Ifri.",
      fr: "Quittez Marrakech par les cascades d'Ouzoud et le col de Tizi N'Tirghist (2 629 m) pour trois jours de balades libres dans la vallée d'Aït Bougmez : grenier de Sidi Moussa, empreintes de dinosaures, architecture en pisé et déjeuners sous les noyers, avant le retour par Aït Bouali, Aït Blal et Imi n'Ifri.",
      de: "Reisen Sie von Marrakesch über die Ouzoud-Wasserfälle und den Tizi N'Tirghist-Pass (2.629 m) für drei entspannte Wandertage ins Aït Bougmez-Tal – zum Speicher Sidi Moussa, zu Dinosaurierspuren und Lehmdörfern – mit Rückfahrt über Aït Bouali, Aït Blal und die Naturbrücke Imi n'Ifri.",
      es: "Viaja desde Marrakech por las cascadas de Ouzoud y el puerto de Tizi N'Tirghist (2.629 m) para disfrutar de tres días flexibles de caminatas en el valle de Aït Bougmez —granero de Sidi Moussa, huellas de dinosaurios y arquitectura de adobe— regresando por Aït Bouali, Aït Blal e Imi n'Ifri.",
      zh: "从马拉喀什启程，经乌祖德瀑布与海拔 2,629 米的蒂齐恩提尔吉斯特山口深入艾特布格梅兹山谷，享受三天舒缓灵活的村落徒步——探访西迪穆萨集体粮仓、恐龙足迹与夯土民居、核桃树下共享午餐——随后经艾特布阿利、艾特布拉勒与伊米恩伊夫里天然石桥返回。",
    },
    highlights: {
      en: [
        "Visit the cascading Ouzoud Waterfalls and cross the scenic Tizi N'Tirghist Pass (2,629 m)",
        "Three flexible days of guided valley & village walks in Aït Bougmez at your own pace",
        "Climb to the hilltop Sidi Moussa collective granary (ighrem) & discover fossilized dinosaur tracks",
        "Admire traditional pisé architecture and enjoy unhurried lunches under ancient walnut trees",
        "Scenic return via Aït Bouali, Aït Blal, and the Imi n'Ifri natural rock bridge near Demnate",
      ],
      fr: [
        "Découverte des cascades d'Ouzoud et passage du col panoramique de Tizi N'Tirghist (2 629 m)",
        "Trois jours flexibles de randonnées douces de village en village dans la vallée d'Aït Bougmez",
        "Visite du grenier collectif de Sidi Moussa et des traces fossiles de dinosaures",
        "Architecture traditionnelle en pisé et déjeuners conviviaux à l'ombre des noyers",
        "Route retour par Aït Bouali, Aït Blal et le pont naturel d'Imi n'Ifri près de Demnate",
      ],
      de: [
        "Besuch der Ouzoud-Wasserfälle und Überquerung des Tizi N'Tirghist-Passes (2.629 m)",
        "Drei flexibel gestaltbare Wandertage durch die Dörfer und Obstgärten von Aït Bougmez",
        "Aufstieg zum historischen Speicher Sidi Moussa & Entdeckung versteinerter Dinosaurierspuren",
        "Traditionelle Lehmarchitektur (Pisé) und entspannte Mittagessen unter Walnussbäumen",
        "Malerische Rückfahrt über Aït Bouali, Aït Blal und die Naturbrücke Imi n'Ifri bei Demnate",
      ],
      es: [
        "Visita a las cascadas de Ouzoud y cruce del puerto panorámico de Tizi N'Tirghist (2.629 m)",
        "Tres días flexibles de paseos guiados por aldeas y huertos del valle de Aït Bougmez",
        "Subida al granero colectivo de Sidi Moussa y visita a las huellas fósiles de dinosaurios",
        "Arquitectura tradicional en adobe (pisé) y almuerzos relajados bajo nogales centenarios",
        "Regreso panorámico por Aït Bouali, Aït Blal y el puente natural de Imi n'Ifri junto a Demnate",
      ],
      zh: [
        "游览壮观的乌祖德瀑布，翻越海拔 2,629 米的蒂齐恩提尔吉斯特山口",
        "在艾特布格梅兹山谷享受三天步调灵活的村落与河谷向导徒步",
        "登临山丘上的西迪穆萨集体粮仓，并实地探访珍贵的恐龙足迹化石",
        "细品传统阿马齐格夯土（Pisé）建筑，在古老核桃树荫下享用新鲜山谷午餐",
        "经艾特布阿利、艾特布拉勒与德姆纳特附近的伊米恩伊夫里天然石桥风景线返回",
      ],
    },
    itinerary: {
      en: [
        {
          step: "Day 1",
          title: "Marrakech → Ouzoud Waterfalls → Azilal → Tizi N'Tirghist (2,629 m) → Aït Bougmez",
          detail:
            "Morning departure from Marrakech to the impressive Ouzoud Waterfalls for a guided stroll and lunch overlooking the cascades. Continue past Azilal and wind up over the Tizi N'Tirghist Pass (2,629 m) into the verdant Aït Bougmez Valley. Settle into your welcoming Amazigh auberge/gîte.",
        },
        {
          step: "Day 2",
          title: "Aït Bougmez Walk: Sidi Moussa Granary & Earthen Villages",
          detail:
            "First flexible valley walking day exploring the heart of Aït Bougmez. Ascend gently to the iconic hilltop Sidi Moussa collective granary (ighrem) for 360° valley panoramas, wander through traditional pisé villages, and relax over lunch beneath shady walnut trees. Overnight at the auberge/gîte.",
        },
        {
          step: "Day 3",
          title: "Dinosaur Tracks, Terraced Orchards & Rural Hamlets",
          detail:
            "Second flexible walking day following irrigation channels and apple and walnut orchards to examine the fossilized dinosaur footprints of the valley. Continue along quiet village trails with mint tea breaks and a leisurely picnic under the walnut trees. Overnight at the auberge/gîte.",
        },
        {
          step: "Day 4",
          title: "Pisé Architecture, Upper Valley Trails & Amazigh Hospitality",
          detail:
            "Third flexible walking day tailored to your rhythm—discovering centuries-old pisé architecture, fortified village alleys, and panoramic foothill paths with encounters among local families. Enjoy a warm farewell dinner at your Aït Bougmez auberge/gîte.",
        },
        {
          step: "Day 5",
          title: "Aït Bougmez → Aït Bouali → Aït Blal Valley",
          detail:
            "Depart the Happy Valley along the scenic southern mountain route through the picturesque neighboring valleys of Aït Bouali and Aït Blal, pausing for gentle walks and photo stops among red-earth slopes and terraced mountain hamlets. Overnight in a traditional local gîte.",
        },
        {
          step: "Day 6",
          title: "Aït Blal → Imi n'Ifri Natural Bridge (Demnate) → Marrakech",
          detail:
            "Continue toward Demnate to explore the remarkable Imi n'Ifri natural rock arch and lush gorge on foot before the afternoon transfer back to your accommodation in Marrakech.",
        },
      ],
      fr: [
        {
          step: "Jour 1",
          title: "Marrakech → Cascades d'Ouzoud → Azilal → Tizi N'Tirghist (2 629 m) → Aït Bougmez",
          detail:
            "Départ matinal de Marrakech vers les célèbres cascades d'Ouzoud pour une balade et une pause déjeuner face aux chutes. Continuation par Azilal puis franchissement du col de Tizi N'Tirghist (2 629 m) jusqu'à la verdoyante vallée d'Aït Bougmez. Installation en auberge/gîte amazigh.",
        },
        {
          step: "Jour 2",
          title: "Balade à Aït Bougmez : Grenier de Sidi Moussa & Villages en Pisé",
          detail:
            "Première journée de marche souple au cœur de la vallée : montée douce vers l'emblématique grenier collectif de Sidi Moussa pour un panorama sur tout Aït Bougmez, découverte des villages en pisé et déjeuner tranquille sous les noyers. Nuit en auberge/gîte.",
        },
        {
          step: "Jour 3",
          title: "Traces de Dinosaures, Vergers & Sentiers de la Vallée",
          detail:
            "Deuxième journée de randonnée facile le long des canaux d'irrigation et des vergers de pommiers et noyers pour observer les empreintes fossiles de dinosaures, suivie de sentiers ruraux et d'un pique-nique à l'ombre des noyers. Nuit en auberge/gîte.",
        },
        {
          step: "Jour 4",
          title: "Architecture en Pisé, Hameaux d'Altitude & Accueil Local",
          detail:
            "Troisième journée de balades à votre rythme pour admirer l'architecture traditionnelle en pisé, les ruelles de villages et les points de vue sur les sommets environnants, ponctuée de thés à la menthe. Dernière soirée conviviale en auberge/gîte à Aït Bougmez.",
        },
        {
          step: "Jour 5",
          title: "Aït Bougmez → Aït Bouali → Vallée d'Aït Blal",
          detail:
            "Départ de la Vallée Heureuse par la belle route de montagne traversant les vallées voisines d'Aït Bouali et d'Aït Blal, avec arrêts panoramiques et courtes balades parmi les villages ocre et cultures en terrasses. Nuit en gîte local.",
        },
        {
          step: "Jour 6",
          title: "Aït Blal → Pont Naturel d'Imi n'Ifri (Demnate) → Marrakech",
          detail:
            "Route vers Demnate pour visiter à pied le spectaculaire pont naturel d'Imi n'Ifri et son canyon verdoyant, puis transfert retour vers Marrakech dans l'après-midi.",
        },
      ],
      de: [
        {
          step: "Tag 1",
          title: "Marrakesch → Ouzoud-Wasserfälle → Azilal → Tizi N'Tirghist (2.629 m) → Aït Bougmez",
          detail:
            "Morgendliche Abfahrt von Marrakesch zu den eindrucksvollen Ouzoud-Wasserfällen mit Spaziergang und Mittagspause. Weiterfahrt über Azilal und den Tizi N'Tirghist-Pass (2.629 m) hinab ins grüne Aït Bougmez-Tal. Ankunft in einer familiären Amazigh-Auberge/Gîte.",
        },
        {
          step: "Tag 2",
          title: "Talwanderung Aït Bougmez: Speicher Sidi Moussa & Lehmdörfer",
          detail:
            "Erster flexibel gestalteter Wandertag im Herzen des Tals: leichter Aufstieg zum bekannten Gemeinschaftsspeicher (Ighrem) Sidi Moussa mit weitem Talblick, Bummel durch Pisé-Lehmdörfer und Mittagessen im Schatten alter Walnussbäume. Übernachtung in der Auberge/Gîte.",
        },
        {
          step: "Tag 3",
          title: "Dinosaurierspuren, Obstgärten & ruhige Dorfpfade",
          detail:
            "Zweiter gemütlicher Wandertag entlang kleiner Bewässerungskanäle und Apfel- und Walnussgärten zu den versteinerten Dinosaurierspuren des Tals. Picknick unter Walnussbäumen und Rückkehr zur Auberge/Gîte.",
        },
        {
          step: "Tag 4",
          title: "Pisé-Architektur, obere Weiler & Amazigh-Gastfreundschaft",
          detail:
            "Dritter flexibler Wandertag in Ihrem Wunschtempo – mit Entdeckung jahrhundertealter Pisé-Architektur, malerischer Weiler und weiter Ausblicke auf die Gipfel des Hohen Atlas. Letzter Abend in der Auberge/Gîte in Aït Bougmez.",
        },
        {
          step: "Tag 5",
          title: "Aït Bougmez → Aït Bouali → Aït Blal-Tal",
          detail:
            "Fahrt aus dem „Glücklichen Tal“ über die aussichtsreiche Gebirgsstraße durch die Nachbartäler Aït Bouali und Aït Blal mit kleinen Spaziergängen und Fotostopps an roten Felsen und Bergdörfern. Übernachtung in einem lokalen Gîte.",
        },
        {
          step: "Tag 6",
          title: "Aït Blal → Naturbrücke Imi n'Ifri (Demnate) → Marrakesch",
          detail:
            "Weiterfahrt Richtung Demnate zur Erkundung der eindrucksvollen Naturbrücke Imi n'Ifri und ihrer grünen Schlucht, anschließend komfortable Rückfahrt nach Marrakesch.",
        },
      ],
      es: [
        {
          step: "Día 1",
          title: "Marrakech → Cascadas de Ouzoud → Azilal → Tizi N'Tirghist (2.629 m) → Aït Bougmez",
          detail:
            "Salida por la mañana desde Marrakech hacia las espectaculares cascadas de Ouzoud para pasear y almorzar junto a los saltos de agua. Continuación por Azilal y cruce del puerto de Tizi N'Tirghist (2.629 m) hasta el verde valle de Aït Bougmez. Alojamiento en albergue/gîte amazigh.",
        },
        {
          step: "Día 2",
          title: "Caminata en Aït Bougmez: Granero de Sidi Moussa y Aldeas de Adobe",
          detail:
            "Primer día flexible de paseo por el corazón del valle: subida suave al emblemático granero colectivo de Sidi Moussa con vistas panorámicas, recorrido por pueblos de arquitectura en pisé y almuerzo a la sombra de los nogales. Noche en albergue/gîte.",
        },
        {
          step: "Día 3",
          title: "Huellas de Dinosaurios, Huertos y Senderos Rurales",
          detail:
            "Segundo día flexible caminando junto a acequias, manzanos y nogales para observar las huellas fósiles de dinosaurios del valle, seguido de tranquilos senderos entre aldeas y almuerzo campestre bajo los nogales. Noche en albergue/gîte.",
        },
        {
          step: "Día 4",
          title: "Arquitectura en Pisé, Aldeas Altas y Hospitalidad Amazigh",
          detail:
            "Tercer día de caminatas adaptadas a tu ritmo para apreciar la arquitectura tradicional en tierra (pisé), miradores de montaña y encuentros locales alrededor de un té a la menta. Última cena en el albergue/gîte de Aït Bougmez.",
        },
        {
          step: "Día 5",
          title: "Aït Bougmez → Aït Bouali → Valle de Aït Blal",
          detail:
            "Salida del Valle Feliz por la pintoresca ruta de montaña hacia los valles vecinos de Aït Bouali y Aït Blal, con paradas panorámicas y breves paseos entre laderas rojizas y aldeas en terrazas. Noche en gîte local.",
        },
        {
          step: "Día 6",
          title: "Aït Blal → Puente Natural de Imi n'Ifri (Demnate) → Marrakech",
          detail:
            "Continuación hacia Demnate para recorrer a pie el impresionante puente natural de roca de Imi n'Ifri y su garganta antes del traslado de regreso por la tarde a Marrakech.",
        },
      ],
      zh: [
        {
          step: "第 1 天",
          title: "马拉喀什 → 乌祖德瀑布 → 阿齐拉勒 → 蒂齐恩提尔吉斯特山口（2,629米）→ 艾特布格梅兹",
          detail:
            "清晨从马拉喀什出发前往气势磅礴的乌祖德瀑布漫步并享用午餐；随后经阿齐拉勒盘山翻越海拔 2,629 米的蒂齐恩提尔吉斯特山口，进入翠绿的艾特布格梅兹山谷，入住温馨的阿马齐格乡村旅舍/民宿。",
        },
        {
          step: "第 2 天",
          title: "艾特布格梅兹山谷漫步：西迪穆萨集体粮仓与夯土村落",
          detail:
            "第一天灵活舒缓的山谷徒步：轻松登上山顶地标西迪穆萨集体粮仓（Ighrem）俯瞰全谷风光，穿行传统夯土村落，并在古老核桃树荫下享用新鲜烹制的午餐。夜宿山谷旅舍/民宿。",
        },
        {
          step: "第 3 天",
          title: "恐龙足迹化石、梯田果园与宁静乡间步道",
          detail:
            "第二天灵活徒步，沿山间水渠与苹果园、核桃林前行，探访山谷中保存完好的恐龙足迹化石；沿静谧村间小径漫步并在核桃树下享用野餐。夜宿山谷旅舍/民宿。",
        },
        {
          step: "第 4 天",
          title: "夯土建筑美学、高处村落与阿马齐格家庭待客之道",
          detail:
            "第三天依您步调定制的山谷漫游：细赏历史悠久的夯土（Pisé）民居与村落巷道，在山麓观景台停留并做客品尝薄荷茶。当晚在艾特布格梅兹旅舍/民宿享用丰盛告别晚餐。",
        },
        {
          step: "第 5 天",
          title: "艾特布格梅兹 → 艾特布阿利 → 艾特布拉勒山谷",
          detail:
            "告别幸福山谷，沿风景秀丽的山间公路经艾特布阿利与艾特布拉勒两座邻近河谷缓缓前行，沿途在红岩山坡与梯田村落间短途漫步观景。夜宿沿途传统乡村民宿。",
        },
        {
          step: "第 6 天",
          title: "艾特布拉勒 → 伊米恩伊夫里天然石桥（德姆纳特）→ 马拉喀什",
          detail:
            "前往德姆纳特附近的伊米恩伊夫里天然岩桥，徒步穿行于鬼斧神工的石灰岩拱桥与清幽峡谷之下，午后乘车舒适返回马拉喀什下榻处。",
        },
      ],
    },
    included: {
      en: [
        "Private vehicle & driver from and back to Marrakech",
        "Licensed local Amazigh guide throughout the valley discovery",
        "5 nights in welcoming traditional village auberges and gîtes",
        "Full-board meals during the valley program (including walnut-tree lunches)",
        "Guided visits to Ouzoud Waterfalls, Sidi Moussa granary, dinosaur tracks & Imi n'Ifri",
      ],
      fr: [
        "Véhicule privé avec chauffeur aller-retour depuis Marrakech",
        "Guide amazigh local diplômé durant tout le séjour",
        "5 nuits en auberges traditionnelles et gîtes de village chaleureux",
        "Pension complète pendant le programme en vallée (dont déjeuners sous les noyers)",
        "Visites guidées d'Ouzoud, du grenier de Sidi Moussa, des traces de dinosaures et d'Imi n'Ifri",
      ],
      de: [
        "Privatfahrzeug & Fahrer ab und bis Marrakesch",
        "Lizenzierter lokaler Amazigh-Guide während der gesamten Reise",
        "5 Übernachtungen in authentischen Dorfauberges und Gîtes",
        "Vollpension während des Talprogramms (inkl. Mittagessen unter Walnussbäumen)",
        "Geführte Besuche der Ouzoud-Wasserfälle, Sidi Moussa, Dinosaurierspuren & Imi n'Ifri",
      ],
      es: [
        "Vehículo privado con conductor ida y vuelta desde Marrakech",
        "Guía local amazigh titulado durante todo el recorrido",
        "5 noches en acogedores albergues tradicionales y casas rurales (gîtes)",
        "Pensión completa durante el programa en el valle (incluidos almuerzos bajo los nogales)",
        "Visitas guiadas a Ouzoud, granero de Sidi Moussa, huellas de dinosaurios e Imi n'Ifri",
      ],
      zh: [
        "马拉喀什往返私人专车及专业司机",
        "全程持证当地阿马齐格向导陪同",
        "5 晚地道传统山谷旅舍与村落民宿住宿",
        "山谷行程期间全程三餐（含核桃树下特色午餐）",
        "乌祖德瀑布、西迪穆萨粮仓、恐龙足迹与伊米恩伊夫里石桥向导游览",
      ],
    },
    excluded: {
      en: [
        "International flights & Marrakech hotel nights before or after the tour",
        "Travel and personal medical insurance",
        "Bottled drinks, personal purchases & optional gratuities",
      ],
      fr: [
        "Vols internationaux et nuits d'hôtel à Marrakech avant ou après le circuit",
        "Assurance voyage et médicale personnelle",
        "Boissons en bouteille, achats personnels et pourboires facultatifs",
      ],
      de: [
        "Internationale Flüge & Hotelnächte in Marrakesch vor oder nach der Tour",
        "Reise- und Auslandskrankenversicherung",
        "Abgefüllte Getränke, persönliche Einkäufe & freiwillige Trinkgelder",
      ],
      es: [
        "Vuelos internacionales y noches de hotel en Marrakech antes o después",
        "Seguro de viaje y cobertura médica personal",
        "Bebidas embotelladas, compras personales y propinas opcionales",
      ],
      zh: [
        "国际机票及行程前后马拉喀什酒店住宿",
        "个人旅行及医疗保险",
        "瓶装饮料、个人消费及自愿小费",
      ],
    },
    goodToKnow: {
      en: [
        "The three days in Aït Bougmez are completely flexible—walks can be kept gentle and cultural or extended onto higher valley ridges.",
        "Ideal for families, couples, and travelers looking for authentic Amazigh village life without technical climbs.",
        "Stays are in clean, family-run auberges/gîtes; base EUR pricing adapts to group size and travel season.",
      ],
      fr: [
        "Les trois jours à Aït Bougmez sont entièrement modulables : balades douces culturelles ou randonnées plus longues sur les crêtes voisines.",
        "Idéal pour les familles, couples et voyageurs en quête d'une immersion amazighe authentique sans difficulté technique.",
        "Hébergement en auberges et gîtes familiaux authentiques ; le tarif en EUR s'adapte à la taille du groupe et à la saison.",
      ],
      de: [
        "Die drei Tage in Aït Bougmez sind flexibel – die Wanderungen können entspannt kulturell oder etwas ausgedehnter gestaltet werden.",
        "Ideal für Familien, Paare und Reisende, die authentisches Amazigh-Dorfleben ohne technische Bergpassagen erleben möchten.",
        "Übernachtung in gepflegten familiären Auberges/Gîtes; der EUR-Basispreis richtet sich nach Gruppengröße und Saison.",
      ],
      es: [
        "Los tres días en Aït Bougmez son totalmente flexibles: las caminatas pueden ser suaves y culturales o algo más largas por los alrededores.",
        "Ideal para familias, parejas y viajeros que buscan la vida auténtica de las aldeas amazigh sin ascensiones técnicas.",
        "Alojamiento en acogedores albergues y gîtes familiares; el precio base en EUR se ajusta según el tamaño del grupo y la temporada.",
      ],
      zh: [
        "艾特布格梅兹的三天徒步安排高度灵活，既可选择轻松的文化村落漫步，也可延伸至视野开阔的山麓步道。",
        "非常适合家庭亲子、情侣及希望深入体验真实阿马齐格村落生活、无需高难度攀登的旅行者。",
        "全程入住整洁温馨的家族经营旅舍/民宿；欧元基准价可根据同行人数与出行季节灵活调整。",
      ],
    },
  },
  {
    id: "ex-11",
    slug: "draa-valley-dunes-oasis",
    category: "desert-adventures",
    priceEur: 560,
    image: "/images/excursions/draa-valley-dunes-oasis.jpg",
    galleryImages: [
      "/images/excursions/draa-valley-dunes-oasis.jpg",
      "/images/gallery/sahara-oasis-shrubs-camel-trek.jpg",
      "/images/gallery/sahara-guide-walking-with-camels.jpg",
      "/images/gallery/sahara-loaded-camels-dune-crest.jpg",
      "/images/gallery/sahara-sunlit-orange-dune-shrub.jpg",
      "/images/gallery/sahara-sandfish-skink-desert-wildlife.jpg",
      "/images/gallery/high-atlas-earthen-kasbah-towers.jpg",
    ],
    featured: true,
    title: {
      en: "Draa Valley Dunes, Oasis & Kasbahs",
      fr: "Dunes, Oasis & Kasbahs de la Vallée du Drâa",
      de: "Draa-Tal: Dünen, Oasen & Kasbahs",
      es: "Dunas, Oasis y Kasbahs del Valle del Draa",
      zh: "德拉河谷沙丘、绿洲与古堡骆驼商队之旅",
    },
    duration: {
      en: "6 Days / 5 Nights",
      fr: "6 Jours / 5 Nuits",
      de: "6 Tage / 5 Nächte",
      es: "6 Días / 5 Noches",
      zh: "6 天 / 5 晚",
    },
    location: {
      en: "Marrakech · Draa Valley · M'Hamid · Aït Ben Haddou · Ounila",
      fr: "Marrakech · Vallée du Drâa · M'Hamid · Aït Ben Haddou · Ounila",
      de: "Marrakesch · Draa-Tal · M'Hamid · Aït Ben Haddou · Ounila",
      es: "Marrakech · Valle del Draa · M'Hamid · Aït Ben Haddou · Ounila",
      zh: "马拉喀什 · 德拉河谷 · 姆哈米德 · 艾本哈杜 · 乌尼拉山谷",
    },
    groupType: {
      en: "Private or Small Group",
      fr: "Privé ou Petit Groupe",
      de: "Privat oder Kleingruppe",
      es: "Privado o Grupo Reducido",
      zh: "私人或精品小团",
    },
    difficulty: {
      en: "Moderate",
      fr: "Modéré",
      de: "Mittel",
      es: "Moderado",
      zh: "中等",
    },
    overnightStyle: {
      en: "Desert Bivouac Camps & Ounila Valley Gîte",
      fr: "Bivouacs dans le Désert & Gîte en Vallée d'Ounila",
      de: "Wüsten-Biwakcamps & Gîte im Ounila-Tal",
      es: "Vivacs en el Desierto y Gîte en el Valle de Ounila",
      zh: "撒哈拉沙漠营地露营 + 乌尼拉山谷传统民宿",
    },
    summary: {
      en: "Cross the Tizi n'Tichka Pass and Ouarzazate to the southern Draa Valley for an authentic camel-caravan trek from Bani Ali and M'Hamid across Nesrate and Rgabi dunes, historic ksour, and the Oulad Driss palm grove—returning via Tamgroute, Aït Ben Haddou, Kasbah Telouet, and the Ounila Valley.",
      fr: "Franchissez le col du Tizi n'Tichka et Ouarzazate vers la vallée du Drâa pour une authentique méharée depuis Bani Ali et M'Hamid à travers les dunes de Nesrate et Rgabi, les ksour et la palmeraie d'Oulad Driss, avec retour par Tamgroute, Aït Ben Haddou, la kasbah de Telouet et la vallée d'Ounila.",
      de: "Überqueren Sie den Tizi n'Tichka-Pass und Ouarzazate ins südliche Draa-Tal zu einer authentischen Kamelkarawane ab Bani Ali und M'Hamid durch die Dünen von Nesrate und Rgabi, historische Ksour und die Palmenoase Oulad Driss – Rückkehr über Tamgroute, Aït Ben Haddou, Kasbah Telouet und das Ounila-Tal.",
      es: "Cruza el puerto de Tizi n'Tichka y Ouarzazate hacia el valle del Draa para vivir una auténtica travesía en caravana de dromedarios desde Bani Ali y M'Hamid por las dunas de Nesrate y Rgabi, antiguos ksour y el palmeral de Oulad Driss, regresando por Tamgroute, Aït Ben Haddou, Kasbah Telouet y el valle de Ounila.",
      zh: "翻越蒂齐恩提什卡山口经瓦尔扎扎特深入南方德拉河谷，从巴尼阿里与姆哈米德跟随真实骆驼商队徒步穿越内斯拉特与尔加比沙丘、古老夯土城堡村落（Ksour）与乌拉德德里斯棕榈绿洲，随后经塔姆格鲁特、艾本哈杜、泰卢埃特古堡与乌尼拉山谷返回马拉喀什。",
    },
    highlights: {
      en: [
        "Scenic crossing of Tizi n'Tichka, Ouarzazate, and the palm-lined Draa Valley",
        "Authentic camel-caravan trek from Bani Ali & M'Hamid across Nesrate and Rgabi dunes",
        "Explore traditional desert ksour and the lush Oulad Driss palm grove with starry bivouac nights",
        "Discover Tamgroute's green pottery & heritage, UNESCO Aït Ben Haddou, and Kasbah Telouet",
        "Stay in a traditional Ounila Valley gîte with flexible options to add Marrakech hotel days",
      ],
      fr: [
        "Traversée panoramique du Tizi n'Tichka, d'Ouarzazate et de la palmeraie du Drâa",
        "Méharée authentique avec caravane de dromadaires depuis Bani Ali et M'Hamid par les dunes de Nesrate et Rgabi",
        "Découverte des ksour sahariens, de la palmeraie d'Oulad Driss et nuits en bivouac sous les étoiles",
        "Étapes culturelles à Tamgroute, Aït Ben Haddou (UNESCO) et la kasbah de Telouet",
        "Nuit en gîte dans la vallée d'Ounila, avec possibilité de nuits d'hôtel ou journée supplémentaire à Marrakech",
      ],
      de: [
        "Landschaftlich beeindruckende Fahrt über den Tizi n'Tichka, Ouarzazate und das Draa-Tal",
        "Authentische Kamelkarawane ab Bani Ali & M'Hamid durch die Dünen von Nesrate und Rgabi",
        "Historische Wüsten-Ksour, die Palmenoase Oulad Driss und Sternennächte im Biwak",
        "Kulturelle Stopps in Tamgroute, UNESCO-Welterbe Aït Ben Haddou und Kasbah Telouet",
        "Übernachtung im Gîte im Ounila-Tal mit optionalen Verlängerungstagen/Hotels in Marrakesch",
      ],
      es: [
        "Cruce panorámico por Tizi n'Tichka, Ouarzazate y el inmenso palmeral del valle del Draa",
        "Auténtica caravana de dromedarios desde Bani Ali y M'Hamid por las dunas de Nesrate y Rgabi",
        "Visita a antiguos ksour del desierto, palmeral de Oulad Driss y noches de vivac bajo las estrellas",
        "Paradas culturales en Tamgroute, Aït Ben Haddou (UNESCO) y la Kasbah de Telouet",
        "Noche en un gîte del valle de Ounila con opción de añadir días o noches de hotel en Marrakech",
      ],
      zh: [
        "翻越蒂齐恩提什卡山口，途经瓦尔扎扎特与绵延棕榈林立的德拉河谷",
        "从巴尼阿里与姆哈米德跟随骆驼商队穿越内斯拉特与尔加比金色沙丘",
        "探访传统沙漠城堡村落（Ksour）与乌拉德德里斯棕榈绿洲，夜宿星空营地",
        "深度游览塔姆格鲁特绿釉陶器村、世界遗产艾本哈杜及泰卢埃特古堡",
        "入住乌尼拉山谷传统民宿，并可根据需求加订马拉喀什酒店或延长行程",
      ],
    },
    itinerary: {
      en: [
        {
          step: "Day 1",
          title: "Marrakech → Tizi n'Tichka → Ouarzazate → Draa Valley → Bani Ali / M'Hamid",
          detail:
            "Depart Marrakech across the High Atlas via the Tizi n'Tichka Pass and Ouarzazate, following the lush oasis ribbon of the Draa Valley southward to Bani Ali and M'Hamid. Meet your local camel crew and enjoy your first evening in a peaceful desert bivouac.",
        },
        {
          step: "Day 2",
          title: "Bani Ali & M'Hamid → Nesrate Dunes (Camel Caravan Trek)",
          detail:
            "Set off on foot alongside the loaded camel caravan into the golden sands of the southern Draa. Walk across desert plains, tamarisk hollows, and rolling ridges to reach the sculpted dunes of Nesrate. Dinner around the fire and overnight in desert bivouac.",
        },
        {
          step: "Day 3",
          title: "Nesrate Dunes → Rgabi Dunes & Traditional Ksour",
          detail:
            "Continue the caravan journey deeper across golden erg landscapes toward the serene dunes of Rgabi, exploring ancient earthen ksour and quiet nomadic trails along the way. Sunset tea on the crests and overnight in desert bivouac.",
        },
        {
          step: "Day 4",
          title: "Rgabi Dunes → Oulad Driss Palm Grove",
          detail:
            "Final desert walking stage leading from the open dunes into the shaded date palms, earthen alleys, and heritage architecture of the Oulad Driss palm grove. Celebrate the completion of the caravan trek with a warm nomad meal and final desert bivouac night.",
        },
        {
          step: "Day 5",
          title: "M'Hamid → Tamgroute → Aït Ben Haddou → Kasbah Telouet → Ounila Valley",
          detail:
            "Farewell to the camel drivers and drive north up the Draa Valley: stop in Tamgroute (renowned for its green pottery and historic library), visit the UNESCO-listed fortified village of Aït Ben Haddou, and follow the red-canyon road of the Ounila Valley to Kasbah Telouet. Overnight in a welcoming Ounila Valley gîte.",
        },
        {
          step: "Day 6",
          title: "Ounila Valley → High Atlas Crossing → Marrakech",
          detail:
            "Relaxed breakfast overlooking the Ounila Valley before crossing back over the High Atlas mountains to Marrakech, arriving in the afternoon. Optional extra day or Marrakech riad/hotel stay can be arranged on request.",
        },
      ],
      fr: [
        {
          step: "Jour 1",
          title: "Marrakech → Tizi n'Tichka → Ouarzazate → Vallée du Drâa → Bani Ali / M'Hamid",
          detail:
            "Départ de Marrakech par le col du Tizi n'Tichka et Ouarzazate, puis descente le long de la palmeraie du Drâa jusqu'à Bani Ali et M'Hamid. Rencontre avec les chameliers et première nuit en bivouac sous les étoiles du désert.",
        },
        {
          step: "Jour 2",
          title: "Bani Ali & M'Hamid → Dunes de Nesrate (Méharée en Caravane)",
          detail:
            "Début de la marche au rythme de la caravane de dromadaires chargés à travers plateaux désertiques, tamaris et cordons sableux jusqu'aux belles dunes de Nesrate. Dîner au feu de camp et nuit en bivouac.",
        },
        {
          step: "Jour 3",
          title: "Dunes de Nesrate → Dunes de Rgabi & Ksour Traditionnels",
          detail:
            "Poursuite de la randonnée chamelière entre dunes dorées, anciens ksour en terre et pistes nomades vers les dunes paisibles de Rgabi. Thé au coucher du soleil sur les crêtes et nuit en bivouac.",
        },
        {
          step: "Jour 4",
          title: "Dunes de Rgabi → Palmeraie d'Oulad Driss",
          detail:
            "Dernière étape de marche quittant les dunes pour rejoindre l'ombre verdoyante des palmiers-dattiers et les ruelles en pisé de la palmeraie d'Oulad Driss. Soirée conviviale avec l'équipe et nuit en bivouac.",
        },
        {
          step: "Jour 5",
          title: "M'Hamid → Tamgroute → Aït Ben Haddou → Kasbah Telouet → Vallée d'Ounila",
          detail:
            "Adieu aux chameliers puis route retour vers le nord : arrêt à Tamgroute (poterie verte et bibliothèque historique), visite du ksar d'Aït Ben Haddou (UNESCO) et remontée de la superbe vallée d'Ounila jusqu'à la kasbah de Telouet. Nuit en gîte dans la vallée d'Ounila.",
        },
        {
          step: "Jour 6",
          title: "Vallée d'Ounila → Traversée du Haut Atlas → Marrakech",
          detail:
            "Petit-déjeuner paisible dans la vallée d'Ounila puis traversée retour du Haut Atlas jusqu'à Marrakech dans l'après-midi. Possibilité d'ajouter une journée ou des nuits d'hôtel/riad à Marrakech sur demande.",
        },
      ],
      de: [
        {
          step: "Tag 1",
          title: "Marrakesch → Tizi n'Tichka → Ouarzazate → Draa-Tal → Bani Ali / M'Hamid",
          detail:
            "Abfahrt von Marrakesch über den Tizi n'Tichka-Pass und Ouarzazate entlang der grünen Palmenoasen des Draa-Tals bis Bani Ali und M'Hamid. Begrüßung durch die Kamelführer und erste Nacht im Wüstenbiwak.",
        },
        {
          step: "Tag 2",
          title: "Bani Ali & M'Hamid → Nesrate-Dünen (Kamelkarawane)",
          detail:
            "Start der Wüstenwanderung im ruhigen Rhythmus der beladenen Kamelkarawane durch weite Ebenen und Tamariskentäler bis zu den Dünen von Nesrate. Abendessen am Lagerfeuer und Übernachtung im Biwak.",
        },
        {
          step: "Tag 3",
          title: "Nesrate-Dünen → Rgabi-Dünen & Historische Ksour",
          detail:
            "Weiterer Trekkingtag durch goldene Dünenlandschaften, vorbei an alten Lehm-Ksour und stillen Nomadenpfaden zu den Dünen von Rgabi. Sonnenuntergang auf den Dünenkämmen und Übernachtung im Biwak.",
        },
        {
          step: "Tag 4",
          title: "Rgabi-Dünen → Palmenoase Oulad Driss",
          detail:
            "Letzte Wüstenetappe von den offenen Sanddünen hinein in den kühlen Schatten der Dattelpalmen und Lehmgassen von Oulad Driss. Gemeinsamer Abschlussabend mit der Crew und Übernachtung im Biwak.",
        },
        {
          step: "Tag 5",
          title: "M'Hamid → Tamgroute → Aït Ben Haddou → Kasbah Telouet → Ounila-Tal",
          detail:
            "Abschied von den Kamelführern und Rückfahrt Richtung Norden: Halt in Tamgroute (grüne Keramik & historische Bibliothek), Besuch des UNESCO-Ksar Aït Ben Haddou und Fahrt durch das eindrucksvolle Ounila-Tal zur Kasbah Telouet. Übernachtung in einem Gîte im Ounila-Tal.",
        },
        {
          step: "Tag 6",
          title: "Ounila-Tal → Überquerung des Hohen Atlas → Marrakesch",
          detail:
            "Gemütliches Frühstück im Ounila-Tal und anschließende Rückfahrt über den Hohen Atlas nach Marrakesch mit Ankunft am Nachmittag. Zusätzliche Tage oder Hotelnächte in Marrakesch sind optional zubuchbar.",
        },
      ],
      es: [
        {
          step: "Día 1",
          title: "Marrakech → Tizi n'Tichka → Ouarzazate → Valle del Draa → Bani Ali / M'Hamid",
          detail:
            "Salida desde Marrakech cruzando el Alto Atlas por el puerto de Tizi n'Tichka y Ouarzazate, descendiendo por el palmeral del valle del Draa hasta Bani Ali y M'Hamid. Encuentro con los camelleros y primera noche en vivac en el desierto.",
        },
        {
          step: "Día 2",
          title: "Bani Ali y M'Hamid → Dunas de Nesrate (Travesía en Caravana)",
          detail:
            "Inicio de la caminata junto a la caravana de dromedarios cargados por planicies desérticas y valles de tarajes hasta las esculpidas dunas de Nesrate. Cena junto al fuego y noche en vivac.",
        },
        {
          step: "Día 3",
          title: "Dunas de Nesrate → Dunas de Rgabi y Antiguos Ksour",
          detail:
            "Continuación de la travesía entre cordones de dunas doradas, ksour tradicionales de adobe y senderos nómadas hasta las tranquilas dunas de Rgabi. Té al atardecer y noche en vivac.",
        },
        {
          step: "Día 4",
          title: "Dunas de Rgabi → Palmeral de Oulad Driss",
          detail:
            "Última etapa a pie saliendo de las dunas hacia la sombra fresca de las palmeras datileras y callejuelas de tierra del palmeral de Oulad Driss. Cena de despedida con el equipo y noche en vivac.",
        },
        {
          step: "Día 5",
          title: "M'Hamid → Tamgroute → Aït Ben Haddou → Kasbah Telouet → Valle de Ounila",
          detail:
            "Despedida del equipo de camelleros y ruta de regreso hacia el norte: parada en Tamgroute (cerámica verde y biblioteca histórica), visita al ksar de Aït Ben Haddou (UNESCO) y recorrido por el hermoso valle de Ounila hasta la Kasbah de Telouet. Noche en un gîte del valle de Ounila.",
        },
        {
          step: "Día 6",
          title: "Valle de Ounila → Cruce del Alto Atlas → Marrakech",
          detail:
            "Desayuno tranquilo en el valle de Ounila antes de cruzar nuevamente el Alto Atlas hasta llegar a Marrakech por la tarde. Posibilidad opcional de añadir un día extra o noches de hotel/riad en Marrakech.",
        },
      ],
      zh: [
        {
          step: "第 1 天",
          title: "马拉喀什 → 蒂齐恩提什卡山口 → 瓦尔扎扎特 → 德拉河谷 → 巴尼阿里 / 姆哈米德",
          detail:
            "从马拉喀什启程，翻越蒂齐恩提什卡山口经瓦尔扎扎特，沿绵延绿洲南下穿越德拉河谷抵达巴尼阿里与姆哈米德。与当地驼夫团队汇合，开启首晚撒哈拉星空露营。",
        },
        {
          step: "第 2 天",
          title: "巴尼阿里与姆哈米德 → 内斯拉特沙丘（骆驼商队徒步）",
          detail:
            "跟随驮运行囊的骆驼商队步入南德拉金色沙海，穿越戈壁平川与红柳沙谷抵达柔美起伏的内斯拉特沙丘。围坐篝火享用沙漠晚餐，夜宿星空营地。",
        },
        {
          step: "第 3 天",
          title: "内斯拉特沙丘 → 尔加比沙丘与传统夯土城堡村落（Ksour）",
          detail:
            "继续沿游牧古道深入金色大沙丘，沿途探访古朴的沙漠夯土城堡村落，抵达静谧辽阔的尔加比沙丘。登沙脊品茶赏日落，夜宿沙漠营地。",
        },
        {
          step: "第 4 天",
          title: "尔加比沙丘 → 乌拉德德里斯棕榈绿洲",
          detail:
            "最后一段沙漠徒步，从开阔沙海步入椰枣成荫、夯土小巷交错的乌拉德德里斯棕榈绿洲。与驼夫团队共享丰盛庆功晚餐，夜宿绿洲沙漠营地。",
        },
        {
          step: "第 5 天",
          title: "姆哈米德 → 塔姆格鲁特 → 艾本哈杜 → 泰卢埃特古堡 → 乌尼拉山谷",
          detail:
            "告别驼夫团队北上返程：探访以绿釉陶器与古籍图书馆闻名的塔姆格鲁特、参观联合国教科文组织世界遗产艾本哈杜古村，并沿壮丽红峡谷公路穿越乌尼拉山谷造访泰卢埃特古堡。夜宿乌尼拉山谷传统民宿。",
        },
        {
          step: "第 6 天",
          title: "乌尼拉山谷 → 翻越高阿特拉斯山 → 马拉喀什",
          detail:
            "在乌尼拉山谷悠闲享用早餐后，翻越高阿特拉斯山脉于午后返回马拉喀什。可根据需要额外安排延长一天行程或马拉喀什庭院/酒店住宿。",
        },
      ],
    },
    included: {
      en: [
        "Private vehicle & driver from Marrakech to M'Hamid and return via Ounila Valley",
        "Certified local desert guide, camel drivers & pack camels for luggage and camp gear",
        "Desert cook and full-board meals during the camel-caravan trek",
        "4 nights in desert bivouac camps (tents & foam mattresses) + 1 night in an Ounila Valley gîte",
        "Cultural stops in Tamgroute, Aït Ben Haddou, and Kasbah Telouet",
      ],
      fr: [
        "Véhicule privé avec chauffeur de Marrakech à M'Hamid et retour par la vallée d'Ounila",
        "Guide désert local diplômé, chameliers et dromadaires de bât pour bagages et bivouac",
        "Cuisinier et pension complète durant toute la méharée",
        "4 nuits en bivouac dans les dunes (tentes et matelas) + 1 nuit en gîte dans la vallée d'Ounila",
        "Arrêts culturels à Tamgroute, Aït Ben Haddou et la kasbah de Telouet",
      ],
      de: [
        "Privatfahrzeug & Fahrer ab Marrakesch nach M'Hamid und zurück über das Ounila-Tal",
        "Zertifizierter lokaler Wüstenguide, Kamelführer & Lastkamele für Gepäck und Camp",
        "Wüstenkoch und Vollpension während des gesamten Kameltrekkings",
        "4 Nächte in Wüstenbiwaks (Zelte & Isomatten) + 1 Nacht in einem Gîte im Ounila-Tal",
        "Kulturelle Besichtigungen in Tamgroute, Aït Ben Haddou und Kasbah Telouet",
      ],
      es: [
        "Vehículo privado con conductor de Marrakech a M'Hamid y regreso por el valle de Ounila",
        "Guía local del desierto titulado, camelleros y dromedarios de carga para equipaje y campamento",
        "Cocinero y pensión completa durante toda la travesía en caravana",
        "4 noches en vivacs en las dunas (tiendas y colchonetas) + 1 noche en gîte del valle de Ounila",
        "Visitas culturales en Tamgroute, Aït Ben Haddou y la Kasbah de Telouet",
      ],
      zh: [
        "马拉喀什至姆哈米德及经乌尼拉山谷返程私人专车与司机",
        "持证当地沙漠向导、驼夫团队及驮运行李与营地装备的骆驼",
        "沙漠厨师及骆驼商队徒步期间全程三餐",
        "4 晚撒哈拉沙漠营地露营（帐篷与睡垫）+ 1 晚乌尼拉山谷传统民宿",
        "塔姆格鲁特、艾本哈杜与泰卢埃特古堡沿途文化停靠游览",
      ],
    },
    excluded: {
      en: [
        "International flights & Marrakech hotel/riad nights (optional pre/post-trip add-on)",
        "Travel and medical insurance",
        "Personal sleeping bag & desert walking gear",
        "Monument entrance fees, bottled drinks, personal expenses & crew gratuities",
      ],
      fr: [
        "Vols internationaux et nuits d'hôtel/riad à Marrakech (en option avant ou après le circuit)",
        "Assurance voyage et médicale",
        "Sac de couchage personnel et équipement de marche",
        "Entrées des monuments, boissons en bouteille, dépenses personnelles et pourboires",
      ],
      de: [
        "Internationale Flüge & Hotel-/Riad-Nächte in Marrakesch (optional zubuchbar)",
        "Reise- und Auslandskrankenversicherung",
        "Persönlicher Schlafsack & persönliche Wanderausrüstung",
        "Eintrittsgelder, abgefüllte Getränke, persönliche Ausgaben & Trinkgelder",
      ],
      es: [
        "Vuelos internacionales y noches de hotel/riad en Marrakech (añadido opcional)",
        "Seguro de viaje y médico",
        "Saco de dormir personal y equipo de caminata en el desierto",
        "Entradas a monumentos, bebidas embotelladas, gastos personales y propinas",
      ],
      zh: [
        "国际往返机票及马拉喀什庭院/酒店住宿（可按需加订）",
        "个人旅行及医疗保险",
        "个人睡袋及沙漠徒步装备",
        "古堡景点门票、瓶装饮料、个人消费及团队小费",
      ],
    },
    goodToKnow: {
      en: [
        "Base pricing is in EUR per person and scales transparently with your private group size.",
        "Optional extra day in the dunes or Marrakech hotel/riad nights before and after the tour can be included upon request.",
        "Best experienced between October and April; desert nights can be chilly, so pack a warm fleece and suitable sleeping bag.",
      ],
      fr: [
        "Le tarif de base en EUR s'entend par personne et évolue de façon transparente selon la taille de votre groupe.",
        "Une journée supplémentaire dans les dunes ou des nuits d'hôtel/riad à Marrakech avant et après le circuit peuvent être ajoutées sur demande.",
        "Période idéale d'octobre à avril : les nuits dans le désert sont fraîches, prévoyez une polaire chaude et un sac de couchage adapté.",
      ],
      de: [
        "Der EUR-Basispreis gilt pro Person und richtet sich transparent nach Ihrer privaten Gruppengröße.",
        "Ein optionaler Zusatztage im Sand oder Hotel-/Riad-Nächte in Marrakesch vor und nach der Tour können problemlos ergänzt werden.",
        "Ideale Reisezeit von Oktober bis April; Wüstennächte können kühl sein – bitte warmes Fleece und passenden Schlafsack einpacken.",
      ],
      es: [
        "El precio base en EUR es por viajero y se ajusta de forma transparente según el tamaño de tu grupo.",
        "Es posible añadir un día extra en las dunas o noches de hotel/riad en Marrakech antes y después del circuito bajo petición.",
        "Temporada ideal de octubre a abril; las noches en el desierto pueden ser frías, conviene llevar abrigo cálido y saco adecuado.",
      ],
      zh: [
        "欧元基准价按单人起计，最终报价根据您的私人成团人数透明阶梯调整。",
        "可按需灵活增加沙漠停留天数，或加订行程前后马拉喀什酒店/传统庭院住宿。",
        "最佳出行季为 10 月至次年 4 月；沙漠昼夜温差大，请携带保暖抓绒与适宜温标的睡袋。",
      ],
    },
  },
  {
    id: "ex-13",
    slug: "draa-valley-5-day-sahara-trek",
    category: "desert-adventures",
    priceEur: 490,
    image: "/images/excursions/draa-valley-5-day-sahara-trek.jpg",
    galleryImages: [
      "/images/gallery/sahara-camel-caravan-dusk-dunes.jpg",
      "/images/gallery/sahara-guide-walking-with-camels.jpg",
      "/images/gallery/sahara-travelers-on-dune-crest.jpg",
      "/images/gallery/sahara-sculpted-golden-sand-dunes.jpg",
      "/images/gallery/sahara-group-descending-dune-ridge.jpg",
      "/images/gallery/sahara-quiet-moment-on-dunes.jpg",
    ],
    featured: true,
    title: {
      en: "5-Day Sahara Desert Trek: Draa Valley",
      fr: "Trek Désert du Sahara 5 Jours : Vallée du Drâa",
      de: "5-Tage Sahara-Wüstentrekking im Draa-Tal",
      es: "Trekking de 5 Días por el Sáhara: Valle del Draa",
      zh: "5 天撒哈拉沙漠徒步：德拉河谷骆驼商队之旅",
    },
    duration: {
      en: "5 Days / 4 Nights",
      fr: "5 Jours / 4 Nuits",
      de: "5 Tage / 4 Nächte",
      es: "5 Días / 4 Noches",
      zh: "5 天 / 4 晚",
    },
    location: {
      en: "Marrakech · Draa Valley · Zaouit Sidi Saleh · Erg Sahel · Erg Abi · Bounou",
      fr: "Marrakech · Vallée du Drâa · Zaouit Sidi Saleh · Erg Sahel · Erg Abi · Bounou",
      de: "Marrakesch · Draa-Tal · Zaouit Sidi Saleh · Erg Sahel · Erg Abi · Bounou",
      es: "Marrakech · Valle del Draa · Zaouit Sidi Saleh · Erg Sahel · Erg Abi · Bounou",
      zh: "马拉喀什 · 德拉河谷 · 扎维特西迪萨利赫 · 萨赫勒沙丘 · 阿比沙丘 · 布努村",
    },
    groupType: {
      en: "Private or Small Group",
      fr: "Privé ou Petit Groupe",
      de: "Privat oder Kleingruppe",
      es: "Privado o Grupo Reducido",
      zh: "私人或精品小团",
    },
    difficulty: {
      en: "Easy to Moderate",
      fr: "Facile à Modéré",
      de: "Leicht bis Mittel",
      es: "Fácil a Moderado",
      zh: "轻松至中等",
    },
    overnightStyle: {
      en: "Sahara Desert Bivouacs & Traditional Desert Camps",
      fr: "Bivouacs dans le Sahara & Campements Traditionnels",
      de: "Sahara-Wüstenbiwaks & Traditionelle Wüstencamps",
      es: "Vivacs en el Sáhara y Campamentos Tradicionales",
      zh: "撒哈拉沙漠野营营地与传统沙漠帐篷营地",
    },
    summary: {
      en: "Leave busy roads behind and experience the Moroccan Sahara at walking pace across the Draa Valley. Travelling alongside a traditional camel caravan carrying your luggage, walk old desert trails from Zaouit Sidi Saleh through Tidri, Erg Sahel, Erg Abi, and earthen Bounou village — sharing campfire meals and starlit bivouac nights.",
      fr: "Laissez les routes fréquentées derrière vous et découvrez le Sahara marocain au rythme de la marche à travers la vallée du Drâa. Accompagné d'une caravane de dromadaires portant vos bagages, reliez Zaouit Sidi Saleh, Tidri, l'Erg Sahel, l'Erg Abi et le village de Bounou sous les étoiles.",
      de: "Lassen Sie belebte Straßen hinter sich und erleben Sie die marokkanische Sahara im Gehtempo durch das Draa-Tal. Begleitet von einer traditionellen Kamelkarawane wandern Sie von Zaouit Sidi Saleh über Tidri, Erg Sahel und Erg Abi bis nach Bounou und schlafen unter dem Sternenhimmel.",
      es: "Deja atrás las carreteras transitadas y vive el Sáhara marroquí a pie por el Valle del Draa. Junto a una caravana tradicional de dromedarios que transporta tu equipaje, recorre Zaouit Sidi Saleh, Tidri, Erg Sahel, Erg Abi y la aldea de Bounou bajo cielos estrellados.",
      zh: "远离喧嚣公路，以徒步的节奏深入摩洛哥德拉河谷撒哈拉沙漠。随传统骆驼商队（全程托运行李与露营装备）从扎维特西迪萨利赫出发，穿行蒂德里、萨赫勒沙丘、阿比沙丘直至土筑古村布努，围炉共享摩洛哥美食，枕星辰入眠。",
    },
    highlights: {
      en: [
        "Walk old caravan paths through Draa Valley palm groves, oases, and golden dunes near Jebel Bani",
        "Travel alongside a traditional camel caravan and local camel handlers carrying all luggage and camp gear",
        "Explore quiet, off-the-beaten-path dunes at Tidri, Erg Sahel, and Erg Abi",
        "Discover traditional earthen desert architecture and welcoming desert life in Bounou village",
        "Enjoy freshly prepared Moroccan meals by your desert cook, campfire evenings, and vast starry Sahara skies",
      ],
      fr: [
        "Suivez d'anciennes pistes caravanières entre palmeraies du Drâa, oasis et dunes dorées près du Jebel Bani",
        "Marchez aux côtés d'une caravane de dromadaires et de chameliers portant bagages et matériel de bivouac",
        "Explorez des dunes paisibles hors des sentiers battus à Tidri, Erg Sahel et Erg Abi",
        "Découvrez l'architecture en terre et l'accueil chaleureux du village désertique de Bounou",
        "Savourez des repas marocains fraîchement cuisinés par votre cuisinier autour du feu sous les étoiles",
      ],
      de: [
        "Folgen Sie alten Karawanenpfaden durch Palmenhaine des Draa-Tals, Oasen und goldene Dünen am Jebel Bani",
        "Wandern Sie mit einer traditionellen Kamelkarawane, die Ihr gesamtes Gepäck und Camp-Equipment trägt",
        "Entdecken Sie ruhige Dünenlandschaften abseits der Touristenströme bei Tidri, Erg Sahel und Erg Abi",
        "Erleben Sie traditionelle Lehmarchitektur und herzliche Gastfreundschaft im Wüstendorf Bounou",
        "Genießen Sie frisch zubereitete marokkanische Gerichte vom Wüstenkoch am Lagerfeuer unter Sternenhimmel",
      ],
      es: [
        "Recorre antiguas rutas caravaneras entre palmerales del Draa, oasis y dunas doradas cerca de Jebel Bani",
        "Viaja junto a una caravana tradicional de dromedarios que transporta el equipaje y campamento",
        "Descubre dunas serenas y remotas en Tidri, Erg Sahel y Erg Abi lejos de las rutas masificadas",
        "Conoce la arquitectura tradicional de adobe y la vida local en la aldea sahariana de Bounou",
        "Disfruta de cenas recién hechas por tu cocinero, hogueras al atardecer y cielos repletos de estrellas",
      ],
      zh: [
        "沿古老商队步道穿行德拉河谷棕榈绿洲与杰贝尔巴尼山麓的金色沙丘",
        "与传统骆驼商队及当地牵驼人同行，大件行李与营地装备全程由骆驼运载",
        "探访远离游客人群的蒂德里、萨赫勒沙丘与阿比沙丘静谧沙海",
        "走进撒哈拉边缘传统夯土村落布努（Bounou），感受质朴热情的沙漠生活",
        "随队沙漠厨师每日现烹摩洛哥佳肴，围坐篝火仰望璀璨撒哈拉星空",
      ],
    },
    itinerary: {
      en: [
        {
          step: "Day 1",
          title: "Marrakech – Ouarzazate – Draa Valley – Zaouit Sidi Saleh",
          detail:
            "Morning departure from Marrakech across the High Atlas via the dramatic Tizi n'Tichka Pass toward Ouarzazate and the lush palm groves and ancient kasbahs of the Draa Valley (approx. 6–7h drive). Meet your trekking crew and camel caravan at Zaouit Sidi Saleh, then take a relaxed ~30-minute introductory walk to your first desert camp for dinner under the stars.",
        },
        {
          step: "Day 2",
          title: "Zaouit Sidi Saleh – Tidri – Erg Sahel",
          detail:
            "After breakfast, begin walking alongside your camel caravan across sandy tracks, open plains, and sweeping Sahara scenery toward Tidri and onward to the golden dunes of Erg Sahel (~4–5h walking, ~12–15 km, easy). Enjoy sunset colors over the dunes and gather around the campfire for dinner at your desert bivouac.",
        },
        {
          step: "Day 3",
          title: "Erg Sahel – Erg Abi",
          detail:
            "Follow quiet desert paths alternating between wind-sculpted sand dunes and rocky plateaus in the calm rhythm of the camel caravan (~4–5h walking, ~12–14 km, easy to moderate). Soak in the deep silence and open horizons far from busy routes before settling into bivouac camp near Erg Abi.",
        },
        {
          step: "Day 4",
          title: "Erg Abi – Bounou Village",
          detail:
            "Your final walking stage crosses serene desert terrain to Bounou, a traditional earthen village at the gateway of the Sahara (~3–4h walking, ~8–10 km, easy). Explore its mud-brick alleys and welcoming village atmosphere before a relaxing final evening and farewell dinner at a traditional desert camp.",
        },
        {
          step: "Day 5",
          title: "Bounou – Ouarzazate – Marrakech",
          detail:
            "After breakfast, bid farewell to the desert and return north through the Draa Valley and Ouarzazate, crossing the High Atlas via Tizi n'Tichka Pass back to Marrakech in the late afternoon (~6–7h drive).",
        },
      ],
      fr: [
        {
          step: "Jour 1",
          title: "Marrakech – Ouarzazate – Vallée du Drâa – Zaouit Sidi Saleh",
          detail:
            "Départ matinal de Marrakech par le col du Tizi n'Tichka, Ouarzazate et la verdoyante vallée du Drâa bordée de kasbahs et palmeraies (env. 6–7 h de route). Rencontre avec votre équipe et la caravane de dromadaires à Zaouit Sidi Saleh, suivie d'une courte marche d'introduction (30 min) vers le premier campement désertique (dîner inclus).",
        },
        {
          step: "Jour 2",
          title: "Zaouit Sidi Saleh – Tidri – Erg Sahel",
          detail:
            "Après le petit-déjeuner, début de la randonnée au rythme des dromadaires sur pistes sablonneuses et plaines ouvertes vers Tidri puis les dunes dorées de l'Erg Sahel (env. 4–5 h, 12–15 km, facile). Coucher de soleil sur les dunes et soirée conviviale au coin du feu en bivouac (pension complète).",
        },
        {
          step: "Jour 3",
          title: "Erg Sahel – Erg Abi",
          detail:
            "Poursuite sur des sentiers paisibles mêlant dunes de sable et plateaux rocheux, loin des zones touristiques (env. 4–5 h, 12–14 km, facile à modéré). Profitez du silence absolu et des horizons infinis avant d'installer le bivouac près de l'Erg Abi sous les étoiles.",
        },
        {
          step: "Jour 4",
          title: "Erg Abi – Bounou",
          detail:
            "Dernière étape à pied vers Bounou, village traditionnel en terre crue aux portes du Sahara (env. 3–4 h, 8–10 km, facile). Découverte de son architecture et de l'hospitalité locale, suivie d'une dernière soirée détendue et d'un dîner d'adieu avec l'équipe au campement traditionnel.",
        },
        {
          step: "Jour 5",
          title: "Bounou – Ouarzazate – Marrakech",
          detail:
            "Après le petit-déjeuner, route retour à travers la vallée du Drâa, Ouarzazate et le col du Tizi n'Tichka jusqu'à Marrakech en fin d'après-midi (env. 6–7 h de route).",
        },
      ],
      de: [
        {
          step: "Tag 1",
          title: "Marrakesch – Ouarzazate – Draa-Tal – Zaouit Sidi Saleh",
          detail:
            "Morgens Abfahrt von Marrakesch über den Tizi-n'Tichka-Pass, Ouarzazate und das grüne Draa-Tal voller Kasbahs und Palmenhaine (ca. 6–7 Std. Fahrt). Treffen mit Ihrem Trekkingteam und der Kamelkarawane in Zaouit Sidi Saleh, gefolgt von einem 30-minütigen Einstiegsspaziergang zum ersten Wüstencamp (Abendessen).",
        },
        {
          step: "Tag 2",
          title: "Zaouit Sidi Saleh – Tidri – Erg Sahel",
          detail:
            "Wanderstart nach dem Frühstück mit der Kamelkarawane über Sandpfade und weite Ebenen Richtung Tidri bis zu den Dünen von Erg Sahel (ca. 4–5 Std., 12–15 km, leicht). Sonnenuntergang und Lagerfeuer im Wüstenbiwak (Vollpension).",
        },
        {
          step: "Tag 3",
          title: "Erg Sahel – Erg Abi",
          detail:
            "Weiter auf stillen Wüstenpfaden durch Sanddünen und felsige Ebenen im ruhigen Rhythmus der Kamele (ca. 4–5 Std., 12–14 km, leicht bis mittel). Abends Biwak nahe Erg Abi unter dem weiten Sahara-Sternenhimmel.",
        },
        {
          step: "Tag 4",
          title: "Erg Abi – Bounou",
          detail:
            "Letzte Wanderetappe nach Bounou, einem traditionellen Lehmdorf am Rand der Sahara (ca. 3–4 Std., 8–10 km, leicht). Entdecken Sie die authentische Lehmarchitektur und genießen Sie ein entspanntes Abschiedsessen mit Ihrem Team im Wüstencamp.",
        },
        {
          step: "Tag 5",
          title: "Bounou – Ouarzazate – Marrakesch",
          detail:
            "Nach dem Frühstück Rückfahrt durch das Draa-Tal, vorbei an Ouarzazate und über den Tizi-n'Tichka-Pass zurück nach Marrakesch am späten Nachmittag (ca. 6–7 Std. Fahrt).",
        },
      ],
      es: [
        {
          step: "Día 1",
          title: "Marrakech – Ouarzazate – Valle del Draa – Zaouit Sidi Saleh",
          detail:
            "Salida por la mañana desde Marrakech cruzando el Alto Atlas por el puerto de Tizi n'Tichka hacia Ouarzazate y los palmerales del Valle del Draa (aprox. 6–7 h de ruta). Encuentro con el equipo y los dromedarios en Zaouit Sidi Saleh y caminata introductoria de 30 min hasta el primer campamento (cena incluida).",
        },
        {
          step: "Día 2",
          title: "Zaouit Sidi Saleh – Tidri – Erg Sahel",
          detail:
            "Inicio del trekking junto a la caravana de dromedarios por senderos de arena y llanuras abiertas hacia Tidri y las dunas de Erg Sahel (4–5 h, 12–15 km, fácil). Atardecer y cena junto a la hoguera en vivac (pensión completa).",
        },
        {
          step: "Día 3",
          title: "Erg Sahel – Erg Abi",
          detail:
            "Jornada por tranquilas sendas del desierto alternando dunas doradas y tramos rocosos al paso sereno de la caravana (4–5 h, 12–14 km, fácil a moderado). Noche en vivac cerca de Erg Abi bajo un cielo estrellado.",
        },
        {
          step: "Día 4",
          title: "Erg Abi – Bounou",
          detail:
            "Última etapa a pie hasta Bounou, aldea tradicional de adobe al borde del Sáhara (3–4 h, 8–10 km, fácil). Paseo entre su arquitectura tradicional y cena final de despedida con el equipo en un campamento tradicional.",
        },
        {
          step: "Día 5",
          title: "Bounou – Ouarzazate – Marrakech",
          detail:
            "Tras el desayuno, regreso por carretera a través del Valle del Draa, Ouarzazate y el puerto de Tizi n'Tichka hasta llegar a Marrakech a última hora de la tarde (aprox. 6–7 h).",
        },
      ],
      zh: [
        {
          step: "第 1 天",
          title: "马拉喀什 – 瓦尔扎扎特 – 德拉河谷 – 扎维特西迪萨利赫",
          detail:
            "清晨从马拉喀什出发，翻越壮丽的提济恩提什卡山口（Tizi n'Tichka），经瓦尔扎扎特驶入棕榈成林、古堡林立的德拉河谷（车程约 6–7 小时）。在扎维特西迪萨利赫与当地徒步团队及骆驼商队汇合，轻松徒步约 30 分钟抵达首晚沙漠营地享用晚餐。",
        },
        {
          step: "第 2 天",
          title: "扎维特西迪萨利赫 – 蒂德里 – 萨赫勒沙丘（Erg Sahel）",
          detail:
            "早餐后正式随骆驼商队启程，沿沙地小径与开阔荒原向蒂德里前行，抵达壮美的萨赫勒沙丘（徒步约 4–5 小时，12–15 公里，轻松级）。欣赏大漠落日余晖，夜晚围坐篝火享用营地晚餐。",
        },
        {
          step: "第 3 天",
          title: "萨赫勒沙丘 – 阿比沙丘（Erg Abi）",
          detail:
            "继续沿静谧无人的沙漠古道前行，交替穿越绵延沙丘与戈壁砾石地貌（徒步约 4–5 小时，12–14 公里，轻松至中等级）。远离游人喧嚣，尽享撒哈拉深处的宁静与辽阔，夜宿阿比沙丘星空营地。",
        },
        {
          step: "第 4 天",
          title: "阿比沙丘 – 布努古村（Bounou）",
          detail:
            "收官徒步日，穿越沙漠边缘抵达传统夯土古村布努（徒步约 3–4 小时，8–10 公里，轻松级）。漫步古朴土墙村落，感受热情的沙漠风情，晚间入住传统沙漠营地并与团队共进告别晚宴。",
        },
        {
          step: "第 5 天",
          title: "布努 – 瓦尔扎扎特 – 马拉喀什",
          detail:
            "早餐后告别大漠，沿德拉河谷经瓦尔扎扎特再次翻越提济恩提什卡山口返回马拉喀什，傍晚抵达结束难忘的撒哈拉徒步之旅（车程约 6–7 小时）。",
        },
      ],
    },
    included: {
      en: [
        "Private 4x4 or road transfers between Marrakech and the Draa Valley trekking area",
        "All meals during the trekking days (Day 1 dinner through Day 5 breakfast)",
        "Drinking water throughout the desert trek",
        "4 nights desert bivouac & traditional desert camp accommodation",
        "Pack camels to carry luggage and camping equipment + local camel handlers",
        "Experienced English/French-speaking desert trekking guide & dedicated camp cook",
        "Camping equipment including tents and mattresses + full logistical support",
      ],
      fr: [
        "Transferts privés (4x4 ou véhicule touristique) entre Marrakech et la vallée du Drâa",
        "Tous les repas pendant les jours de trek (du dîner du Jour 1 au petit-déjeuner du Jour 5)",
        "Eau potable fournie durant toute la randonnée désertique",
        "4 nuits en bivouac désertique et campement traditionnel",
        "Dromadaires de bât pour le portage des bagages et du camp + chameliers locaux",
        "Guide de trek désert expérimenté et cuisinier dédié pendant la marche",
        "Matériel de bivouac (tentes et matelas) et organisation logistique complète",
      ],
      de: [
        "Private Transfers (4x4 oder Minivan) zwischen Marrakesch und dem Draa-Tal",
        "Alle Mahlzeiten während der Trekkingtage (Abendessen Tag 1 bis Frühstück Tag 5)",
        "Trinkwasser während des gesamten Wüstentrekkings",
        "4 Nächte in Wüstenbiwaks und traditionellen Wüstencamps",
        "Packkamele für Gepäck- und Camp-Transport inkl. lokaler Kamelführer",
        "Erfahrener Wüsten-Trekkingguide und eigener Campkoch",
        "Campingausrüstung inkl. Zelten und Schlafmatten sowie komplette Logistik",
      ],
      es: [
        "Traslados privados (4x4 o vehículo) entre Marrakech y el Valle del Draa",
        "Todas las comidas durante los días de trekking (cena Día 1 hasta desayuno Día 5)",
        "Agua potable durante toda la travesía por el desierto",
        "4 noches en vivacs y campamentos tradicionales del desierto",
        "Dromedarios de carga para equipaje y campamento + camelleros locales",
        "Guía experto de trekking en el desierto y cocinero dedicado",
        "Equipo de acampada (tiendas y colchonetas) y logística integral",
      ],
      zh: [
        "马拉喀什往返德拉河谷沙漠徒步区专车（越野车或舒适商务车）接送",
        "徒步期间全程餐食（第 1 天晚餐至第 5 天早餐）及徒步饮用水",
        "4 晚撒哈拉沙漠野营营地与传统沙漠营地住宿",
        "骆驼驼队及当地牵驼人全程托运行李与营地装备",
        "经验丰富的英语/法语沙漠徒步向导与专属营地厨师",
        "露营装备（帐篷、防潮睡垫）及全程后勤保障",
      ],
    },
    excluded: {
      en: [
        "International flights",
        "Accommodation and meals in Marrakech before or after the trek",
        "Lunches and drinks during the first and last road transfer days",
        "Personal expenses, travel/medical insurance, and tips for guide, driver, cook & camel team",
      ],
      fr: [
        "Vols internationaux",
        "Hébergement et repas à Marrakech avant ou après le trek",
        "Déjeuners et boissons lors des jours de transfert routier (Jours 1 et 5)",
        "Dépenses personnelles, assurance voyage/médicale et pourboires à l'équipe",
      ],
      de: [
        "Internationale Flüge",
        "Unterkunft und Mahlzeiten in Marrakesch vor oder nach dem Trekking",
        "Mittagessen und Getränke an den Transfertagen (Tag 1 und Tag 5)",
        "Persönliche Ausgaben, Reise-/Krankenversicherung sowie Trinkgelder für das Team",
      ],
      es: [
        "Vuelos internacionales",
        "Alojamiento y comidas en Marrakech antes o después del trekking",
        "Almuerzos y bebidas durante los días de traslado por carretera (Días 1 y 5)",
        "Gastos personales, seguro de viaje/médico y propinas para el equipo",
      ],
      zh: [
        "国际往返机票",
        "徒步前后在马拉喀什的住宿与餐食",
        "首尾两天公路转运途中的午餐与饮品",
        "个人消费、旅行及医疗保险，以及向导、司机、厨师与驼队小费",
      ],
    },
    goodToKnow: {
      en: [
        "Easy-to-moderate walking pace (8–15 km/day) suited to first-time desert trekkers, couples, and active families.",
        "Best experienced between October and April when Sahara days are pleasantly warm and evenings are crisp around the campfire.",
        "Base EUR pricing is per person (for 2 travelers) and scales down transparently for small groups of 4–8+.",
      ],
      fr: [
        "Rythme de marche facile à modéré (8 à 15 km/jour), idéal pour une première randonnée chamelière, en couple ou en famille active.",
        "Saison idéale d'octobre à avril : journées douces au soleil et soirées fraîches autour du feu de camp.",
        "Tarif de base en EUR par personne (base 2 voyageurs), dégressif selon la taille de votre groupe.",
      ],
      de: [
        "Leichtes bis moderates Gehtempo (8–15 km/Tag) – perfekt auch für Wüsten-Einsteiger, Paare und aktive Familien.",
        "Beste Reisezeit von Oktober bis April mit angenehmen Tagestemperaturen und klaren Nächten am Lagerfeuer.",
        "Der EUR-Basispreis gilt pro Person (bei 2 Reisenden) und sinkt transparent für Kleingruppen ab 4 Personen.",
      ],
      es: [
        "Ritmo fácil a moderado (8–15 km/día), perfecto para viajeros que se estrenan en el trekking por el desierto, parejas o familias activas.",
        "Temporada ideal de octubre a abril, con días templados y noches despejadas junto al fuego.",
        "Precio base en EUR por persona (base 2 viajeros), con tarifa reducida transparente para grupos pequeños.",
      ],
      zh: [
        "每日徒步 8–15 公里、难度轻松至中等，非常适合首次体验沙漠徒步的旅行者、情侣及亲子家庭。",
        "最佳出行季节为每年 10 月至次年 4 月，白天温暖宜人，夜晚围炉赏星氛围极佳。",
        "欧元基准价按 2 人同行单人核算，4–8 人及以上小团享透明阶梯优惠。",
      ],
    },
  },
  {
    id: "ex-14",
    slug: "mgoun-valley-and-gorges-8-day-trek",
    category: "atlas-hiking",
    priceEur: 650,
    image: "/images/excursions/mgoun-valley-and-gorges-8-day-trek.jpg",
    galleryImages: [
      "/images/gallery/mgoun-gorges-narrow-river-canyon.jpg",
      "/images/gallery/mgoun-gorges-trekkers-river-crossing.jpg",
      "/images/gallery/mgoun-gorges-towering-canyon-corridor.jpg",
      "/images/gallery/mgoun-boutaghrar-red-cliffs-valley.jpg",
      "/images/gallery/mgoun-achaabou-river-gorge-slot.jpg",
      "/images/gallery/mgoun-massif-snow-ridge-view.jpg",
      "/images/gallery/mgoun-tanwout-pasture-camp-mules.jpg",
    ],
    featured: true,
    title: {
      en: "8-Day M'Goun Valley & Achaabou Gorges Traverse",
      fr: "La Vallée et les Gorges du M'Goun — 8 Jours",
      de: "8-Tage M'Goun-Tal & Achaabou-Schluchten Durchquerung",
      es: "Travesía de 8 Días por el Valle y Gargantas del M'Goun",
      zh: "8 天姆贡河谷与阿查布大峡谷穿越徒步",
    },
    duration: {
      en: "8 Days / 7 Nights",
      fr: "8 Jours / 7 Nuits",
      de: "8 Tage / 7 Nächte",
      es: "8 Días / 7 Noches",
      zh: "8 天 / 7 晚",
    },
    location: {
      en: "Marrakech · Aït Bougmez · Col d'Aït Imi · Ouzighimt · Achaabou Gorges · Boutaghrar",
      fr: "Marrakech · Aït Bougmez · Col d'Aït Imi · Ouzighimt · Gorges d'Achaabou · Boutaghrar",
      de: "Marrakesch · Aït Bougmez · Col d'Aït Imi · Ouzighimt · Achaabou-Schluchten · Boutaghrar",
      es: "Marrakech · Aït Bougmez · Col d'Aït Imi · Ouzighimt · Gargantas de Achaabou · Boutaghrar",
      zh: "马拉喀什 · 艾特布格梅兹 · 艾特伊米山口 · 乌齐吉姆特 · 阿查布峡谷 · 布塔格拉尔",
    },
    groupType: {
      en: "Private or Small Group",
      fr: "Privé ou Petit Groupe",
      de: "Privat oder Kleingruppe",
      es: "Privado o Grupo Reducido",
      zh: "私人或精品小团",
    },
    difficulty: {
      en: "Moderate",
      fr: "Modéré",
      de: "Mittel",
      es: "Moderado",
      zh: "中等",
    },
    overnightStyle: {
      en: "Aït Imi & Boutaghrar Gîtes, Mountain Bivouacs & Marrakech Hotel",
      fr: "Gîtes d'Aït Imi & Boutaghrar, Bivouacs & Hôtel à Marrakech",
      de: "Gîtes in Aït Imi & Boutaghrar, Bergbiwaks & Hotel in Marrakesch",
      es: "Gîtes en Aït Imi y Boutaghrar, Vivacs de Montaña y Hotel en Marrakech",
      zh: "艾特伊米与布塔格拉尔山村旅舍、高山营地与马拉喀什酒店",
    },
    summary: {
      en: "Traverse from the Central High Atlas to the warm southern slopes through the remote Ouzighimt Valley — one of Morocco's most authentic valleys of earthen villages and terraced fields. Cross Col d'Aït Imi (2,905m), descend Oulilimt's fairy chimneys, wade through the dramatic Achaabou river gorges, and emerge into the red-cliff oasis of Boutaghrar and the Valley of Roses.",
      fr: "Une grande traversée du Haut Atlas central vers le versant sud à travers la célèbre vallée du M'Goun dite Ouzighimt, l'une des plus préservées du Maroc. Franchissez le col d'Aït Imi (2 905 m), descendez les cheminées de fée d'Oulilimt, traversez les gorges d'Achaabou (« le tuyau ») les pieds dans l'eau jusqu'au splendide site de Boutaghrar et la vallée des Roses.",
      de: "Durchqueren Sie den Zentralen Hohen Atlas bis zu den warmen Südhängen durch das abgelegene Ouzighimt-Tal mit Lehmdörfern und Terrassenfeldern. Über den Col d'Aït Imi (2.905 m), vorbei an den Feenkaminen von Oulilimt und direkt durch das Flussbett der engen Achaabou-Schlucht bis nach Boutaghrar und ins Tal der Rosen.",
      es: "Atraviesa el Alto Atlas Central hasta la cálida vertiente sur por el remoto valle de Ouzighimt, repleto de aldeas de adobe y campos en terrazas. Cruza el Col d'Aït Imi (2.905 m), desciende las chimeneas de hadas de Oulilimt y camina por el cauce de las gargantas de Achaabou hasta Boutaghrar y el Valle de las Rosas.",
      zh: "从高阿特拉斯山中部纵穿至温暖的南麓，深入摩洛哥最原生态的乌齐吉姆特（Ouzighimt）山谷，邂逅层叠梯田与热情的夯土村落。翻越 2,905 米的艾特伊米山口，途经乌利利姆特风蚀石林，涉水穿越壮观的阿查布河谷窄峡（“管道峡谷”），最终步入红崖环绕的布塔格拉尔与玫瑰谷。",
    },
    highlights: {
      en: [
        "Cross Col d'Aït Imi (2,905m) with sweeping panoramas of Mount M'Goun and camp on Tanwout's high transhumant pasture",
        "Descend the Oulilimt valley past sculpted geological fairy chimneys (cheminées de fée) to Aflafal",
        "Walk village to village through the secluded High Ouzighimt Valley's earthen homes and terraced fields",
        "Wade directly along the crystal river bed through the narrow Achaabou ('le tuyau') slot canyon and swim at remote Tighanimine",
        "Emerge at Igharm Aqdim into warm southern valleys and spend a restorative night at Boutaghrar's red-cliff gîte",
        "Return via Kelaat M'Gouna (Valley of Roses), Ouarzazate, and Tizi n'Tichka Pass to Marrakech",
      ],
      fr: [
        "Franchissement du col d'Aït Imi (2 905 m) face au grand massif du M'Goun et bivouac à la pelouse de Tanwout auprès des transhumants",
        "Descente du vallon d'Oulilimt et ses remarquables cheminées de fée jusqu'au site d'Aflafal",
        "Marche de village en village et à travers les cultures en terrasses de la haute vallée d'Ouzighimt",
        "Passage spectaculaire dans les gorges serrées d'Achaabou (« le tuyau ») dans le lit de la rivière et baignade à Tighanimine",
        "Sortie sur le versant sud à Igharm Aqdim et dernière nuit montagnarde en gîte au superbe site de Boutaghrar",
        "Retour panoramique par la vallée des Roses (Kelaat M'Gouna), Ouarzazate et le col du Tichka jusqu'à Marrakech",
      ],
      de: [
        "Überquerung des Col d'Aït Imi (2.905 m) mit weitem Blick auf den M'Goun und Biwak auf der Sommerweide von Tanwout",
        "Abstieg durch das Oulilimt-Tal mit eindrucksvollen Feenkaminen bis zum Lagerplatz von Aflafal",
        "Von Dorf zu Dorf durch das abgelegene obere Ouzighimt-Tal mit Lehmhäusern und grünen Terrassenfeldern",
        "Flussbettwanderung durch die spektakuläre Engstelle Achaabou („die Röhre“) und Badepause in Tighanimine",
        "Ankunft auf der warmen Südseite bei Igharm Aqdim und gemütliche Gîte-Übernachtung im roten Felsental von Boutaghrar",
        "Panoramarückfahrt durch das Tal der Rosen (Kelaat M'Gouna), Ouarzazate und über den Tichka-Pass nach Marrakesch",
      ],
      es: [
        "Cruce del puerto de Aït Imi (2.905 m) frente al macizo del M'Goun y campamento en las praderas de Tanwout junto a pastores trashumantes",
        "Descenso por el valle de Oulilimt entre singulares chimeneas de hadas hasta el bello paraje de Aflafal",
        "Caminata de aldea en aldea por los bancales verdes y casas de adobe del remoto alto valle de Ouzighimt",
        "Paso por el tramo más estrecho de las gargantas de Achaabou («el tubo») siguiendo el río y baño refrescante en Tighanimine",
        "Salida hacia la vertiente sur en Igharm Aqdim y última noche de montaña en gîte en el espectacular enclave de Boutaghrar",
        "Regreso escénico por el Valle de las Rosas (Kelaat M'Gouna), Ouarzazate y el puerto de Tichka hacia Marrakech",
      ],
      zh: [
        "翻越 2,905 米艾特伊米山口饱览姆贡山全景，并在坦乌特高山草甸与游牧牧民共度营地之夜",
        "下穿乌利利姆特（Oulilimt）山谷，欣赏奇特的自然风蚀石柱（仙女烟囱）并露营阿弗拉法尔",
        "穿行隐世的乌齐吉姆特高地山谷，逐村探访传统夯土村落与青翠梯田",
        "涉水穿行最险峻窄长的阿查布（Achaabou）河道大峡谷，并在幽静的蒂加尼明村享受午后溪涧畅游",
        "经伊加尔姆阿克迪姆步入温暖南坡，入住红岩绝壁映衬下的布塔格拉尔山谷旅舍",
        "乘车经玫瑰谷（凯拉姆古纳）、瓦尔扎扎特与提济恩提什卡山口返回马拉喀什",
      ],
    },
    itinerary: {
      en: [
        {
          step: "Day 1",
          title: "Arrival in Marrakech → Transfer to Aït Bougmez (Aït Imi)",
          detail:
            "Arrival in Marrakech and immediate scenic transfer into the Central High Atlas to the lush Aït Bougmez Valley. Settle into a welcoming village gîte in Aït Imi for your first mountain night.",
        },
        {
          step: "Day 2",
          title: "Col d'Aït Imi (2,905m) → Tanwout High Pasture",
          detail:
            "Begin trekking with our muleteer team by ascending Col d'Aït Imi (2,905m), rewarded with a magnificent panorama of Mount M'Goun. Continue across to the grassy alpine meadow of Tanwout to camp alongside seasonal transhumant shepherds.",
        },
        {
          step: "Day 3",
          title: "Oulilimt Valley & Fairy Chimneys → Aflafal",
          detail:
            "Cross toward the head of the Oulilimt valley at the foot of Mount M'Goun and descend past dramatic wind-carved rock formations known as fairy chimneys (cheminées de fée). Overnight bivouac at the scenic springs of Aflafal.",
        },
        {
          step: "Day 4",
          title: "High Ouzighimt Valley Villages → Taghzout",
          detail:
            "Rejoin inhabited mountain villages in the Upper Ouzighimt Valley. Walk at an unhurried rhythm from village to village across lush terraced fields and earthen kasbahs to Taghzout, gateway to the M'Goun Gorges.",
        },
        {
          step: "Day 5",
          title: "Achaabou Narrow River Gorges → Tighanimine",
          detail:
            "Walk directly through the shallow river bed inside the narrowest, most dramatic corridor of the M'Goun Gorges — locally nicknamed Achaabou ('le tuyau'). Emerge at Tighanimine, the most secluded village in the valley, with a refreshing afternoon swim in the river!",
        },
        {
          step: "Day 6",
          title: "Lower Gorges via Agrzegga & Igharm Aqdim → Boutaghrar",
          detail:
            "Pass through the final narrow gorge section past Agrzegga before emerging at the grand earthen village of Igharm Aqdim, where warm southern breezes greet your face. Follow the valley floor to the stunning red-cliff oasis of Boutaghrar for your final mountain night in a cozy gîte.",
        },
        {
          step: "Day 7",
          title: "Boutaghrar → Valley of Roses → Ouarzazate → Marrakech",
          detail:
            "Meet our private vehicle and follow the lower M'Goun Valley into Kelaat M'Gouna (Valley of Roses). Continue via Ouarzazate and cross the High Atlas over Tizi n'Tichka Pass, arriving in Marrakech in the late afternoon for an overnight hotel stay.",
        },
        {
          step: "Day 8",
          title: "Marrakech Departure",
          detail:
            "Transfer for your onward flight home, concluding your Central High Atlas valley and gorges traverse.",
        },
      ],
      fr: [
        {
          step: "Jour 1",
          title: "Arrivée à Marrakech → Vallée des Aït Bougmez (Aït Imi)",
          detail:
            "Arrivée à Marrakech et transfert immédiat vers la vallée des Aït Bougmez au cœur du Haut Atlas central. Installation et nuit en gîte authentique à Aït Imi.",
        },
        {
          step: "Jour 2",
          title: "Col d'Aït Imi (2 905 m) → Pelouse de Tanwout",
          detail:
            "Début de la marche par la montée du col d'Aït Imi (2 905 m), offrant une vue splendide sur la grande chaîne du M'Goun. Passage ensuite vers la pelouse d'altitude de Tanwout pour la nuit en bivouac auprès des bergers transhumants.",
        },
        {
          step: "Jour 3",
          title: "Vallon d'Oulilimt & Cheminées de Fée → Aflafal",
          detail:
            "Traversée vers le fond du vallon d'Oulilimt au pied du mont M'Goun, puis descente au milieu de ses superbes cheminées de fée sculptées par l'érosion. Nuit en bivouac sur le beau site d'Aflafal.",
        },
        {
          step: "Jour 4",
          title: "Haute Vallée d'Ouzighimt → Taghzout",
          detail:
            "On retrouve les villages de la haute vallée d'Ouzighimt. Marche de village en village à travers les champs en terrasses et l'architecture en pisé jusqu'à Taghzout, à l'entrée des gorges du M'Goun.",
        },
        {
          step: "Jour 5",
          title: "Gorges d'Achaabou (« le Tuyau ») → Tighanimine",
          detail:
            "Passage par la partie la plus serrée des gorges dite Achaabou (« le tuyau »), où le sentier chemine directement dans le lit de la rivière. Arrivée au village de Tighanimine, le plus reculé de la vallée, avec après-midi détente et baignade !",
        },
        {
          step: "Jour 6",
          title: "Agrzegga & Igharm Aqdim → Boutaghrar",
          detail:
            "Passage du dernier tronçon étroit des gorges après Agrzegga, puis sortie sur le grand village d'Igharm Aqdim où l'air chaud du sud nous réchauffe le visage. Poursuite dans la vallée jusqu'au magnifique site de Boutaghrar ; dernière nuit montagnarde en gîte.",
        },
        {
          step: "Jour 7",
          title: "Boutaghrar → Vallée des Roses → Ouarzazate → Marrakech",
          detail:
            "Notre véhicule nous retrouve pour descendre la basse vallée du M'Goun jusqu'à la vallée des Roses (Kelaat M'Gouna). Continuation vers Ouarzazate et traversée du Haut Atlas par le col du Tichka jusqu'à Marrakech en fin d'après-midi ; nuit en hôtel.",
        },
        {
          step: "Jour 8",
          title: "Départ de Marrakech",
          detail:
            "Transfert pour votre vol retour et fin de votre traversée des vallées et gorges du M'Goun.",
        },
      ],
      de: [
        {
          step: "Tag 1",
          title: "Ankunft Marrakesch → Aït Bougmez (Aït Imi)",
          detail:
            "Ankunft in Marrakesch und direkter Transfer in den Zentralen Hohen Atlas ins Aït-Bougmez-Tal. Erste Übernachtung in einer familiären Gîte in Aït Imi.",
        },
        {
          step: "Tag 2",
          title: "Col d'Aït Imi (2.905 m) → Sommerweide Tanwout",
          detail:
            "Start der Wanderung mit dem Aufstieg zum Col d'Aït Imi (2.905 m) samt herrlichem Blick auf das M'Goun-Massiv. Weiter zur grünen Almweide von Tanwout für das Biwak nahe der Nomadenhirten.",
        },
        {
          step: "Tag 3",
          title: "Oulilimt-Tal & Feenkamine → Aflafal",
          detail:
            "Querung zum Talschluss von Oulilimt am Fuß des M'Goun und Abstieg vorbei an bizarren Feenkaminen bis zum schönen Lagerplatz von Aflafal.",
        },
        {
          step: "Tag 4",
          title: "Oberes Ouzighimt-Tal → Taghzout",
          detail:
            "Wir erreichen wieder die Lehmdörfer des oberen Ouzighimt-Tals und wandern entspannt von Dorf zu Dorf durch grüne Terrassenfelder bis nach Taghzout am Eingang der M'Goun-Schluchten.",
        },
        {
          step: "Tag 5",
          title: "Achaabou-Flussschlucht → Tighanimine",
          detail:
            "Durchquerung des schmalsten Abschnitts der Schlucht namens Achaabou („die Röhre“), wo der Weg direkt im Flussbett verläuft. Ankunft im abgelegenen Bergdorf Tighanimine mit Bademöglichkeit am Nachmittag.",
        },
        {
          step: "Tag 6",
          title: "Agrzegga & Igharm Aqdim → Boutaghrar",
          detail:
            "Durch die letzte enge Passage hinter Agrzegga öffnet sich das Tal beim großen Dorf Igharm Aqdim in die warme Luft des Südens. Weiter talabwärts bis nach Boutaghrar mit letzter Bergübernachtung in einer Gîte.",
        },
        {
          step: "Tag 7",
          title: "Boutaghrar → Tal der Rosen → Ouarzazate → Marrakesch",
          detail:
            "Abholung durch unser Fahrzeug und Fahrt durch das untere M'Goun-Tal ins Tal der Rosen (Kelaat M'Gouna), weiter über Ouarzazate und den Tichka-Pass bis Marrakesch am späten Nachmittag (Hotelübernachtung).",
        },
        {
          step: "Tag 8",
          title: "Abreise ab Marrakesch",
          detail:
            "Transfer zum Flughafen für Ihren Rückflug nach Hause.",
        },
      ],
      es: [
        {
          step: "Día 1",
          title: "Llegada a Marrakech → Valle de Aït Bougmez (Aït Imi)",
          detail:
            "Llegada a Marrakech y traslado inmediato hacia el Alto Atlas Central hasta el valle de Aït Bougmez. Noche en gîte tradicional en Aït Imi.",
        },
        {
          step: "Día 2",
          title: "Col d'Aït Imi (2.905 m) → Pradera de Tanwout",
          detail:
            "Inicio de la travesía ascendiendo al Col d'Aït Imi (2.905 m), con vistas espléndidas del macizo del M'Goun. Continuación a la pradera alpina de Tanwout para acampar junto a pastores trashumantes.",
        },
        {
          step: "Día 3",
          title: "Valle de Oulilimt y Chimeneas de Hadas → Aflafal",
          detail:
            "Travesía hacia el valle de Oulilimt a los pies del M'Goun y descenso entre singulares chimeneas de hadas hasta el bello campamento de Aflafal.",
        },
        {
          step: "Día 4",
          title: "Alto Valle de Ouzighimt → Taghzout",
          detail:
            "Caminata de aldea en aldea por los pueblos de adobe y campos en terrazas del alto valle de Ouzighimt hasta Taghzout, a las puertas de las gargantas del M'Goun.",
        },
        {
          step: "Día 5",
          title: "Gargantas de Achaabou («el Tubo») → Tighanimine",
          detail:
            "Paso por el tramo más estrecho de las gargantas (Achaabou), caminando directamente por el cauce del río hasta Tighanimine, la aldea más recóndita del valle, con tarde de baño en el río.",
        },
        {
          step: "Día 6",
          title: "Agrzegga e Igharm Aqdim → Boutaghrar",
          detail:
            "Superamos el último estrecho tras Agrzegga para salir al gran pueblo de Igharm Aqdim bajo la cálida brisa del sur, continuando hasta el precioso enclave de Boutaghrar para dormir en gîte.",
        },
        {
          step: "Día 7",
          title: "Boutaghrar → Valle de las Rosas → Ouarzazate → Marrakech",
          detail:
            "Recogida en vehículo y descenso por el Valle de las Rosas (Kelaat M'Gouna), Ouarzazate y el puerto de Tizi n'Tichka hasta llegar a Marrakech a última hora de la tarde; noche en hotel.",
        },
        {
          step: "Día 8",
          title: "Salida desde Marrakech",
          detail:
            "Traslado para tu vuelo de regreso, poniendo fin a esta travesía del Alto Atlas.",
        },
      ],
      zh: [
        {
          step: "第 1 天",
          title: "抵达马拉喀什 → 艾特布格梅兹（艾特伊米村）",
          detail:
            "抵达马拉喀什后即刻乘车前往高阿特拉斯山中部的艾特布格梅兹山谷，入住艾特伊米（Aït Imi）传统山村旅舍。",
        },
        {
          step: "第 2 天",
          title: "翻越艾特伊米山口（2,905米）→ 坦乌特高山草甸",
          detail:
            "与骡队一同启程，攀登 2,905 米的艾特伊米山口，远眺宏伟的姆贡山群峰，随后前往绿草如茵的坦乌特（Tanwout）草甸，与季节性牧民毗邻露营。",
        },
        {
          step: "第 3 天",
          title: "乌利利姆特山谷与仙女烟囱石林 → 阿弗拉法尔",
          detail:
            "横穿姆贡峰脚下的乌利利姆特（Oulilimt）山谷，沿途欣赏鬼斧神工的风蚀石林“仙女烟囱”，傍晚在风景如画的阿弗拉法尔（Aflafal）扎营。",
        },
        {
          step: "第 4 天",
          title: "乌齐吉姆特高地村落群 → 塔格祖特",
          detail:
            "步入隐世的乌齐吉姆特（Ouzighimt）高地山谷，逐村穿行于夯土民居与层层绿色梯田之间，抵达姆贡大峡谷入口处的塔格祖特（Taghzout）。",
        },
        {
          step: "第 5 天",
          title: "涉水穿越阿查布窄峡（“管道峡谷”）→ 蒂加尼明",
          detail:
            "迎着清凉溪流步入姆贡峡谷最狭窄壮观的阿查布（Achaabou）河道峡谷，随后抵达山谷最深处的蒂加尼明（Tighanimine）古村，午后尽情在清澈河水中畅游休憩！",
        },
        {
          step: "第 6 天",
          title: "阿格泽加与伊加尔姆阿克迪姆 → 布塔格拉尔",
          detail:
            "穿过阿格泽加后最后一段险峡，步出至南麓大村伊加尔姆阿克迪姆，迎面而来的是温暖的南方山风；沿河谷继续前行至红岩绿洲布塔格拉尔（Boutaghrar）入住山村旅舍。",
        },
        {
          step: "第 7 天",
          title: "布塔格拉尔 → 玫瑰谷 → 瓦尔扎扎特 → 马拉喀什",
          detail:
            "专车接驳下穿姆贡河谷至玫瑰谷（凯拉姆古纳），经瓦尔扎扎特翻越提济恩提什卡山口，傍晚返回马拉喀什入住舒适酒店。",
        },
        {
          step: "第 8 天",
          title: "马拉喀什送机返程",
          detail:
            "安排送机返程，圆满结束高阿特拉斯姆贡河谷与峡谷穿越之旅。",
        },
      ],
    },
    included: {
      en: [
        "Certified local mountain guide, expedition cook, and muleteers with pack mules",
        "All private ground transfers (Marrakech → Aït Bougmez & Boutaghrar → Marrakech via Ouarzazate)",
        "Full-board meals throughout the mountain trek (Days 1–7 mountain stages)",
        "Accommodations: Aït Imi gîte, scenic mountain bivouacs (tents & mattresses), Boutaghrar gîte & 1 night hotel in Marrakech",
        "Complete camp logistics and kitchen team",
      ],
      fr: [
        "Guide de montagne diplômé, cuisinier d'expédition et muletiers avec mulets de bât",
        "Tous les transferts routiers (Marrakech → Aït Bougmez & Boutaghrar → Marrakech par Ouarzazate)",
        "Pension complète pendant toute la randonnée en montagne",
        "Hébergements : gîte à Aït Imi, bivouacs en montagne (tentes & matelas), gîte à Boutaghrar et 1 nuit en hôtel à Marrakech",
        "Organisation logistique et matériel collectif de campement",
      ],
      de: [
        "Zertifizierter Bergführer, Expeditionskoch sowie Maultiertreiber und Packmaultiere",
        "Alle privaten Transfers (Marrakesch → Aït Bougmez & Boutaghrar → Marrakesch über Ouarzazate)",
        "Vollpension während der gesamten Gebirgsdurchquerung",
        "Unterkünfte: Gîte in Aït Imi, Bergbiwaks (Zelte & Matten), Gîte in Boutaghrar & 1 Hotelübernachtung in Marrakesch",
        "Komplette Camp- und Küchenlogistik",
      ],
      es: [
        "Guía de montaña certificado, cocinero de expedición y muleros con mulas de carga",
        "Todos los traslados terrestres (Marrakech → Aït Bougmez y Boutaghrar → Marrakech vía Ouarzazate)",
        "Pensión completa durante todas las jornadas de trekking en montaña",
        "Alojamientos: gîte en Aït Imi, vivacs de montaña (tiendas y colchonetas), gîte en Boutaghrar y 1 noche de hotel en Marrakech",
        "Logística completa de campamento y cocina",
      ],
      zh: [
        "持证当地高山向导、专属营地厨师及骡队与骡夫全程行李托运",
        "全程专车接驳（马拉喀什 → 艾特布格梅兹，布塔格拉尔经瓦尔扎扎特返回马拉喀什）",
        "山地徒步全程三餐（全膳食）",
        "全程住宿：艾特伊米旅舍、高山露营营地（含帐篷睡垫）、布塔格拉尔旅舍及马拉喀什 1 晚酒店",
        "全套营地后勤与餐厨支持",
      ],
    },
    excluded: {
      en: [
        "International flights",
        "Meals in Marrakech",
        "Bottled drinks, personal expenses, and travel/medical insurance",
        "Tips for the local guide, cook, muleteers, and driver",
      ],
      fr: [
        "Vols internationaux",
        "Repas à Marrakech",
        "Boissons, dépenses personnelles et assurance voyage / rapatriement",
        "Pourboires pour l'équipe locale (guide, cuisinier, muletiers, chauffeur)",
      ],
      de: [
        "Internationale Flüge",
        "Mahlzeiten in Marrakesch",
        "Getränke, persönliche Ausgaben sowie Reise- und Krankenversicherung",
        "Trinkgelder für Guide, Koch, Maultiertreiber und Fahrer",
      ],
      es: [
        "Vuelos internacionales",
        "Comidas en Marrakech",
        "Bebidas, gastos personales y seguro de viaje / médico",
        "Propinas para el guía, cocinero, muleros y conductor",
      ],
      zh: [
        "国际往返机票",
        "马拉喀什市区内餐食",
        "瓶装饮料、个人消费及旅行/医疗保险",
        "当地向导、厨师、骡夫及司机小费",
      ],
    },
    goodToKnow: {
      en: [
        "Bring sturdy water sandals or quick-dry river shoes for wading through the shallow crystal river bed of the Achaabou Gorges.",
        "This classic traverse avoids the 4,071m summit climb, focusing on scenic high passes (2,905m), remote Amazigh valleys, and river gorges.",
        "Best experienced from late May through October when river levels inside the M'Goun Gorges are safe and refreshingly pleasant.",
      ],
      fr: [
        "Prévoyez une paire de sandales d'eau ou vieilles baskets pour marcher confortablement dans le lit de la rivière aux gorges d'Achaabou.",
        "Cette traversée classique ne gravit pas le sommet à 4 071 m : elle privilégie le col d'Aït Imi (2 905 m), les villages d'Ouzighimt et les gorges.",
        "Meilleure période de fin mai à octobre, lorsque le niveau d'eau des gorges du M'Goun est idéal pour la marche et la baignade.",
      ],
      de: [
        "Bitte feste Wassersandalen oder leichte Fluss-Schuhe für die Flussbettwanderung in der Achaabou-Schlucht mitbringen.",
        "Diese klassische Durchquerung verzichtet auf den 4.071-m-Gipfel und konzentriert sich auf Pässe bis 2.905 m, abgelegene Dörfer und Schluchten.",
        "Beste Reisezeit von Ende Mai bis Oktober, wenn der Wasserstand in den M'Goun-Schluchten ideal und angenehm ist.",
      ],
      es: [
        "Lleva sandalias acuáticas firmes o zapatillas de secado rápido para caminar por el cauce del río en las gargantas de Achaabou.",
        "Esta travesía clásica no sube a la cumbre de 4.071 m y se centra en pasos panorámicos (2.905 m), aldeas remotas y gargantas fluviales.",
        "Temporada ideal de finales de mayo a octubre, cuando el caudal de las gargantas del M'Goun permite caminar y bañarse con seguridad.",
      ],
      zh: [
        "请务必携带防滑溯溪凉鞋或速干涉水鞋，以便舒适穿行阿查布峡谷的清凉浅水河道。",
        "本路线无需攀登 4,071 米主峰，更侧重 2,905 米全景山口、隐世阿马齐格河谷与峡谷涉水乐趣。",
        "最佳出行季为 5 月底至 10 月，此时姆贡峡谷水位安全清澈，非常适合徒步与溪涧畅游。",
      ],
    },
  },
  {
    id: "ex-15",
    slug: "mgoun-summit-climb-ouzoud-8-days",
    category: "atlas-hiking",
    priceEur: 690,
    image: "/images/excursions/mgoun-summit-climb-ouzoud-8-days.jpg",
    galleryImages: [
      "/images/gallery/mgoun-massif-snow-ridge-view.jpg",
      "/images/gallery/mgoun-tarkeddit-base-camp-snow-peaks.jpg",
      "/images/gallery/mgoun-summit-4071m-twin-marker.jpg",
      "/images/gallery/mgoun-oulilimt-fairy-chimneys-mules.jpg",
      "/images/gallery/ouzoud-waterfalls-boats-plunge-pool.jpg",
      "/images/gallery/ouzoud-waterfalls-barbary-macaque-view.jpg",
      "/images/gallery/ouzoud-waterfalls-multi-tier-cliffs.jpg",
    ],
    featured: true,
    title: {
      en: "8-Day Mount M'Goun Summit Climb & Ouzoud Waterfalls",
      fr: "Ascension du Mont M'Goun (4 071 m) & Cascades d'Ouzoud — 8 Jours",
      de: "8-Tage M'Goun-Gipfelbesteigung (4.071 m) & Ouzoud-Wasserfälle",
      es: "Ascensión al Monte M'Goun (4.071 m) y Cascadas de Ouzoud — 8 Días",
      zh: "8 天姆贡峰（4,071米）登顶环线与乌祖德瀑布之旅",
    },
    duration: {
      en: "8 Days / 7 Nights",
      fr: "8 Jours / 7 Nuits",
      de: "8 Tage / 7 Nächte",
      es: "8 Días / 7 Noches",
      zh: "8 天 / 7 晚",
    },
    location: {
      en: "Marrakech · Aït Bougmez · Arous · Tarkedit · M'Goun Summit (4,071m) · Ouzoud",
      fr: "Marrakech · Aït Bougmez · Arous · Tarkedit · Sommet du M'Goun (4 071 m) · Ouzoud",
      de: "Marrakesch · Aït Bougmez · Arous · Tarkedit · M'Goun-Gipfel (4.071 m) · Ouzoud",
      es: "Marrakech · Aït Bougmez · Arous · Tarkedit · Cumbre M'Goun (4.071 m) · Ouzoud",
      zh: "马拉喀什 · 艾特布格梅兹 · 阿鲁斯 · 塔克迪特 · 姆贡峰（4,071米）· 乌祖德瀑布",
    },
    groupType: {
      en: "Private or Small Group",
      fr: "Privé ou Petit Groupe",
      de: "Privat oder Kleingruppe",
      es: "Privado o Grupo Reducido",
      zh: "私人或精品小团",
    },
    difficulty: {
      en: "Challenging",
      fr: "Soutenu",
      de: "Anspruchsvoll",
      es: "Exigente",
      zh: "挑战级",
    },
    overnightStyle: {
      en: "Marrakech Medina Riad, Mountain Camps & Aït Bougmez Village House",
      fr: "Riad en Médina à Marrakech, Bivouacs & Maison de Village à Aït Bougmez",
      de: "Medina-Riad in Marrakesch, Bergcamps & Dorfhaus in Aït Bougmez",
      es: "Riad en Marrakech, Campamentos de Montaña y Casa Rural en Aït Bougmez",
      zh: "马拉喀什麦地那庭院、高山营地与艾特布格梅兹村舍",
    },
    summary: {
      en: "Climb Ighil M'Goun (Amsoud, 4,071m), one of Morocco's highest summits, on a spectacular circular ridge trek starting and finishing in the mud-brick villages of the Aït Bougmez Valley. Acclimatize over Aghoury Pass (3,400m) and Tarkedit Plateau, walk the panoramic non-technical summit crest, cross Aït Imi Pass, and celebrate on the return drive with lunch beside the Ouzoud Waterfalls.",
      fr: "Gravissez l'Ighil M'Goun (Amsoud, 4 071 m), l'un des plus hauts sommets du Maroc, lors d'une boucle grandiose au départ et à l'arrivée des villages en terre de la vallée des Aït Bougmez. Acclimatez-vous par le col d'Aghoury (3 400 m) et le plateau de Tarkedit, parcourez la crête sommitale sans difficulté technique et savourez un déjeuner face aux cascades d'Ouzoud sur la route du retour.",
      de: "Besteigen Sie den Ighil M'Goun (4.071 m), einen der höchsten Gipfel Marokkos, auf einer eindrucksvollen Rundtour ab und bis zu den Lehmdörfern des Aït-Bougmez-Tals. Über den Aghoury-Pass (3.400 m) und das Tarkedit-Plateau erreichen Sie ohne technische Kletterei den weiten Gipfelgrat und genießen auf dem Rückweg ein Mittagessen an den Ouzoud-Wasserfällen.",
      es: "Asciende al Ighil M'Goun (4.071 m), una de las cumbres más altas de Marruecos, en una espectacular ruta circular desde las aldeas de adobe del valle de Aït Bougmez. Aclimátate por el paso de Aghoury (3.400 m) y la meseta de Tarkedit, camina la cresta panorámica sin equipo técnico y celebra el regreso almorzando junto a las cascadas de Ouzoud.",
      zh: "开启壮观的高阿特拉斯山环线，从艾特布格梅兹传统夯土村落出发并回归，登顶摩洛哥最高峰之一——姆贡峰（Ighil M'Goun / Amsoud，4,071 米）。经 3,400 米阿古里山口与塔克迪特高原科学适应海拔，沿视野震撼的非技术性山脊登顶，翻越艾特伊米山口返回山谷，返程途中更在壮丽的乌祖德瀑布旁享用庆功午餐。",
    },
    highlights: {
      en: [
        "Summit Mount M'Goun (4,071m) via its iconic high ridge — achievable on foot with sturdy boots, no technical climbing gear needed",
        "Approach through Arous Valley to Azib n'Ikkis shepherd camp and cross the 3,400m Aghoury Pass to Tarkedit Plateau (2,900m)",
        "Experience authentic nomadic life along quiet valleys shared with goat & sheep flocks and stone shepherd dwellings",
        "Cross Aït Imi Pass (2,905m) looking back at the summit you conquered, then stay in a welcoming Aït Bougmez village house",
        "Includes medina riad stays in Marrakech plus a celebratory return-day lunch beside the Ouzoud Waterfalls",
      ],
      fr: [
        "Ascension du Mont M'Goun (4 071 m) par sa spectaculaire arête sommitale — accessible en bonnes chaussures de marche, sans matériel d'alpinisme",
        "Approche par la vallée d'Arous et les bergeries d'Ikkis, puis passage du col d'Aghoury (3 400 m) vers le plateau de Tarkedit (2 900 m)",
        "Rencontre avec les bergers transhumants, troupeaux et habitats troglodytes de pierre dans la haute vallée",
        "Retour par le col d'Aït Imi (2 905 m) avec vue rétrospective sur le sommet gravi et nuit en maison villageoise à Aït Bougmez",
        "Inclut des nuits en riad dans la médina de Marrakech et un déjeuner festif face aux cascades d'Ouzoud au retour",
      ],
      de: [
        "Gipfelbesteigung des M'Goun (4.071 m) über den spektakulären Grat – ohne Kletterausrüstung, nur mit guten Bergschuhen machbar",
        "Aufstieg durch das Arous-Tal über die Hirtenhütten von Ikkis und den Aghoury-Pass (3.400 m) zum Tarkedit-Plateau (2.900 m)",
        "Friedliche Talwanderung vorbei an Ziegen- und Schafherden sowie einfachen Steinhütten der Transhumanten",
        "Rückkehr über den Aït-Imi-Pass (2.905 m) mit Rückblick auf den bezwungenen Gipfel und Nacht in einem Dorfhaus in Aït Bougmez",
        "Inklusive Riad-Übernachtungen in der Medina von Marrakesch und Mittagessen an den Ouzoud-Wasserfällen auf der Rückfahrt",
      ],
      es: [
        "Cumbre del Monte M'Goun (4.071 m) por su espectacular cresta panorámica, realizable solo con buenas botas de montaña sin material técnico",
        "Aproximación por el valle de Arous y las majadas de Ikkis, cruzando el paso de Aghoury (3.400 m) hacia la meseta de Tarkedit (2.900 m)",
        "Encuentro con pastores trashumantes, rebaños y refugios de piedra en tranquilos valles alpinos",
        "Regreso por el puerto de Aït Imi (2.905 m) contemplando la cumbre alcanzada y noche en casa tradicional de Aït Bougmez",
        "Incluye noches en riad de la medina de Marrakech y almuerzo de celebración junto a las cascadas de Ouzoud",
      ],
      zh: [
        "沿标志性全景山脊登顶海拔 4,071 米姆贡峰，无需专业冰雪技术装备，一双好登山靴即可圆梦 4,000 米级雪山",
        "经阿鲁斯山谷与伊基斯牧民营地，翻越 3,400 米阿古里山口抵达 2,900 米塔克迪特高原大本营",
        "漫步宁静高山峡谷，偶遇成群山羊绵羊与栖居于山洞石屋中的游牧牧民",
        "翻越 2,905 米艾特伊米山口回望亲脚征服的巅峰，夜宿热情好客的艾特布格梅兹传统村舍",
        "包含马拉喀什麦地那庭院住宿，以及返程途中在乌祖德大瀑布畔享用的庆功午餐",
      ],
    },
    itinerary: {
      en: [
        {
          step: "Day 1",
          title: "Arrival in Marrakech Medina",
          detail:
            "Arrival in Marrakech and welcome transfer to a traditional riad inside the historic medina to rest before heading into the High Atlas.",
        },
        {
          step: "Day 2",
          title: "Drive to Aït Bougmez → Arous Valley → Ikkis Shepherd Camp",
          detail:
            "Scenic drive up into the Central High Atlas with sweeping first views of Mount M'Goun from the high pass above the valley. Continue into Aït Bougmez and meet our muleteers in Arous Valley to begin walking uphill past the shepherd houses at Ikkis to our first mountain camp.",
        },
        {
          step: "Day 3",
          title: "Aghoury Pass (3,400m) → Tarkedit Plateau Base Camp (2,900m)",
          detail:
            "A dramatic high-altitude ascent over the 3,400m pass on Aghoury Mountain, revealing expansive panoramas of the M'Goun ridge and surrounding massif. Descend smoothly to our camp on the 2,900m Tarkedit Plateau with a free afternoon to rest, hydrate, and prepare for summit day.",
        },
        {
          step: "Day 4",
          title: "Mount M'Goun Summit Climb (4,071m) → Valley Camp",
          detail:
            "An early alpine start for the highlight of the expedition. After roughly three hours of steady climbing, gain the sweeping summit ridge with breathtaking views across the Central High Atlas — no technical climbing gear needed, only solid boots and determination. Stand proudly on the 4,071m summit before descending to the head of the valley for camp.",
        },
        {
          step: "Day 5",
          title: "Peaceful Valley Descent & Transhumant Shepherds",
          detail:
            "A restorative, unhurried walking day descending the tranquil high valley where flocks of goats and sheep have right-of-way along the trail, passing traditional stone huts and cave shelters of summer transhumant families. Settle into a serene valley camp.",
        },
        {
          step: "Day 6",
          title: "Aït Imi Pass (2,905m) → Aït Bougmez Village House",
          detail:
            "Climb the moderate Aït Imi Pass (2,905m) and pause to look back across the ridges at the mighty summit climbed two days earlier. Descend to a cold, crystal-clear mountain spring for lunch, then reach the smiling earthen villages of Aït Bougmez in the afternoon for a warm night in a local village house.",
        },
        {
          step: "Day 7",
          title: "Aït Bougmez → Ouzoud Waterfalls Lunch → Marrakech",
          detail:
            "Drive back toward Marrakech, breaking the journey for a celebratory lunch beside the spectacular cascading Ouzoud Waterfalls before arriving back in Marrakech for your final riad night.",
        },
        {
          step: "Day 8",
          title: "End of Trip & Departure",
          detail:
            "Onward departure transfer from Marrakech, concluding your 4,071m Mount M'Goun summit adventure.",
        },
      ],
      fr: [
        {
          step: "Jour 1",
          title: "Arrivée à Marrakech",
          detail:
            "Arrivée à Marrakech et installation dans un riad au cœur de la médina avant le départ vers le Haut Atlas.",
        },
        {
          step: "Jour 2",
          title: "Route vers Aït Bougmez → Vallée d'Arous → Camp d'Ikkis",
          detail:
            "Route panoramique vers le Haut Atlas central avec premier panorama sur le massif du M'Goun au col. Descente vers la vallée des Aït Bougmez et rencontre des muletiers dans la vallée d'Arous ; première montée jusqu'au campement après les bergeries d'Ikkis.",
        },
        {
          step: "Jour 3",
          title: "Col d'Aghoury (3 400 m) → Plateau de Tarkedit (2 900 m)",
          detail:
            "Montée soutenue jusqu'au col d'Aghoury à 3 400 m offrant une vue grandiose sur la crête du M'Goun et toute la chaîne. Descente rapide vers le camp de base du plateau de Tarkedit (2 900 m) et après-midi libre pour se reposer avant le sommet.",
        },
        {
          step: "Jour 4",
          title: "Ascension du Sommet du M'Goun (4 071 m) → Camp de Vallée",
          detail:
            "Départ matinal pour le grand objectif du voyage. Après environ trois heures de marche, on atteint la longue arête panoramique dominant le Haut Atlas central — une ascension d'altitude sans matériel technique particulier, seulement de bonnes chaussures. Instant inoubliable au sommet à 4 071 m avant la descente vers le début de la vallée pour le bivouac.",
        },
        {
          step: "Jour 5",
          title: "Descente Paisible & Rencontre avec les Transhumants",
          detail:
            "Journée plus douce en descendant la vallée, où les troupeaux de chèvres et moutons ont la priorité sur le sentier, au milieu des bergeries en pierre et grottes des transhumants. Bivouac dans un cadre paisible.",
        },
        {
          step: "Jour 6",
          title: "Col d'Aït Imi (2 905 m) → Maison de Village à Aït Bougmez",
          detail:
            "Franchissement du col d'Aït Imi (2 905 m) pour un dernier regard admiratif sur le sommet gravi deux jours plus tôt. Déjeuner près d'une source fraîche et limpide, puis arrivée dans l'après-midi au cœur des villages accueillants des Aït Bougmez ; nuit en maison villageoise.",
        },
        {
          step: "Jour 7",
          title: "Aït Bougmez → Déjeuner aux Cascades d'Ouzoud → Marrakech",
          detail:
            "Retour en véhicule vers Marrakech avec une pause déjeuner privilégiée face aux spectaculaires cascades d'Ouzoud ; dernière nuit en riad à Marrakech.",
        },
        {
          step: "Jour 8",
          title: "Fin du Séjour & Départ",
          detail:
            "Fin de votre expédition au sommet du M'Goun et transfert départ à Marrakech.",
        },
      ],
      de: [
        {
          step: "Tag 1",
          title: "Ankunft in der Medina von Marrakesch",
          detail:
            "Ankunft in Marrakesch und Übernachtung in einem traditionellen Riad in der Medina.",
        },
        {
          step: "Tag 2",
          title: "Fahrt nach Aït Bougmez → Arous-Tal → Camp Ikkis",
          detail:
            "Fahrt in den Zentralen Hohen Atlas mit erstem Gipfelblick am Pass vor dem Tal. Im Arous-Tal treffen wir die Maultiertreiber und wandern talaufwärts bis zum Camp hinter den Hirtenhütten von Ikkis.",
        },
        {
          step: "Tag 3",
          title: "Aghoury-Pass (3.400 m) → Tarkedit-Plateau (2.900 m)",
          detail:
            "Aufstieg zum hohen Aghoury-Pass auf 3.400 m mit herrlichem Panorama auf den M'Goun-Grat. Zügiger Abstieg zum Lager am Tarkedit-Plateau (2.900 m) und freier Nachmittag zur Erholung für den Gipfeltag.",
        },
        {
          step: "Tag 4",
          title: "Gipfelbesteigung M'Goun (4.071 m) → Talcamp",
          detail:
            "Früher Start zum Höhepunkt der Tour. Nach rund drei Stunden erreichen wir den weiten Grat mit Rundumblick über den Hohen Atlas – ein unvergessliches 4.000er-Erlebnis ohne technische Kletterausrüstung. Abstieg zum Talanfang ins Camp.",
        },
        {
          step: "Tag 5",
          title: "Entspannter Talabstieg & Transhumanten",
          detail:
            "Erholsamer Wandertag talabwärts zwischen Ziegen- und Schafherden sowie einfachen Steinhütten und Höhlen der Sommerhirten zu einem ruhigen Lagerplatz.",
        },
        {
          step: "Tag 6",
          title: "Aït-Imi-Pass (2.905 m) → Dorfhaus in Aït Bougmez",
          detail:
            "Überquerung des Aït-Imi-Passes (2.905 m) mit Rückblick auf den bezwungenen Gipfel. Mittagessen an einer klaren Bergquelle, nachmittags Ankunft in den freundlichen Lehmdörfern von Aït Bougmez und Nacht in einem Dorfhaus.",
        },
        {
          step: "Tag 7",
          title: "Aït Bougmez → Mittagessen an den Ouzoud-Wasserfällen → Marrakesch",
          detail:
            "Rückfahrt Richtung Marrakesch mit Mittagspause an den eindrucksvollen Ouzoud-Wasserfällen; letzte Übernachtung im Riad in Marrakesch.",
        },
        {
          step: "Tag 8",
          title: "Ende der Reise & Abreise",
          detail:
            "Abschied und Abreisetransfer in Marrakesch.",
        },
      ],
      es: [
        {
          step: "Día 1",
          title: "Llegada a Marrakech",
          detail:
            "Llegada a Marrakech y noche en un riad tradicional dentro de la medina histórica.",
        },
        {
          step: "Día 2",
          title: "Rumbo a Aït Bougmez → Valle de Arous → Campamento de Ikkis",
          detail:
            "Traslado hacia el Alto Atlas Central con primeras vistas del M'Goun desde el paso. Encuentro con los muleros en el valle de Arous y ascenso hasta el campamento tras las majadas de pastores en Ikkis.",
        },
        {
          step: "Día 3",
          title: "Paso de Aghoury (3.400 m) → Meseta de Tarkedit (2.900 m)",
          detail:
            "Ascenso exigente hasta el paso de Aghoury (3.400 m) con amplias vistas sobre la cresta del M'Goun. Descenso rápido al campamento base en la meseta de Tarkedit (2.900 m) y tarde libre para descansar.",
        },
        {
          step: "Día 4",
          title: "Cumbre del Monte M'Goun (4.071 m) → Campamento del Valle",
          detail:
            "Salida temprana para el gran objetivo del viaje. Tras unas tres horas alcanzamos la cresta panorámica sobre el Alto Atlas Central sin necesidad de equipo técnico especial. Cumbre inolvidable a 4.071 m y descenso al inicio del valle para acampar.",
        },
        {
          step: "Día 5",
          title: "Descenso Relajado por el Valle y Pastores Trashumantes",
          detail:
            "Jornada tranquila descendiendo el valle entre rebaños de cabras y ovejas y las cabañas de piedra de las familias trashumantes hasta un campamento apacible.",
        },
        {
          step: "Día 6",
          title: "Paso de Aït Imi (2.905 m) → Casa Rural en Aït Bougmez",
          detail:
            "Ascenso al paso de Aït Imi (2.905 m) para contemplar de nuevo la gran cumbre alcanzada. Almuerzo junto a un manantial de agua fría y cristalina y tarde en los pueblos acogedores de Aït Bougmez con noche en casa tradicional.",
        },
        {
          step: "Día 7",
          title: "Aït Bougmez → Almuerzo en Cascadas de Ouzoud → Marrakech",
          detail:
            "Regreso por carretera a Marrakech con parada especial para almorzar frente a las espectaculares cascadas de Ouzoud; última noche en riad en Marrakech.",
        },
        {
          step: "Día 8",
          title: "Fin del Viaje y Salida",
          detail:
            "Fin de tu expedición a la cumbre del M'Goun y traslado de salida en Marrakech.",
        },
      ],
      zh: [
        {
          step: "第 1 天",
          title: "抵达马拉喀什麦地那",
          detail:
            "抵达马拉喀什，入住麦地那老城传统庭院旅馆（Riad），养精蓄锐准备进山。",
        },
        {
          step: "第 2 天",
          title: "前往艾特布格梅兹 → 阿鲁斯山谷 → 伊基斯牧民营地",
          detail:
            "驱车驶入高阿特拉斯山中部，在山口远眺目标主峰姆贡峰；下至艾特布格梅兹并在阿鲁斯山谷与骡队汇合，沿山谷上行至伊基斯（Ikkis）牧羊人石屋外的首晚营地。",
        },
        {
          step: "第 3 天",
          title: "翻越阿古里山口（3,400米）→ 塔克迪特高原大本营（2,900米）",
          detail:
            "向高海拔进发，翻越 3,400 米的阿古里山口，姆贡山脊与群峰全景尽收眼底；随后快速下降至 2,900 米塔克迪特高原扎营，午后自由休整为冲顶做好准备。",
        },
        {
          step: "第 4 天",
          title: "冲顶姆贡峰（4,071米）→ 山谷营地",
          detail:
            "清晨迎着星光出发冲顶！约三小时稳步攀登后登上开阔壮丽的高山山脊，无需复杂技术装备、仅凭优质登山靴即可亲身站上 4,071 米之巅，收获终身难忘的登顶时刻，随后下撤至山谷起点安营。",
        },
        {
          step: "第 5 天",
          title: "悠闲下谷与游牧牧民邂逅",
          detail:
            "轻松恢复日，沿宁静山谷下行，时常礼让成群山羊与绵羊通过小径，探访山洞与石屋中的游牧牧民生活，夜宿幽静河谷营地。",
        },
        {
          step: "第 6 天",
          title: "翻越艾特伊米山口（2,905米）→ 艾特布格梅兹村舍",
          detail:
            "轻松翻越 2,905 米的艾特伊米山口，回望两日前亲手登顶的雄伟山峰；下至清冽甘甜的山泉旁享用午餐，午后回到热情友善的艾特布格梅兹村落，入住当地传统民居。",
        },
        {
          step: "第 7 天",
          title: "艾特布格梅兹 → 乌祖德瀑布午餐 → 马拉喀什",
          detail:
            "乘车返回马拉喀什，途中专程在壮观的乌祖德大瀑布（Ouzoud Waterfalls）旁享用庆功午餐，傍晚回到马拉喀什入住庭院旅馆。",
        },
        {
          step: "第 8 天",
          title: "行程圆满结束与返程",
          detail:
            "马拉喀什送机返程，圆满结束 4,071 米姆贡峰登顶与乌祖德瀑布之旅。",
        },
      ],
    },
    included: {
      en: [
        "Certified High Atlas mountain guide, expedition cook, and muleteers with pack mules",
        "Private round-trip transfers between Marrakech, Aït Bougmez, and Ouzoud Waterfalls",
        "2 nights in a traditional Marrakech medina riad (Day 1 & Day 7)",
        "4 nights in scenic mountain camps (tents & mattresses) + 1 night in an Aït Bougmez village house",
        "Full-board meals during the mountain trek + celebratory lunch stop at Ouzoud Waterfalls",
      ],
      fr: [
        "Guide de haute montagne diplômé, cuisinier d'expédition et muletiers avec mulets de bât",
        "Transferts privés aller-retour entre Marrakech, Aït Bougmez et les cascades d'Ouzoud",
        "2 nuits en riad traditionnel dans la médina de Marrakech (Jours 1 et 7)",
        "4 nuits en camps de montagne (tentes & matelas) + 1 nuit en maison de village à Aït Bougmez",
        "Pension complète pendant tout le trek + déjeuner aux cascades d'Ouzoud sur la route retour",
      ],
      de: [
        "Zertifizierter Hochgebirgsführer, Expeditionskoch sowie Maultiertreiber mit Packmaultieren",
        "Private Hin- und Rücktransfers zwischen Marrakesch, Aït Bougmez und den Ouzoud-Wasserfällen",
        "2 Nächte in einem traditionellen Medina-Riad in Marrakesch (Tag 1 & Tag 7)",
        "4 Nächte in Bergcamps (Zelte & Schlafmatten) + 1 Nacht in einem Dorfhaus in Aït Bougmez",
        "Vollpension während des gesamten Trekkings inkl. Mittagessen an den Ouzoud-Wasserfällen",
      ],
      es: [
        "Guía de alta montaña certificado, cocinero de expedición y muleros con mulas de carga",
        "Traslados privados ida y vuelta entre Marrakech, Aït Bougmez y las cascadas de Ouzoud",
        "2 noches en riad tradicional en la medina de Marrakech (Días 1 y 7)",
        "4 noches en campamentos de montaña (tiendas y colchonetas) + 1 noche en casa tradicional en Aït Bougmez",
        "Pensión completa durante todo el trekking + almuerzo en las cascadas de Ouzoud",
      ],
      zh: [
        "持证高阿特拉斯高山向导、随队厨师及骡队全程托运行李",
        "马拉喀什往返艾特布格梅兹及乌祖德瀑布全程专车接驳",
        "马拉喀什麦地那传统庭院旅馆 2 晚住宿（第 1 晚及第 7 晚）",
        "4 晚高山营地露营（含帐篷与睡垫）+ 1 晚艾特布格梅兹当地村舍住宿",
        "高山徒步全程三餐及返程乌祖德瀑布庆功午餐",
      ],
    },
    excluded: {
      en: [
        "International flights and personal travel/high-altitude medical insurance",
        "City dinners in Marrakech (Days 1 & 7)",
        "Personal trekking gear, warm sleeping bag, bottled drinks, and team tips",
      ],
      fr: [
        "Vols internationaux et assurance voyage / haute altitude",
        "Dîners libres en ville à Marrakech (Jours 1 et 7)",
        "Équipement personnel de randonnée, sac de couchage chaud, boissons et pourboires",
      ],
      de: [
        "Internationale Flüge sowie persönliche Reise- und Höhen-Krankenversicherung",
        "Abendessen in Marrakesch (Tag 1 & Tag 7)",
        "Persönliche Trekkingausrüstung, warmer Schlafsack, Getränke und Trinkgelder",
      ],
      es: [
        "Vuelos internacionales y seguro personal de viaje / alta montaña",
        "Cenas en la ciudad de Marrakech (Días 1 y 7)",
        "Equipo personal de trekking, saco de dormir cálido, bebidas y propinas",
      ],
      zh: [
        "国际往返机票及个人旅行/高海拔医疗保险",
        "马拉喀什市区内晚餐（第 1 晚与第 7 晚）",
        "个人登山装备、保暖睡袋、瓶装饮品及团队小费",
      ],
    },
    goodToKnow: {
      en: [
        "No technical mountaineering skills or crampons are required in summer/autumn — sturdy ankle-support hiking boots and good fitness are all you need.",
        "Unlike the south-side traverse to Kelaa M'Gouna, this 8-day loop returns directly to Aït Bougmez and adds a scenic lunch at the Ouzoud Waterfalls.",
        "Best climbed from June through October when the 4,071m ridge is free of winter snow.",
      ],
      fr: [
        "Aucune compétence technique d'alpinisme requise en été/automne : de bonnes chaussures de marche et une bonne condition physique suffisent.",
        "Contrairement à la traversée sud vers Kelaat M'Gouna, cette boucle de 8 jours revient aux Aït Bougmez et inclut la halte aux cascades d'Ouzoud.",
        "Meilleure saison de juin à octobre, lorsque l'arête à 4 071 m est dégagée de la neige hivernale.",
      ],
      de: [
        "Im Sommer und Herbst ist keine technische Kletterausrüstung nötig – feste Bergstiefel und gute Kondition genügen für den 4.071-m-Gipfel.",
        "Im Gegensatz zur Süd-Durchquerung kehrt diese 8-tägige Rundtour nach Aït Bougmez zurück und beinhaltet die Mittagspause an den Ouzoud-Wasserfällen.",
        "Optimale Besteigungszeit von Juni bis Oktober bei schneefreiem Gipfelgrat.",
      ],
      es: [
        "En verano y otoño no se requiere equipo técnico de alpinismo: bastan unas buenas botas de montaña y buena forma física.",
        "A diferencia de la travesía sur hacia Kelaat M'Gouna, esta ruta circular de 8 días regresa a Aït Bougmez e incluye almuerzo en las cascadas de Ouzoud.",
        "Mejor época de junio a octubre, cuando la cresta de 4.071 m está libre de nieve invernal.",
      ],
      zh: [
        "夏秋季攀登无需冰爪绳索等专业攀冰技术，一双护踝登山靴与良好体能即可安全登顶 4,071 米主峰。",
        "与向南穿越至凯拉姆古纳的 7 天路线不同，本 8 天环线返回艾特布格梅兹并特别包含乌祖德大瀑布午餐停留。",
        "最佳登顶季为 6 月至 10 月，高海拔山脊积雪消融、视野开阔。",
      ],
    },
  },
  {
    id: "ex-16",
    slug: "mgoun-rose-valley-5-day-trek",
    category: "atlas-hiking",
    priceEur: 490,
    image: "/images/excursions/mgoun-rose-valley-5-day-trek.jpg",
    galleryImages: [
      "/images/gallery/mgoun-gorges-narrow-river-canyon.jpg",
      "/images/gallery/mgoun-gorges-trekkers-river-crossing.jpg",
      "/images/gallery/mgoun-gorges-towering-canyon-corridor.jpg",
      "/images/gallery/ait-bougmez-happy-valley-overlook.jpg",
      "/images/gallery/ouzoud-waterfalls-boats-plunge-pool.jpg",
      "/images/gallery/ait-bougmez-valley-floor-trekkers.jpg",
      "/images/gallery/high-atlas-loaded-white-pack-mule.jpg",
    ],
    featured: true,
    title: {
      en: "5-Day M'Goun & Rose Valley Trek",
      fr: "Trek 5 Jours : M'Goun, Gorges & Vallée des Roses",
      de: "5-Tage M'Goun-Schluchten & Rosental Trekking",
      es: "Trek de 5 Días por el M'Goun y Valle de las Rosas",
      zh: "5 天姆贡大峡谷与玫瑰谷穿越徒步",
    },
    duration: {
      en: "5 Days / 4 Nights",
      fr: "5 Jours / 4 Nuits",
      de: "5 Tage / 4 Nächte",
      es: "5 Días / 4 Noches",
      zh: "5 天 / 4 晚",
    },
    location: {
      en: "Marrakech · Ouzoud · Aït Bougmez · M'Goun Gorges · Rose Valley · Aït Benhaddou",
      fr: "Marrakech · Ouzoud · Aït Bougmez · Gorges du M'Goun · Vallée des Roses · Aït Benhaddou",
      de: "Marrakesch · Ouzoud · Aït Bougmez · M'Goun-Schluchten · Rosental · Aït Benhaddou",
      es: "Marrakech · Ouzoud · Aït Bougmez · Gargantas del M'Goun · Valle de las Rosas · Aït Benhaddou",
      zh: "马拉喀什 · 乌祖德瀑布 · 艾特布格梅兹 · 姆贡大峡谷 · 玫瑰谷 · 艾本哈杜",
    },
    groupType: {
      en: "Private or Small Group",
      fr: "Privé ou Petit Groupe",
      de: "Privat oder Kleingruppe",
      es: "Privado o Grupo Reducido",
      zh: "私人或精品小团",
    },
    difficulty: {
      en: "Moderate",
      fr: "Modéré",
      de: "Mittel",
      es: "Moderado",
      zh: "中等",
    },
    overnightStyle: {
      en: "Mountain Bivouac Camps & Agerzga Family Guesthouse",
      fr: "Bivouacs en Montagne & Maison Familiale à Agerzga",
      de: "Bergbiwaks & Familiäres Gästehaus in Agerzga",
      es: "Campamentos de Montaña y Casa Familiar en Agerzga",
      zh: "高山露营营地与阿格泽加当地家族民宿",
    },
    summary: {
      en: "A compact five-day High Atlas traverse from Marrakech through Ouzoud Waterfalls and the Aït Bougmez Happy Valley into the heart of the M'Goun Gorges. Wade clear canyon waters from Imi n'Irkt to Ifasfas Springs, share a homemade dinner with an Amazigh family in Agerzga village, and return via the Rose Valley, Ouarzazate, and UNESCO Aït Benhaddou.",
      fr: "Une traversée condensée de cinq jours dans le Haut Atlas depuis Marrakech via les cascades d'Ouzoud et la vallée des Aït Bougmez jusqu'aux impressionnantes gorges du M'Goun. Marchez dans les eaux claires d'Imi n'Irkt aux sources d'Ifasfas, partagez une soirée en famille à Agerzga et rentrez par la vallée des Roses et Aït Benhaddou.",
      de: "Eine kompakte 5-tägige Hoher-Atlas-Durchquerung ab Marrakesch über die Ouzoud-Wasserfälle und das Aït-Bougmez-Tal direkt durch die spektakulären M'Goun-Schluchten. Folgen Sie dem Fluss von Imi n'Irkt zu den Ifasfas-Quellen, übernachten Sie bei einer Amazigh-Familie in Agerzga und kehren Sie über Rosental und Aït Benhaddou zurück.",
      es: "Una travesía de cinco días por el corazón del Alto Atlas desde Marrakech por las cascadas de Ouzoud y el valle de Aït Bougmez hasta las gargantas del M'Goun. Camina junto al río desde Imi n'Irkt a las fuentes de Ifasfas, cena con una familia en Agerzga y regresa por el Valle de las Rosas y Aït Benhaddou.",
      zh: "五天精华纵穿高阿特拉斯山腹地：从马拉喀什出发，经乌祖德大瀑布与艾特布格梅兹“幸福山谷”直抵壮观的姆贡大峡谷。从伊米恩伊尔克特涉水溯溪至伊法斯法斯山泉，在阿格泽加村做客当地阿马齐格家庭共进家常晚餐，返程串联玫瑰谷、瓦尔扎扎特与世界遗产艾本哈杜古村。",
    },
    highlights: {
      en: [
        "Stop at Ouzoud Waterfalls and cross the lush Aït Bougmez 'Happy Valley' & Tizi n'Aït Imi Pass (~2,900m)",
        "Trek past walnut groves, apple orchards, traditional irrigation channels, and mud-brick villages of the M'Goun Valley",
        "Wade through the towering limestone corridor and clear mountain waters of the M'Goun Gorges to Ifasfas Springs",
        "Spend an authentic evening and homemade traditional dinner with a welcoming Amazigh family in Agerzga village",
        "Return through the scenic Rose Valley, Ouarzazate, and the UNESCO World Heritage Ksar of Aït Benhaddou",
      ],
      fr: [
        "Halte aux cascades d'Ouzoud, vallée heureuse d'Aït Bougmez et passage par le col de Tizi n'Aït Imi (~2 900 m)",
        "Marche entre noyers, vergers de pommiers, canaux d'irrigation traditionnels et villages en pisé de la vallée du M'Goun",
        "Traversée spectaculaire des gorges du M'Goun les pieds dans l'eau claire jusqu'aux sources d'Ifasfas",
        "Soirée authentique et dîner traditionnel fait maison chez une famille amazighe au village d'Agerzga",
        "Retour panoramique par la vallée des Roses, Ouarzazate et le ksar UNESCO d'Aït Benhaddou",
      ],
      de: [
        "Stopp an den Ouzoud-Wasserfällen, grünes Aït-Bougmez-Tal und Panoramablick am Tizi-n'Aït-Imi-Pass (~2.900 m)",
        "Wanderung durch Walnusshaine, Apfelgärten, traditionelle Bewässerungskanäle und Lehmdörfer des M'Goun-Tals",
        "Flusswanderung durch die beeindruckende Felsschlucht des M'Goun bis zu den Quellen von Ifasfas",
        "Authentischer Abend mit hausgemachtem Abendessen bei einer Amazigh-Familie im Dorf Agerzga",
        "Rückfahrt durch das Rosental, Ouarzazate und zum UNESCO-Welterbe Ksar Aït Benhaddou",
      ],
      es: [
        "Parada en las cascadas de Ouzoud, el valle de Aït Bougmez y el paso de Tizi n'Aït Imi (~2.900 m)",
        "Senderismo entre nogales, manzanos, acequias tradicionales y aldeas de adobe del valle del M'Goun",
        "Paso por las imponentes gargantas del M'Goun cruzando aguas cristalinas hasta las fuentes de Ifasfas",
        "Velada auténtica con cena casera tradicional junto a una familia local en la aldea de Agerzga",
        "Regreso escénico por el Valle de las Rosas, Ouarzazate y el Ksar UNESCO de Aït Benhaddou",
      ],
      zh: [
        "打卡乌祖德大瀑布，途经艾特布格梅兹“幸福山谷”并远眺 2,900 米艾特伊米山口与姆贡群峰",
        "漫步姆贡河谷核桃树林、苹果园、古老灌溉水渠与传统阿马齐格山村",
        "涉水穿行岩壁高耸、溪水清澈的姆贡大峡谷天然走廊，夜宿伊法斯法斯山泉营地",
        "入住阿格泽加村当地家族民宿，品尝原汁原味的家庭手制传统晚餐",
        "返程尽览玫瑰谷、瓦尔扎扎特及联合国世界遗产艾本哈杜筑垒古村",
      ],
    },
    itinerary: {
      en: [
        {
          step: "Day 1",
          title: "Marrakech – Ouzoud Waterfalls – Aït Bougmez – Aflafal Springs",
          detail:
            "Depart Marrakech into the High Atlas with a scenic stop at the Ouzoud Waterfalls. Continue through the lush Aït Bougmez 'Happy Valley' and over Tizi n'Aït Imi Pass (~2,900m) with grand views across the M'Goun Massif. Arrive at Aflafal Springs, meet your trekking crew and muleteers, and settle into your first mountain camp.",
        },
        {
          step: "Day 2",
          title: "Aflafal Springs – M'Goun Valley – Imi n'Irkt",
          detail:
            "Begin trekking along traditional trails through the M'Goun Valley, passing mud-brick Amazigh villages, walnut groves, apple orchards, and hand-built irrigation channels. Pause for a freshly cooked trail lunch before arriving at Imi n'Irkt, gateway to the M'Goun Gorges.",
        },
        {
          step: "Day 3",
          title: "Imi n'Irkt – M'Goun Gorges – Ifasfas Springs",
          detail:
            "Enter the soaring rock corridor of the M'Goun Gorges, following the river directly through cool, crystal-clear mountain waters with plenty of time for photos and canyon discovery. Emerge at peaceful Ifasfas Springs for an unforgettable mountain bivouac beneath the stars.",
        },
        {
          step: "Day 4",
          title: "Ifasfas Springs – Agerzga Village (Family Homestay)",
          detail:
            "Watch the narrow canyon open gradually into lush green valleys, terraced fields, and small mountain hamlets as you walk toward Agerzga. Spend a warm evening with a local Amazigh family, enjoying a traditional homemade dinner and authentic glimpse into High Atlas village life.",
        },
        {
          step: "Day 5",
          title: "Agerzga – Rose Valley – Ouarzazate – Aït Benhaddou – Marrakech",
          detail:
            "After breakfast, travel south through the famous Rose Valley and onward to Ouarzazate before exploring the iconic UNESCO earthen Ksar of Aït Benhaddou. Cross back over the High Atlas to arrive in Marrakech by evening.",
        },
      ],
      fr: [
        {
          step: "Jour 1",
          title: "Marrakech – Cascades d'Ouzoud – Aït Bougmez – Sources d'Aflafal",
          detail:
            "Départ de Marrakech vers le Haut Atlas avec halte aux cascades d'Ouzoud, puis traversée de la vallée d'Aït Bougmez et du col de Tizi n'Aït Imi (~2 900 m) face au massif du M'Goun. Arrivée aux sources d'Aflafal, rencontre de votre équipe muletière et premier bivouac en montagne.",
        },
        {
          step: "Jour 2",
          title: "Sources d'Aflafal – Vallée du M'Goun – Imi n'Irkt",
          detail:
            "Début de la marche à travers la vallée du M'Goun, entre villages amazighs, noyers, vergers de pommiers et canaux d'irrigation traditionnels. Déjeuner préparé sur le chemin puis arrivée à Imi n'Irkt, aux portes des gorges du M'Goun.",
        },
        {
          step: "Jour 3",
          title: "Imi n'Irkt – Gorges du M'Goun – Sources d'Ifasfas",
          detail:
            "Journée mémorable au cœur des spectaculaires gorges du M'Goun : suivez le lit de la rivière aux eaux cristallines entre les hautes parois rocheuses jusqu'au site paisible des sources d'Ifasfas pour la nuit en bivouac.",
        },
        {
          step: "Jour 4",
          title: "Sources d'Ifasfas – Village d'Agerzga (Chez l'Habitant)",
          detail:
            "À la sortie du canyon, le paysage s'ouvre sur des vallées verdoyantes et des champs en terrasses jusqu'au village d'Agerzga. Soirée conviviale et dîner traditionnel fait maison en maison d'hôtes familiale amazighe.",
        },
        {
          step: "Jour 5",
          title: "Agerzga – Vallée des Roses – Ouarzazate – Aït Benhaddou – Marrakech",
          detail:
            "Route à travers la vallée des Roses et Ouarzazate, suivie de la visite du célèbre ksar en terre d'Aït Benhaddou (UNESCO), avant de regagner Marrakech en fin de journée.",
        },
      ],
      de: [
        {
          step: "Tag 1",
          title: "Marrakesch – Ouzoud-Wasserfälle – Aït Bougmez – Aflafal-Quellen",
          detail:
            "Fahrt ab Marrakesch mit Besuch der Ouzoud-Wasserfälle, weiter durch das grüne Aït-Bougmez-Tal und über den Tizi-n'Aït-Imi-Pass (~2.900 m) zu den Aflafal-Quellen. Treffen mit dem Trekkingteam und erstes Bergcamp.",
        },
        {
          step: "Tag 2",
          title: "Aflafal-Quellen – M'Goun-Tal – Imi n'Irkt",
          detail:
            "Wanderung durch das M'Goun-Tal vorbei an Lehmdörfern, Walnussbäumen, Apfelgärten und traditionellen Kanälen. Frisches Mittagessen unterwegs und Ankunft in Imi n'Irkt am Eingang der Schluchten.",
        },
        {
          step: "Tag 3",
          title: "Imi n'Irkt – M'Goun-Schluchten – Ifasfas-Quellen",
          detail:
            "Höhepunkt des Treks: Durchquerung der hohen Felsschlucht des M'Goun direkt im klaren Bergfluss bis zu den ruhigen Quellen von Ifasfas für eine Nacht unter dem Sternenhimmel.",
        },
        {
          step: "Tag 4",
          title: "Ifasfas-Quellen – Dorf Agerzga (Familiengästehaus)",
          detail:
            "Das Tal weitet sich zu grünen Terrassenfeldern auf dem Weg nach Agerzga. Verbringen Sie einen herzlichen Abend mit hausgemachtem Essen bei einer einheimischen Amazigh-Familie.",
        },
        {
          step: "Tag 5",
          title: "Agerzga – Rosental – Ouarzazate – Aït Benhaddou – Marrakesch",
          detail:
            "Rückreise durch das Rosental und Ouarzazate mit Besichtigung des UNESCO-Welterbes Ksar Aït Benhaddou, anschließend Rückkehr nach Marrakesch.",
        },
      ],
      es: [
        {
          step: "Día 1",
          title: "Marrakech – Cascadas de Ouzoud – Aït Bougmez – Fuentes de Aflafal",
          detail:
            "Salida desde Marrakech con parada en las cascadas de Ouzoud, cruzando el valle de Aït Bougmez y el paso Tizi n'Aït Imi (~2.900 m) hasta las fuentes de Aflafal. Encuentro con el equipo y primer campamento de montaña.",
        },
        {
          step: "Día 2",
          title: "Fuentes de Aflafal – Valle del M'Goun – Imi n'Irkt",
          detail:
            "Caminata por el valle del M'Goun entre aldeas amazigh, nogales, manzanos y sistemas tradicionales de riego, con almuerzo recién preparado hasta Imi n'Irkt.",
        },
        {
          step: "Día 3",
          title: "Imi n'Irkt – Gargantas del M'Goun – Fuentes de Ifasfas",
          detail:
            "Travesía inolvidable por el estrecho corredor de roca de las gargantas del M'Goun cruzando sus aguas cristalinas hasta acampar en las tranquilas fuentes de Ifasfas.",
        },
        {
          step: "Día 4",
          title: "Fuentes de Ifasfas – Aldea de Agerzga (Casa Familiar)",
          detail:
            "El cañón se abre hacia valles verdes y bancales cultivados rumbo a Agerzga, donde compartirás una cálida velada y cena casera con una familia local.",
        },
        {
          step: "Día 5",
          title: "Agerzga – Valle de las Rosas – Ouarzazate – Aït Benhaddou – Marrakech",
          detail:
            "Viaje por el Valle de las Rosas y Ouarzazate con visita al histórico Ksar UNESCO de Aït Benhaddou antes de regresar a Marrakech.",
        },
      ],
      zh: [
        {
          step: "第 1 天",
          title: "马拉喀什 – 乌祖德瀑布 – 艾特布格梅兹 – 阿弗拉法尔山泉",
          detail:
            "离开马拉喀什驶入高阿特拉斯山，途中游览壮观的乌祖德大瀑布，经“幸福山谷”艾特布格梅兹翻越约 2,900 米的艾特伊米山口饱览姆贡群峰。抵达阿弗拉法尔山泉与当地徒步及骡队汇合，安营过夜。",
        },
        {
          step: "第 2 天",
          title: "阿弗拉法尔山泉 – 姆贡河谷 – 伊米恩伊尔克特",
          detail:
            "正式徒步穿越风景秀丽的姆贡河谷，沿途经过传统阿马齐格村落、核桃林、苹果园与古老灌溉水渠，享用现烹山间午餐后抵达姆贡大峡谷门户伊米恩伊尔克特（Imi n'Irkt）。",
        },
        {
          step: "第 3 天",
          title: "伊米恩伊尔克特 – 姆贡大峡谷 – 伊法斯法斯山泉",
          detail:
            "步入全程最令人难忘的姆贡大峡谷！在高耸岩壁形成的天然峡谷走廊中沿清冽山溪涉水前行，充足时间赏景拍照，随后抵达宁静的伊法斯法斯（Ifasfas）山泉露营。",
        },
        {
          step: "第 4 天",
          title: "伊法斯法斯山泉 – 阿格泽加村（当地家族民宿）",
          detail:
            "随着峡谷渐趋开阔，眼前转为青翠河谷、层叠梯田与古朴山村。徒步抵达阿格泽加（Agerzga）村，入住热情的当地阿马齐格家庭民宿，品尝传统家常晚餐，沉浸体验高山乡村生活。",
        },
        {
          step: "第 5 天",
          title: "阿格泽加 – 玫瑰谷 – 瓦尔扎扎特 – 艾本哈杜 – 马拉喀什",
          detail:
            "早餐后告别山区前往迷人的玫瑰谷，经“撒哈拉门户”瓦尔扎扎特，专程探访联合国世界文化遗产艾本哈杜（Aït Benhaddou）筑垒古村，随后乘车返回马拉喀什。",
        },
      ],
    },
    included: {
      en: [
        "Private transportation from Marrakech and throughout the itinerary",
        "Experienced English/French-speaking local mountain guide & trekking crew",
        "Pack mules and muleteers carrying luggage and camp equipment",
        "All meals during the trekking days freshly prepared by your local cook",
        "Mountain camp equipment (tents & mattresses) + local family guesthouse in Agerzga",
        "Guided stops at Ouzoud Waterfalls, Rose Valley, and UNESCO Aït Benhaddou",
      ],
      fr: [
        "Transport privé au départ de Marrakech et sur tout l'itinéraire",
        "Guide de montagne local diplômé et équipe de trek dédiée",
        "Mulets de bât et muletiers pour le portage des bagages et du camp",
        "Pension complète pendant les jours de marche cuisinée sur place",
        "Matériel de bivouac (tentes & matelas) + nuit en maison familiale à Agerzga",
        "Visites des cascades d'Ouzoud, de la vallée des Roses et d'Aït Benhaddou",
      ],
      de: [
        "Private Transfers ab/bis Marrakesch entlang der gesamten Route",
        "Erfahrener lokaler Bergführer und engagiertes Trekkingteam",
        "Packmaultiere und Maultiertreiber für Gepäck- und Camp-Transport",
        "Vollpension während der Wandertage frisch zubereitet vom lokalen Koch",
        "Campingausrüstung (Zelte & Matten) + lokales Familiengästehaus in Agerzga",
        "Besuche der Ouzoud-Wasserfälle, des Rosentals und von Aït Benhaddou",
      ],
      es: [
        "Transporte privado desde Marrakech y durante todo el recorrido",
        "Guía local de montaña experimentado y equipo de apoyo",
        "Mulas de carga y muleros para el equipaje y campamento",
        "Todas las comidas durante los días de trekking preparadas por cocinero local",
        "Equipo de acampada (tiendas y colchonetas) + casa familiar en Agerzga",
        "Visitas a las cascadas de Ouzoud, Valle de las Rosas y Aït Benhaddou",
      ],
      zh: [
        "马拉喀什往返及全程私人专车交通",
        "经验丰富的当地英语/法语高山向导及徒步后勤团队",
        "骡队及骡夫全程托运行李与营地装备",
        "徒步期间全程三餐，由当地随队厨师每日新鲜烹制",
        "高山露营装备（帐篷与防潮睡垫）+ 阿格泽加当地家族民宿住宿",
        "包含乌祖德大瀑布、玫瑰谷与世界遗产艾本哈杜古村游览",
      ],
    },
    excluded: {
      en: [
        "International flights and personal travel/trekking insurance",
        "Meals in Marrakech and bottled drinks / personal beverages",
        "Personal expenses, souvenirs, optional activities, and tips for the trekking team",
      ],
      fr: [
        "Vols internationaux et assurance voyage / randonnée",
        "Repas à Marrakech et boissons personnelles",
        "Dépenses personnelles, souvenirs, activités optionnelles et pourboires",
      ],
      de: [
        "Internationale Flüge und persönliche Reise-/Trekkingversicherung",
        "Mahlzeiten in Marrakesch sowie persönliche Getränke",
        "Persönliche Ausgaben, Souvenirs, optionale Aktivitäten und Trinkgelder",
      ],
      es: [
        "Vuelos internacionales y seguro personal de viaje / montaña",
        "Comidas en Marrakech y bebidas personales",
        "Gastos personales, recuerdos, actividades opcionales y propinas al equipo",
      ],
      zh: [
        "国际往返机票及个人旅行/徒步保险",
        "马拉喀什市区内餐食及个人瓶装饮品",
        "个人消费、纪念品、行程外自选项目及徒步团队小费",
      ],
    },
    goodToKnow: {
      en: [
        "Pack quick-dry water sandals or trail shoes for wading through the shallow river bed inside the M'Goun Gorges on Day 3.",
        "Ideal for travelers who want the best of Aït Bougmez, M'Goun Gorges, Rose Valley, and Aït Benhaddou in 5 compact days without a 4,000m summit push.",
        "Base EUR pricing is per person (for 2 travelers) and scales down transparently for groups of 3–8+.",
      ],
      fr: [
        "Prévoyez des sandales d'eau ou baskets à séchage rapide pour la marche dans la rivière des gorges du M'Goun le Jour 3.",
        "Idéal pour découvrir Aït Bougmez, les gorges du M'Goun, la vallée des Roses et Aït Benhaddou en 5 jours sans ascension à 4 000 m.",
        "Tarif de base en EUR par personne (base 2 voyageurs), dégressif pour les petits groupes de 3 à 8+.",
      ],
      de: [
        "Für die Flusswanderung durch die M'Goun-Schluchten an Tag 3 bitte feste Wassersandalen oder schnell trocknende Schuhe einpacken.",
        "Ideal für Reisende, die Aït Bougmez, M'Goun-Schluchten, Rosental und Aït Benhaddou kompakt in 5 Tagen ohne 4.000er-Gipfel erleben möchten.",
        "Der EUR-Basispreis gilt pro Person (bei 2 Reisenden) und sinkt transparent für Gruppen ab 3 Personen.",
      ],
      es: [
        "Lleva sandalias acuáticas o calzado de secado rápido para caminar por el cauce del río en las gargantas del M'Goun el Día 3.",
        "Perfecto para combinar Aït Bougmez, gargantas del M'Goun, Valle de las Rosas y Aït Benhaddou en solo 5 días sin subir a los 4.000 m.",
        "Precio base en EUR por persona (base 2 viajeros), con descuento transparente para grupos de 3 a 8+.",
      ],
      zh: [
        "第 3 天需在姆贡大峡谷浅溪中涉水穿行，请务必携带防滑溯溪凉鞋或速干涉水鞋。",
        "非常适合希望在 5 天紧凑行程内一次打卡艾特布格梅兹、姆贡大峡谷、玫瑰谷与艾本哈杜（无需攀登 4,000 米主峰）的旅行者。",
        "欧元基准价按 2 人同行单人核算，3–8 人及以上团队享透明阶梯优惠。",
      ],
    },
  },
  {
    id: "ex-17",
    slug: "mgoun-summit-4-day-trek",
    category: "atlas-hiking",
    priceEur: 420,
    image: "/images/excursions/mgoun-summit-4-day-trek.jpg",
    galleryImages: [
      "/images/gallery/mgoun-tarkeddit-base-camp-snow-peaks.jpg",
      "/images/gallery/mgoun-summit-4071m-twin-marker.jpg",
      "/images/gallery/mgoun-summit-ridge-trekkers-ascent.jpg",
      "/images/gallery/mgoun-high-crest-trail-hikers.jpg",
      "/images/gallery/mgoun-rocky-basin-cliff-crossing.jpg",
      "/images/gallery/mgoun-high-atlas-ridges-overlook.jpg",
      "/images/gallery/mgoun-summit-4071m-brass-plaque.jpg",
    ],
    featured: true,
    title: {
      en: "4-Day M'Goun Summit Trek (4,068 m)",
      fr: "Ascension Express du Mont M'Goun (4 068 m) — 4 Jours",
      de: "4-Tage M'Goun-Gipfeltrekking (4.068 m)",
      es: "Ascensión al Monte M'Goun (4.068 m) — 4 Días",
      zh: "4 天姆贡峰（4,068米）精锐登顶徒步",
    },
    duration: {
      en: "4 Days / 3 Nights",
      fr: "4 Jours / 3 Nuits",
      de: "4 Tage / 3 Nächte",
      es: "4 Días / 3 Noches",
      zh: "4 天 / 3 晚",
    },
    location: {
      en: "Marrakech · Aït Bougmez · Tarkeddit Plateau · Mount M'Goun Summit (4,068m)",
      fr: "Marrakech · Aït Bougmez · Plateau de Tarkedit · Sommet du M'Goun (4 068 m)",
      de: "Marrakesch · Aït Bougmez · Tarkeddit-Plateau · M'Goun-Gipfel (4.068 m)",
      es: "Marrakech · Aït Bougmez · Meseta de Tarkeddit · Cumbre M'Goun (4.068 m)",
      zh: "马拉喀什 · 艾特布格梅兹 · 塔克迪特高原 · 姆贡峰顶峰（4,068米）",
    },
    groupType: {
      en: "Private or Small Group",
      fr: "Privé ou Petit Groupe",
      de: "Privat oder Kleingruppe",
      es: "Privado o Grupo Reducido",
      zh: "私人或精品小团",
    },
    difficulty: {
      en: "Challenging",
      fr: "Soutenu",
      de: "Anspruchsvoll",
      es: "Exigente",
      zh: "挑战级",
    },
    overnightStyle: {
      en: "High-Altitude Mountain Camps (Azib n'Ikkis, Tarkeddit & Oulilimt)",
      fr: "Bivouacs d'Altitude (Azib n'Ikkis, Tarkedit & Oulilimt)",
      de: "Hochgebirgscamps (Azib n'Ikkis, Tarkeddit & Oulilimt)",
      es: "Campamentos de Alta Montaña (Azib n'Ikkis, Tarkeddit y Oulilimt)",
      zh: "高海拔高山营地（伊基斯、塔克迪特与乌利利姆特）",
    },
    summary: {
      en: "Conquer one of Morocco's highest summits — Mount M'Goun (4,068m / 4,071m) — in four focused, rewarding days from Marrakech. Starting from Agouti in the Aït Bougmez Happy Valley, ascend via Azib n'Ikkis (2,300m), Tizi n'Oughri Pass (3,400m), and Tarkeddit Plateau (2,900m) to stand atop the dramatic summit ridge before looping back through Oulilimt and Tizi n'Aït Imi (2,905m).",
      fr: "Relevez le défi du Mont M'Goun (4 068 m / 4 071 m), l'un des plus hauts sommets du Maroc, en quatre jours intenses depuis Marrakech. Au départ d'Agouti dans la vallée d'Aït Bougmez, franchissez Azib n'Ikkis (2 300 m), le col de Tizi n'Oughri (3 400 m) et le plateau de Tarkedit (2 900 m) avant l'ascension de l'arête sommitale et le retour par Oulilimt et Tizi n'Aït Imi (2 905 m).",
      de: "Bezwingen Sie einen der höchsten Gipfel Marokkos – den Mount M'Goun (4.068 m / 4.071 m) – in vier fokussierten Tagen ab Marrakesch. Ab Agouti im Aït-Bougmez-Tal geht es über Azib n'Ikkis (2.300 m), den Tizi-n'Oughri-Pass (3.400 m) und das Tarkeddit-Plateau (2.900 m) zum spektakulären Gipfelgrat und über Oulilimt sowie Tizi n'Aït Imi (2.905 m) zurück.",
      es: "Conquista una de las cumbres más altas de Marruecos —el Monte M'Goun (4.068 m / 4.071 m)— en cuatro intensos días desde Marrakech. Desde Agouti en el valle de Aït Bougmez, asciende por Azib n'Ikkis (2.300 m), el paso Tizi n'Oughri (3.400 m) y la meseta de Tarkeddit (2.900 m) hasta la cresta cimera y regresa por Oulilimt y Tizi n'Aït Imi (2.905 m).",
      zh: "用四天精锐节奏，从马拉喀什出发征服摩洛哥最高峰之一——姆贡峰（4,068米 / 4,071米）。从艾特布格梅兹山谷阿古提村启程，经伊基斯（2,300米）、乌格里山口（3,400米）与塔克迪特高原（2,900米）大本营冲顶高耸山脊，随后经乌利利姆特山谷与艾特伊米山口（2,905米）完成精彩环线。",
    },
    highlights: {
      en: [
        "Reach the 4,068m (4,071m) summit of Ighil M'Goun with panoramic views to Dades, Siroua, and the Anti-Atlas",
        "Start directly from Agouti village in the lush Aït Bougmez 'Happy Valley' with local guide, cook, and mule team",
        "Cross dramatic high passes: Tizi n'Oughri (3,400m) and Tizi n'Aït Imi (2,905m)",
        "Camp at 2,900m on the vast Tarkeddit Plateau near Tassaout Springs beneath snow-streaked peaks",
        "Encounter authentic nomadic shepherd communities and star-filled High Atlas nights",
      ],
      fr: [
        "Atteignez le sommet de l'Ighil M'Goun (4 068 m / 4 071 m) avec panorama sur le Dadès, le Siroua et l'Anti-Atlas",
        "Départ direct du village d'Agouti dans la vallée d'Aït Bougmez avec guide diplômé, cuisinier et muletiers",
        "Franchissement de grands cols d'altitude : Tizi n'Oughri (3 400 m) et Tizi n'Aït Imi (2 905 m)",
        "Camp de base à 2 900 m sur le vaste plateau de Tarkedit près des sources de Tassaout face aux sommets",
        "Rencontre avec les bergers nomades et nuits étoilées au cœur du Haut Atlas central",
      ],
      de: [
        "Gipfelerfolg auf dem Ighil M'Goun (4.068 m / 4.071 m) mit Panoramablick bis Dadès, Siroua und Anti-Atlas",
        "Start im Dorf Agouti im Aït-Bougmez-Tal mit lokalem Bergführer, Koch und Maultierteam",
        "Überquerung spektakulärer Hochpässe: Tizi n'Oughri (3.400 m) und Tizi n'Aït Imi (2.905 m)",
        "Hochlager auf 2.900 m auf dem weiten Tarkeddit-Plateau nahe den Tassaout-Quellen",
        "Begegnungen mit nomadischen Hirtenfamilien und klare Sternennächte im Hohen Atlas",
      ],
      es: [
        "Alcanza la cumbre del Ighil M'Goun (4.068 m / 4.071 m) con vistas panorámicas al Dadès, Siroua y Anti-Atlas",
        "Salida desde la aldea de Agouti en Aït Bougmez con guía local, cocinero y equipo de muleros",
        "Cruce de puertos alpinos espectaculares: Tizi n'Oughri (3.400 m) y Tizi n'Aït Imi (2.905 m)",
        "Campamento base a 2.900 m en la remota meseta de Tarkeddit junto a las fuentes de Tassaout",
        "Encuentro con comunidades de pastores nómadas y campamentos bajo las estrellas",
      ],
      zh: [
        "登顶海拔 4,068 米（4,071 米）姆贡主峰，360° 俯瞰达代斯河谷、西鲁阿峰与小阿特拉斯群山",
        "从艾特布格梅兹“幸福山谷”阿古提村出发，全程配备持证向导、随队厨师与骡队托运",
        "连跨两大壮丽高山山口：乌格里山口（3,400 米）与艾特伊米山口（2,905 米）",
        "扎营于海拔 2,900 米的塔克迪特高原塔萨乌特泉畔，直面雪山巍峨大本营",
        "邂逅高海拔季节性游牧牧民，体验高阿特拉斯璀璨星空露营",
      ],
    },
    itinerary: {
      en: [
        {
          step: "Day 1",
          title: "Marrakech – Aït Bougmez Valley – Azib n'Ikkis (2,300 m)",
          detail:
            "Depart Marrakech via Azilal into the Central High Atlas and the green Aït Bougmez Happy Valley. Meet your mountain guide and muleteers in Agouti village and hike past mud-brick settlements and cultivated terraces up to Azib n'Ikkis (2,300m) for your first mountain camp.",
        },
        {
          step: "Day 2",
          title: "Azib n'Ikkis – Tizi n'Oughri Pass (3,400 m) – Tarkeddit Plateau (2,900 m)",
          detail:
            "Climb steadily along dramatic mountain trails to Tizi n'Oughri Pass (~3,400m) for sweeping views of the M'Goun Massif. Descend onto the vast Tarkeddit Plateau (2,900m), pitching camp near Tassaout Springs with a restorative evening before summit day.",
        },
        {
          step: "Day 3",
          title: "Tarkeddit Plateau – M'Goun Summit (4,068 m) – Oulilimt (2,700 m)",
          detail:
            "Pre-dawn alpine start ascending the spectacular high ridge of Ighil M'Goun to reach the 4,068m (4,071m) summit! Take in vast views across the High Atlas, Dades Valley, Siroua, and Anti-Atlas before descending rocky terrain into the Oulilimt Valley (2,700m) for camp.",
        },
        {
          step: "Day 4",
          title: "Oulilimt – Tizi n'Aït Imi Pass (2,905 m) – Aït Bougmez – Marrakech",
          detail:
            "Walk through remote pastoral valleys and ascend Tizi n'Aït Imi Pass (2,905m) for a final panoramic farewell to Mount M'Goun. Descend to Aït Imi Springs for a mountain lunch before meeting your private vehicle for the return transfer to Marrakech.",
        },
      ],
      fr: [
        {
          step: "Jour 1",
          title: "Marrakech – Vallée d'Aït Bougmez – Azib n'Ikkis (2 300 m)",
          detail:
            "Départ de Marrakech par Azilal vers la vallée heureuse d'Aït Bougmez. Rencontre avec votre guide et les muletiers au village d'Agouti, puis montée à travers les villages en terre jusqu'au premier bivouac à Azib n'Ikkis (2 300 m).",
        },
        {
          step: "Jour 2",
          title: "Azib n'Ikkis – Col de Tizi n'Oughri (3 400 m) – Plateau de Tarkedit (2 900 m)",
          detail:
            "Ascension progressive vers le spectaculaire col de Tizi n'Oughri (3 400 m) offrant une vue grandiose sur le M'Goun. Descente vers le plateau de Tarkedit (2 900 m) près des sources de Tassaout pour préparer le sommet.",
        },
        {
          step: "Jour 3",
          title: "Plateau de Tarkedit – Sommet du M'Goun (4 068 m) – Oulilimt (2 700 m)",
          detail:
            "Départ avant l'aube pour gravir la magnifique crête sommitale de l'Ighil M'Goun jusqu'à 4 068 m (4 071 m). Panorama grandiose jusqu'au Dadès, Siroua et Anti-Atlas, puis descente vers les bergeries d'Oulilimt (2 700 m).",
        },
        {
          step: "Jour 4",
          title: "Oulilimt – Col de Tizi n'Aït Imi (2 905 m) – Aït Bougmez – Marrakech",
          detail:
            "Dernière journée de marche à travers les vallées pastorales et franchissement du col de Tizi n'Aït Imi (2 905 m) face au M'Goun. Déjeuner aux sources d'Aït Imi puis transfert retour vers Marrakech.",
        },
      ],
      de: [
        {
          step: "Tag 1",
          title: "Marrakesch – Aït Bougmez – Azib n'Ikkis (2.300 m)",
          detail:
            "Fahrt ab Marrakesch über Azilal ins Aït-Bougmez-Tal. Treffen mit Guide und Maultiertreibern in Agouti und Einstiegswanderung durch Lehmdörfer hinauf zum Camp Azib n'Ikkis (2.300 m).",
        },
        {
          step: "Tag 2",
          title: "Azib n'Ikkis – Tizi n'Oughri Pass (3.400 m) – Tarkeddit-Plateau (2.900 m)",
          detail:
            "Anstieg zum eindrucksvollen Tizi-n'Oughri-Pass (3.400 m) mit Blick auf das M'Goun-Massiv, gefolgt vom Abstieg zum Tarkeddit-Plateau (2.900 m) nahe den Tassaout-Quellen.",
        },
        {
          step: "Tag 3",
          title: "Tarkeddit-Plateau – M'Goun-Gipfel (4.068 m) – Oulilimt (2.700 m)",
          detail:
            "Früher Aufbruch vor Sonnenaufgang über den spektakulären Gipfelgrat zum Mount M'Goun (4.068 m / 4.071 m). Unvergessliche Weitsicht, anschließend Abstieg ins Oulilimt-Tal (2.700 m).",
        },
        {
          step: "Tag 4",
          title: "Oulilimt – Tizi n'Aït Imi Pass (2.905 m) – Aït Bougmez – Marrakesch",
          detail:
            "Abschlussetappe über den Tizi-n'Aït-Imi-Pass (2.905 m) mit letztem Blick auf den M'Goun, Mittagessen an den Aït-Imi-Quellen und Rücktransfer nach Marrakesch.",
        },
      ],
      es: [
        {
          step: "Día 1",
          title: "Marrakech – Valle de Aït Bougmez – Azib n'Ikkis (2.300 m)",
          detail:
            "Salida desde Marrakech por Azilal hasta Aït Bougmez. Encuentro con guía y muleros en Agouti y caminata por aldeas de adobe hasta el campamento de Azib n'Ikkis (2.300 m).",
        },
        {
          step: "Día 2",
          title: "Azib n'Ikkis – Paso Tizi n'Oughri (3.400 m) – Meseta de Tarkeddit (2.900 m)",
          detail:
            "Ascenso gradual al espectacular paso Tizi n'Oughri (3.400 m) con vistas al macizo del M'Goun y descenso a la meseta de Tarkeddit (2.900 m) junto a las fuentes de Tassaout.",
        },
        {
          step: "Día 3",
          title: "Meseta de Tarkeddit – Cumbre M'Goun (4.068 m) – Oulilimt (2.700 m)",
          detail:
            "Salida antes del amanecer por la impresionante cresta cimera hasta alcanzar la cumbre del M'Goun (4.068 m / 4.071 m), descendiendo después hacia los campamentos de pastores en Oulilimt (2.700 m).",
        },
        {
          step: "Día 4",
          title: "Oulilimt – Paso Tizi n'Aït Imi (2.905 m) – Aït Bougmez – Marrakech",
          detail:
            "Última jornada cruzando el paso Tizi n'Aït Imi (2.905 m) con vistas de despedida al M'Goun, almuerzo en las fuentes de Aït Imi y regreso en vehículo a Marrakech.",
        },
      ],
      zh: [
        {
          step: "第 1 天",
          title: "马拉喀什 – 艾特布格梅兹山谷 – 伊基斯营地（2,300米）",
          detail:
            "从马拉喀什出发经阿齐拉勒驶入高阿特拉斯山“幸福山谷”艾特布格梅兹。在阿古提（Agouti）村与高山向导及骡队汇合，沿村落小径攀升至海拔 2,300 米的伊基斯（Azib n'Ikkis）高山营地。",
        },
        {
          step: "第 2 天",
          title: "伊基斯 – 乌格里山口（3,400米）– 塔克迪特高原（2,900米）",
          detail:
            "稳步攀登至海拔 3,400 米的乌格里山口（Tizi n'Oughri），饱览姆贡群峰壮阔山景，随后下撤至海拔 2,900 米的塔克迪特高原塔萨乌特泉畔扎营休整，为冲顶蓄力。",
        },
        {
          step: "第 3 天",
          title: "塔克迪特高原 – 登顶姆贡峰（4,068米）– 乌利利姆特（2,700米）",
          detail:
            "黎明前启程冲顶！沿震撼的高山山脊奋力攀登，成功站上 4,068 米（4,071 米）姆贡峰之巅，远眺达代斯河谷、西鲁阿峰与小阿特拉斯山脉，随后沿碎石山道下撤至 2,700 米乌利利姆特山谷营地。",
        },
        {
          step: "第 4 天",
          title: "乌利利姆特 – 艾特伊米山口（2,905米）– 艾特布格梅兹 – 马拉喀什",
          detail:
            "收官日穿行游牧河谷，翻越 2,905 米的艾特伊米山口再次回望雄伟的姆贡峰。下至艾特伊米山泉享用山间午餐，随后搭乘专车返回马拉喀什。",
        },
      ],
    },
    included: {
      en: [
        "Private round-trip transportation between Marrakech and the High Atlas Mountains",
        "Experienced English/French-speaking licensed mountain guide & summit support",
        "Local mule team and muleteers transporting luggage and camp equipment",
        "Full-board fresh traditional Moroccan meals throughout the trekking days prepared by a local cook",
        "3 nights high-altitude mountain camping with tents and sleeping mattresses",
      ],
      fr: [
        "Transport privé aller-retour entre Marrakech et le Haut Atlas",
        "Guide de haute montagne diplômé et accompagnement durant l'ascension",
        "Mulets de bât et muletiers pour le portage des bagages et du matériel",
        "Pension complète de repas marocains frais préparés par un cuisinier local",
        "3 nuits en camps d'altitude avec tentes et matelas fournis",
      ],
      de: [
        "Private Hin- und Rücktransfers zwischen Marrakesch und dem Hohen Atlas",
        "Erfahrener lizenzierter Bergführer und Begleitung am Gipfeltag",
        "Lokales Maultierteam für Gepäck- und Camp-Transport",
        "Vollpension mit frisch gekochten marokkanischen Mahlzeiten während des Treks",
        "3 Nächte im Hochgebirgscamp inkl. Zelten und Schlafmatten",
      ],
      es: [
        "Transporte privado ida y vuelta entre Marrakech y el Alto Atlas",
        "Guía de alta montaña experimentado y apoyo en la ascensión",
        "Equipo local de muleros y mulas para equipaje y campamento",
        "Pensión completa de comidas tradicionales recién preparadas por cocinero local",
        "3 noches en campamentos de montaña con tiendas y colchonetas incluidas",
      ],
      zh: [
        "马拉喀什往返高阿特拉斯山专车接送",
        "经验丰富的持证高山向导及冲顶全程安全保障",
        "当地骡队及骡夫负责全程行李与营地装备托运",
        "徒步期间全程三餐，由随队当地厨师新鲜烹制摩洛哥料理",
        "3 晚高海拔高山营地露营（含帐篷与防潮睡垫）",
      ],
    },
    excluded: {
      en: [
        "International flights and travel/high-altitude trekking insurance",
        "Drinks, personal beverages, and meals in Marrakech before or after the trek",
        "Personal trekking gear, warm sleeping bag, souvenirs, and tips for guide, cook & mule team",
      ],
      fr: [
        "Vols internationaux et assurance voyage / haute altitude",
        "Boissons personnelles et repas à Marrakech avant ou après le trek",
        "Équipement personnel, sac de couchage chaud, souvenirs et pourboires",
      ],
      de: [
        "Internationale Flüge sowie Reise- und Höhen-Trekkingversicherung",
        "Getränke und Mahlzeiten in Marrakesch vor oder nach dem Trek",
        "Persönliche Ausrüstung, warmer Schlafsack, Souvenirs und Trinkgelder",
      ],
      es: [
        "Vuelos internacionales y seguro de viaje / alta montaña",
        "Bebidas personales y comidas en Marrakech antes o después del trekking",
        "Equipo personal, saco de dormir cálido, recuerdos y propinas para el equipo",
      ],
      zh: [
        "国际往返机票及高海拔旅行/医疗保险",
        "个人瓶装饮品及徒步前后在马拉喀什的餐食",
        "个人登山装备、保暖睡袋、纪念品及向导、厨师与骡队小费",
      ],
    },
    goodToKnow: {
      en: [
        "Designed for physically fit, experienced hikers looking to summit Mount M'Goun (4,068m / 4,071m) in 4 focused days.",
        "Summit day starts before sunrise — pack a warm down layer, windproof shell, gloves, headlamp, and broken-in hiking boots.",
        "Best climbed from late May through October when the high ridge is clear of winter snow.",
      ],
      fr: [
        "Conçu pour les randonneurs entraînés souhaitant gravir le Mont M'Goun (4 068 m / 4 071 m) en 4 jours dynamiques.",
        "Départ avant l'aube le jour du sommet : prévoyez doudoune chaude, coupe-vent, gants, lampe frontale et bonnes chaussures.",
        "Meilleure saison de fin mai à octobre, lorsque l'arête sommitale est dégagée de la neige.",
      ],
      de: [
        "Konzipiert für fitte, erfahrene Bergwanderer, die den Mount M'Goun (4.068 m / 4.071 m) kompakt in 4 Tagen besteigen möchten.",
        "Gipfelstart vor Sonnenaufgang – warme Daunenjacke, Windschutz, Handschuhe, Stirnlampe und eingelaufene Bergschuhe mitbringen.",
        "Beste Reisezeit von Ende Mai bis Oktober bei schneefreiem Gipfelgrat.",
      ],
      es: [
        "Diseñado para senderistas en buena forma física que buscan alcanzar la cumbre del M'Goun (4.068 m / 4.071 m) en 4 días.",
        "El día de cumbre arranca antes del amanecer: lleva plumífero, cortavientos, guantes, frontal y botas de montaña.",
        "Temporada óptima de finales de mayo a octubre con la cresta libre de nieve invernal.",
      ],
      zh: [
        "专为体能良好、有徒步经验且希望在 4 天内高效登顶姆贡峰（4,068 米 / 4,071 米）的登山爱好者打造。",
        "冲顶日于黎明前出发，请务必准备保暖羽绒服、防风冲锋衣、手套、头灯及已磨合的护踝登山靴。",
        "最佳攀登季为 5 月底至 10 月，高海拔山脊积雪消融、视野绝佳。",
      ],
    },
  },
  {
    id: "ex-12",
    slug: "essaouira-atlantic-coast-ramparts-trek",
    category: "multiday-tours",
    priceEur: 590,
    image: "/images/excursions/essaouira-atlantic-coast-ramparts-trek.jpg",
    galleryImages: [
      "/images/gallery/morocco-atlantic-coastal-cliff-trek.jpg",
      "/images/gallery/morocco-atlantic-coast-hikers-overlook.jpg",
      "/images/gallery/morocco-coastal-dunes-caidal-camp.jpg",
      "/images/gallery/moroccan-outdoor-carpet-meal-sharing.jpg",
      "/images/gallery/sahara-loaded-camels-dune-crest.jpg",
      "/images/gallery/sahara-guide-walking-with-camels.jpg",
    ],
    featured: true,
    title: {
      en: "Essaouira Atlantic Coast & Ramparts Trek",
      fr: "Rivages et Remparts d'Essaouira",
      de: "Essaouira: Atlantikküste & Festungsmauern Trekking",
      es: "Costas y Murallas de Essaouira — Trek Atlántico",
      zh: "索维拉大西洋海岸与古城墙徒步之旅",
    },
    duration: {
      en: "8 Days / 7 Nights",
      fr: "8 Jours / 7 Nuits",
      de: "8 Tage / 7 Nächte",
      es: "8 Días / 7 Noches",
      zh: "8 天 / 7 晚",
    },
    location: {
      en: "Marrakech · Tafdna · Sidi Kaouki · Cap Sim · Essaouira",
      fr: "Marrakech · Tafdna · Sidi Kaouki · Cap Sim · Essaouira",
      de: "Marrakesch · Tafdna · Sidi Kaouki · Cap Sim · Essaouira",
      es: "Marrakech · Tafdna · Sidi Kaouki · Cap Sim · Essaouira",
      zh: "马拉喀什 · 塔夫德纳 · 西迪卡乌基 · 西姆角 · 索维拉",
    },
    groupType: {
      en: "Private or Small Group",
      fr: "Privé ou Petit Groupe",
      de: "Privat oder Kleingruppe",
      es: "Privado o Grupo Reducido",
      zh: "私人或精品小团",
    },
    difficulty: {
      en: "Moderate",
      fr: "Modéré",
      de: "Mittel",
      es: "Moderado",
      zh: "中等",
    },
    overnightStyle: {
      en: "Marrakech & Essaouira Riads + Coastal Bivouac Camps",
      fr: "Riads à Marrakech & Essaouira + Bivouacs Côtiers",
      de: "Riads in Marrakesch & Essaouira + Küstenbiwaks",
      es: "Riads en Marrakech y Essaouira + Vivacs Costeros",
      zh: "马拉喀什与索维拉庭院旅馆 + 大西洋海滨营地",
    },
    summary: {
      en: "Walk Morocco's wild Atlantic coast south of historic Essaouira (ancient Mogador) through the land of the Haha Amazigh tribe and rare argan forests. Enjoy a mild year-round 20–25°C climate as pack camels carry camp gear along deserted beaches, Ihihane villages, wind-sculpted sea cliffs, and a freshwater waterfall bivouac before arriving beneath Essaouira's ramparts.",
      fr: "Parcourez la côte atlantique sauvage au sud d'Essaouira (l'ancienne Mogador), au cœur du pays de la tribu Haha et des forêts d'arganiers. Sous un climat doux toute l'année (20 à 25 °C), marchez avec nos dromadaires de bât de plages désertes en villages des Ihihanes et falaises sculptées par le vent jusqu'aux remparts d'Essaouira.",
      de: "Erwandern Sie Marokkos wilde Atlantikküste südlich des historischen Essaouira (altes Mogador) im Land des Haha-Stammes und der seltenen Arganwälder. Bei ganzjährig milden 20–25 °C begleiten Packkamele Ihre Tour über einsame Strände, Ihihane-Dörfer und windgeformte Klippen bis zu den Stadtmauern von Essaouira.",
      es: "Recorre a pie la costa atlántica salvaje al sur de la histórica Essaouira (antigua Mogador), en tierras de la tribu amazigh Haha y sus bosques de argán. Bajo un clima templado todo el año (20–25 °C), camina junto a dromedarios de carga por playas desiertas, aldeas ihihanes y acantilados esculpidos hasta las murallas de Essaouira.",
      zh: "徒步探索摩洛哥历史名城索维拉（古摩加多尔）以南的原生态大西洋海岸，深入哈哈（Haha）阿马齐格部落领地与珍稀阿甘树林。这里全年气候宜人（20–25°C），骆驼驼队全程运载营地装备，带您穿行无人金色海滩、海滨村落与风蚀海崖，最终抵达索维拉古城墙。",
    },
    highlights: {
      en: [
        "Year-round mild Atlantic climate (20–25°C) — ideal even when inland Morocco is hot or the High Atlas is snowy",
        "Trek across the Tagant argan-tree plateau where coastal winds shape the rare trees toward the ocean",
        "Swim at secluded Tigart-n-Boufous cove and rinse beneath a natural freshwater waterfall beside a dune beach bivouac",
        "Walk dramatic balcony cliff trails and deserted golden beaches escorted by our local guide, cook, and pack camels",
        "Pass Sidi Ahmed Sayh, Sidi Kaouki, and camp near the Cap Sim lighthouse before walking through eucalyptus & mimosa groves into Essaouira",
        "Includes 2 nights in a comfortable Marrakech riad, 1 night in Essaouira medina, and 4 nights in scenic coastal bivouacs",
      ],
      fr: [
        "Climat océanique doux toute l'année (20 à 25 °C) — idéal quand l'intérieur est brûlant ou la montagne enneigée",
        "Traversée du plateau de Tagant et sa forêt d'arganiers penchés par les vents dominants de l'Atlantique",
        "Baignade sur la crique isolée de Tigart-n-Boufous et bivouac splendide avec dunes et cascade d'eau douce",
        "Sentiers en balcon sur des falaises sculptées et plages désertes, accompagnés par notre guide, cuisinier et dromadaires de bât",
        "Étapes par Sidi Ahmed Sayh, Sidi Kaouki et bivouac au pied du phare de Cap Sim avant les forêts d'eucalyptus et mimosas vers Essaouira",
        "Inclut 2 nuits en riad/hôtel confortable à Marrakech, 1 nuit à Essaouira et 4 nuits en bivouacs côtiers",
      ],
      de: [
        "Ganzjährig mildes Atlantikklima (20–25 °C) – perfekt bei Sommerhitze im Inland oder Winterkälte im Gebirge",
        "Wanderung über das Tagant-Plateau durch windgebeugte Arganwälder im Land der Haha-Berber",
        "Baden an der einsamen Bucht von Tigart-n-Boufous und Biwak mit Süßwasserfall und Dünen direkt am Strand",
        "Spektakuläre Klippenpfade und einsame Strände mit lokalem Guide, Expeditionskoch und Packkamelen",
        "Über Sidi Ahmed Sayh, Sidi Kaouki und Biwak am Leuchtturm von Cap Sim durch Eukalyptus- und Mimosenwälder nach Essaouira",
        "Inklusive 2 Nächten in einem komfortablen Riad/Hotel in Marrakesch, 1 Nacht in Essaouira und 4 Küstenbiwaks",
      ],
      es: [
        "Clima atlántico suave todo el año (20–25 °C), ideal cuando hace calor en el interior o frío en el Atlas",
        "Ascenso a la meseta de Tagant entre bosques de argán moldeados por los vientos dominantes del océano",
        "Baño en la playa solitaria de Tigart-n-Boufous y vivac espectacular con dunas y cascada de agua dulce",
        "Caminos en balcón sobre acantilados esculpidos y playas desiertas con guía local, cocinero y dromedarios de carga",
        "Etapas por Sidi Ahmed Sayh, Sidi Kaouki y campamento junto al faro de Cap Sim antes de entrar a Essaouira entre eucaliptos y mimosas",
        "Incluye 2 noches en riad/hotel confortable en Marrakech, 1 noche en Essaouira y 4 noches en vivacs costeros",
      ],
      zh: [
        "大西洋沿岸全年 20–25°C 温和气候，无论盛夏避暑或冬季暖行皆宜",
        "穿越塔甘特（Tagant）高原珍稀阿甘树林，感受海风雕琢的自然奇观",
        "在静谧无人的蒂加尔特海滩（Tigart-n-Boufous）畅游，并在拥有天然淡水瀑布的海滨沙丘营地露营",
        "由当地专业向导、营地厨师及骆驼驼队全程护航，徒步风蚀悬崖栈道与开阔金色海滩",
        "途经西迪艾哈迈德萨伊海滩、西迪卡乌基与西姆角灯塔营地，穿过桉树与含羞草林步入索维拉古城",
        "包含马拉喀什 2 晚舒适庭院/酒店、索维拉 1 晚特色住宿及 4 晚大西洋海滨营地体验",
      ],
    },
    itinerary: {
      en: [
        {
          step: "Day 1",
          title: "Arrival in Marrakech",
          detail:
            "Arrival in Marrakech and welcome transfer to a traditional riad in the heart of the city. Evening at leisure to settle in before the Atlantic coast trek.",
        },
        {
          step: "Day 2",
          title: "Transfer to the Atlantic Coast & Tafdna Fishing Village",
          detail:
            "Private road transfer westward toward Morocco's Atlantic shore and the coastal territory of the Haha Amazigh tribe. Arrive beside the quiet fishing village of Tafdna, where our first coastal camp is pitched.",
        },
        {
          step: "Day 3",
          title: "Tagant Argan Plateau, Tigart-n-Boufous & Sidi Ahmed Sayh",
          detail:
            "Our coastal trek begins with our pack camels. Just past Tafdna we climb onto the Tagant plateau through a forest of rare argan trees leaning with the prevailing ocean wind. Descend rapidly to the tiny secluded beach of Tigart-n-Boufous for a quiet swim all to ourselves, then follow a cliffside corniche trail to the broad beach of Sidi Ahmed Sayh, where the local saint's shrine watches over our bivouac.",
        },
        {
          step: "Day 4",
          title: "Balcony Cliff Trails & Freshwater Waterfall Bivouac",
          detail:
            "Leave the beach behind and walk an exhilarating balcony trail high above Atlantic cliffs dramatically sculpted by wind and ocean currents. Reach one of the most memorable bivouacs of the journey — pitched right beside the sand with small dunes nearby and a natural freshwater waterfall to rinse off after an ocean swim.",
        },
        {
          step: "Day 5",
          title: "Beach-to-Beach Trek via Sidi Kaouki to Cap Sim Lighthouse",
          detail:
            "Continue trekking north from one sweeping deserted beach to the next — where cows and goats sometimes rest along the shore. Pass Sidi Kaouki, a lively water-sports spot watched over by another beloved saint of the Haha region, before approaching Cap Sim to pitch camp near the lighthouse.",
        },
        {
          step: "Day 6",
          title: "Eucalyptus & Mimosa Forests into Historic Essaouira",
          detail:
            "A fresher ocean breeze greets us as we approach Essaouira (ancient Mogador). Walk through fragrant eucalyptus and mimosa forests, cross the wide sweeping beach, and enter Essaouira in the early afternoon. Check into a comfortable hotel or family riad and explore the historic ramparts, fishing port, and UNESCO medina.",
        },
        {
          step: "Day 7",
          title: "Return to Marrakech & Free Afternoon",
          detail:
            "Enjoy a relaxed morning by the sea before our private return transfer back to Marrakech around midday. Free afternoon to explore the historic Red City's souks, gardens, and squares; overnight in a comfortable riad or hotel.",
        },
        {
          step: "Day 8",
          title: "Departure from Marrakech",
          detail:
            "End of your Atlantic coast and ramparts journey with onward departure transfer from Marrakech.",
        },
      ],
      fr: [
        {
          step: "Jour 1",
          title: "Arrivée à Marrakech",
          detail:
            "Arrivée à Marrakech et installation dans un riad confortable de la ville. Soirée libre pour prendre vos marques avant la randonnée côtière.",
        },
        {
          step: "Jour 2",
          title: "Transfert vers la Côte Atlantique & Village de Tafdna",
          detail:
            "Transfert en véhicule vers la côte atlantique et le pays de la tribu Haha. Installation de notre premier campement côtier tout près du village de pêcheurs de Tafdna.",
        },
        {
          step: "Jour 3",
          title: "Plateau de Tagant, Tigart-n-Boufous & Sidi Ahmed Sayh",
          detail:
            "Début de la marche avec nos dromadaires de bât. Juste après le village, nous montons sur le plateau de Tagant (forêt d'arganiers) où les arbres se penchent pour montrer la direction du vent dominant. Descente rapide vers la petite plage isolée de Tigart-n-Boufous pour une baignade en toute tranquillité, puis sentier en corniche jusqu'à la grande plage de Sidi Ahmed Sayh, où ce saint de la région veille sur notre bivouac.",
        },
        {
          step: "Jour 4",
          title: "Sentier en Balcon & Bivouac à la Cascade d'Eau Douce",
          detail:
            "Nous quittons la plage pour un superbe chemin en balcon surplombant des falaises sculptées par les vents et les courants marins. Arrivée sur un site de bivouac splendide : la plage toute proche, de petites dunes à proximité et une cascade d'eau douce naturelle pour la douche après la baignade.",
        },
        {
          step: "Jour 5",
          title: "De Plage en Plage par Sidi Kaouki jusqu'au Cap Sim",
          detail:
            "De plage déserte en plage déserte — où se reposent parfois vaches et chèvres — la marche se poursuit vers le nord. Passage par Sidi Kaouki, station de sports nautiques protégée par un autre saint de la région de Haha, avant de s'approcher du Cap Sim pour installer le bivouac au pied du phare.",
        },
        {
          step: "Jour 6",
          title: "Forêts d'Eucalyptus & Mimosas jusqu'à Essaouira",
          detail:
            "Le vent devient plus frais à l'approche d'Essaouira (l'ancienne Mogador). Après avoir traversé les forêts d'eucalyptus et de mimosas puis la grande plage, arrivée à Essaouira en début d'après-midi. Nuit en hôtel ou maison familiale confortable et visite libre des remparts et de la médina.",
        },
        {
          step: "Jour 7",
          title: "Retour à Marrakech & Après-Midi Libre",
          detail:
            "Transfert retour vers Marrakech en milieu de journée. Après-midi libre pour découvrir les souks, monuments et ruelles de cette ville historique ; nuit en riad ou hôtel confortable.",
        },
        {
          step: "Jour 8",
          title: "Fin du Voyage & Retour",
          detail:
            "Fin de votre randonnée entre rivages atlantiques et remparts d'Essaouira, et transfert pour votre vol retour.",
        },
      ],
      de: [
        {
          step: "Tag 1",
          title: "Ankunft in Marrakesch",
          detail:
            "Ankunft in Marrakesch und Übernachtung in einem komfortablen Riad mitten in der Stadt.",
        },
        {
          step: "Tag 2",
          title: "Transfer an die Atlantikküste & Fischerdorf Tafdna",
          detail:
            "Fahrt an die marokkanische Atlantikküste ins Gebiet des Haha-Stammes. Unser erstes Küstencamp wird neben dem beschaulichen Fischerdorf Tafdna errichtet.",
        },
        {
          step: "Tag 3",
          title: "Tagant-Arganplateau, Tigart-n-Boufous & Sidi Ahmed Sayh",
          detail:
            "Start der Küstenwanderung begleitet von Packkamelen. Hinter Tafdna steigen wir zum Tagant-Plateau durch einen Arganwald auf, dessen Bäume sich im vorherrschenden Meereswind neigen. Rascher Abstieg zur einsamen Bucht Tigart-n-Boufous für ein ungestörtes Bad, danach auf einem Klippenpfad zum weiten Strand von Sidi Ahmed Sayh für das Biwak.",
        },
        {
          step: "Tag 4",
          title: "Panoramapfad über Klippen & Biwak am Süßwasserfall",
          detail:
            "Wir verlassen den Strand für einen beeindruckenden Höhenpfad über wind- und wellengeformten Atlantikklippen. Traumhafter Biwakplatz direkt neben Strand und kleinen Dünen – mit einem natürlichen Süßwasserfall als Dusche nach dem Schwimmen.",
        },
        {
          step: "Tag 5",
          title: "Von Strand zu Strand über Sidi Kaouki nach Cap Sim",
          detail:
            "Weiter nordwärts von Strand zu Strand vorbei an Sidi Kaouki, einem beliebten Wassersportort und Heiligtum der Haha-Region. Zum Übernachten nähern wir uns Cap Sim und schlagen das Biwak am Fuß des Leuchtturms auf.",
        },
        {
          step: "Tag 6",
          title: "Eukalyptus- & Mimosenwälder bis nach Essaouira",
          detail:
            "Frischere Meeresbrise auf dem Weg nach Essaouira (altes Mogador). Durch duftende Eukalyptus- und Mimosenwälder und über den weiten Strand erreichen wir Essaouira am frühen Nachmittag. Übernachtung im komfortablen Hotel oder Familien-Riad und Stadtbesichtigung.",
        },
        {
          step: "Tag 7",
          title: "Rückkehr nach Marrakesch & Freier Nachmittag",
          detail:
            "Rücktransfer nach Marrakesch gegen Mittag. Freier Nachmittag zur Erkundung der historischen Königsstadt und Übernachtung im komfortablen Riad oder Hotel.",
        },
        {
          step: "Tag 8",
          title: "Ende der Reise & Abreise",
          detail:
            "Abschied von Marokko und Abreisetransfer ab Marrakesch.",
        },
      ],
      es: [
        {
          step: "Día 1",
          title: "Llegada a Marrakech",
          detail:
            "Llegada a Marrakech y noche en un riad tradicional en la ciudad antes de iniciar la ruta atlántica.",
        },
        {
          step: "Día 2",
          title: "Traslado a la Costa Atlántica y Aldea de Tafdna",
          detail:
            "Traslado por carretera hacia la costa atlántica y las tierras de la tribu Haha. Primer campamento costero junto al pueblo pesquero de Tafdna.",
        },
        {
          step: "Día 3",
          title: "Meseta de Tagant, Tigart-n-Boufous y Sidi Ahmed Sayh",
          detail:
            "Comienza la caminata con dromedarios de carga. Ascendemos a la meseta de Tagant entre bosques de argán inclinados por el viento dominante del océano. Descenso rápido a la pequeña playa desierta de Tigart-n-Boufous para un baño tranquilo, y luego sendero en cornisa hasta la gran playa de Sidi Ahmed Sayh, donde acampamos.",
        },
        {
          step: "Día 4",
          title: "Camino en Balcón y Vivac junto a la Cascada de Agua Dulce",
          detail:
            "Dejamos la playa por un espectacular sendero en balcón sobre acantilados esculpidos por el viento y las corrientes marinas. Llegada a un vivac inolvidable junto a la playa y pequeñas dunas, con una cascada de agua dulce natural para ducharse tras el baño.",
        },
        {
          step: "Día 5",
          title: "De Playa en Playa por Sidi Kaouki hasta el Faro de Cap Sim",
          detail:
            "Avanzamos hacia el norte de playa en playa hasta Sidi Kaouki, estación de deportes náuticos custodiada por otro santo venerado de la región Haha. Aproximación a Cap Sim para instalar el vivac al pie del faro.",
        },
        {
          step: "Día 6",
          title: "Bosques de Eucaliptos y Mimosas hacia Essaouira",
          detail:
            "La brisa marina refresca al acercarnos a Essaouira. Tras cruzar bosques de eucaliptos y mimosas y la gran playa, llegamos a Essaouira a primera hora de la tarde. Noche en hotel o casa familiar confortable y visita a las murallas y la medina.",
        },
        {
          step: "Día 7",
          title: "Regreso a Marrakech y Tarde Libre",
          detail:
            "Traslado de regreso a Marrakech hacia el mediodía. Tarde libre para disfrutar de esta ciudad histórica; noche en riad u hotel confortable.",
        },
        {
          step: "Día 8",
          title: "Fin del Viaje y Regreso",
          detail:
            "Fin del recorrido por las costas y murallas de Essaouira y traslado de salida en Marrakech.",
        },
      ],
      zh: [
        {
          step: "第 1 天",
          title: "抵达马拉喀什",
          detail:
            "抵达马拉喀什，入住市区舒适传统庭院旅馆（Riad），休整适应，为大西洋海岸徒步做好准备。",
        },
        {
          step: "第 2 天",
          title: "前往大西洋海岸与塔夫德纳（Tafdna）渔村",
          detail:
            "乘车向西前往大西洋沿岸及哈哈（Haha）阿马齐格部落区域，在宁静的塔夫德纳渔村旁搭建首晚海滨营地。",
        },
        {
          step: "第 3 天",
          title: "塔甘特阿甘树高原、蒂加尔特海滩与西迪艾哈迈德萨伊",
          detail:
            "与骆驼驼队正式启程徒步。离开渔村后登上塔甘特高原，穿过被大西洋海风吹拂而倾斜生长的珍稀阿甘树林；随后下至静谧无人的蒂加尔特（Tigart-n-Boufous）小海湾独享海泳，再沿悬崖栈道抵达开阔的西迪艾哈迈德萨伊海滩（Sidi Ahmed Sayh）安营扎寨。",
        },
        {
          step: "第 4 天",
          title: "风蚀海崖观景栈道与天然淡水瀑布营地",
          detail:
            "离开沙滩，沿凌空观景步道行进在风浪雕琢的壮观海崖之上。傍晚抵达全程最迷人的海滨营地：紧邻沙滩与小型沙丘，更有天然淡水瀑布可供海泳后冲淋休憩。",
        },
        {
          step: "第 5 天",
          title: "海滩连穿：经西迪卡乌基至西姆角（Cap Sim）灯塔",
          detail:
            "继续一路向北串连一片片无人金色沙滩（偶见牛羊悠闲卧于海畔），途经水上运动胜地西迪卡乌基（Sidi Kaouki），傍晚抵达西姆角，在灯塔脚下扎营过夜。",
        },
        {
          step: "第 6 天",
          title: "穿越桉树与含羞草林抵达索维拉古城",
          detail:
            "海风渐趋凉爽清爽，穿过芬芳的桉树林与含羞草林，踏过绵长的海滨沙滩，于午后初抵历史名城索维拉（古摩加多尔）。入住舒适酒店或家族庭院，漫游海防城墙、渔港与麦地那老城。",
        },
        {
          step: "第 7 天",
          title: "返回马拉喀什与自由探索",
          detail:
            "上午乘车返回马拉喀什，午间抵达。下午自由探索这座历史悠久的红城集市与古迹，夜宿舒适庭院或酒店。",
        },
        {
          step: "第 8 天",
          title: "行程圆满结束与返程",
          detail:
            "索维拉大西洋海岸与古城墙徒步之旅圆满结束，安排马拉喀什送机返程。",
        },
      ],
    },
    included: {
      en: [
        "Certified local English/French-speaking mountain & coastal guide",
        "Dedicated expedition cook preparing fresh meals along the trail",
        "Round-trip private vehicle transfers between Marrakech and the Essaouira Atlantic coast",
        "Pack camels and camel drivers transporting luggage & camp gear along the coast",
        "Full-board meals during the coastal trek (breakfasts, lunches, and dinners)",
        "4 nights in scenic coastal bivouac camps (tents & camp mattresses provided)",
        "Comfortable hotel or riad stays: 2 nights in Marrakech & 1 night in Essaouira",
      ],
      fr: [
        "Services d'un guide local diplômé accompagnant tout le séjour",
        "Un cuisinier dédié préparant des repas frais durant toute la randonnée",
        "Transport en véhicule aller et retour entre Marrakech et la côte d'Essaouira",
        "Dromadaires de bât et chameliers pour le portage des bagages et du camp sur la côte",
        "Pension complète pendant toute la randonnée côtière",
        "4 nuits en bivouacs côtiers (tentes et matelas fournis)",
        "Hébergement en hôtel ou riad confortable : 2 nuits à Marrakech et 1 nuit à Essaouira",
      ],
      de: [
        "Zertifizierter lokaler Wanderführer für die gesamte Tour",
        "Eigener Expeditionskoch für frische Verpflegung unterwegs",
        "Hin- und Rücktransfer im Fahrzeug zwischen Marrakesch und der Küste von Essaouira",
        "Packkamele und Kamelführer für Gepäck- und Camp-Transport entlang der Küste",
        "Vollpension während der gesamten Küstenwanderung",
        "4 Nächte in traumhaften Küstenbiwaks (Zelte & Schlafmatten inklusive)",
        "Komfortable Hotel- oder Riad-Unterkunft: 2 Nächte in Marrakesch & 1 Nacht in Essaouira",
      ],
      es: [
        "Servicios de guía local certificado durante todo el recorrido",
        "Cocinero de expedición preparando comidas frescas cada día de trekking",
        "Traslados en vehículo ida y vuelta entre Marrakech y la costa de Essaouira",
        "Dromedarios de carga y camelleros para el transporte de equipaje y campamento",
        "Pensión completa durante toda la travesía costera",
        "4 noches en vivacs costeros (tiendas y colchonetas incluidas)",
        "Alojamiento en hotel o riad confortable: 2 noches en Marrakech y 1 noche en Essaouira",
      ],
      zh: [
        "全程资深当地专业向导陪同讲解",
        "专属随队营地厨师每日烹制新鲜餐食",
        "马拉喀什往返索维拉大西洋海岸专车接送",
        "海岸徒步全程骆驼驼队及牵驼人负责行李与营地装备运输",
        "海岸徒步期间全程三餐（全膳食）",
        "4 晚大西洋海滨精选营地露营（含帐篷与防潮睡垫）",
        "舒适酒店或传统庭院住宿：马拉喀什 2 晚 + 索维拉 1 晚",
      ],
    },
    excluded: {
      en: [
        "Meals in the cities of Marrakech and Essaouira",
        "Bottled drinks and personal beverages",
        "Tips for the local guide, cook, and camel team",
        "International flights and personal travel/medical insurance",
      ],
      fr: [
        "Repas en ville à Marrakech et à Essaouira",
        "Boissons et dépenses personnelles",
        "Pourboires pour l'équipe locale (guide, cuisinier, chameliers)",
        "Vols internationaux et assurance voyage / rapatriement",
      ],
      de: [
        "Mahlzeiten in den Städten Marrakesch und Essaouira",
        "Getränke und persönliche Ausgaben",
        "Trinkgelder für das lokale Team (Guide, Koch, Kamelführer)",
        "Internationale Flüge sowie persönliche Reise- und Krankenversicherung",
      ],
      es: [
        "Comidas en las ciudades de Marrakech y Essaouira",
        "Bebidas y gastos personales",
        "Propinas para el equipo local (guía, cocinero y camelleros)",
        "Vuelos internacionales y seguro personal de viaje / médico",
      ],
      zh: [
        "马拉喀什与索维拉市区内的个人餐食",
        "瓶装饮料及个人消费",
        "当地向导、厨师及驼队小费",
        "国际往返机票及个人旅行/医疗保险",
      ],
    },
    gearChecklist: {
      en: [
        "Broken-in lightweight hiking boots or sturdy trail shoes + sandals for beach walks",
        "Daypack (20–30L) for water, camera, swimwear, and daily layers",
        "Windproof shell or light fleece for the refreshing Atlantic breeze",
        "Swimwear & quick-dry towel for secluded coves and the freshwater waterfall",
        "Wide-brimmed sun hat, UV sunglasses, and high-SPF sunscreen",
        "3-season sleeping bag for comfortable coastal bivouac nights",
        "Headlamp with spare batteries & reusable water bottle (2L)",
      ],
      fr: [
        "Chaussures de randonnée légères + sandales pour la plage et le bivouac",
        "Sac à dos de jour (20–30 L) pour eau, maillot et coupe-vent",
        "Coupe-vent léger et polaire pour la brise atlantique et les soirées",
        "Maillot de bain et serviette microfibre pour les criques et la cascade d'eau douce",
        "Chapeau de soleil, lunettes UV et crème solaire haute protection",
        "Sac de couchage 3 saisons pour les nuits en bivouac côtier",
        "Lampe frontale avec piles de rechange et gourde réutilisable (2 L)",
      ],
      de: [
        "Eingelaufene leichte Wanderschuhe + Sandalen für Strand und Camp",
        "Tagesrucksack (20–30 L) für Wasser, Badesachen und Windjacke",
        "Winddichte Jacke oder leichtes Fleece für die frische Atlantikbrise",
        "Badebekleidung & schnell trocknendes Handtuch für Buchten und Süßwasserfall",
        "Sonnenhut, UV-Sonnenbrille und Sonnencreme mit hohem Lichtschutzfaktor",
        "3-Jahreszeiten-Schlafsack für angenehme Küstenbiwak-Nächte",
        "Stirnlampe mit Ersatzbatterien & wiederverwendbare Trinkflasche (2 L)",
      ],
      es: [
        "Botas ligeras de senderismo o zapatillas de trail + sandalias para la playa",
        "Mochila de día (20–30 L) para agua, bañador y cortavientos",
        "Chaqueta cortavientos o forro ligero para la brisa atlántica",
        "Bañador y toalla de secado rápido para las calas y la cascada de agua dulce",
        "Sombrero de sol, gafas UV y protector solar de alta protección",
        "Saco de dormir 3 estaciones para las noches de vivac en la costa",
        "Linterna frontal con pilas de repuesto y cantimplora reutilizable (2 L)",
      ],
      zh: [
        "轻便防滑徒步鞋 + 沙滩及营地凉鞋",
        "20–30 升日用背包（装饮水、泳衣与防风外套）",
        "轻薄防风外套或抓绒衫（应对大西洋海风与早晚温差）",
        "泳衣与速干毛巾（用于静谧海湾游泳及淡水瀑布冲淋）",
        "宽檐遮阳帽、防紫外线墨镜与高倍防晒霜",
        "三季睡袋（适应海滨营地夜间气温）",
        "头灯（含备用电池）与 2 升环保水壶",
      ],
    },
    goodToKnow: {
      en: [
        "Base rate starts at €590 per person (based on 2 travelers, excluding city meals in Marrakech/Essaouira, drinks, and tips) and scales down transparently for small groups of 4–8+.",
        "Thanks to Essaouira's stable 20–25°C oceanic climate, this coastal trek runs smoothly year-round — an ideal escape in winter, spring, summer, or autumn.",
        "Pack camels carry all heavy luggage and camp equipment so you hike light with just your daypack.",
      ],
      fr: [
        "Le tarif de base démarre à 590 € par personne (base 2 voyageurs, hors repas en ville à Marrakech/Essaouira, boissons et pourboires) et décroît selon la taille de votre groupe.",
        "Grâce au climat océanique presque invariable d'Essaouira (20 à 25 °C), cette randonnée est agréable toute l'année, été comme hiver.",
        "Les dromadaires transportent les bagages et le matériel de bivouac : vous marchez léger avec un simple sac à la journée.",
      ],
      de: [
        "Der Richtpreis beginnt bei 590 € pro Person (bei 2 Reisenden, ohne Stadtmahlzeiten in Marrakesch/Essaouira, Getränke und Trinkgelder) und sinkt transparent bei größeren Gruppen.",
        "Dank des stabilen Küstenklimas von Essaouira (20–25 °C) ist dieses Trekking das ganze Jahr über ideal durchführbar.",
        "Packkamele tragen das Hauptgepäck und die Camp-Ausrüstung, sodass Sie tagsüber entspannt mit leichtem Tagesrucksack wandern.",
      ],
      es: [
        "La tarifa base parte desde 590 € por persona (base 2 viajeros, sin comidas en ciudad en Marrakech/Essaouira, bebidas ni propinas) y baja de forma transparente para grupos pequeños.",
        "Gracias al clima oceánico estable de Essaouira (20–25 °C), esta travesía costera es perfecta en cualquier estación del año.",
        "Los dromedarios cargan con el equipaje principal y el campamento para que camines ligero con solo tu mochila de día.",
      ],
      zh: [
        "基准价为每人 590 欧元起（按 2 人同行核算，不含马拉喀什与索维拉市区餐食、饮品及小费），多人小团可享透明阶梯优惠。",
        "得益于索维拉全年 20–25°C 的宜人海洋气候，本路线四季皆宜，冬季暖和、盛夏清爽。",
        "徒步全程由骆驼运载大件行李与营地装备，您只需轻装背负日用小包即可轻松前行。",
      ],
    },
  },
];

export function getExperiencePillars(locale: Locale): ExperiencePillar[] {
  // Amazigh Culture is woven into every trek and hidden as a standalone pillar until dedicated cultural programs are launched
  return rawPillars
    .filter((p) => p.slug !== "amazigh-culture")
    .map((p) => ({
      slug: p.slug,
      image: p.image,
      title: p.title[locale],
      shortTitle: p.shortTitle[locale],
      subtitle: p.subtitle[locale],
      description: p.description[locale],
      seoDescription: p.seoDescription[locale],
      highlights: p.highlights[locale],
      startingDuration: p.startingDuration[locale],
    }));
}

export function getExperiencePillarBySlug(
  slug: ExperienceCategorySlug,
  locale: Locale
): ExperiencePillar {
  const matched = rawPillars.find((p) => p.slug === slug) || rawPillars[0];
  return {
    slug: matched.slug,
    image: matched.image,
    title: matched.title[locale],
    shortTitle: matched.shortTitle[locale],
    subtitle: matched.subtitle[locale],
    description: matched.description[locale],
    seoDescription: matched.seoDescription[locale],
    highlights: matched.highlights[locale],
    startingDuration: matched.startingDuration[locale],
  };
}

export function getLocalizedExcursions(locale: Locale): ExcursionItem[] {
  const pillars = getExperiencePillars(locale);
  const labelMap = new Map(pillars.map((p) => [p.slug, p.title]));

  return rawExcursions.map((item) => {
    const readiness = EXCURSION_READINESS_BY_SLUG[item.slug];
    return {
      id: item.id,
      slug: item.slug,
      category: item.category,
      categoryLabel: labelMap.get(item.category) || item.category,
      priceEur: item.priceEur,
      image: item.image,
      ...(item.galleryImages ? { galleryImages: item.galleryImages } : {}),
      featured: item.featured,
      title: item.title[locale],
      duration: item.duration[locale],
      location: item.location[locale],
      groupType: item.groupType[locale],
      difficulty: item.difficulty[locale],
      difficultyLevel:
        readiness?.difficultyLevel ||
        normalizeDifficultyLevel(item.difficulty.en),
      overnightStyle: item.overnightStyle?.[locale],
      maxAltitudeMeters: readiness?.maxAltitudeMeters,
      bestSeasons:
        readiness?.bestSeasons || normalizeSeasons(undefined, item.category),
      gearChecklist:
        item.gearChecklist?.[locale] ||
        getDefaultGearChecklist(item.category, locale),
      summary: item.summary[locale],
      seoDescription: item.summary[locale],
      highlights: item.highlights[locale],
      itinerary: item.itinerary[locale],
      included: item.included[locale],
      excluded: item.excluded[locale],
      goodToKnow: item.goodToKnow?.[locale],
    };
  });
}

export function getAllExcursionSlugs(): string[] {
  return rawExcursions.map((e) => e.slug);
}

/**
 * Returns full multilingual Firestore seed documents for the starter catalog
 * so they can be managed directly in /admin without losing 5-language support.
 */
export function getSeedExcursionDocs() {
  const pillarsEn = getExperiencePillars("en");
  const labelMap = new Map(pillarsEn.map((p) => [p.slug, p.title]));

  return rawExcursions.map((item, idx) => {
    const readiness = EXCURSION_READINESS_BY_SLUG[item.slug];
    return {
      slug: item.slug,
      title: item.title,
      category: item.category,
      categoryLabel: labelMap.get(item.category) || item.category,
      duration: item.duration,
      location: item.location,
      groupType: item.groupType,
      difficulty: item.difficulty,
      difficultyLevel:
        readiness?.difficultyLevel ||
        normalizeDifficultyLevel(item.difficulty.en),
      ...(item.overnightStyle ? { overnightStyle: item.overnightStyle } : {}),
      maxAltitudeMeters: readiness?.maxAltitudeMeters ?? null,
      bestSeasons:
        readiness?.bestSeasons || normalizeSeasons(undefined, item.category),
      gearChecklist:
        item.gearChecklist || getDefaultGearChecklist(item.category, "en"),
      priceEur: item.priceEur,
      image: item.image,
      ...(item.galleryImages ? { galleryImages: item.galleryImages } : {}),
      summary: item.summary,
      highlights: item.highlights,
      itinerary: item.itinerary,
      included: item.included,
      excluded: item.excluded,
      ...(item.goodToKnow ? { goodToKnow: item.goodToKnow } : {}),
      active: true,
      featured: Boolean(item.featured),
      order: idx + 1,
    };
  });
}
