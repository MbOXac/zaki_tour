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
  maxAltitudeMeters?: number;
  bestSeasons: SeasonKey[];
  gearChecklist?: string[];
  priceEur: number;
  image: string;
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
  featured?: boolean;
  title: LocalizedText;
  duration: LocalizedText;
  location: LocalizedText;
  groupType: LocalizedText;
  difficulty: LocalizedText;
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
    image: "/images/atlas-hiking.jpg",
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
    image: "/images/desert-adventures.jpg",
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
    image: "/images/amazigh-culture.jpg",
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
    image: "/images/multiday-tours.jpg",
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
    priceEur: 145,
    image: "/images/excursions/ait-bougmez-happy-valley-trek.jpg",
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
    priceEur: 65,
    image: "/images/excursions/imlil-high-atlas-valleys-trek.jpg",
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
    priceEur: 75,
    image: "/images/excursions/agafay-stone-desert-sunset-dinner.jpg",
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
    priceEur: 340,
    image: "/images/excursions/merzouga-erg-chebbi-luxury-camp.jpg",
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
    priceEur: 70,
    image: "/images/excursions/amazigh-village-immersion-cooking.jpg",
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
    priceEur: 490,
    image: "/images/excursions/marrakech-kasbahs-dades-sahara-4-days.jpg",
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
    priceEur: 1150,
    image: "/images/excursions/grand-morocco-private-expedition-8-days.jpg",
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
    priceEur: 1050,
    image: "/images/excursions/marrakech-high-atlas-8-day-mountain-biking.jpg",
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
];

export function getExperiencePillars(locale: Locale): ExperiencePillar[] {
  return rawPillars.map((p) => ({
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
  const pillars = getExperiencePillars(locale);
  return pillars.find((p) => p.slug === slug) || pillars[0];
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
      featured: item.featured,
      title: item.title[locale],
      duration: item.duration[locale],
      location: item.location[locale],
      groupType: item.groupType[locale],
      difficulty: item.difficulty[locale],
      difficultyLevel:
        readiness?.difficultyLevel ||
        normalizeDifficultyLevel(item.difficulty.en),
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
      maxAltitudeMeters: readiness?.maxAltitudeMeters ?? null,
      bestSeasons:
        readiness?.bestSeasons || normalizeSeasons(undefined, item.category),
      gearChecklist:
        item.gearChecklist || getDefaultGearChecklist(item.category, "en"),
      priceEur: item.priceEur,
      image: item.image,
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
