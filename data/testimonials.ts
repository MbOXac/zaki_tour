import type { Locale } from "@/lib/i18n/config";

export interface TestimonialItem {
  id: string;
  author: string;
  country: string;
  tourTaken: string;
  rating: number;
  quote: string;
  dateLabel: string;
}

interface RawTestimonial {
  id: string;
  author: string;
  rating: number;
  country: Record<Locale, string>;
  tourTaken: Record<Locale, string>;
  quote: Record<Locale, string>;
  dateLabel: Record<Locale, string>;
}

const rawTestimonials: RawTestimonial[] = [
  {
    id: "rev-1",
    author: "Claire & Thomas B.",
    rating: 5,
    country: {
      en: "France",
      fr: "France",
      de: "Frankreich",
      es: "Francia",
      zh: "法国",
    },
    tourTaken: {
      en: "Aït Bougmez Valley & Ouzoud Waterfalls – 5 Days",
      fr: "Vallée d'Aït Bougmez & Cascades d'Ouzoud – 5 Jours",
      de: "Aït Bougmez Tal & Ouzoud-Wasserfälle – 5 Tage",
      es: "Valle de Aït Bougmez y Cascadas de Ouzoud – 5 Días",
      zh: "艾特布格梅兹山谷与乌祖德瀑布 5 日之旅",
    },
    quote: {
      en: "Walking through their home valley in Aït Bougmez felt completely different from ordinary tours. Everyone in the villages greeted our guide like family, and lunch on a sunny rooftop was the highlight of our stay in Morocco.",
      fr: "Marcher dans leur vallée natale d’Aït Bougmez n’avait rien d’une excursion classique. Tout le monde saluait notre guide comme un proche, et le déjeuner sur la terrasse au soleil reste notre plus beau souvenir du Maroc.",
      de: "Durch ihr Heimattal Aït Bougmez zu wandern, war etwas völlig anderes als normale Touren. Überall in den Dörfern wurde unser Guide herzlich begrüßt, und das Mittagessen auf der sonnigen Terrasse bleibt unvergesslich.",
      es: "Caminar por su valle natal de Aït Bougmez fue completamente distinto a una excursión turística normal. En cada aldea saludaban a nuestro guía como a uno más de la familia.",
      zh: "跟着向导走进他们从小长大的艾特布格梅兹山谷，和普通观光团完全不同。村里人像家人一样热情打招呼，阳光露台上的农家午餐成了我们摩洛哥之行最难忘的回忆。",
    },
    dateLabel: {
      en: "October 2026",
      fr: "Octobre 2026",
      de: "Oktober 2026",
      es: "Octubre 2026",
      zh: "2026年10月",
    },
  },
  {
    id: "rev-2",
    author: "Lukas & Hannah K.",
    rating: 5,
    country: {
      en: "Germany",
      fr: "Allemagne",
      de: "Deutschland",
      es: "Alemania",
      zh: "德国",
    },
    tourTaken: {
      en: "Merzouga Erg Chebbi Sahara & Desert Camp",
      fr: "Sahara d’Erg Chebbi à Merzouga & Camp de Charme",
      de: "Merzouga Erg Chebbi Sahara & Wüstencamp",
      es: "Sáhara de Erg Chebbi en Merzouga y Campamento",
      zh: "梅尔祖卡撒哈拉沙丘与星空营地三日游",
    },
    quote: {
      en: "Zero pressure, zero tourist shops, and real warmth every single day. The Zaki family organized our three-day route to Merzouga with great care, choosing a peaceful desert camp and giving us plenty of time to enjoy each stop.",
      fr: "Aucune pression, aucun arrêt commercial forcé et une vraie gentillesse chaque jour. La famille Zaki a organisé nos trois jours vers Merzouga avec beaucoup d’attention et un bivouac très paisible.",
      de: "Kein Zeitdruck, keine aufgedrängten Verkaufsstopps und jeden Tag echte Herzlichkeit. Die Familie Zaki hat unsere dreitägige Reise nach Merzouga und das ruhige Wüstencamp mit viel Gespür geplant.",
      es: "Cero prisas, cero paradas forzadas en tiendas y una calidez sincera cada día. La familia Zaki preparó nuestra ruta de tres días a Merzouga y el campamento en el desierto cuidando cada detalle.",
      zh: "全程没有购物套路，也没有赶路催促，每一天都感受到真诚的善意。扎基家族为我们安排的三天梅尔祖卡撒哈拉之旅与静谧星空营地节奏非常舒服，每个停靠点都很尽兴。",
    },
    dateLabel: {
      en: "September 2026",
      fr: "Septembre 2026",
      de: "September 2026",
      es: "Septiembre 2026",
      zh: "2026年9月",
    },
  },
  {
    id: "rev-3",
    author: "Sofía & Elena M.",
    rating: 5,
    country: {
      en: "Spain",
      fr: "Espagne",
      de: "Spanien",
      es: "España",
      zh: "西班牙",
    },
    tourTaken: {
      en: "5-Day M'Goun & Rose Valley Trek",
      fr: "Trek 5 Jours : M'Goun, Gorges & Vallée des Roses",
      de: "5-Tage M'Goun-Schluchten & Rosental Trekking",
      es: "Trek de 5 Días por el M'Goun y Valle de las Rosas",
      zh: "5 天姆贡大峡谷与玫瑰谷穿越徒步",
    },
    quote: {
      en: "Trekking through the M'Goun Gorges and sharing homemade bread and mint tea with an Amazigh family gave us a genuine connection to Morocco. You can truly feel the love and pride this family carries for their father’s legacy.",
      fr: "Traverser les gorges du M'Goun et partager le pain maison et le thé à la menthe avec une famille amazighe nous a profondément touchées. On ressent vraiment l’attachement de cette famille à l’héritage de leur père.",
      de: "Durch die M'Goun-Schluchten zu wandern und mit einer Amazigh-Familie frisches Brot und Minztee zu teilen, hat uns tief berührt. Man spürt sofort, mit wie viel Herz diese Familie das Erbe ihres Vaters weiterführt.",
      es: "Recorrer las gargantas del M'Goun y compartir pan recién horneado y té a la menta con una familia amazigh fue maravilloso. Se nota el cariño y el orgullo con el que esta familia continúa el legado de su padre.",
      zh: "徒步穿越姆贡大峡谷，并与阿马齐格一家人围坐分享手工烤面包和薄荷茶，让我们真正走进了摩洛哥的日常。你能真切感受到这个家族传承父亲事业的用心与自豪。",
    },
    dateLabel: {
      en: "August 2026",
      fr: "Août 2026",
      de: "August 2026",
      es: "Agosto 2026",
      zh: "2026年8月",
    },
  },
];

export function getLocalizedTestimonials(locale: Locale): TestimonialItem[] {
  return rawTestimonials.map((item) => ({
    id: item.id,
    author: item.author,
    rating: item.rating,
    country: item.country[locale],
    tourTaken: item.tourTaken[locale],
    quote: item.quote[locale],
    dateLabel: item.dateLabel[locale],
  }));
}
