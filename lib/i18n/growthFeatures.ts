import type { Locale } from "@/lib/i18n/config";

export interface GrowthFaqItem {
  q: string;
  a: string;
}

export interface GrowthDict {
  routeMap: {
    eyebrow: string;
    title: string;
    mapTabLabel: string;
    elevationTitle: string;
    maxAltitudeLabel: string;
    stopsCountLabel: string;
    interactiveHint: string;
    altitudeUnit: string;
  };
  stickyBooking: {
    groupSizeLabel: string;
    travelersUnit: string;
    soloUnit: string;
    perPersonLabel: string;
    totalEstimateLabel: string;
    groupSavingsNote: string;
    reserveCta: string;
    whatsappCta: string;
    downloadTripPdf: string;
    shareWhatsApp: string;
    copyLink: string;
    copiedLink: string;
    trustBadges: string[];
  };
  filters: {
    searchPlaceholder: string;
    durationAll: string;
    durationDay: string;
    durationMid: string;
    durationLong: string;
    difficultyAll: string;
    seasonAll: string;
    clearFilters: string;
    resultsCount: string;
    noResults: string;
    compareAdd: string;
    compareAdded: string;
    compareBarTitle: string;
    compareNow: string;
    compareClear: string;
    compareModalTitle: string;
    compareMaxHint: string;
  };
  seasonality: {
    eyebrow: string;
    title: string;
    subtitle: string;
    months: string[];
    legendBest: string;
    legendGood: string;
    legendOff: string;
    rows: {
      id: string;
      region: string;
      highlight: string;
      /** 12 entries: 2 = peak/ideal, 1 = good/shoulder, 0 = harsh (snow/heat) */
      ratings: number[];
    }[];
  };
  guides: {
    eyebrow: string;
    title: string;
    subtitle: string;
    languagesLabel: string;
    regionLabel: string;
    verifiedBadge: string;
    chatGuideCta: string;
  };
  departures: {
    eyebrow: string;
    title: string;
    subtitle: string;
    guaranteedBadge: string;
    openBadge: string;
    spotsLeftSuffix: string;
    soldOutBadge: string;
    perPersonLabel: string;
    joinCta: string;
    customDateNote: string;
    customDateCta: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: GrowthFaqItem[];
  };
  reviews: {
    badgeLabel: string;
    verifiedGuestsSuffix: string;
    portalTitle: string;
    portalSubtitle: string;
    ratingLabel: string;
    countryLabel: string;
    countryPlaceholder: string;
    quoteLabel: string;
    quotePlaceholder: string;
    submitIdle: string;
    submitLoading: string;
    successTitle: string;
    successBody: string;
    errorFallback: string;
  };
  blog: {
    navLabel: string;
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    readArticle: string;
    backToBlog: string;
    minRead: string;
    relatedTripLabel: string;
    planSimilarCta: string;
  };
  contactDelivery: {
    label: string;
    helper: string;
    optionEmail: string;
    optionEmailHint: string;
    optionWhatsApp: string;
    optionWhatsAppHint: string;
    optionBoth: string;
    optionBothHint: string;
    phoneRequiredError: string;
    downloadPdfCta: string;
    pdfEmailedNotice: string;
    pdfReadyWhatsAppNotice: string;
    preferredContactSummaryLabel: string;
  };
}

const GROWTH_DICTS: Record<Locale, GrowthDict> = {
  en: {
    routeMap: {
      eyebrow: "Interactive Expedition Map",
      title: "Route Map & Elevation Profile",
      mapTabLabel: "Morocco Trail & Waypoints",
      elevationTitle: "Elevation Profile Across Key Stages",
      maxAltitudeLabel: "Peak Elevation",
      stopsCountLabel: "key waypoints",
      interactiveHint: "Click or tap any stop along the route to preview stage details.",
      altitudeUnit: "m",
    },
    stickyBooking: {
      groupSizeLabel: "Group Size",
      travelersUnit: "travelers",
      soloUnit: "1 solo traveler",
      perPersonLabel: "Est. per person",
      totalEstimateLabel: "Est. total",
      groupSavingsNote: "Private rate adjusts automatically for larger groups.",
      reserveCta: "Inquire & Check Dates",
      whatsappCta: "Ask on WhatsApp",
      downloadTripPdf: "Trip PDF",
      shareWhatsApp: "Share",
      copyLink: "Copy Link",
      copiedLink: "Copied!",
      trustBadges: [
        "Licensed Local Amazigh Guides",
        "Flexible Private Dates",
        "Direct Family Agency — No Middlemen",
      ],
    },
    filters: {
      searchPlaceholder: "Search M'Goun, Bougmez, Draa, biking...",
      durationAll: "Any Duration",
      durationDay: "1 Day",
      durationMid: "2–5 Days",
      durationLong: "6+ Days",
      difficultyAll: "Any Level",
      seasonAll: "Any Season",
      clearFilters: "Reset Filters",
      resultsCount: "trips found",
      noResults: "No excursions match those exact filters. Try resetting or build a custom route.",
      compareAdd: "Compare",
      compareAdded: "Selected",
      compareBarTitle: "Comparing trips",
      compareNow: "Compare Side by Side",
      compareClear: "Clear",
      compareModalTitle: "Side-by-Side Trip Comparison",
      compareMaxHint: "Select up to 3 trips to compare",
    },
    seasonality: {
      eyebrow: "When to Travel Morocco",
      title: "High Atlas & Sahara Seasonality Guide",
      subtitle:
        "Plan around mountain snowmelt, Valley of Roses blooms in May, and crisp starry desert nights from autumn to spring.",
      months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      legendBest: "Ideal Conditions",
      legendGood: "Good / Shoulder",
      legendOff: "Snow / Peak Heat",
      rows: [
        {
          id: "mgoun-summits",
          region: "High Atlas Summits (M'Goun 4,071 m)",
          highlight: "Snow-free passes & clear summit ridges Jun–Oct",
          ratings: [0, 0, 0, 1, 1, 2, 2, 2, 2, 2, 0, 0],
        },
        {
          id: "ait-bougmez",
          region: "Aït Bougmez Valley & Waterfalls",
          highlight: "Green orchards, walnut shade & cool summer evenings",
          ratings: [0, 1, 1, 2, 2, 2, 2, 2, 2, 2, 1, 0],
        },
        {
          id: "mgoun-gorges",
          region: "M'Goun Gorges & Valley of Roses",
          highlight: "Rose harvest in May · ideal gorge water levels Jun–Oct",
          ratings: [0, 0, 1, 2, 2, 2, 2, 2, 2, 2, 1, 0],
        },
        {
          id: "draa-sahara",
          region: "Draa Valley, M'Hamid & Merzouga Sahara",
          highlight: "Warm sunny days & starry camps Oct–Apr",
          ratings: [2, 2, 2, 2, 1, 0, 0, 0, 1, 2, 2, 2],
        },
      ],
    },
    guides: {
      eyebrow: "Your Local Aït Bougmez Crew",
      title: "Meet Our Licensed Mountain & Desert Guides",
      subtitle:
        "Every journey is led by Moroccan guides raised in the valleys and deserts you walk through—bringing deep trail knowledge and genuine family hospitality.",
      languagesLabel: "Languages",
      regionLabel: "Home Region",
      verifiedBadge: "Licensed Local Guide",
      chatGuideCta: "Ask Our Team",
    },
    departures: {
      eyebrow: "Join a Small Group",
      title: "Upcoming Open Group Departures",
      subtitle:
        "Traveling solo or as a couple? Join one of our scheduled small-group departures to share transport, muleteers, and mountain crew costs.",
      guaranteedBadge: "Guaranteed Departure",
      openBadge: "Open Group",
      spotsLeftSuffix: "spots left",
      soldOutBadge: "Full",
      perPersonLabel: "per person",
      joinCta: "Reserve Spot",
      customDateNote: "Prefer private dates just for your group?",
      customDateCta: "Build Private Dates",
    },
    faq: {
      eyebrow: "Essential Answers",
      title: "Frequently Asked Questions",
      subtitle:
        "Clear, practical details about trekking logistics, luggage mules, food, solo travel, and booking directly with our local agency.",
      items: [
        {
          q: "How are airport transfers and Marrakech hotel pickups handled?",
          a: "All multi-day tours and private day trips include direct pickup and drop-off at your Marrakech riad, hotel, or Menara Airport (RAK) in a private air-conditioned vehicle or 4x4.",
        },
        {
          q: "Do I have to carry a heavy backpack on Atlas or Sahara treks?",
          a: "No. On our High Atlas treks (like M'Goun and Aït Bougmez), pack mules carry your main duffel bag and camping gear. On Draa Valley and Sahara caravans, pack camels carry everything—you only carry a light daypack with water, camera, and a warm layer.",
        },
        {
          q: "Can you accommodate vegetarian, vegan, or gluten-free diets?",
          a: "Yes—our village hosts and expedition cooks prepare fresh Moroccan meals from scratch every day, including vegetarian tagines, lentils, fresh salads, fruit, and allergy-aware options when noted in advance.",
        },
        {
          q: "Are your trips suitable for solo travelers or families with children?",
          a: "Absolutely. Solo travelers can book a private itinerary or join one of our open small-group departures. For families, our Aït Bougmez Valley Discovery and private desert circuits adapt daily walking hours to children's pace.",
        },
        {
          q: "What fitness level is needed for the 7-Day M'Goun Trek (4,071 m)?",
          a: "M'Goun is a non-technical trekking summit, but summit day involves 7–8 hours of walking (+1,170 m / -1,470 m). Regular cardio and comfort with 5–6 hour mountain days make the trek thoroughly enjoyable.",
        },
        {
          q: "How do booking confirmation, deposits, and flexible dates work?",
          a: "Once we finalize your itinerary and quote, a small deposit confirms your dates and unlocks your private Client Booking Portal with guide contacts, itinerary, balance, and printable voucher. Dates can be adjusted flexibly when arranged ahead of time.",
        },
      ],
    },
    reviews: {
      badgeLabel: "4.9 / 5 Traveler Rating",
      verifiedGuestsSuffix: "Verified Direct Guests · Aït Bougmez & Marrakech",
      portalTitle: "Share Your Experience With Zaki Tours",
      portalSubtitle:
        "Back from the mountains or dunes? Leave a verified review from your booking portal to help future travelers.",
      ratingLabel: "Overall Rating",
      countryLabel: "Your Country / City",
      countryPlaceholder: "e.g. Lyon, France or Zurich, Switzerland",
      quoteLabel: "Your Review",
      quotePlaceholder:
        "Tell future travelers about your guide, the trails, the food, or your favorite moment...",
      submitIdle: "Submit Verified Review",
      submitLoading: "Submitting...",
      successTitle: "Thank you for your review!",
      successBody:
        "Your verified feedback has been received and will appear on our website once reviewed by our team.",
      errorFallback: "Could not submit your review right now. Please try again.",
    },
    blog: {
      navLabel: "Guides",
      metaTitle: "Morocco Trekking & Sahara Travel Guides | Zaki Tours",
      metaDescription:
        "Local insights from Aït Bougmez: Mount M'Goun vs. Toubkal, M'Goun Gorges packing tips, Draa Valley camel caravans, and High Atlas seasonality.",
      eyebrow: "Local Field Journal",
      title: "High Atlas & Sahara Travel Guides",
      subtitle:
        "Practical trail advice, seasonal planning, and authentic cultural insights written from our home in Aït Bougmez.",
      readArticle: "Read Guide",
      backToBlog: "All Travel Guides",
      minRead: "min read",
      relatedTripLabel: "Recommended Journey",
      planSimilarCta: "Plan This Route With Us",
    },
    contactDelivery: {
      label: "How would you like to receive your PDF & be contacted?",
      helper: "We generate a branded PDF of your custom itinerary right away.",
      optionEmail: "By Email (PDF Attached)",
      optionEmailHint: "Receive the PDF proposal directly in your inbox",
      optionWhatsApp: "By WhatsApp",
      optionWhatsAppHint: "Instant WhatsApp summary + PDF download link",
      optionBoth: "Both Email & WhatsApp",
      optionBothHint: "PDF sent to your inbox plus quick WhatsApp chat",
      phoneRequiredError:
        "Please enter your WhatsApp / phone number so we can contact you there.",
      downloadPdfCta: "Download My Proposal PDF",
      pdfEmailedNotice: "Your custom trip PDF proposal has also been emailed to your inbox.",
      pdfReadyWhatsAppNotice:
        "Your custom trip PDF is ready—download it below or open WhatsApp with your summary and PDF link.",
      preferredContactSummaryLabel: "Preferred Contact",
    },
  },
  fr: {
    routeMap: {
      eyebrow: "Carte Interactive d'Expédition",
      title: "Carte de l'Itinéraire & Profil d'Altitude",
      mapTabLabel: "Tracé Maroc & Étapes Clés",
      elevationTitle: "Profil d'Altitude par Étape",
      maxAltitudeLabel: "Point Culminant",
      stopsCountLabel: "étapes clés",
      interactiveHint: "Cliquez sur une étape de la carte pour consulter les détails.",
      altitudeUnit: "m",
    },
    stickyBooking: {
      groupSizeLabel: "Taille du Groupe",
      travelersUnit: "voyageurs",
      soloUnit: "1 voyageur solo",
      perPersonLabel: "Est. par personne",
      totalEstimateLabel: "Total estimé",
      groupSavingsNote: "Le tarif privé diminue automatiquement selon la taille du groupe.",
      reserveCta: "Demander & Vérifier les Dates",
      whatsappCta: "Écrire sur WhatsApp",
      downloadTripPdf: "Fiche PDF",
      shareWhatsApp: "Partager",
      copyLink: "Copier le Lien",
      copiedLink: "Copié !",
      trustBadges: [
        "Guides Amazighs Locaux Diplômés",
        "Dates Privées Flexibles",
        "Agence Familiale Directe Sans Intermédiaire",
      ],
    },
    filters: {
      searchPlaceholder: "Rechercher M'Goun, Bougmez, Drâa, VTT...",
      durationAll: "Toute Durée",
      durationDay: "1 Jour",
      durationMid: "2–5 Jours",
      durationLong: "6+ Jours",
      difficultyAll: "Tout Niveau",
      seasonAll: "Toute Saison",
      clearFilters: "Réinitialiser",
      resultsCount: "circuits trouvés",
      noResults: "Aucun circuit ne correspond exactement à ces filtres. Essayez de réinitialiser ou créez un voyage sur mesure.",
      compareAdd: "Comparer",
      compareAdded: "Sélectionné",
      compareBarTitle: "Comparaison de circuits",
      compareNow: "Comparer Côte à Côte",
      compareClear: "Effacer",
      compareModalTitle: "Comparateur de Voyages",
      compareMaxHint: "Sélectionnez jusqu'à 3 voyages à comparer",
    },
    seasonality: {
      eyebrow: "Quand Partir au Maroc",
      title: "Calendrier des Saisons Atlas & Sahara",
      subtitle:
        "Anticipez la fonte des neiges en altitude, la floraison des roses en mai et la douceur des bivouacs sahariens d'octobre à avril.",
      months: ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin", "Juil", "Août", "Sep", "Oct", "Nov", "Déc"],
      legendBest: "Conditions Idéales",
      legendGood: "Favorable / Mi-Saison",
      legendOff: "Neige / Forte Chaleur",
      rows: [
        {
          id: "mgoun-summits",
          region: "Sommets du Haut Atlas (M'Goun 4 071 m)",
          highlight: "Cols dégagés et crêtes estivales de juin à octobre",
          ratings: [0, 0, 0, 1, 1, 2, 2, 2, 2, 2, 0, 0],
        },
        {
          id: "ait-bougmez",
          region: "Vallée d'Aït Bougmez & Cascades",
          highlight: "Vergers verdoyants, ombre des noyers et nuits fraîches",
          ratings: [0, 1, 1, 2, 2, 2, 2, 2, 2, 2, 1, 0],
        },
        {
          id: "mgoun-gorges",
          region: "Gorges du M'Goun & Vallée des Roses",
          highlight: "Récolte des roses en mai · niveau d'eau idéal juin–octobre",
          ratings: [0, 0, 1, 2, 2, 2, 2, 2, 2, 2, 1, 0],
        },
        {
          id: "draa-sahara",
          region: "Vallée du Drâa, M'Hamid & Sahara",
          highlight: "Journées ensoleillées et bivouacs étoilés oct.–avr.",
          ratings: [2, 2, 2, 2, 1, 0, 0, 0, 1, 2, 2, 2],
        },
      ],
    },
    guides: {
      eyebrow: "Notre Équipe Locale à Aït Bougmez",
      title: "Rencontrez Nos Guides de Montagne & du Désert",
      subtitle:
        "Chaque voyage est accompagné par des guides marocains diplômés, enfants des vallées et des dunes que vous traversez.",
      languagesLabel: "Langues",
      regionLabel: "Région",
      verifiedBadge: "Guide Local Diplômé",
      chatGuideCta: "Parler à l'Équipe",
    },
    departures: {
      eyebrow: "Rejoindre un Petit Groupe",
      title: "Prochains Départs Groupés Ouverts",
      subtitle:
        "Vous voyagez seul ou en duo ? Rejoignez un départ programmé en petit groupe pour partager les frais de transport et d'équipe locale.",
      guaranteedBadge: "Départ Garanti",
      openBadge: "Groupe Ouvert",
      spotsLeftSuffix: "places restantes",
      soldOutBadge: "Complet",
      perPersonLabel: "par personne",
      joinCta: "Réserver une Place",
      customDateNote: "Vous préférez des dates 100 % privées ?",
      customDateCta: "Choisir Mes Dates",
    },
    faq: {
      eyebrow: "Questions Essentielles",
      title: "Foire Aux Questions",
      subtitle:
        "Toutes les réponses pratiques sur les transferts, le portage muletier, la cuisine, le voyage solo et la réservation directe.",
      items: [
        {
          q: "Comment sont organisés les transferts depuis Marrakech ou l'aéroport ?",
          a: "Tous nos circuits incluent la prise en charge et le retour directement à votre riad, hôtel ou à l'aéroport Marrakech-Ménara (RAK) en véhicule privé climatisé ou 4x4.",
        },
        {
          q: "Dois-je porter mon gros sac durant les treks dans l'Atlas ou le Sahara ?",
          a: "Non. Dans le Haut Atlas (M'Goun, Aït Bougmez), nos mules portent vos sacs principaux et le matériel de bivouac. Dans le désert du Drâa, ce sont les dromadaires : vous ne portez qu'un petit sac de journée.",
        },
        {
          q: "Proposez-vous des repas végétariens, végans ou sans gluten ?",
          a: "Oui, nos cuisiniers de montagne et maisons d'hôtes préparent chaque jour des plats marocains frais (tajines de légumes, lentilles, salades, fruits) adaptés à vos allergies ou régimes.",
        },
        {
          q: "Vos voyages conviennent-ils aux voyageurs solo ou aux familles ?",
          a: "Tout à fait. Les voyageurs solo peuvent opter pour un circuit privé ou rejoindre un départ groupé ouvert. En famille, les étapes de la vallée d'Aït Bougmez et du désert s'adaptent aux enfants.",
        },
        {
          q: "Quel niveau physique faut-il pour le trek du M'Goun en 7 jours (4 071 m) ?",
          a: "L'ascension du M'Goun ne nécessite pas d'alpinisme technique, mais la journée sommet compte 7 à 8 h de marche (+1 170 m / -1 470 m). Une bonne endurance et l'habitude de randonner suffisent.",
        },
        {
          q: "Comment fonctionne la réservation et l'accès à l'Espace Voyageur ?",
          a: "Après validation de votre itinéraire, un acompte confirme vos dates et active votre Espace Voyageur privé avec itinéraire, contact du guide, solde et bon de voyage imprimable.",
        },
      ],
    },
    reviews: {
      badgeLabel: "Note Voyageurs 4,9 / 5",
      verifiedGuestsSuffix: "Voyageurs Directs Vérifiés · Aït Bougmez & Marrakech",
      portalTitle: "Partagez Votre Expérience Avec Zaki Tours",
      portalSubtitle:
        "De retour de votre trek ou séjour désert ? Laissez un avis vérifié depuis votre carnet de voyage.",
      ratingLabel: "Note Globale",
      countryLabel: "Votre Ville / Pays",
      countryPlaceholder: "ex. Lyon, France ou Genève, Suisse",
      quoteLabel: "Votre Témoignage",
      quotePlaceholder:
        "Parlez de votre guide, des paysages, de la cuisine ou de votre moment préféré...",
      submitIdle: "Envoyer Mon Avis Vérifié",
      submitLoading: "Envoi en cours...",
      successTitle: "Merci pour votre avis !",
      successBody:
        "Votre témoignage vérifié a bien été enregistré et sera publié après validation par notre équipe.",
      errorFallback: "Impossible d'envoyer votre avis pour le moment. Veuillez réessayer.",
    },
    blog: {
      navLabel: "Guides",
      metaTitle: "Guides & Conseils Trek Maroc & Sahara | Zaki Tours",
      metaDescription:
        "Conseils locaux d'Aït Bougmez : M'Goun vs Toubkal, traversée des gorges du M'Goun, méharée dans le Drâa et saisons du Haut Atlas.",
      eyebrow: "Carnet de Terrain",
      title: "Guides Pratiques Atlas & Sahara",
      subtitle:
        "Conseils d'itinéraires, équipement, saisons et culture amazighe rédigés depuis notre vallée d'Aït Bougmez.",
      readArticle: "Lire l'Article",
      backToBlog: "Tous les Guides",
      minRead: "min de lecture",
      relatedTripLabel: "Voyage Associé",
      planSimilarCta: "Organiser Cet Itinéraire",
    },
    contactDelivery: {
      label: "Comment souhaitez-vous recevoir votre PDF et être contacté ?",
      helper: "Nous générons immédiatement un PDF personnalisé de votre itinéraire.",
      optionEmail: "Par E-mail (PDF en Pièce Jointe)",
      optionEmailHint: "Recevez la proposition PDF directement dans votre boîte mail",
      optionWhatsApp: "Par WhatsApp",
      optionWhatsAppHint: "Récapitulatif WhatsApp immédiat + lien de téléchargement PDF",
      optionBoth: "E-mail & WhatsApp",
      optionBothHint: "PDF envoyé par e-mail et suivi rapide sur WhatsApp",
      phoneRequiredError:
        "Veuillez indiquer votre numéro WhatsApp / téléphone pour que nous puissions vous contacter.",
      downloadPdfCta: "Télécharger Mon PDF",
      pdfEmailedNotice: "Votre proposition PDF sur mesure a également été envoyée par e-mail.",
      pdfReadyWhatsAppNotice:
        "Votre PDF personnalisé est prêt : téléchargez-le ci-dessous ou ouvrez WhatsApp avec le lien.",
      preferredContactSummaryLabel: "Contact Préféré",
    },
  },
  de: {
    routeMap: {
      eyebrow: "Interaktive Routenkarte",
      title: "Routenkarte & Höhenprofil",
      mapTabLabel: "Marokko-Route & Etappen",
      elevationTitle: "Höhenprofil der wichtigsten Etappen",
      maxAltitudeLabel: "Höchster Punkt",
      stopsCountLabel: "Etappen",
      interactiveHint: "Klicken Sie auf einen Wegpunkt der Route, um Details anzuzeigen.",
      altitudeUnit: "m",
    },
    stickyBooking: {
      groupSizeLabel: "Gruppengröße",
      travelersUnit: "Reisende",
      soloUnit: "1 Alleinreisender",
      perPersonLabel: "Ca. pro Person",
      totalEstimateLabel: "Geschätzt gesamt",
      groupSavingsNote: "Der Privatpreis sinkt automatisch bei größerer Gruppe.",
      reserveCta: "Anfragen & Termine Prüfen",
      whatsappCta: "Per WhatsApp Fragen",
      downloadTripPdf: "Tour-PDF",
      shareWhatsApp: "Teilen",
      copyLink: "Link Kopieren",
      copiedLink: "Kopiert!",
      trustBadges: [
        "Lizenzierte Lokale Amazigh-Guides",
        "Flexible Wunschtermine",
        "Direkte Familienagentur ohne Zwischenhändler",
      ],
    },
    filters: {
      searchPlaceholder: "Suche nach M'Goun, Bougmez, Draa, MTB...",
      durationAll: "Jede Dauer",
      durationDay: "1 Tag",
      durationMid: "2–5 Tage",
      durationLong: "6+ Tage",
      difficultyAll: "Jedes Niveau",
      seasonAll: "Jede Saison",
      clearFilters: "Filter Zurücksetzen",
      resultsCount: "Touren gefunden",
      noResults: "Keine Tour entspricht diesen Filtern. Filter zurücksetzen oder eigene Route planen.",
      compareAdd: "Vergleichen",
      compareAdded: "Ausgewählt",
      compareBarTitle: "Touren vergleichen",
      compareNow: "Direkt Vergleichen",
      compareClear: "Leeren",
      compareModalTitle: "Touren-Vergleich",
      compareMaxHint: "Bis zu 3 Touren zum Vergleichen wählen",
    },
    seasonality: {
      eyebrow: "Beste Reisezeit Marokko",
      title: "Saisonkalender Hoher Atlas & Sahara",
      subtitle:
        "Planen Sie optimal nach Schneeschmelze im Gebirge, Rosenblüte im Mai und angenehmen Wüstentagen von Herbst bis Frühjahr.",
      months: ["Jan", "Feb", "Mär", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"],
      legendBest: "Ideal",
      legendGood: "Gut / Übergangszeit",
      legendOff: "Schnee / Sommerhitze",
      rows: [
        {
          id: "mgoun-summits",
          region: "Hochatlas-Gipfel (M'Goun 4.071 m)",
          highlight: "Schneefreie Pässe & klare Gipfelgrate Jun–Okt",
          ratings: [0, 0, 0, 1, 1, 2, 2, 2, 2, 2, 0, 0],
        },
        {
          id: "ait-bougmez",
          region: "Aït Bougmez-Tal & Wasserfälle",
          highlight: "Grüne Obstgärten, Walnussschatten & angenehme Abende",
          ratings: [0, 1, 1, 2, 2, 2, 2, 2, 2, 2, 1, 0],
        },
        {
          id: "mgoun-gorges",
          region: "M'Goun-Schlucht & Rosental",
          highlight: "Rosenernte im Mai · idealer Wasserstand Jun–Okt",
          ratings: [0, 0, 1, 2, 2, 2, 2, 2, 2, 2, 1, 0],
        },
        {
          id: "draa-sahara",
          region: "Draa-Tal, M'Hamid & Sahara",
          highlight: "Sonnige Tage & klare Sternennächte Okt–Apr",
          ratings: [2, 2, 2, 2, 1, 0, 0, 0, 1, 2, 2, 2],
        },
      ],
    },
    guides: {
      eyebrow: "Unser Team in Aït Bougmez",
      title: "Unsere Lizenzierten Berg- & Wüstenguides",
      subtitle:
        "Jede Reise wird von marokkanischen Guides geführt, die in den Tälern und Wüsten Ihrer Route aufgewachsen sind.",
      languagesLabel: "Sprachen",
      regionLabel: "Heimatregion",
      verifiedBadge: "Lizenzierter Guide",
      chatGuideCta: "Team Kontaktieren",
    },
    departures: {
      eyebrow: "Kleingruppe Anschließen",
      title: "Offene Kleingruppen-Termine",
      subtitle:
        "Allein oder zu zweit unterwegs? Schließen Sie sich einem festen Kleingruppen-Termin an und teilen Sie Transfer- und Crew-Kosten.",
      guaranteedBadge: "Garantierte Durchführung",
      openBadge: "Offene Gruppe",
      spotsLeftSuffix: "Plätze frei",
      soldOutBadge: "Ausgebucht",
      perPersonLabel: "pro Person",
      joinCta: "Platz Anfragen",
      customDateNote: "Lieber komplett privat zu Ihren Wunschdaten?",
      customDateCta: "Privattermin Planen",
    },
    faq: {
      eyebrow: "Wichtige Antworten",
      title: "Häufig Gestellte Fragen",
      subtitle:
        "Alles Wichtige zu Flughafentransfers, Gepäcktransport, Verpflegung, Alleinreisenden und direkter Buchung.",
      items: [
        {
          q: "Wie funktionieren Transfers ab Marrakesch oder dem Flughafen?",
          a: "Alle Mehrtagesreisen und Privattouren beinhalten Abholung und Rücktransfer direkt an Ihrem Riad, Hotel oder am Flughafen Marrakesch-Menara (RAK).",
        },
        {
          q: "Muss ich beim Trekking mein Hauptgepäck selbst tragen?",
          a: "Nein. Im Hohen Atlas übernehmen Packmaultiere Ihr Hauptgepäck und die Campingausrüstung; im Draa-Tal tragen Kamele alles – Sie gehen nur mit leichtem Tagesrucksack.",
        },
        {
          q: "Sind vegetarische, vegane oder glutenfreie Mahlzeiten möglich?",
          a: "Ja, unsere Bergköche und Gastfamilien kochen täglich frisch und gehen bei rechtzeitiger Mitteilung gern auf alle Ernährungsbedürfnisse ein.",
        },
        {
          q: "Eignen sich die Reisen auch für Alleinreisende oder Familien?",
          a: "Ja! Alleinreisende können privat buchen oder sich offenen Gruppenterminen anschließen. Für Familien passen wir das Tempo im Aït Bougmez-Tal und in der Wüste flexibel an.",
        },
        {
          q: "Welche Kondition erfordert der 7-Tage-M'Goun-Trek (4.071 m)?",
          a: "Der M'Goun ist technisch nicht schwierig, der Gipfeltag dauert jedoch 7–8 Stunden (+1.170 m / -1.470 m). Gute Grundkondition für 5–6-stündige Bergtage ist ideal.",
        },
        {
          q: "Wie laufen Buchung, Anzahlung und Reiseportal ab?",
          a: "Nach Abstimmung Ihres Angebots sichert eine kleine Anzahlung Ihren Termin und schaltet Ihr persönliches Buchungsportal mit Guide-Kontakt, Reiseplan und Voucher frei.",
        },
      ],
    },
    reviews: {
      badgeLabel: "4,9 / 5 Gästebewertung",
      verifiedGuestsSuffix: "Verifizierte Direktgäste · Aït Bougmez & Marrakesch",
      portalTitle: "Teilen Sie Ihre Erfahrung mit Zaki Tours",
      portalSubtitle:
        "Zurück aus dem Atlas oder der Sahara? Schreiben Sie eine verifizierte Bewertung direkt aus Ihrem Reiseportal.",
      ratingLabel: "Gesamtbewertung",
      countryLabel: "Ihr Land / Ihre Stadt",
      countryPlaceholder: "z. B. Zürich, Schweiz oder München, Deutschland",
      quoteLabel: "Ihr Erfahrungsbericht",
      quotePlaceholder:
        "Erzählen Sie anderen Reisenden von Ihrem Guide, den Wegen, dem Essen oder Ihrem Highlight...",
      submitIdle: "Verifizierte Bewertung Senden",
      submitLoading: "Wird gesendet...",
      successTitle: "Vielen Dank für Ihre Bewertung!",
      successBody:
        "Ihr verifiziertes Feedback wurde gespeichert und erscheint nach kurzer Prüfung auf unserer Website.",
      errorFallback: "Bewertung konnte gerade nicht gesendet werden. Bitte erneut versuchen.",
    },
    blog: {
      navLabel: "Reisewissen",
      metaTitle: "Marokko Trekking & Sahara Ratgeber | Zaki Tours",
      metaDescription:
        "Lokales Insiderwissen aus Aït Bougmez: M'Goun vs. Toubkal, Packliste M'Goun-Schlucht, Kameltrekking im Draa-Tal und beste Reisezeiten.",
      eyebrow: "Reisejournal aus Aït Bougmez",
      title: "Hoher Atlas & Sahara Ratgeber",
      subtitle:
        "Praxisnahe Tourentipps, Saisonberatung und kulturelle Einblicke direkt von unserem Bergteam.",
      readArticle: "Artikel Lesen",
      backToBlog: "Alle Ratgeber",
      minRead: "Min. Lesezeit",
      relatedTripLabel: "Passende Reise",
      planSimilarCta: "Ähnliche Route Planen",
    },
    contactDelivery: {
      label: "Wie möchten Sie Ihr PDF erhalten und kontaktiert werden?",
      helper: "Wir erstellen sofort ein PDF Ihrer persönlichen Wunschroute.",
      optionEmail: "Per E-Mail (PDF im Anhang)",
      optionEmailHint: "PDF-Vorschlag direkt in Ihr E-Mail-Postfach",
      optionWhatsApp: "Per WhatsApp",
      optionWhatsAppHint: "Sofortige WhatsApp-Zusammenfassung + PDF-Link",
      optionBoth: "E-Mail & WhatsApp",
      optionBothHint: "PDF per E-Mail plus direkter WhatsApp-Kontakt",
      phoneRequiredError:
        "Bitte geben Sie Ihre WhatsApp-/Telefonnummer an, damit wir Sie dort erreichen können.",
      downloadPdfCta: "Mein Reise-PDF Herunterladen",
      pdfEmailedNotice: "Ihr persönliches Reise-PDF wurde zusätzlich an Ihre E-Mail-Adresse gesendet.",
      pdfReadyWhatsAppNotice:
        "Ihr Reise-PDF ist bereit – laden Sie es unten herunter oder öffnen Sie WhatsApp mit dem Link.",
      preferredContactSummaryLabel: "Bevorzugter Kontakt",
    },
  },
  es: {
    routeMap: {
      eyebrow: "Mapa Interactivo de Ruta",
      title: "Mapa del Recorrido y Perfil de Altitud",
      mapTabLabel: "Ruta por Marruecos y Etapas",
      elevationTitle: "Perfil de Altitud por Etapas Clave",
      maxAltitudeLabel: "Altitud Máxima",
      stopsCountLabel: "puntos clave",
      interactiveHint: "Pulsa en cualquier parada del mapa para ver los detalles de la etapa.",
      altitudeUnit: "m",
    },
    stickyBooking: {
      groupSizeLabel: "Tamaño del Grupo",
      travelersUnit: "viajeros",
      soloUnit: "1 viajero solo",
      perPersonLabel: "Est. por persona",
      totalEstimateLabel: "Total estimado",
      groupSavingsNote: "La tarifa privada se ajusta automáticamente según el tamaño del grupo.",
      reserveCta: "Consultar Fechas y Precio",
      whatsappCta: "Preguntar por WhatsApp",
      downloadTripPdf: "Ficha PDF",
      shareWhatsApp: "Compartir",
      copyLink: "Copiar Enlace",
      copiedLink: "¡Copiado!",
      trustBadges: [
        "Guías Locales Amazigh Titulados",
        "Fechas Privadas Flexibles",
        "Agencia Familiar Directa Sin Intermediarios",
      ],
    },
    filters: {
      searchPlaceholder: "Buscar M'Goun, Bougmez, Draa, BTT...",
      durationAll: "Cualquier Duración",
      durationDay: "1 Día",
      durationMid: "2–5 Días",
      durationLong: "6+ Días",
      difficultyAll: "Cualquier Nivel",
      seasonAll: "Cualquier Época",
      clearFilters: "Limpiar Filtros",
      resultsCount: "viajes encontrados",
      noResults: "Ningún viaje coincide exactamente con estos filtros. Prueba a limpiarlos o crea tu ruta a medida.",
      compareAdd: "Comparar",
      compareAdded: "Seleccionado",
      compareBarTitle: "Comparando viajes",
      compareNow: "Comparar Lado a Lado",
      compareClear: "Limpiar",
      compareModalTitle: "Comparador de Viajes",
      compareMaxHint: "Elige hasta 3 viajes para comparar",
    },
    seasonality: {
      eyebrow: "Cuándo Viajar a Marruecos",
      title: "Guía Estacional del Alto Atlas y Sáhara",
      subtitle:
        "Planifica teniendo en cuenta el deshielo en montaña, la cosecha de rosas en mayo y el clima ideal del desierto de octubre a abril.",
      months: ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"],
      legendBest: "Condiciones Ideales",
      legendGood: "Bueno / Temporada Media",
      legendOff: "Nieve / Calor Intenso",
      rows: [
        {
          id: "mgoun-summits",
          region: "Cumbres del Alto Atlas (M'Goun 4.071 m)",
          highlight: "Puertos despejados y crestas estivales jun–oct",
          ratings: [0, 0, 0, 1, 1, 2, 2, 2, 2, 2, 0, 0],
        },
        {
          id: "ait-bougmez",
          region: "Valle de Aït Bougmez y Cascadas",
          highlight: "Huertos verdes, sombra de nogales y noches frescas",
          ratings: [0, 1, 1, 2, 2, 2, 2, 2, 2, 2, 1, 0],
        },
        {
          id: "mgoun-gorges",
          region: "Gargantas del M'Goun y Valle de las Rosas",
          highlight: "Cosecha de rosas en mayo · caudal ideal jun–oct",
          ratings: [0, 0, 1, 2, 2, 2, 2, 2, 2, 2, 1, 0],
        },
        {
          id: "draa-sahara",
          region: "Valle del Draa, M'Hamid y Sáhara",
          highlight: "Días soleados y vivacs estrellados oct–abr",
          ratings: [2, 2, 2, 2, 1, 0, 0, 0, 1, 2, 2, 2],
        },
      ],
    },
    guides: {
      eyebrow: "Nuestro Equipo en Aït Bougmez",
      title: "Conoce a Nuestros Guías de Montaña y Desierto",
      subtitle:
        "Cada ruta está dirigida por guías marroquíes titulados nacidos en los valles y desiertos que recorrerás.",
      languagesLabel: "Idiomas",
      regionLabel: "Región",
      verifiedBadge: "Guía Local Titulado",
      chatGuideCta: "Hablar con el Equipo",
    },
    departures: {
      eyebrow: "Únete a un Grupo Reducido",
      title: "Próximas Salidas Grupales Abiertas",
      subtitle:
        "¿Viajas solo o en pareja? Únete a una salida programada en grupo reducido para compartir vehículo, muleros y equipo local.",
      guaranteedBadge: "Salida Garantizada",
      openBadge: "Grupo Abierto",
      spotsLeftSuffix: "plazas libres",
      soldOutBadge: "Completo",
      perPersonLabel: "por persona",
      joinCta: "Solicitar Plaza",
      customDateNote: "¿Prefieres fechas 100 % privadas para tu grupo?",
      customDateCta: "Crear Fechas Privadas",
    },
    faq: {
      eyebrow: "Respuestas Prácticas",
      title: "Preguntas Frecuentes",
      subtitle:
        "Detalles claros sobre traslados, transporte de equipaje con mulas o camellos, dieta, viajes en solitario y reservas.",
      items: [
        {
          q: "¿Cómo se organizan los traslados desde Marrakech o el aeropuerto?",
          a: "Todos los circuitos privados incluyen recogida y regreso directo en tu riad, hotel o aeropuerto Marrakech-Menara (RAK) en vehículo privado climatizado o 4x4.",
        },
        {
          q: "¿Tengo que cargar mi equipaje grande en los trekkings?",
          a: "No. En el Alto Atlas las mulas llevan tus bolsas principales y el campamento; en las caravanas del Draa lo llevan los dromedarios. Solo caminas con una mochila ligera de día.",
        },
        {
          q: "¿Ofrecéis menús vegetarianos, veganos o sin gluten?",
          a: "Sí, nuestros cocineros y casas rurales preparan comida marroquí fresca cada día adaptada a cualquier preferencia o alergia avisada previamente.",
        },
        {
          q: "¿Son adecuados los viajes para personas que viajan solas o familias?",
          a: "Sí. Quienes viajan solos pueden reservar en privado o sumarse a un grupo abierto; para familias adaptamos las caminatas en Aït Bougmez y el desierto al ritmo de los niños.",
        },
        {
          q: "¿Qué preparación física requiere el Trek del M'Goun en 7 días (4.071 m)?",
          a: "Es una cima de trekking sin escalada técnica, pero el día de cumbre dura 7–8 horas (+1.170 m / -1.470 m). Conviene tener buena resistencia en jornadas de 5–6 horas.",
        },
        {
          q: "¿Cómo funciona la confirmación y el Portal del Viajero?",
          a: "Una vez aprobado tu presupuesto, un pequeño depósito confirma tus fechas y activa tu Portal de Reservas privado con guía asignado, itinerario y bono imprimible.",
        },
      ],
    },
    reviews: {
      badgeLabel: "Valoración 4,9 / 5",
      verifiedGuestsSuffix: "Viajeros Directos Verificados · Aït Bougmez y Marrakech",
      portalTitle: "Comparte Tu Experiencia con Zaki Tours",
      portalSubtitle:
        "¿Acabas de regresar de las montañas o el desierto? Deja una reseña verificada desde tu portal de viaje.",
      ratingLabel: "Valoración General",
      countryLabel: "Tu Ciudad / País",
      countryPlaceholder: "ej. Madrid, España o Buenos Aires, Argentina",
      quoteLabel: "Tu Opinión",
      quotePlaceholder:
        "Cuéntales a futuros viajeros sobre tu guía, los paisajes, la comida o tu momento favorito...",
      submitIdle: "Enviar Reseña Verificada",
      submitLoading: "Enviando...",
      successTitle: "¡Gracias por tu reseña!",
      successBody:
        "Hemos recibido tu opinión verificada y se publicará en la web tras una breve revisión de nuestro equipo.",
      errorFallback: "No pudimos enviar tu reseña ahora mismo. Inténtalo de nuevo.",
    },
    blog: {
      navLabel: "Guías",
      metaTitle: "Guías de Trekking en el Atlas y Sáhara | Zaki Tours",
      metaDescription:
        "Consejos locales desde Aït Bougmez: M'Goun vs Toubkal, equipo para las gargantas del M'Goun, caravanas del Draa y mejor época.",
      eyebrow: "Diario de Campo Local",
      title: "Guías de Viaje Alto Atlas y Sáhara",
      subtitle:
        "Consejos prácticos de montaña, estaciones y cultura amazigh escritos desde nuestra casa en Aït Bougmez.",
      readArticle: "Leer Guía",
      backToBlog: "Todas las Guías",
      minRead: "min de lectura",
      relatedTripLabel: "Viaje Recomendado",
      planSimilarCta: "Planificar Esta Ruta",
    },
    contactDelivery: {
      label: "¿Cómo prefieres recibir tu PDF y que te contactemos?",
      helper: "Generamos al instante un PDF con el resumen de tu viaje a medida.",
      optionEmail: "Por Correo (PDF Adjunto)",
      optionEmailHint: "Recibe la propuesta en PDF directamente en tu bandeja",
      optionWhatsApp: "Por WhatsApp",
      optionWhatsAppHint: "Resumen inmediato por WhatsApp + enlace al PDF",
      optionBoth: "Correo y WhatsApp",
      optionBothHint: "PDF enviado por correo más atención rápida en WhatsApp",
      phoneRequiredError:
        "Introduce tu número de WhatsApp / teléfono para que podamos contactarte por ahí.",
      downloadPdfCta: "Descargar Mi Propuesta PDF",
      pdfEmailedNotice: "También hemos enviado tu propuesta en PDF a tu correo electrónico.",
      pdfReadyWhatsAppNotice:
        "Tu PDF personalizado está listo: descárgalo abajo o abre WhatsApp con el resumen y enlace.",
      preferredContactSummaryLabel: "Contacto Preferido",
    },
  },
  zh: {
    routeMap: {
      eyebrow: "交互式路线地图",
      title: "行程路线图与海拔剖面",
      mapTabLabel: "摩洛哥线路与关键节点",
      elevationTitle: "核心赛段海拔变化曲线",
      maxAltitudeLabel: "最高海拔",
      stopsCountLabel: "个核心节点",
      interactiveHint: "点击地图上任意途经点即可预览当地海拔与行程亮点。",
      altitudeUnit: "米",
    },
    stickyBooking: {
      groupSizeLabel: "出行人数",
      travelersUnit: "位旅客",
      soloUnit: "1 位独行旅客",
      perPersonLabel: "预估人均",
      totalEstimateLabel: "预估总价",
      groupSavingsNote: "人数越多，私人包团人均费用自动更优。",
      reserveCta: "咨询档期与报价",
      whatsappCta: "WhatsApp 咨询",
      downloadTripPdf: "单团 PDF",
      shareWhatsApp: "分享",
      copyLink: "复制链接",
      copiedLink: "已复制！",
      trustBadges: [
        "当地持证阿马齐格向导",
        "私人日期灵活可调",
        "本土家族直营 · 无中间商",
      ],
    },
    filters: {
      searchPlaceholder: "搜索姆贡峰、布格梅兹、德拉河谷、骑行...",
      durationAll: "全部天数",
      durationDay: "1 天",
      durationMid: "2–5 天",
      durationLong: "6 天以上",
      difficultyAll: "全部难度",
      seasonAll: "全部季节",
      clearFilters: "重置筛选",
      resultsCount: "条匹配行程",
      noResults: "暂无完全匹配当前条件的行程，请重置筛选或前往私人定制。",
      compareAdd: "对比",
      compareAdded: "已选对比",
      compareBarTitle: "正在对比行程",
      compareNow: "并排对比",
      compareClear: "清空",
      compareModalTitle: "多条行程并排对比",
      compareMaxHint: "最多可选择 3 条行程并排对比",
    },
    seasonality: {
      eyebrow: "摩洛哥最佳旅行时间",
      title: "高阿特拉斯山与撒哈拉季节指南",
      subtitle:
        "结合高山融雪窗口、5 月玫瑰谷花期与秋冬撒哈拉舒适星空季，合理规划您的理想出发月份。",
      months: ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"],
      legendBest: "最佳季节",
      legendGood: "适宜 / 过渡季",
      legendOff: "积雪 / 酷热",
      rows: [
        {
          id: "mgoun-summits",
          region: "高阿特拉斯主峰（姆贡峰 4,071米）",
          highlight: "6–10 月山口无雪，冲顶视野最清晰",
          ratings: [0, 0, 0, 1, 1, 2, 2, 2, 2, 2, 0, 0],
        },
        {
          id: "ait-bougmez",
          region: "艾特布格梅兹山谷与瀑布",
          highlight: "果园葱郁、核桃树荫清凉，夏夜舒爽",
          ratings: [0, 1, 1, 2, 2, 2, 2, 2, 2, 2, 1, 0],
        },
        {
          id: "mgoun-gorges",
          region: "姆贡大峡谷与玫瑰谷",
          highlight: "5 月玫瑰丰收 · 6–10 月峡谷涉水水位理想",
          ratings: [0, 0, 1, 2, 2, 2, 2, 2, 2, 2, 1, 0],
        },
        {
          id: "draa-sahara",
          region: "德拉河谷、姆哈米德与撒哈拉",
          highlight: "10 月至次年 4 月晴暖宜人，星空营地绝佳",
          ratings: [2, 2, 2, 2, 1, 0, 0, 0, 1, 2, 2, 2],
        },
      ],
    },
    guides: {
      eyebrow: "艾特布格梅兹本土向导团队",
      title: "认识我们的持证高山与沙漠向导",
      subtitle:
        "每一段旅程都由成长于当地山谷与沙漠的摩洛哥持证向导带队，为您提供安全可靠的专业陪伴。",
      languagesLabel: "语言",
      regionLabel: "熟悉区域",
      verifiedBadge: "当地持证向导",
      chatGuideCta: "联系向导团队",
    },
    departures: {
      eyebrow: "加入精品小团",
      title: "近期开放拼团排期",
      subtitle:
        "独行或双人出行？加入我们定期开放的精品小团，与志同道合的旅伴分摊专车、骡队与后勤费用。",
      guaranteedBadge: "保证发团",
      openBadge: "开放报名",
      spotsLeftSuffix: "个余位",
      soldOutBadge: "已满员",
      perPersonLabel: "每位",
      joinCta: "申请余位",
      customDateNote: "更希望按自己的日期独立成团？",
      customDateCta: "定制私人日期",
    },
    faq: {
      eyebrow: "行前必读",
      title: "常见问题解答",
      subtitle:
        "关于马拉喀什接送、骡队/骆驼托运行李、饮食安排、独行出行及预订流程的实用说明。",
      items: [
        {
          q: "马拉喀什酒店与机场接送如何安排？",
          a: "所有多日行程与私人一日游均包含马拉喀什老城庭院、酒店或梅纳拉机场（RAK）的空调专车或越野车门对门接送。",
        },
        {
          q: "阿特拉斯山或撒哈拉徒步期间需要自己背大件行李吗？",
          a: "不需要。高阿特拉斯徒步（如姆贡峰与艾特布格梅兹）由骡队驮运大包与营地装备；德拉河谷沙漠线由骆驼商队驮运，您只需背轻便随身小包。",
        },
        {
          q: "可以安排素食、纯素或无麸质餐食吗？",
          a: "可以。我们的山村东道主与随队厨师每日现做摩洛哥热食，提前告知即可贴心安排素食塔吉锅、扁豆汤、鲜蔬沙拉及过敏回避餐。",
        },
        {
          q: "独行旅客或带孩子的家庭适合参加吗？",
          a: "非常适合。独行旅客可定制独立团或加入开放小团；亲子家庭推荐艾特布格梅兹山谷漫游与私家沙漠线，每日步行时长均可灵活放缓。",
        },
        {
          q: "参加姆贡峰 7 天徒步（4,071米）需要什么体能水平？",
          a: "姆贡峰属于非技术型徒步雪山，但冲顶日需徒步约 7–8 小时（+1,170米 / -1,470米），建议具备良好有氧基础并适应每日 5–6 小时山地徒步。",
        },
        {
          q: "预订确认与旅客专属门户是如何运作的？",
          a: "确定方案与报价后，支付少量定金即可锁定档期，并获发专属旅客门户链接与 PIN 码，随时查看日程、向导联系、余额及打印凭证。",
        },
      ],
    },
    reviews: {
      badgeLabel: "4.9 / 5 旅客综合好评",
      verifiedGuestsSuffix: "直客真实评价 · 艾特布格梅兹 & 马拉喀什",
      portalTitle: "分享您的 Zaki Tours 旅程体验",
      portalSubtitle:
        "刚结束山谷或沙漠之旅？直接通过您的预订门户提交真实评价，帮助更多旅行者了解我们。",
      ratingLabel: "综合评分",
      countryLabel: "您的国家 / 城市",
      countryPlaceholder: "例如：上海，中国 或 新加坡",
      quoteLabel: "您的旅行评价",
      quotePlaceholder:
        "分享您对向导服务、徒步路线、地道美食或最难忘瞬间的感受……",
      submitIdle: "提交真实评价",
      submitLoading: "提交中...",
      successTitle: "感谢您的宝贵评价！",
      successBody: "我们已收到您的真实评价，经团队审核后将展示在网站上。",
      errorFallback: "暂时无法提交评价，请稍后重试。",
    },
    blog: {
      navLabel: "攻略",
      metaTitle: "摩洛哥阿特拉斯徒步与撒哈拉攻略 | Zaki Tours",
      metaDescription:
        "来自艾特布格梅兹的本土深度攻略：姆贡峰与图卜卡勒峰对比、姆贡大峡谷涉水装备清单、德拉河谷骆驼商队与最佳季节。",
      eyebrow: "本土行者日志",
      title: "高阿特拉斯与撒哈拉旅行攻略",
      subtitle:
        "由艾特布格梅兹家族团队亲笔撰写的实战徒步指南、季节规划与阿马齐格文化解读。",
      readArticle: "阅读攻略",
      backToBlog: "返回全部攻略",
      minRead: "分钟阅读",
      relatedTripLabel: "推荐对应行程",
      planSimilarCta: "咨询定制同款路线",
    },
    contactDelivery: {
      label: "您希望如何接收定制方案 PDF 及与我们联系？",
      helper: "提交后系统将立即为您生成专属定制行程 PDF 文档。",
      optionEmail: "通过邮件（附 PDF 方案）",
      optionEmailHint: "将专属 PDF 方案直接发送至您的电子邮箱",
      optionWhatsApp: "通过 WhatsApp",
      optionWhatsAppHint: "即时生成 WhatsApp 行程摘要与 PDF 下载链接",
      optionBoth: "邮件 + WhatsApp 同步",
      optionBothHint: "邮箱查收 PDF 附件，并通过 WhatsApp 快速沟通",
      phoneRequiredError: "请填写您的 WhatsApp 或联系电话，方便我们通过该方式联系您。",
      downloadPdfCta: "下载我的定制行程 PDF",
      pdfEmailedNotice: "您的专属定制行程 PDF 已同步发送至您的电子邮箱。",
      pdfReadyWhatsAppNotice:
        "您的定制行程 PDF 已生成，可直接点击下方下载，或一键打开 WhatsApp 发送摘要与 PDF 链接。",
      preferredContactSummaryLabel: "首选联系方式",
    },
  },
};

export function getGrowthDict(locale: Locale): GrowthDict {
  return GROWTH_DICTS[locale] || GROWTH_DICTS.en;
}
