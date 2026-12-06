import type { Locale } from "@/lib/i18n/config";
import type { LocalizedText } from "@/data/excursions";

export interface BlogSection {
  heading: string;
  body: string;
}

export interface BlogPost {
  slug: string;
  image: string;
  readingMinutes: number;
  publishedAt: string;
  relatedExcursionSlug: string;
  categoryLabel: string;
  title: string;
  excerpt: string;
  sections: BlogSection[];
}

interface RawBlogPost {
  slug: string;
  image: string;
  readingMinutes: number;
  publishedAt: string;
  relatedExcursionSlug: string;
  categoryLabel: LocalizedText;
  title: LocalizedText;
  excerpt: LocalizedText;
  sections: Record<Locale, BlogSection[]>;
}

const RAW_BLOG_POSTS: RawBlogPost[] = [
  {
    slug: "mgoun-vs-toubkal-high-atlas-guide",
    image: "/images/excursions/mgoun-7-day-trek.jpg",
    readingMinutes: 5,
    publishedAt: "2026-05-10",
    relatedExcursionSlug: "mgoun-7-day-trek",
    categoryLabel: {
      en: "High Atlas Trekking",
      fr: "Trek Haut Atlas",
      de: "Hochatlas-Trekking",
      es: "Trekking Alto Atlas",
      zh: "高阿特拉斯徒步",
    },
    title: {
      en: "Mount M'Goun (4,071 m) vs. Toubkal: Why Trekkers Love the Central High Atlas",
      fr: "M'Goun (4 071 m) ou Toubkal : Pourquoi Choisir le Haut Atlas Central",
      de: "M'Goun (4.071 m) vs. Toubkal: Warum Wanderer den Zentralen Hohen Atlas Lieben",
      es: "Monte M'Goun (4.071 m) vs. Toubkal: Por Qué Elegir el Alto Atlas Central",
      zh: "姆贡峰（4,071米）对比图卜卡勒峰：为何资深徒步者偏爱中部高阿特拉斯",
    },
    excerpt: {
      en: "Comparing crowd levels, scenery, Tarkedit Plateau camping, and the unforgettable river-walking finish through the M'Goun Gorges into the Valley of Roses.",
      fr: "Comparatif entre fréquentation, paysages, bivouac sur le plateau de Tarkedit et traversée aquatique des gorges du M'Goun jusqu'à la Vallée des Roses.",
      de: "Vergleich von Besucherzahlen, Landschaften, Biwak am Tarkedit-Plateau und dem Finale durch die M'Goun-Schlucht ins Rosental.",
      es: "Comparamos afluencia, paisajes, vivac en la meseta de Tarkedit y la inolvidable salida por las gargantas del M'Goun hacia el Valle de las Rosas.",
      zh: "从游客密度、自然风貌、塔尔凯迪特高原营地到涉水穿越姆贡大峡谷步入玫瑰谷，全面对比摩洛哥两大四千米高峰。",
    },
    sections: {
      en: [
        {
          heading: "Wilder Trails & Genuine Solitude",
          body: "While Mount Toubkal near Imlil sees hundreds of hikers every week, Mount M'Goun (4,071 m) remains wonderfully wild. Starting from our home valley of Aït Bougmez, you cross broad nomadic pastures, sleep under crisp stars on the Tarkedit Plateau (2,900 m), and share the ridge with only a handful of trekkers.",
        },
        {
          heading: "A Complete Coast-to-Valley Traverse",
          body: "Unlike an out-and-back summit climb, the 7-day M'Goun traverse journeys from green walnut orchards over a 4,071 m summit ridge, down into the crystal-clear Oulilimt and M'Goun valleys, through the limestone M'Goun Gorges, and finishes in fragrant Kelaa M'Gouna (Valley of Roses).",
        },
        {
          heading: "Best Window & Preparation",
          body: "From June through October, Tarkedit Pass (3,400 m) and the M'Goun ridge are clear of deep winter snow, and the gorge river levels are refreshing and safe to wade. Good mountain stamina and broken-in boots plus water sandals for Day 5 are the keys to an unforgettable week.",
        },
      ],
      fr: [
        {
          heading: "Des Sentiers Sauvages Loin des Foules",
          body: "Alors que le Toubkal près d'Imlil accueille des centaines de randonneurs chaque semaine, le massif du M'Goun (4 071 m) reste authentique et préservé. Au départ d'Aït Bougmez, vous traversez des alpages nomades et dormez sous les étoiles du plateau de Tarkedit (2 900 m).",
        },
        {
          heading: "Une Grande Traversée Complète",
          body: "Plutôt qu'un simple aller-retour, la traversée du M'Goun en 7 jours relie les vergers d'Aït Bougmez à la Vallée des Roses (Kelaa M'Gouna) en passant par le sommet à 4 071 m, Imi N'Irkt et la célèbre marche aquatique des gorges du M'Goun.",
        },
        {
          heading: "Meilleure Période & Préparation",
          body: "De juin à octobre, le col de Tarkedit (3 400 m) est déneigé et le niveau d'eau des gorges reste idéal. Une bonne endurance sur des étapes de 5 à 7 h et des sandales d'eau pour le Jour 5 suffisent pour profiter pleinement.",
        },
      ],
      de: [
        {
          heading: "Einsame Pfade statt Gipfelstau",
          body: "Während der Toubkal nahe Imlil stark frequentiert ist, bietet der Mount M'Goun (4.071 m) echte Ruhe und Ursprünglichkeit. Ab dem Aït Bougmez-Tal wandern Sie über weite Nomadenweiden und biwakieren auf dem Tarkedit-Plateau (2.900 m).",
        },
        {
          heading: "Eine Abwechslungsreiche Überschreitung",
          body: "Die 7-tägige M'Goun-Traverse führt von grünen Walnussgärten über den 4.071 m hohen Gipfelgrat hinab durch das M'Goun-Tal und die spektakuläre M'Goun-Schlucht bis ins Rosental bei Kelaa M'Gouna.",
        },
        {
          heading: "Beste Reisezeit & Tipps",
          body: "Von Juni bis Oktober sind der Tarkedit-Pass (3.400 m) und der Gipfelgrat schneefrei, und die Flussquerungen in der Schlucht sind angenehm erfrischend. Gute Kondition und robuste Wassersandalen sind entscheidend.",
        },
      ],
      es: [
        {
          heading: "Senderos Salvajes y Auténtica Calma",
          body: "Mientras el Toubkal concentra a la mayoría de senderistas, el Monte M'Goun (4.071 m) conserva un espíritu salvaje. Saliendo desde Aït Bougmez cruzarás pastos nómadas y acamparás en la meseta de Tarkedit (2.900 m).",
        },
        {
          heading: "Una Travesía Completa de Norte a Sur",
          body: "En lugar de subir y bajar por el mismo camino, la travesía de 7 días une los huertos de Aït Bougmez con la cima del M'Goun, Imi N'Irkt, las gargantas fluviales del M'Goun y el Valle de las Rosas en Kelaa M'Gouna.",
        },
        {
          heading: "Mejor Temporada y Preparación",
          body: "Entre junio y octubre los puertos superan el deshielo y el caudal de las gargantas resulta perfecto para caminar por el agua. Con buena forma física y calzado acuático para el Día 5 disfrutarás cada jornada.",
        },
      ],
      zh: [
        {
          heading: "远离人群的纯粹高山荒野",
          body: "相比伊姆利勒附近游人如织的图卜卡勒峰，海拔 4,071 米的姆贡峰保留着难得的静谧与野性。从我们的家乡艾特布格梅兹出发，一路穿越游牧牧场，在海拔 2,900 米的塔尔凯迪特高原仰望漫天繁星。",
        },
        {
          heading: "风景极致多变的南北大穿越",
          body: "不同于原路往返，7 天姆贡峰大穿越从翠绿核桃果园登顶 4,071 米主峰，顺清澈河谷途经伊米恩伊尔克特，涉水穿越高耸石灰岩姆贡大峡谷，最终步入芬芳的玫瑰谷凯拉姆古纳。",
        },
        {
          heading: "最佳季节与行前建议",
          body: "每年 6 月至 10 月积雪消融、峡谷水位清凉安全。建议具备 5–7 小时山地徒步体能，并务必携带一双防滑溯溪鞋应对第 5 天的峡谷涉水路段。",
        },
      ],
    },
  },
  {
    slug: "packing-for-mgoun-gorges-and-ait-bougmez",
    image: "/images/excursions/ait-bougmez-valley-discovery.jpg",
    readingMinutes: 4,
    publishedAt: "2026-06-02",
    relatedExcursionSlug: "ait-bougmez-valley-discovery",
    categoryLabel: {
      en: "Packing & Valley Life",
      fr: "Équipement & Vallée",
      de: "Packtipps & Tal",
      es: "Equipo y Valle",
      zh: "装备与山谷指南",
    },
    title: {
      en: "What to Pack for Aït Bougmez Valley & High Atlas Village Walks",
      fr: "Que Mettre dans Son Sac pour Aït Bougmez et le Haut Atlas",
      de: "Packliste für das Aït Bougmez-Tal & Wanderungen im Hohen Atlas",
      es: "Qué Llevar en la Mochila para Aït Bougmez y el Alto Atlas",
      zh: "艾特布格梅兹“幸福山谷”与高阿特拉斯徒步实用打包清单",
    },
    excerpt: {
      en: "Layering for sunny walnut-tree lunches and cool 1,850 m evenings, respectful village dress, and why a soft duffel bag makes your muleteer's day easier.",
      fr: "Vêtements en couches pour les journées ensoleillées et soirées fraîches à 1 850 m, tenues respectueuses dans les villages et sac souple pour les mules.",
      de: "Zwiebellook für sonnige Tage und frische Abende auf 1.850 m, respektvolle Dorfkleidung und warum eine weiche Reisetasche für Maultiere ideal ist.",
      es: "Ropa por capas para días soleados y noches frescas a 1.850 m, vestimenta respetuosa en aldeas y por qué una bolsa blanda facilita la carga de las mulas.",
      zh: "应对 1,850 米山谷昼夜温差的叠穿技巧、村落礼仪着装建议，以及为何软质驮包最适合高阿特拉斯骡队托运。",
    },
    sections: {
      en: [
        {
          heading: "Soft Duffel Over Hard Suitcase",
          body: "If your itinerary includes village-to-village walks or mule support, pack a soft 50–70L duffel bag rather than a rigid wheeled suitcase. Mules carry soft bags securely across narrow mountain paths, and you only carry a 25L daypack.",
        },
        {
          heading: "Smart Mountain Layering",
          body: "Even when Marrakech is warm, Aït Bougmez sits around 1,850 m and Tizi N'Tirghist climbs to 2,629 m. Bring breathable daytime layers for walking beneath walnut trees and a warm fleece or light down jacket for crisp starry evenings at the auberge.",
        },
        {
          heading: "Footwear & Village Etiquette",
          body: "Sturdy trail shoes or mid-cut boots grip rocky paths to the Sidi Moussa granary and dinosaur tracks. Modest clothing covering shoulders and knees is warmly appreciated when strolling through traditional Amazigh pisé villages.",
        },
      ],
      fr: [
        {
          heading: "Privilégiez un Sac Souple à la Valise Rigide",
          body: "Pour les randonnées avec portage muletier ou transferts en vallée, un sac souple de 50 à 70 L se fixe facilement sur les bâts des mules, tandis que vous marchez léger avec un sac de journée de 25 L.",
        },
        {
          heading: "Le Système Multicouches en Montagne",
          body: "Même lorsqu'il fait chaud à Marrakech, Aït Bougmez culmine à 1 850 m et le col de Tizi N'Tirghist à 2 629 m. Prévoyez des tenues respirantes pour la journée et une polaire ou doudoune légère pour le soir en gîte.",
        },
        {
          heading: "Chaussures & Respect dans les Villages",
          body: "Des chaussures de randonnée accrochantes sont idéales pour grimper au grenier de Sidi Moussa ou marcher jusqu'aux traces de dinosaures. Des vêtements couvrant épaules et genoux sont toujours appréciés dans les villages.",
        },
      ],
      de: [
        {
          heading: "Weiche Reisetasche statt Hartschalenkoffer",
          body: "Bei Talwanderungen mit Maultiertransport lässt sich eine weiche 50–70-L-Duffelbag sicher verzurren. Sie selbst tragen tagsüber nur einen leichten 25-L-Tagesrucksack.",
        },
        {
          heading: "Cleverer Zwiebellook in 1.850 m Höhe",
          body: "Selbst bei sommerlicher Hitze in Marrakesch bleiben die Abende in Aït Bougmez angenehm kühl. Packen Sie atmungsaktive Shirts für sonnige Stunden unter Walnussbäumen und ein warmes Fleece für die Abende ein.",
        },
        {
          heading: "Schuhwerk & Dorf-Etikette",
          body: "Griffige Wanderschuhe geben Halt auf dem Weg zum Speicher Sidi Moussa und zu den Dinosaurierspuren. Respektvolle Kleidung über Schultern und Knie wird in den Amazigh-Dörfern sehr geschätzt.",
        },
      ],
      es: [
        {
          heading: "Bolsa Blanda Mejor Que Maleta Rígida",
          body: "Para rutas con apoyo de mulas entre aldeas, un petate blando de 50–70 L se sujeta mucho mejor que una maleta con ruedas, permitiéndote caminar solo con una mochila ligera de 25 L.",
        },
        {
          heading: "Vestirse por Capas en el Valle",
          body: "Aunque en Marrakech haga calor, Aït Bougmez se sitúa a 1.850 m y Tizi N'Tirghist a 2.629 m. Combina prendas transpirables para el día con un forro polar cálido para las tardes en el albergue.",
        },
        {
          heading: "Calzado y Respeto Local",
          body: "Unas botas o zapatillas de trekking ofrecen buen agarre rumbo a Sidi Moussa y las huellas de dinosaurios. Cubrir hombros y rodillas en los pueblos de adobe es un gesto muy valorado por las familias locales.",
        },
      ],
      zh: [
        {
          heading: "软质驮包远胜硬壳拉杆箱",
          body: "若行程包含村落徒步或骡队托运，建议携带 50–70L 软质防水驮包，既方便骡夫稳固捆扎，您白天只需轻松背负 25L 随身小包即可。",
        },
        {
          heading: "高原山谷的叠穿法则",
          body: "即便马拉喀什炎热，艾特布格梅兹海拔约 1,850 米、沿途山口高达 2,629 米。白天透气防晒、傍晚一件保暖抓绒或轻薄羽绒最实用。",
        },
        {
          heading: "鞋履与村落着装礼仪",
          body: "防滑徒步鞋适合攀登西迪穆萨粮仓与探访恐龙足迹步道；穿行传统阿马齐格夯土村落时，遮盖肩部与膝盖的得体着装会倍受当地乡邻欢迎。",
        },
      ],
    },
  },
  {
    slug: "draa-valley-mhamid-camel-caravan-guide",
    image: "/images/excursions/draa-valley-dunes-oasis.jpg",
    readingMinutes: 5,
    publishedAt: "2026-09-18",
    relatedExcursionSlug: "draa-valley-dunes-oasis",
    categoryLabel: {
      en: "Sahara & Draa Valley",
      fr: "Sahara & Vallée du Drâa",
      de: "Sahara & Draa-Tal",
      es: "Sáhara y Valle del Draa",
      zh: "撒哈拉与德拉河谷",
    },
    title: {
      en: "Draa Valley & M'Hamid: What a Real Sahara Camel Caravan Feels Like",
      fr: "Vallée du Drâa & M'Hamid : Vivre une Vraie Méharée dans le Sahara",
      de: "Draa-Tal & M'Hamid: Wie sich eine Echte Sahara-Kamelkarawane Anfühlt",
      es: "Valle del Draa y M'Hamid: Así Se Vive una Auténtica Caravana en el Sáhara",
      zh: "德拉河谷与姆哈米德：走进真实撒哈拉骆驼商队的慢时光",
    },
    excerpt: {
      en: "Step away from roadside desert camps into quiet golden ergs—walking past Nesrate and Rgabi dunes, Oulad Driss palms, Tamgroute pottery, and the Ounila Valley.",
      fr: "Loin des camps en bord de route, découvrez le silence des dunes de Nesrate et Rgabi, la palmeraie d'Oulad Driss, Tamgroute et la vallée d'Ounila.",
      de: "Fernab von Straßencamps erleben Sie die Stille der Dünen von Nesrate und Rgabi, die Palmenoase Oulad Driss, Tamgroute und das Ounila-Tal.",
      es: "Lejos de los campamentos junto a la carretera, camina entre las dunas de Nesrate y Rgabi, el palmeral de Oulad Driss, Tamgroute y el valle de Ounila.",
      zh: "远离公路边喧嚣营地，跟随驼队深入内斯拉特与尔加比金色沙海，串联乌拉德德里斯绿洲、塔姆格鲁特陶器村与乌尼拉红峡谷。",
    },
    sections: {
      en: [
        {
          heading: "The Rhythm of a Walking Caravan",
          body: "From Bani Ali and M'Hamid at the end of the paved road, the desert opens into vast horizons. Walking at camel pace across Nesrate and Rgabi dunes lets you hear the wind over rippled sand, bake nomad bread under glowing embers, and sleep beneath unpolluted Milky Way skies.",
        },
        {
          heading: "Oasis Heritage & Southern Kasbahs",
          body: "Finishing in the lush shade of the Oulad Driss palm grove creates a vivid contrast with the open erg. On the return north, Tamgroute's emerald-glazed pottery workshops, UNESCO-listed Aït Ben Haddou, and the quiet red canyon of the Ounila Valley up to Kasbah Telouet complete the story of Morocco's ancient caravan routes.",
        },
        {
          heading: "Ideal Months & Desert Comfort",
          body: "October through April brings pleasant daytime sunshine (20–26°C) and crisp desert evenings. Pack a light cotton cheche scarf for sun and wind, comfortable closed walking shoes, and a warm fleece for sunrise tea on the dunes.",
        },
      ],
      fr: [
        {
          heading: "Le Rythme Apaisant de la Méharée",
          body: "Depuis Bani Ali et M'Hamid, là où s'arrête l'asphalte, le désert s'ouvre à perte de vue. Marcher au pas des dromadaires entre les dunes de Nesrate et de Rgabi permet de savourer le silence absolu, le pain cuit dans le sable et les nuits sous la Voie lactée.",
        },
        {
          heading: "Palmeraies & Route des Kasbahs",
          body: "L'arrivée dans la palmeraie d'Oulad Driss offre un contraste saisissant après les dunes. Au retour, Tamgroute et sa poterie verte, Aït Ben Haddou et la superbe vallée d'Ounila jusqu'à la kasbah de Telouet racontent l'histoire des anciennes caravanes.",
        },
        {
          heading: "Saison Idéale & Conseils Confort",
          body: "D'octobre à avril, les journées sont douces et ensoleillées tandis que les nuits restent fraîches. Emportez un chèche en coton, des chaussures confortables et une polaire chaude pour le thé du matin face aux dunes.",
        },
      ],
      de: [
        {
          heading: "Im Ruhigen Rhythmus der Karawane",
          body: "Hinter Bani Ali und M'Hamid endet die Asphaltstraße und die echte Wüste beginnt. Zu Fuß neben den Lastkamelen durch die Dünen von Nesrate und Rgabi erleben Sie tiefe Stille, frisches Sandbrot am Lagerfeuer und sternenklare Nächte.",
        },
        {
          heading: "Palmenoasen & Historische Kasbahs",
          body: "Der Übergang in die grüne Palmenoase von Oulad Driss bildet einen zauberhaften Kontrast zum offenen Sandmeer. Auf der Rückfahrt runden Tamgroute, Aït Ben Haddou, Kasbah Telouet und das Ounila-Tal die Route ab.",
        },
        {
          heading: "Optimale Monate & Ausrüstung",
          body: "Zwischen Oktober und April erwarten Sie angenehme Sonnentage und klare, kühle Nächte. Ein leichtes Baumwolltuch (Cheche), bequeme Schuhe und ein warmes Fleece sorgen für höchsten Komfort.",
        },
      ],
      es: [
        {
          heading: "El Ritmo Pausado de la Caravana",
          body: "Desde Bani Ali y M'Hamid, donde termina el asfalto, el desierto se abre sin límites. Caminar al paso de los dromedarios por las dunas de Nesrate y Rgabi permite disfrutar del silencio, del pan cocido en la arena y de cielos estrellados inolvidables.",
        },
        {
          heading: "Oasis y Ruta Histórica de Kasbahs",
          body: "Llegar al fresco palmeral de Oulad Driss contrasta mágicamente con la inmensidad de las dunas. El regreso por Tamgroute, Aït Ben Haddou, Kasbah Telouet y el valle de Ounila revive las antiguas rutas caravaneras.",
        },
        {
          heading: "Época Ideal y Consejos",
          body: "De octubre a abril el sol diurno es muy agradable y las noches frescas. Lleva un cheche ligero de algodón, calzado cerrado cómodo y abrigo para el amanecer sobre las dunas.",
        },
      ],
      zh: [
        {
          heading: "跟随驼队步调的纯净沙漠体验",
          body: "从柏油路尽头的巴尼阿里与姆哈米德出发，广袤沙海在眼前铺展。与驮运装备的骆驼并肩漫步内斯拉特与尔加比沙丘，听风拂沙脊，在余烬下烘焙游牧沙面包，枕着璀璨银河入眠。",
        },
        {
          heading: "绿洲古村与南方古堡之路",
          body: "走出沙丘步入椰枣成荫的乌拉德德里斯棕榈绿洲令人心旷神怡；北返途中顺访塔姆格鲁特绿釉陶器作坊、世界遗产艾本哈杜与穿越乌尼拉红峡谷的泰卢埃特古堡，完整串联摩洛哥古老商队传奇。",
        },
        {
          heading: "最佳季节与实用贴士",
          body: "10 月至次年 4 月白天晴暖宜人（20–26°C）、夜晚清凉。备一条防风防晒棉质头巾、一双舒适徒步鞋与保暖抓绒，便可在晨曦沙脊上从容品茶。",
        },
      ],
    },
  },
];

export function getBlogPosts(locale: Locale): BlogPost[] {
  return RAW_BLOG_POSTS.map((post) => ({
    slug: post.slug,
    image: post.image,
    readingMinutes: post.readingMinutes,
    publishedAt: post.publishedAt,
    relatedExcursionSlug: post.relatedExcursionSlug,
    categoryLabel: post.categoryLabel[locale],
    title: post.title[locale],
    excerpt: post.excerpt[locale],
    sections: post.sections[locale],
  }));
}

export function getBlogPostBySlug(
  slug: string,
  locale: Locale
): BlogPost | null {
  return getBlogPosts(locale).find((p) => p.slug === slug) || null;
}

export function getAllBlogSlugs(): string[] {
  return RAW_BLOG_POSTS.map((p) => p.slug);
}
