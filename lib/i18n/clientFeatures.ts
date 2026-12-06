import type { Locale } from "@/lib/i18n/config";
import type { ClientFeaturesDictionary } from "@/lib/i18n/types";

export const clientFeaturesDicts: Record<Locale, ClientFeaturesDictionary> = {
  en: {
    currency: {
      settledInEur: "settled in EUR",
    },
    readiness: {
      difficultyLabel: "Difficulty",
      maxAltitudeLabel: "Max Altitude",
      bestSeasonsLabel: "Best Seasons",
      gearButton: "Packing & Gear Checklist",
      gearDrawerTitle: "Packing & Mountain Gear Checklist",
      gearDrawerSubtitle:
        "Recommended essentials for High Atlas & Sahara conditions. Your checkmarks save automatically on this device.",
      gearProgressLabel: "packed",
      copyList: "Copy List",
      copiedList: "Copied!",
      printList: "Print List",
      resetList: "Reset",
      close: "Close",
      levels: {
        easy: "Easy",
        moderate: "Moderate",
        challenging: "Challenging",
        expert: "Expert",
      },
      seasons: {
        spring: "Spring",
        summer: "Summer",
        autumn: "Autumn",
        winter: "Winter",
      },
    },
    customTrip: {
      metaTitle: "Custom Trip Builder | Zaki Tours & Adventures",
      metaDescription:
        "Design your tailor-made Morocco itinerary combining Aït Bougmez, M'Goun, Valley of Roses, Draa Valley & M'Hamid Desert with an indicative EUR estimate.",
      bannerEyebrow: "Tailor-Made Journeys",
      bannerTitle: "Design Your Own Atlas & Sahara Route",
      bannerSubtitle:
        "Combine Aït Bougmez Valley, M'Goun passes, Rose Valley, and Draa Desert dunes at your own pace with a preliminary price estimate.",
      bannerCta: "Build My Custom Trip",
      eyebrow: "Interactive Trip Builder",
      title: "Craft Your Custom Morocco Adventure",
      subtitle:
        "Configure your hub, zones, pace, stays, and group in 4 quick steps to receive a tailored proposal from our Aït Bougmez family team.",
      stepLabel: "Step",
      steps: {
        regions: "Route & Dates",
        pace: "Pace & Style",
        stay: "Accommodation",
        details: "Group & Contact",
      },
      hubLabel: "Start & End Hub",
      hubs: [
        { id: "marrakech", label: "Marrakech", hint: "Default hub · airport & medina pickup" },
        { id: "ouarzazate", label: "Ouarzazate", hint: "Gateway to Draa & Valley of Roses" },
        { id: "ait-bougmez", label: "Azilal / Aït Bougmez", hint: "Direct High Atlas valley meet" },
        { id: "custom-hub", label: "Other / Split Cities", hint: "Specify pickup & drop-off in notes" },
      ],
      regionsPrompt: "Which destinations & zones would you like to combine? (Select one or more)",
      durationLabel: "Trip Duration",
      daysUnit: "Days",
      travelMonthLabel: "Preferred Month or Approximate Dates",
      travelMonthPlaceholder: "e.g. October 2026 or mid-April",
      dateFlexibilityLabel: "Date Flexibility",
      dateFlexibilities: [
        { id: "flexible", label: "Flexible (± few days)" },
        { id: "exact", label: "Exact Dates" },
        { id: "open", label: "Open to Season Advice" },
      ],
      durationWarningTitle: "Route pacing tip",
      durationWarningBody:
        "Your selected zones cover substantial mountain or desert travel distances. We gently recommend at least {days} days so the journey feels unhurried and rewarding.",
      durationWarningAction: "Adjust to {days} Days",
      pacePrompt: "Choose your preferred pace & activity level",
      accommodationPrompt: "Choose your preferred accommodation style",
      adultsLabel: "Adults",
      childrenLabel: "Children (under 12)",
      estimateLabel: "Preliminary Total Estimate",
      estimateNote:
        "Preliminary indicative range based on duration, group size, pace & stays. Final itinerary and price are confirmed personally by Zaki Tours.",
      preliminaryBadge: "Preliminary Estimate · Confirmed by Zaki Tours",
      nameLabel: "Full Name *",
      emailLabel: "Email Address *",
      whatsappLabel: "WhatsApp / Phone Number",
      dietaryLabel: "Dietary Requirements",
      dietaryPlaceholder: "e.g. Vegetarian, gluten-free, nut allergy, or no restrictions",
      notesLabel: "Special Wishes or Route Notes",
      notesPlaceholder:
        "Hotel/riad pickup details, photography interests, family pace, extra Marrakech nights, or specific peaks...",
      summaryTitle: "Your Custom Trip Summary",
      hubSummaryLabel: "Start / End Hub",
      zonesSummaryLabel: "Zones",
      datesSummaryLabel: "Timing",
      paceSummaryLabel: "Pace",
      staySummaryLabel: "Stay Style",
      dietarySummaryLabel: "Dietary / Notes",
      back: "Back",
      next: "Continue",
      submitIdle: "Request My Custom Itinerary",
      submitLoading: "Sending Custom Plan...",
      selectRegionError: "Please select at least one destination zone to continue.",
      invalidContactError: "Please enter your full name and a valid email address.",
      regions: [
        {
          id: "ait-bougmez",
          label: "Aït Bougmez Valley",
          hint: "Happy Valley · Sidi Moussa granary, orchards & Amazigh villages",
        },
        {
          id: "mgoun-tarkedit",
          label: "M'Goun & Tarkedit",
          hint: "Tarkedit Plateau (2,900 m) & Mount M'Goun summit (4,071 m)",
        },
        {
          id: "mgoun-gorges-roses",
          label: "M'Goun Gorges & Valley of Roses",
          hint: "Limestone canyon crossings, Aguerzegua & Kelaa M'Gouna",
        },
        {
          id: "draa-mhamid-desert",
          label: "Draa Valley & M'Hamid Desert",
          hint: "Camel caravan, Nesrate & Rgabi dunes, Oulad Driss oasis",
        },
        {
          id: "ouarzazate-ounila",
          label: "Ouarzazate / Aït Ben Haddou / Ounila",
          hint: "Tizi n'Tichka, UNESCO ksar, Kasbah Telouet & red valleys",
        },
      ],
      paces: [
        {
          id: "relaxed-valley",
          label: "Relaxed Valley & Culture",
          description:
            "Gentle Amazigh village walks, walnut-tree lunches, kasbah visits, and unhurried scenic drives.",
        },
        {
          id: "desert-caravan",
          label: "Desert Caravan & Bivouac",
          description:
            "Walking at camel pace across Draa dunes, ancient ksour, and starry Saharan nomad camps.",
        },
        {
          id: "high-altitude-trekking",
          label: "High-Altitude Trekking",
          description:
            "Full-day High Atlas passes & peaks (up to 4,071 m) with pack mules, mountain cook, and camp crew.",
        },
      ],
      accommodations: [
        {
          id: "gite-auberge",
          label: "Gîte / Auberge",
          description:
            "Warm family-run Amazigh guesthouses and village auberges with homemade Moroccan meals.",
        },
        {
          id: "camp-bivouac",
          label: "Camp / Bivouac",
          description:
            "Starry desert bivouacs and alpine trekking tent camps immersed in Atlas & Sahara nature.",
        },
        {
          id: "riad-kasbah",
          label: "Riad / Kasbah",
          description:
            "Hand-picked boutique riads, heritage kasbahs, and comfort ensuite desert lodges.",
        },
        {
          id: "mixed",
          label: "Mixed",
          description:
            "Best of both worlds: authentic gîtes or bivouacs on trail days and charming riads/kasbahs in towns.",
        },
      ],
    },
    bookingPortal: {
      metaTitle: "Client Booking Portal | Zaki Tours & Adventures",
      eyebrow: "Private Traveler Portal",
      unlockTitle: "Access Your Trip Details",
      unlockSubtitle:
        "Enter the 4-digit Booking PIN sent with your confirmation to view your itinerary, balance, guide contact, and printable voucher.",
      bookingCodeLabel: "Booking Reference",
      pinLabel: "4-Digit Booking PIN",
      pinPlaceholder: "e.g. 4821",
      unlockButton: "Unlock My Trip",
      unlockingButton: "Verifying PIN...",
      invalidPinError:
        "Invalid booking reference or PIN. Please check your confirmation message or contact us on WhatsApp.",
      rateLimitError:
        "Too many PIN attempts. Please wait a few minutes before trying again.",
      needHelpPrompt: "Need your PIN or have a question before departure?",
      statusLabels: {
        confirmed: "Confirmed",
        in_progress: "Trip In Progress",
        completed: "Completed",
        cancelled: "Cancelled",
      },
      tripDatesLabel: "Travel Dates",
      travelersLabel: "Travelers",
      financialTitle: "Financial Summary",
      totalPriceLabel: "Total Trip Price",
      depositPaidLabel: "Deposit Paid",
      balanceDueLabel: "Remaining Balance Due",
      paidInFull: "Paid in Full",
      guideTitle: "Your Assigned Local Guide",
      guideLanguagesLabel: "Languages",
      guideRegionLabel: "Base Region",
      guideWhatsappCta: "Message Guide on WhatsApp",
      guideFallbackBio:
        "Certified local Amazigh mountain & desert specialist born and raised in the High Atlas, dedicated to your safety and authentic Moroccan hospitality.",
      itineraryTitle: "Day-by-Day Itinerary",
      packingTitle: "Interactive Packing Checklist",
      packingSubtitle:
        "Tailored for High Atlas & Sahara weather — your progress is saved automatically on this device.",
      notesTitle: "Pickup & Special Trip Notes",
      printVoucherCta: "Download / Print Voucher",
      voucherHeaderNote: "Official Travel Confirmation & Voucher",
      lockPortalCta: "Lock Portal",
      demoHint: "Demo bookings available: ZT-4829KM (PIN 4821) or ZT-7391AB (PIN 7390)",
    },
    gallery: {
      metaTitle: "Photo Gallery | High Atlas, Aït Bougmez & Sahara | Zaki Tours",
      metaDescription:
        "Browse authentic field photographs from Zaki Tours & Adventures across the High Atlas Mountains, Aït Bougmez Valley, Amazigh villages, and Sahara Desert.",
      eyebrow: "Real Moments From the Field",
      title: "Morocco Through Our Guides' Lens",
      subtitle:
        "Unfiltered photographs from our mountain trails, Aït Bougmez earthen villages, coastal camps, and Sahara dune crossings.",
      allFilter: "All Photos",
      photoCountLabel: "photos",
      closeLightbox: "Close viewer",
      previousPhoto: "Previous photo",
      nextPhoto: "Next photo",
      viewRelatedExcursion: "View Related Excursion",
      exploreExcursionsCta: "Explore Excursions",
      planTripCta: "Plan This Experience",
      keyboardHint: "Use ← → arrow keys or Esc",
    },
    catalog: {
      metaTitle: "Tour Catalog PDF | Zaki Tours & Adventures",
      metaDescription:
        "Download or print the official Zaki Tours & Adventures Morocco trekking, desert, and cultural tour brochure as a PDF.",
      downloadButton: "Download PDF Catalog",
      printButton: "Save / Download PDF",
      backToExcursions: "Back to Excursions",
      coverEyebrow: "Official Tour Brochure",
      coverTitle: "Morocco Journeys Across Atlas & Sahara",
      coverSubtitle:
        "Handcrafted High Atlas treks, Amazigh village discoveries, Sahara camel caravans, and private circuits guided by our Aït Bougmez family team.",
      tocTitle: "Journeys Inside This Catalog",
      allTripsFilter: "All Trips",
      fullItineraryLabel: "Full Itineraries",
      compactViewLabel: "Compact Overview",
      showPricesLabel: "Show Prices",
      printHint:
        "Tip: In the print dialog, choose “Save as PDF” and enable “Background graphics” for full Forest & Gold brochure colors.",
      tripsIncludedLabel: "trips selected",
      contactCoverTitle: "Tailor Any Journey to Your Dates",
      contactCoverSubtitle:
        "Every itinerary in this brochure can be privately adapted to your group size, walking pace, and preferred accommodation style.",
      directBookingNote: "Direct Local Agency · Aït Bougmez & Marrakech, Morocco",
    },
  },
  fr: {
    currency: {
      settledInEur: "règlement en EUR",
    },
    readiness: {
      difficultyLabel: "Difficulté",
      maxAltitudeLabel: "Altitude Max",
      bestSeasonsLabel: "Meilleures Saisons",
      gearButton: "Liste d'Équipement",
      gearDrawerTitle: "Liste de Préparation & Équipement",
      gearDrawerSubtitle:
        "Indispensables recommandés pour le Haut Atlas et le Sahara. Vos coches sont sauvegardées automatiquement.",
      gearProgressLabel: "préparés",
      copyList: "Copier la Liste",
      copiedList: "Copié !",
      printList: "Imprimer",
      resetList: "Réinitialiser",
      close: "Fermer",
      levels: {
        easy: "Facile",
        moderate: "Modéré",
        challenging: "Soutenu",
        expert: "Expert",
      },
      seasons: {
        spring: "Printemps",
        summer: "Été",
        autumn: "Automne",
        winter: "Hiver",
      },
    },
    customTrip: {
      metaTitle: "Créer Votre Voyage Sur Mesure | Zaki Tours & Adventures",
      metaDescription:
        "Concevez votre circuit privé combinant Aït Bougmez, M'Goun, Vallée des Roses, Vallée du Drâa et désert de M'Hamid avec estimation en EUR.",
      bannerEyebrow: "Voyages Sur Mesure",
      bannerTitle: "Créez Votre Propre Circuit Atlas & Sahara",
      bannerSubtitle:
        "Combinez Aït Bougmez, cols du M'Goun, Vallée des Roses et dunes du Drâa à votre rythme avec une estimation préliminaire.",
      bannerCta: "Créer Mon Voyage",
      eyebrow: "Configurateur de Voyage",
      title: "Composez Votre Aventure Marocaine",
      subtitle:
        "Configurez votre ville de départ, vos régions, votre rythme et vos hébergements en 4 étapes pour recevoir une proposition de notre équipe d'Aït Bougmez.",
      stepLabel: "Étape",
      steps: {
        regions: "Itinéraire & Dates",
        pace: "Rythme & Style",
        stay: "Hébergement",
        details: "Groupe & Contact",
      },
      hubLabel: "Ville de Départ & Retour",
      hubs: [
        { id: "marrakech", label: "Marrakech", hint: "Point de départ par défaut · aéroport & médina" },
        { id: "ouarzazate", label: "Ouarzazate", hint: "Porte du Drâa et de la Vallée des Roses" },
        { id: "ait-bougmez", label: "Azilal / Aït Bougmez", hint: "Rendez-vous direct en vallée du Haut Atlas" },
        { id: "custom-hub", label: "Autre / Villes Différentes", hint: "Précisez vos villes dans les notes" },
      ],
      regionsPrompt: "Quelles destinations et zones souhaitez-vous combiner ? (Choix multiple)",
      durationLabel: "Durée du Séjour",
      daysUnit: "Jours",
      travelMonthLabel: "Mois ou Dates Approximatives",
      travelMonthPlaceholder: "ex. Octobre 2026 ou mi-avril",
      dateFlexibilityLabel: "Flexibilité des Dates",
      dateFlexibilities: [
        { id: "flexible", label: "Flexible (± quelques jours)" },
        { id: "exact", label: "Dates Fixes" },
        { id: "open", label: "Ouvert aux Conseils Saison" },
      ],
      durationWarningTitle: "Conseil de rythme d'itinéraire",
      durationWarningBody:
        "Les zones choisies représentent de belles distances entre montagnes et désert. Nous conseillons idéalement au moins {days} jours pour voyager sans précipitation.",
      durationWarningAction: "Passer à {days} Jours",
      pacePrompt: "Choisissez votre rythme et niveau d'activité",
      accommodationPrompt: "Choisissez votre style d'hébergement",
      adultsLabel: "Adultes",
      childrenLabel: "Enfants (-12 ans)",
      estimateLabel: "Estimation Préliminaire Totale",
      estimateNote:
        "Estimation indicative préliminaire selon la durée, le groupe, le rythme et les hébergements. Devis final confirmé personnellement par Zaki Tours.",
      preliminaryBadge: "Estimation Préliminaire · Confirmée par Zaki Tours",
      nameLabel: "Nom Complet *",
      emailLabel: "Adresse E-mail *",
      whatsappLabel: "Numéro WhatsApp / Téléphone",
      dietaryLabel: "Régime Alimentaire / Allergies",
      dietaryPlaceholder: "ex. Végétarien, sans gluten, allergie aux noix ou aucun",
      notesLabel: "Envies Particulières ou Remarques",
      notesPlaceholder:
        "Lieu de prise en charge, envies photo, rythme familial, nuits supplémentaires à Marrakech...",
      summaryTitle: "Récapitulatif de Votre Voyage Sur Mesure",
      hubSummaryLabel: "Départ / Retour",
      zonesSummaryLabel: "Zones",
      datesSummaryLabel: "Période",
      paceSummaryLabel: "Rythme",
      staySummaryLabel: "Hébergement",
      dietarySummaryLabel: "Régime / Notes",
      back: "Retour",
      next: "Continuer",
      submitIdle: "Demander Mon Itinéraire Sur Mesure",
      submitLoading: "Envoi en cours...",
      selectRegionError: "Veuillez sélectionner au moins une zone pour continuer.",
      invalidContactError: "Veuillez saisir votre nom complet et une adresse e-mail valide.",
      regions: [
        {
          id: "ait-bougmez",
          label: "Vallée d'Aït Bougmez",
          hint: "Vallée Heureuse · Grenier Sidi Moussa, vergers & villages amazighs",
        },
        {
          id: "mgoun-tarkedit",
          label: "M'Goun & Tarkedit",
          hint: "Plateau de Tarkedit (2 900 m) & sommet du M'Goun (4 071 m)",
        },
        {
          id: "mgoun-gorges-roses",
          label: "Gorges du M'Goun & Vallée des Roses",
          hint: "Traversée des canyons calcaires, Aguerzegua & Kelaa M'Gouna",
        },
        {
          id: "draa-mhamid-desert",
          label: "Vallée du Drâa & Désert de M'Hamid",
          hint: "Méharée, dunes de Nesrate & Rgabi, palmeraie d'Oulad Driss",
        },
        {
          id: "ouarzazate-ounila",
          label: "Ouarzazate / Aït Ben Haddou / Ounila",
          hint: "Tizi n'Tichka, ksar UNESCO, Kasbah Telouet & vallées rouges",
        },
      ],
      paces: [
        {
          id: "relaxed-valley",
          label: "Vallée & Culture en Douceur",
          description:
            "Balades accessibles dans les villages amazighs, déjeuners sous les noyers, kasbahs et routes panoramiques.",
        },
        {
          id: "desert-caravan",
          label: "Caravane Désert & Bivouac",
          description:
            "Marche au rythme des dromadaires dans les dunes du Drâa, anciens ksour et bivouacs étoilés.",
        },
        {
          id: "high-altitude-trekking",
          label: "Trek Haute Altitude",
          description:
            "Journées soutenues sur les cols et sommets du Haut Atlas (jusqu'à 4 071 m) avec muletiers et cuisinier.",
        },
      ],
      accommodations: [
        {
          id: "gite-auberge",
          label: "Gîte / Auberge",
          description:
            "Maisons d'hôtes familiales amazighes et auberges de village avec cuisine marocaine maison.",
        },
        {
          id: "camp-bivouac",
          label: "Camp / Bivouac",
          description:
            "Bivouacs étoilés dans le désert et camps sous tente en montagne au plus près de la nature.",
        },
        {
          id: "riad-kasbah",
          label: "Riad / Kasbah",
          description:
            "Riads de charme sélectionnés, kasbahs historiques et camps confort au désert.",
        },
        {
          id: "mixed",
          label: "Mixte",
          description:
            "Le meilleur des deux mondes : gîtes ou bivouacs sur les sentiers et riads/kasbahs en ville.",
        },
      ],
    },
    bookingPortal: {
      metaTitle: "Espace Voyageur | Zaki Tours & Adventures",
      eyebrow: "Portail Privé Voyageur",
      unlockTitle: "Accédez à Votre Carnet de Voyage",
      unlockSubtitle:
        "Saisissez le code PIN à 4 chiffres reçu lors de votre confirmation pour consulter votre itinéraire, solde, guide et bon de voyage.",
      bookingCodeLabel: "Référence de Réservation",
      pinLabel: "Code PIN à 4 Chiffres",
      pinPlaceholder: "ex. 4821",
      unlockButton: "Ouvrir Mon Voyage",
      unlockingButton: "Vérification...",
      invalidPinError:
        "Référence ou code PIN invalide. Vérifiez votre confirmation ou contactez-nous sur WhatsApp.",
      rateLimitError:
        "Trop de tentatives. Veuillez patienter quelques minutes avant de réessayer.",
      needHelpPrompt: "Besoin de votre code PIN ou d'une précision avant le départ ?",
      statusLabels: {
        confirmed: "Confirmé",
        in_progress: "Voyage en Cours",
        completed: "Terminé",
        cancelled: "Annulé",
      },
      tripDatesLabel: "Dates du Voyage",
      travelersLabel: "Voyageurs",
      financialTitle: "Récapitulatif Financier",
      totalPriceLabel: "Prix Total du Séjour",
      depositPaidLabel: "Acompte Versé",
      balanceDueLabel: "Solde Restant Dû",
      paidInFull: "Soldé",
      guideTitle: "Votre Guide Local Dédié",
      guideLanguagesLabel: "Langues Parlées",
      guideRegionLabel: "Région de Base",
      guideWhatsappCta: "Contacter le Guide sur WhatsApp",
      guideFallbackBio:
        "Spécialiste local amazigh diplômé de montagne et du désert, né dans le Haut Atlas, dédié à votre sécurité et à l'hospitalité marocaine.",
      itineraryTitle: "Itinéraire Jour par Jour",
      packingTitle: "Check-list de Préparation",
      packingSubtitle:
        "Adaptée au climat du Haut Atlas et du Sahara — vos coches sont enregistrées sur cet appareil.",
      notesTitle: "Prise en Charge & Notes Utiles",
      printVoucherCta: "Télécharger / Imprimer le Bon",
      voucherHeaderNote: "Confirmation Officielle & Bon de Voyage",
      lockPortalCta: "Verrouiller",
      demoHint: "Réservations démo : ZT-4829KM (PIN 4821) ou ZT-7391AB (PIN 7390)",
    },
    gallery: {
      metaTitle: "Galerie Photo | Haut Atlas, Aït Bougmez & Sahara | Zaki Tours",
      metaDescription:
        "Découvrez nos photographies authentiques sur le terrain : Haut Atlas, vallée d'Aït Bougmez, villages amazighs et dunes du Sahara.",
      eyebrow: "Instants Réels sur le Terrain",
      title: "Le Maroc à Travers l'Objectif de Nos Guides",
      subtitle:
        "Photographies authentiques de nos sentiers de montagne, villages en terre d'Aït Bougmez, bivouacs côtiers et traversées du Sahara.",
      allFilter: "Toutes les Photos",
      photoCountLabel: "photos",
      closeLightbox: "Fermer",
      previousPhoto: "Photo précédente",
      nextPhoto: "Photo suivante",
      viewRelatedExcursion: "Voir l'Excursion Associée",
      exploreExcursionsCta: "Découvrir Nos Excursions",
      planTripCta: "Organiser Ce Voyage",
      keyboardHint: "Flèches ← → ou Échap",
    },
    catalog: {
      metaTitle: "Catalogue PDF des Circuits | Zaki Tours & Adventures",
      metaDescription:
        "Téléchargez ou imprimez en PDF la brochure officielle des treks, circuits désert et voyages culturels de Zaki Tours & Adventures.",
      downloadButton: "Télécharger le Catalogue PDF",
      printButton: "Enregistrer / Télécharger PDF",
      backToExcursions: "Retour aux Excursions",
      coverEyebrow: "Brochure Officielle des Voyages",
      coverTitle: "Voyages au Maroc Entre Atlas & Sahara",
      coverSubtitle:
        "Treks dans le Haut Atlas, découvertes de villages amazighs, méharées au Sahara et circuits privés encadrés par notre équipe familiale d'Aït Bougmez.",
      tocTitle: "Sommaire des Circuits",
      allTripsFilter: "Tous les Voyages",
      fullItineraryLabel: "Itinéraires Complets",
      compactViewLabel: "Vue Synthétique",
      showPricesLabel: "Afficher les Tarifs",
      printHint:
        "Astuce : dans la fenêtre d'impression, choisissez « Enregistrer au format PDF » et activez « Graphiques d'arrière-plan ».",
      tripsIncludedLabel: "circuits sélectionnés",
      contactCoverTitle: "Adaptez Chaque Voyage à Vos Dates",
      contactCoverSubtitle:
        "Chaque itinéraire de cette brochure est modulable en privé selon votre groupe, votre rythme de marche et vos envies d'hébergement.",
      directBookingNote: "Agence Locale Directe · Aït Bougmez & Marrakech, Maroc",
    },
  },
  de: {
    currency: {
      settledInEur: "Abrechnung in EUR",
    },
    readiness: {
      difficultyLabel: "Schwierigkeit",
      maxAltitudeLabel: "Max. Höhe",
      bestSeasonsLabel: "Beste Reisezeit",
      gearButton: "Pack- & Ausrüstungsliste",
      gearDrawerTitle: "Pack- & Bergausrüstungsliste",
      gearDrawerSubtitle:
        "Empfohlene Ausrüstung für den Hohen Atlas & die Sahara. Ihre Häkchen werden automatisch lokal gespeichert.",
      gearProgressLabel: "eingepackt",
      copyList: "Liste Kopieren",
      copiedList: "Kopiert!",
      printList: "Drucken",
      resetList: "Zurücksetzen",
      close: "Schließen",
      levels: {
        easy: "Leicht",
        moderate: "Mittel",
        challenging: "Anspruchsvoll",
        expert: "Experte",
      },
      seasons: {
        spring: "Frühling",
        summer: "Sommer",
        autumn: "Herbst",
        winter: "Winter",
      },
    },
    customTrip: {
      metaTitle: "Individuelle Reise Planen | Zaki Tours & Adventures",
      metaDescription:
        "Stellen Sie Ihre maßgeschneiderte Marokko-Route durch Aït Bougmez, M'Goun, Rosental, Draa-Tal & M'Hamid inklusive EUR-Orientierung zusammen.",
      bannerEyebrow: "Maßgeschneiderte Routen",
      bannerTitle: "Gestalten Sie Ihre Eigene Atlas- & Sahara-Reise",
      bannerSubtitle:
        "Kombinieren Sie Aït Bougmez, M'Goun-Pässe, Rosental und Draa-Dünen in Ihrem Tempo mit unverbindlicher Preisschätzung.",
      bannerCta: "Reise Zusammenstellen",
      eyebrow: "Interaktiver Reiseplaner",
      title: "Ihre Persönliche Marokko-Route",
      subtitle:
        "Konfigurieren Sie Startort, Regionen, Tempo, Unterkünfte und Gruppengröße in 4 Schritten für einen persönlichen Vorschlag aus Aït Bougmez.",
      stepLabel: "Schritt",
      steps: {
        regions: "Route & Zeitraum",
        pace: "Tempo & Stil",
        stay: "Unterkunft",
        details: "Gruppe & Kontakt",
      },
      hubLabel: "Start- & Endpunkt",
      hubs: [
        { id: "marrakech", label: "Marrakesch", hint: "Standard-Hub · Flughafen & Medina" },
        { id: "ouarzazate", label: "Ouarzazate", hint: "Tor zum Draa- und Rosental" },
        { id: "ait-bougmez", label: "Azilal / Aït Bougmez", hint: "Direktstart im Hochatlas-Tal" },
        { id: "custom-hub", label: "Andere / Getrennte Orte", hint: "Bitte in den Hinweisen angeben" },
      ],
      regionsPrompt: "Welche Regionen & Zonen möchten Sie kombinieren? (Mehrfachauswahl)",
      durationLabel: "Reisedauer",
      daysUnit: "Tage",
      travelMonthLabel: "Bevorzugter Monat / Ungefähre Daten",
      travelMonthPlaceholder: "z. B. Oktober 2026 oder Mitte April",
      dateFlexibilityLabel: "Zeitliche Flexibilität",
      dateFlexibilities: [
        { id: "flexible", label: "Flexibel (± einige Tage)" },
        { id: "exact", label: "Feste Reisedaten" },
        { id: "open", label: "Offen für Saisonberatung" },
      ],
      durationWarningTitle: "Hinweis zur Reisedauer",
      durationWarningBody:
        "Die gewählten Zonen umfassen längere Berg- oder Wüstenetappen. Für ein entspanntes Tempo empfehlen wir mindestens {days} Tage.",
      durationWarningAction: "Auf {days} Tage anpassen",
      pacePrompt: "Wählen Sie Ihr gewünschtes Tempo & Aktivitätsniveau",
      accommodationPrompt: "Wählen Sie Ihren bevorzugten Unterkunftsstil",
      adultsLabel: "Erwachsene",
      childrenLabel: "Kinder (unter 12)",
      estimateLabel: "Vorläufiger Preisrahmen",
      estimateNote:
        "Unverbindliche Orientierung nach Dauer, Gruppengröße, Tempo & Unterkunft. Endgültige Route und Preis werden persönlich von Zaki Tours bestätigt.",
      preliminaryBadge: "Vorläufige Schätzung · Bestätigung durch Zaki Tours",
      nameLabel: "Vollständiger Name *",
      emailLabel: "E-Mail-Adresse *",
      whatsappLabel: "WhatsApp / Telefonnummer",
      dietaryLabel: "Ernährungswünsche / Allergien",
      dietaryPlaceholder: "z. B. Vegetarisch, glutenfrei, Nussallergie oder keine",
      notesLabel: "Besondere Wünsche oder Routenhinweise",
      notesPlaceholder:
        "Abholort, Fotostopps, Familientempo, zusätzliche Nächte in Marrakesch oder Gipfelziele...",
      summaryTitle: "Zusammenfassung Ihrer Wunschreise",
      hubSummaryLabel: "Start / Ende",
      zonesSummaryLabel: "Regionen",
      datesSummaryLabel: "Zeitraum",
      paceSummaryLabel: "Tempo",
      staySummaryLabel: "Unterkunft",
      dietarySummaryLabel: "Ernährung / Hinweise",
      back: "Zurück",
      next: "Weiter",
      submitIdle: "Individuelles Angebot Anfordern",
      submitLoading: "Wird gesendet...",
      selectRegionError: "Bitte wählen Sie mindestens eine Region aus.",
      invalidContactError: "Bitte geben Sie Ihren vollständigen Namen und eine gültige E-Mail-Adresse an.",
      regions: [
        {
          id: "ait-bougmez",
          label: "Aït Bougmez-Tal",
          hint: "Glückliches Tal · Sidi Moussa, Obstgärten & Amazigh-Dörfer",
        },
        {
          id: "mgoun-tarkedit",
          label: "M'Goun & Tarkedit",
          hint: "Tarkedit-Plateau (2.900 m) & M'Goun-Gipfel (4.071 m)",
        },
        {
          id: "mgoun-gorges-roses",
          label: "M'Goun-Schlucht & Rosental",
          hint: "Kalksteinschlucht, Flussquerungen, Aguerzegua & Kelaa M'Gouna",
        },
        {
          id: "draa-mhamid-desert",
          label: "Draa-Tal & Wüste von M'Hamid",
          hint: "Kamelkarawane, Nesrate- & Rgabi-Dünen, Oase Oulad Driss",
        },
        {
          id: "ouarzazate-ounila",
          label: "Ouarzazate / Aït Ben Haddou / Ounila",
          hint: "Tizi n'Tichka, UNESCO-Ksar, Kasbah Telouet & rote Täler",
        },
      ],
      paces: [
        {
          id: "relaxed-valley",
          label: "Entspanntes Tal & Kultur",
          description:
            "Gemütliche Dorfspaziergänge, Mittagessen unter Walnussbäumen, Kasbahs und entspannte Panoramafahrten.",
        },
        {
          id: "desert-caravan",
          label: "Wüstenkarawane & Biwak",
          description:
            "Wandern im Rhythmus der Kamele durch Draa-Dünen, alte Ksour und sternenklare Biwaknächte.",
        },
        {
          id: "high-altitude-trekking",
          label: "Hochgebirgs-Trekking",
          description:
            "Ganztägige Atlas-Pässe & Gipfel (bis 4.071 m) mit Packmaultieren, Bergkoch und Camp-Team.",
        },
      ],
      accommodations: [
        {
          id: "gite-auberge",
          label: "Gîte / Auberge",
          description:
            "Herzliche familiengeführte Amazigh-Gästehäuser und Dorfauberges mit hausgemachter Küche.",
        },
        {
          id: "camp-bivouac",
          label: "Camp / Biwak",
          description:
            "Sternenklare Wüstenbiwaks und alpine Zeltcamps mitten in der Natur.",
        },
        {
          id: "riad-kasbah",
          label: "Riad / Kasbah",
          description:
            "Ausgewählte Boutique-Riads, historische Kasbahs und Komfort-Wüstenlodges.",
        },
        {
          id: "mixed",
          label: "Gemischt",
          description:
            "Das Beste aus beiden Welten: authentische Gîtes/Biwaks unterwegs und charmante Riads/Kasbahs in Städten.",
        },
      ],
    },
    bookingPortal: {
      metaTitle: "Kunden-Buchungsportal | Zaki Tours & Adventures",
      eyebrow: "Privates Reiseportal",
      unlockTitle: "Ihre Reisedetails Abrufen",
      unlockSubtitle:
        "Geben Sie die 4-stellige Buchungs-PIN aus Ihrer Bestätigung ein, um Reiseplan, Saldo, Guide-Kontakt und Voucher zu sehen.",
      bookingCodeLabel: "Buchungscode",
      pinLabel: "4-Stellige Buchungs-PIN",
      pinPlaceholder: "z. B. 4821",
      unlockButton: "Reise Entsperren",
      unlockingButton: "PIN wird geprüft...",
      invalidPinError:
        "Ungültiger Buchungscode oder falsche PIN. Bitte prüfen Sie Ihre Bestätigung oder schreiben Sie uns auf WhatsApp.",
      rateLimitError:
        "Zu viele PIN-Versuche. Bitte warten Sie einige Minuten.",
      needHelpPrompt: "Benötigen Sie Ihre PIN oder haben Fragen vor der Abreise?",
      statusLabels: {
        confirmed: "Bestätigt",
        in_progress: "Reise Läuft",
        completed: "Abgeschlossen",
        cancelled: "Storniert",
      },
      tripDatesLabel: "Reisedaten",
      travelersLabel: "Reisende",
      financialTitle: "Finanzübersicht",
      totalPriceLabel: "Gesamtpreis",
      depositPaidLabel: "Geleistete Anzahlung",
      balanceDueLabel: "Offener Restbetrag",
      paidInFull: "Vollständig Bezahlt",
      guideTitle: "Ihr Lokaler Guide",
      guideLanguagesLabel: "Sprachen",
      guideRegionLabel: "Heimatregion",
      guideWhatsappCta: "Guide auf WhatsApp Schreiben",
      guideFallbackBio:
        "Zertifizierter Amazigh-Berg- und Wüstenspezialist aus dem Hohen Atlas – für Ihre Sicherheit und authentische Gastfreundschaft.",
      itineraryTitle: "Tagesaktueller Reiseverlauf",
      packingTitle: "Interaktive Packliste",
      packingSubtitle:
        "Abgestimmt auf Hoher Atlas & Sahara – Ihr Fortschritt wird lokal gespeichert.",
      notesTitle: "Abholung & Besondere Hinweise",
      printVoucherCta: "Voucher Drucken / PDF",
      voucherHeaderNote: "Offizielle Reisebestätigung & Voucher",
      lockPortalCta: "Portal Sperren",
      demoHint: "Demo-Buchungen: ZT-4829KM (PIN 4821) oder ZT-7391AB (PIN 7390)",
    },
    gallery: {
      metaTitle: "Fotogalerie | Hoher Atlas, Aït Bougmez & Sahara | Zaki Tours",
      metaDescription:
        "Authentische Reisefotos von Zaki Tours & Adventures aus dem Hohen Atlas, dem Aït-Bougmez-Tal, Amazigh-Dörfern und der Sahara.",
      eyebrow: "Echte Eindrücke von Unterwegs",
      title: "Marokko durch die Kamera Unserer Guides",
      subtitle:
        "Authentische Aufnahmen von unseren Bergpfaden, Lehmdörfern in Aït Bougmez, Küstencamps und Dünenüberquerungen in der Sahara.",
      allFilter: "Alle Fotos",
      photoCountLabel: "Fotos",
      closeLightbox: "Schließen",
      previousPhoto: "Vorheriges Foto",
      nextPhoto: "Nächstes Foto",
      viewRelatedExcursion: "Passende Tour Ansehen",
      exploreExcursionsCta: "Alle Touren Entdecken",
      planTripCta: "Reise Anfragen",
      keyboardHint: "Pfeiltasten ← → oder Esc",
    },
    catalog: {
      metaTitle: "Reisekatalog als PDF | Zaki Tours & Adventures",
      metaDescription:
        "Laden Sie die offizielle Zaki Tours & Adventures Marokko-Broschüre für Atlas-Trekking, Wüstentouren und Kulturreisen als PDF herunter.",
      downloadButton: "PDF-Katalog Herunterladen",
      printButton: "Als PDF Speichern",
      backToExcursions: "Zurück zu den Ausflügen",
      coverEyebrow: "Offizielle Reisebroschüre",
      coverTitle: "Marokko-Reisen Zwischen Atlas & Sahara",
      coverSubtitle:
        "Handverlesene Hochatlas-Treks, Amazigh-Dorfbegegnungen, Sahara-Kamelkarawanen und private Rundreisen unseres Familienteams aus Aït Bougmez.",
      tocTitle: "Touren in Diesem Katalog",
      allTripsFilter: "Alle Touren",
      fullItineraryLabel: "Volle Reiseverläufe",
      compactViewLabel: "Kompaktübersicht",
      showPricesLabel: "Preise Anzeigen",
      printHint:
        "Tipp: Wählen Sie im Druckdialog „Als PDF speichern“ und aktivieren Sie „Hintergrundgrafiken“ für volle Farben.",
      tripsIncludedLabel: "Touren ausgewählt",
      contactCoverTitle: "Jede Route Individuell Anpassbar",
      contactCoverSubtitle:
        "Alle Touren dieser Broschüre können privat an Ihre Reisedaten, Gruppengröße und Ihr Wunschtempo angepasst werden.",
      directBookingNote: "Direkte Lokale Agentur · Aït Bougmez & Marrakesch, Marokko",
    },
  },
  es: {
    currency: {
      settledInEur: "liquidación en EUR",
    },
    readiness: {
      difficultyLabel: "Dificultad",
      maxAltitudeLabel: "Altitud Máx.",
      bestSeasonsLabel: "Mejores Épocas",
      gearButton: "Lista de Equipaje",
      gearDrawerTitle: "Lista de Equipaje y Montaña",
      gearDrawerSubtitle:
        "Imprescindibles recomendados para el Alto Atlas y el Sáhara. Tus marcas se guardan automáticamente.",
      gearProgressLabel: "listos",
      copyList: "Copiar Lista",
      copiedList: "¡Copiado!",
      printList: "Imprimir",
      resetList: "Reiniciar",
      close: "Cerrar",
      levels: {
        easy: "Fácil",
        moderate: "Moderado",
        challenging: "Exigente",
        expert: "Experto",
      },
      seasons: {
        spring: "Primavera",
        summer: "Verano",
        autumn: "Otoño",
        winter: "Invierno",
      },
    },
    customTrip: {
      metaTitle: "Diseña Tu Viaje a Medida | Zaki Tours & Adventures",
      metaDescription:
        "Crea tu itinerario privado por Aït Bougmez, M'Goun, Valle de las Rosas, Valle del Draa y desierto de M'Hamid con estimación en EUR.",
      bannerEyebrow: "Viajes a Medida",
      bannerTitle: "Diseña Tu Propia Ruta Atlas y Sáhara",
      bannerSubtitle:
        "Combina el valle de Aït Bougmez, pasos del M'Goun, Valle de las Rosas y dunas del Draa a tu ritmo con estimación preliminar.",
      bannerCta: "Crear Mi Viaje",
      eyebrow: "Planificador Interactivo",
      title: "Diseña Tu Aventura en Marruecos",
      subtitle:
        "Configura tu ciudad base, zonas, ritmo, alojamientos y grupo en 4 pasos para recibir una propuesta personalizada desde Aït Bougmez.",
      stepLabel: "Paso",
      steps: {
        regions: "Ruta y Fechas",
        pace: "Ritmo y Estilo",
        stay: "Alojamiento",
        details: "Grupo y Contacto",
      },
      hubLabel: "Ciudad de Inicio y Fin",
      hubs: [
        { id: "marrakech", label: "Marrakech", hint: "Base por defecto · aeropuerto y medina" },
        { id: "ouarzazate", label: "Ouarzazate", hint: "Puerta del Draa y Valle de las Rosas" },
        { id: "ait-bougmez", label: "Azilal / Aït Bougmez", hint: "Encuentro directo en el Alto Atlas" },
        { id: "custom-hub", label: "Otra / Ciudades Distintas", hint: "Indícalo en las notas" },
      ],
      regionsPrompt: "¿Qué destinos y zonas te gustaría combinar? (Selección múltiple)",
      durationLabel: "Duración del Viaje",
      daysUnit: "Días",
      travelMonthLabel: "Mes o Fechas Aproximadas",
      travelMonthPlaceholder: "ej. Octubre 2026 o mediados de abril",
      dateFlexibilityLabel: "Flexibilidad de Fechas",
      dateFlexibilities: [
        { id: "flexible", label: "Flexible (± unos días)" },
        { id: "exact", label: "Fechas Exactas" },
        { id: "open", label: "Abierto a Consejos de Temporada" },
      ],
      durationWarningTitle: "Consejo de ritmo de ruta",
      durationWarningBody:
        "Las zonas seleccionadas implican trayectos amplios de montaña o desierto. Recomendamos suavemente al menos {days} días para disfrutar sin prisas.",
      durationWarningAction: "Ajustar a {days} Días",
      pacePrompt: "Elige tu ritmo y nivel de actividad preferido",
      accommodationPrompt: "Elige tu estilo de alojamiento preferido",
      adultsLabel: "Adultos",
      childrenLabel: "Niños (-12 años)",
      estimateLabel: "Estimación Total Preliminar",
      estimateNote:
        "Rango orientativo preliminar según duración, grupo, ritmo y alojamientos. El itinerario y precio final son confirmados por Zaki Tours.",
      preliminaryBadge: "Estimación Preliminar · Confirmada por Zaki Tours",
      nameLabel: "Nombre Completo *",
      emailLabel: "Correo Electrónico *",
      whatsappLabel: "Número de WhatsApp / Teléfono",
      dietaryLabel: "Necesidades Alimentarias",
      dietaryPlaceholder: "ej. Vegetariano, sin gluten, alergias o sin restricciones",
      notesLabel: "Peticiones Especiales o Notas de Ruta",
      notesPlaceholder:
        "Recogida en hotel/riad, paradas fotográficas, ritmo familiar, noches extra en Marrakech...",
      summaryTitle: "Resumen de Tu Viaje a Medida",
      hubSummaryLabel: "Inicio / Fin",
      zonesSummaryLabel: "Zonas",
      datesSummaryLabel: "Fechas",
      paceSummaryLabel: "Ritmo",
      staySummaryLabel: "Alojamiento",
      dietarySummaryLabel: "Dieta / Notas",
      back: "Atrás",
      next: "Continuar",
      submitIdle: "Solicitar Mi Itinerario a Medida",
      submitLoading: "Enviando plan...",
      selectRegionError: "Selecciona al menos una zona de destino para continuar.",
      invalidContactError: "Introduce tu nombre completo y un correo electrónico válido.",
      regions: [
        {
          id: "ait-bougmez",
          label: "Valle de Aït Bougmez",
          hint: "Valle Feliz · Granero Sidi Moussa, huertos y aldeas amazigh",
        },
        {
          id: "mgoun-tarkedit",
          label: "M'Goun y Tarkedit",
          hint: "Meseta de Tarkedit (2.900 m) y cima del M'Goun (4.071 m)",
        },
        {
          id: "mgoun-gorges-roses",
          label: "Gargantas del M'Goun y Valle de las Rosas",
          hint: "Cañones calizos, cruces fluviales, Aguerzegua y Kelaa M'Gouna",
        },
        {
          id: "draa-mhamid-desert",
          label: "Valle del Draa y Desierto de M'Hamid",
          hint: "Caravana de dromedarios, dunas de Nesrate y Rgabi, oasis de Oulad Driss",
        },
        {
          id: "ouarzazate-ounila",
          label: "Ouarzazate / Aït Ben Haddou / Ounila",
          hint: "Tizi n'Tichka, ksar UNESCO, Kasbah Telouet y valles rojizos",
        },
      ],
      paces: [
        {
          id: "relaxed-valley",
          label: "Valle y Cultura Relajados",
          description:
            "Paseos suaves por aldeas amazigh, almuerzos bajo nogales, kasbahs y rutas escénicas sin prisas.",
        },
        {
          id: "desert-caravan",
          label: "Caravana en el Desierto y Vivac",
          description:
            "Caminata al paso de los dromedarios por las dunas del Draa, ksour y campamentos bajo las estrellas.",
        },
        {
          id: "high-altitude-trekking",
          label: "Trekking de Alta Montaña",
          description:
            "Etapas alpinas por puertos y cumbres del Alto Atlas (hasta 4.071 m) con mulas, cocinero y campamento.",
        },
      ],
      accommodations: [
        {
          id: "gite-auberge",
          label: "Gîte / Albergue",
          description:
            "Casas rurales familiares amazigh y albergues de pueblo con cocina casera marroquí.",
        },
        {
          id: "camp-bivouac",
          label: "Campamento / Vivac",
          description:
            "Vivacs estrellados en el desierto y campamentos de montaña en plena naturaleza.",
        },
        {
          id: "riad-kasbah",
          label: "Riad / Kasbah",
          description:
            "Riads boutique con encanto, kasbahs históricas y campamentos de confort en el desierto.",
        },
        {
          id: "mixed",
          label: "Mixto",
          description:
            "Lo mejor de ambos mundos: gîtes o vivacs en ruta y riads o kasbahs con encanto en ciudad.",
        },
      ],
    },
    bookingPortal: {
      metaTitle: "Portal de Reservas | Zaki Tours & Adventures",
      eyebrow: "Portal Privado del Viajero",
      unlockTitle: "Consulta los Detalles de Tu Viaje",
      unlockSubtitle:
        "Introduce el PIN de 4 dígitos de tu confirmación para ver tu itinerario, saldo pendiente, guía y bono imprimible.",
      bookingCodeLabel: "Código de Reserva",
      pinLabel: "PIN de 4 Dígitos",
      pinPlaceholder: "ej. 4821",
      unlockButton: "Abrir Mi Viaje",
      unlockingButton: "Verificando PIN...",
      invalidPinError:
        "Código o PIN incorrecto. Revisa tu confirmación o escríbenos por WhatsApp.",
      rateLimitError:
        "Demasiados intentos. Espera unos minutos antes de volver a intentarlo.",
      needHelpPrompt: "¿Necesitas tu PIN o tienes alguna duda antes de salir?",
      statusLabels: {
        confirmed: "Confirmado",
        in_progress: "Viaje en Curso",
        completed: "Completado",
        cancelled: "Cancelado",
      },
      tripDatesLabel: "Fechas del Viaje",
      travelersLabel: "Viajeros",
      financialTitle: "Resumen Financiero",
      totalPriceLabel: "Precio Total",
      depositPaidLabel: "Depósito Pagado",
      balanceDueLabel: "Saldo Pendiente",
      paidInFull: "Pagado en Totalidad",
      guideTitle: "Tu Guía Local Asignado",
      guideLanguagesLabel: "Idiomas",
      guideRegionLabel: "Región Base",
      guideWhatsappCta: "Escribir al Guía por WhatsApp",
      guideFallbackBio:
        "Guía local amazigh certificado en montaña y desierto, nacido en el Alto Atlas, dedicado a tu seguridad y hospitalidad.",
      itineraryTitle: "Itinerario Día a Día",
      packingTitle: "Lista Interactiva de Equipaje",
      packingSubtitle:
        "Adaptada al clima del Alto Atlas y Sáhara — tu progreso se guarda en este dispositivo.",
      notesTitle: "Recogida y Notas del Viaje",
      printVoucherCta: "Descargar / Imprimir Bono",
      voucherHeaderNote: "Confirmación Oficial y Bono de Viaje",
      lockPortalCta: "Bloquear Portal",
      demoHint: "Reservas demo: ZT-4829KM (PIN 4821) o ZT-7391AB (PIN 7390)",
    },
    gallery: {
      metaTitle: "Galería de Fotos | Alto Atlas, Aït Bougmez y Sáhara | Zaki Tours",
      metaDescription:
        "Explora fotografías reales de Zaki Tours & Adventures por el Alto Atlas, el Valle de Aït Bougmez, aldeas amazigh y el desierto del Sáhara.",
      eyebrow: "Momentos Reales en Ruta",
      title: "Marruecos a Través de Nuestros Guías",
      subtitle:
        "Fotografías auténticas de nuestros senderos de montaña, aldeas de adobe de Aït Bougmez, campamentos costeros y travesías por el Sáhara.",
      allFilter: "Todas las Fotos",
      photoCountLabel: "fotos",
      closeLightbox: "Cerrar",
      previousPhoto: "Foto anterior",
      nextPhoto: "Foto siguiente",
      viewRelatedExcursion: "Ver Excursión Relacionada",
      exploreExcursionsCta: "Explorar Excursiones",
      planTripCta: "Planificar Este Viaje",
      keyboardHint: "Usa las flechas ← → o Esc",
    },
    catalog: {
      metaTitle: "Catálogo de Viajes en PDF | Zaki Tours & Adventures",
      metaDescription:
        "Descarga o imprime en PDF el catálogo oficial de trekkings en el Atlas, rutas por el Sáhara y viajes privados de Zaki Tours & Adventures.",
      downloadButton: "Descargar Catálogo PDF",
      printButton: "Guardar / Descargar PDF",
      backToExcursions: "Volver a Excursiones",
      coverEyebrow: "Folleto Oficial de Viajes",
      coverTitle: "Viajes por Marruecos Entre Atlas y Sáhara",
      coverSubtitle:
        "Trekkings en el Alto Atlas, aldeas amazigh, caravanas por el Sáhara y circuitos privados guiados por nuestro equipo familiar de Aït Bougmez.",
      tocTitle: "Viajes en Este Catálogo",
      allTripsFilter: "Todos los Viajes",
      fullItineraryLabel: "Itinerarios Completos",
      compactViewLabel: "Resumen Compacto",
      showPricesLabel: "Mostrar Precios",
      printHint:
        "Consejo: en el diálogo de impresión elige «Guardar como PDF» y activa «Gráficos de fondo» para conservar los colores.",
      tripsIncludedLabel: "viajes seleccionados",
      contactCoverTitle: "Adapta Cualquier Ruta a Tus Fechas",
      contactCoverSubtitle:
        "Cada itinerario de este catálogo puede ajustarse en privado a tu grupo, ritmo de caminata y estilo de alojamiento.",
      directBookingNote: "Agencia Local Directa · Aït Bougmez y Marrakech, Marruecos",
    },
  },
  zh: {
    currency: {
      settledInEur: "按欧元 EUR 结算",
    },
    readiness: {
      difficultyLabel: "难度等级",
      maxAltitudeLabel: "最高海拔",
      bestSeasonsLabel: "最佳季节",
      gearButton: "装备与打包清单",
      gearDrawerTitle: "高山与沙漠装备清单",
      gearDrawerSubtitle:
        "针对高阿特拉斯山与撒哈拉气候推荐的必备物品，勾选进度自动保存在本设备。",
      gearProgressLabel: "项已准备",
      copyList: "复制清单",
      copiedList: "已复制！",
      printList: "打印清单",
      resetList: "重置",
      close: "关闭",
      levels: {
        easy: "轻松",
        moderate: "中等",
        challenging: "挑战",
        expert: "专业",
      },
      seasons: {
        spring: "春季",
        summer: "夏季",
        autumn: "秋季",
        winter: "冬季",
      },
    },
    customTrip: {
      metaTitle: "专属行程定制 | Zaki Tours & Adventures",
      metaDescription:
        "自由组合艾特布格梅兹、姆贡峰、玫瑰谷、德拉河谷与姆哈米德沙漠，实时获取摩洛哥定制行程欧元预估区间。",
      bannerEyebrow: "专属路线定制",
      bannerTitle: "自由组合您的阿特拉斯与撒哈拉之旅",
      bannerSubtitle:
        "按您的节奏组合艾特布格梅兹、姆贡高山垭口、玫瑰谷与德拉沙漠沙丘，实时查看初步预算估算。",
      bannerCta: "开始定制行程",
      eyebrow: "互动行程定制器",
      title: "打造您的摩洛哥私人行程",
      subtitle:
        "4 步选择起止城市、区域、节奏、住宿与人数，艾特布格梅兹家族向导团队将为您呈上专属方案。",
      stepLabel: "步骤",
      steps: {
        regions: "路线与日期",
        pace: "节奏与风格",
        stay: "住宿方式",
        details: "人数与联系",
      },
      hubLabel: "起止枢纽城市",
      hubs: [
        { id: "marrakech", label: "马拉喀什", hint: "默认枢纽 · 机场与老城接送" },
        { id: "ouarzazate", label: "瓦尔扎扎特", hint: "德拉河谷与玫瑰谷门户" },
        { id: "ait-bougmez", label: "阿齐拉勒 / 艾特布格梅兹", hint: "高阿特拉斯山谷直接汇合" },
        { id: "custom-hub", label: "其他 / 异地起止", hint: "请在备注中注明起止城市" },
      ],
      regionsPrompt: "您希望组合哪些目的地与区域？（可多选）",
      durationLabel: "行程天数",
      daysUnit: "天",
      travelMonthLabel: "意向月份或大致日期",
      travelMonthPlaceholder: "例如：2026年10月 或 4月中旬",
      dateFlexibilityLabel: "日期灵活度",
      dateFlexibilities: [
        { id: "flexible", label: "灵活（前后可调数日）" },
        { id: "exact", label: "固定确切日期" },
        { id: "open", label: "欢迎推荐最佳季节" },
      ],
      durationWarningTitle: "行程节奏温馨提示",
      durationWarningBody:
        "您所选的高山或南方沙漠区域跨度较大，为了旅途更从容舒适，我们温和建议至少安排 {days} 天。",
      durationWarningAction: "调整为 {days} 天",
      pacePrompt: "选择偏好的行程节奏与活动强度",
      accommodationPrompt: "选择您偏好的住宿风格",
      adultsLabel: "成人人数",
      childrenLabel: "儿童（12岁以下）",
      estimateLabel: "初步总价预估区间",
      estimateNote:
        "此为根据天数、人数、节奏与住宿计算的初步参考区间，最终行程与精准报价将由 Zaki Tours 亲自确认。",
      preliminaryBadge: "初步估算 · 最终报价由 Zaki Tours 确认",
      nameLabel: "您的姓名 *",
      emailLabel: "电子邮箱 *",
      whatsappLabel: "WhatsApp / 联系电话",
      dietaryLabel: "饮食要求或过敏说明",
      dietaryPlaceholder: "例如：素食、无麸质、坚果过敏或无忌口",
      notesLabel: "特别需求或路线备注",
      notesPlaceholder:
        "酒店接送信息、摄影停留、家庭出行节奏、马拉喀什加住天数或特定山峰目标……",
      summaryTitle: "您的定制行程摘要",
      hubSummaryLabel: "起止城市",
      zonesSummaryLabel: "所选区域",
      datesSummaryLabel: "出行时间",
      paceSummaryLabel: "行程节奏",
      staySummaryLabel: "住宿风格",
      dietarySummaryLabel: "饮食 / 备注",
      back: "上一步",
      next: "下一步",
      submitIdle: "提交我的定制方案",
      submitLoading: "正在提交定制需求...",
      selectRegionError: "请至少选择一个目的地片区。",
      invalidContactError: "请填写您的姓名和有效的电子邮箱地址。",
      regions: [
        {
          id: "ait-bougmez",
          label: "艾特布格梅兹山谷",
          hint: "幸福山谷 · 西迪穆萨粮仓、果园与阿马齐格村落",
        },
        {
          id: "mgoun-tarkedit",
          label: "姆贡峰与塔尔凯迪特",
          hint: "塔尔凯迪特高原（2,900米）与姆贡主峰（4,071米）",
        },
        {
          id: "mgoun-gorges-roses",
          label: "姆贡大峡谷与玫瑰谷",
          hint: "石灰岩涉水峡谷、阿盖尔泽瓜与凯拉姆古纳",
        },
        {
          id: "draa-mhamid-desert",
          label: "德拉河谷与姆哈米德沙漠",
          hint: "骆驼商队、内斯拉特与尔加比沙丘、乌拉德德里斯绿洲",
        },
        {
          id: "ouarzazate-ounila",
          label: "瓦尔扎扎特 / 艾本哈杜 / 乌尼拉山谷",
          hint: "蒂齐恩提什卡山口、世界遗产古村与泰卢埃特古堡",
        },
      ],
      paces: [
        {
          id: "relaxed-valley",
          label: "轻松山谷与文化漫游",
          description:
            "舒缓的阿马齐格村落漫步、核桃树下午餐、古堡探访与从容的景观公路。",
        },
        {
          id: "desert-caravan",
          label: "沙漠骆驼商队与星空露营",
          description:
            "随驼队节奏徒步穿越德拉河谷沙丘、沙漠古村与撒哈拉星空营地。",
        },
        {
          id: "high-altitude-trekking",
          label: "高海拔高山徒步",
          description:
            "配备骡队、高山厨师与营地团队的全天高阿特拉斯山口与峰顶挑战（最高 4,071米）。",
        },
      ],
      accommodations: [
        {
          id: "gite-auberge",
          label: "山居旅舍 / 民宿 (Gîte / Auberge)",
          description:
            "温馨的阿马齐格家族经营山居旅舍，品尝地道家常摩洛哥料理。",
        },
        {
          id: "camp-bivouac",
          label: "沙漠与高山营地 (Camp / Bivouac)",
          description:
            "置身撒哈拉沙海与高阿特拉斯星空下的沉浸式帐篷露营。",
        },
        {
          id: "riad-kasbah",
          label: "精品庭院 / 古堡酒店 (Riad / Kasbah)",
          description:
            "严选特色精品庭院、历史古堡与舒适独立卫浴沙漠营地。",
        },
        {
          id: "mixed",
          label: "混合搭配 (Mixed)",
          description:
            "徒步段入住地道山居或星空营地，城镇与公路段升级精品庭院或古堡。",
        },
      ],
    },
    bookingPortal: {
      metaTitle: "旅客预订门户 | Zaki Tours & Adventures",
      eyebrow: "专属旅客行程门户",
      unlockTitle: "查看您的专属行程详情",
      unlockSubtitle:
        "输入确认函中的 4 位预订 PIN 码，即可查看日程安排、费用余额、向导联系方式与可打印确认单。",
      bookingCodeLabel: "预订编号",
      pinLabel: "4 位预订 PIN 码",
      pinPlaceholder: "例如：4821",
      unlockButton: "解锁行程",
      unlockingButton: "正在验证 PIN...",
      invalidPinError:
        "预订编号或 PIN 码无效，请核对您的确认信息或通过 WhatsApp 联系我们。",
      rateLimitError: "尝试次数过多，请稍候几分钟再试。",
      needHelpPrompt: "忘记 PIN 码或出发前有疑问？",
      statusLabels: {
        confirmed: "已确认",
        in_progress: "行程进行中",
        completed: "已完成",
        cancelled: "已取消",
      },
      tripDatesLabel: "出行日期",
      travelersLabel: "出行人数",
      financialTitle: "费用明细",
      totalPriceLabel: "行程总价",
      depositPaidLabel: "已付定金",
      balanceDueLabel: "待付余款",
      paidInFull: "已全额付清",
      guideTitle: "您的专属本地向导",
      guideLanguagesLabel: "语言能力",
      guideRegionLabel: "常驻地区",
      guideWhatsappCta: "通过 WhatsApp 联系向导",
      guideFallbackBio:
        "土生土长于高阿特拉斯山的认证阿马齐格高山与沙漠向导，全程守护您的安全与地道摩洛哥体验。",
      itineraryTitle: "每日行程安排",
      packingTitle: "互动打包清单",
      packingSubtitle: "针对高阿特拉斯与撒哈拉天气定制，勾选进度保存在本设备。",
      notesTitle: "接送与特别备注",
      printVoucherCta: "下载 / 打印行程确认单",
      voucherHeaderNote: "官方行程确认函与出行凭证",
      lockPortalCta: "锁定页面",
      demoHint: "演示预订号：ZT-4829KM (PIN 4821) 或 ZT-7391AB (PIN 7390)",
    },
    gallery: {
      metaTitle: "实拍图库 | 高阿特拉斯、艾特布格梅兹与撒哈拉 | Zaki Tours",
      metaDescription:
        "浏览 Zaki Tours & Adventures 向导实拍的高阿特拉斯山脉、艾特布格梅兹山谷、阿马齐格村落与撒哈拉沙漠风光。",
      eyebrow: "向导实拍瞬间",
      title: "镜头下的真实摩洛哥",
      subtitle:
        "来自高山步道、艾特布格梅兹夯土村落、海岸营地与撒哈拉金色沙海的真实记录。",
      allFilter: "全部照片",
      photoCountLabel: "张照片",
      closeLightbox: "关闭大图",
      previousPhoto: "上一张",
      nextPhoto: "下一张",
      viewRelatedExcursion: "查看相关行程",
      exploreExcursionsCta: "浏览全部行程",
      planTripCta: "咨询定制此体验",
      keyboardHint: "支持 ← → 方向键或 Esc 退出",
    },
    catalog: {
      metaTitle: "摩洛哥行程手册 PDF | Zaki Tours & Adventures",
      metaDescription:
        "一键下载或打印 Zaki Tours & Adventures 官方摩洛哥高阿特拉斯徒步、撒哈拉沙漠与文化旅行 PDF 行程手册。",
      downloadButton: "下载 PDF 行程手册",
      printButton: "保存 / 下载 PDF",
      backToExcursions: "返回全部行程",
      coverEyebrow: "官方旅行手册",
      coverTitle: "从高阿特拉斯到撒哈拉的摩洛哥之旅",
      coverSubtitle:
        "由艾特布格梅兹家族向导团队精心打造的高阿特拉斯徒步、阿马齐格村落漫游、撒哈拉骆驼商队与私人定制线路。",
      tocTitle: "本册收录行程目录",
      allTripsFilter: "全部行程",
      fullItineraryLabel: "完整逐日行程",
      compactViewLabel: "精简概览版",
      showPricesLabel: "显示价格",
      printHint:
        "提示：在打印弹窗中选择“另存为 PDF”，并勾选“背景图形”即可完整保留森绿与金色画册配色。",
      tripsIncludedLabel: "条精选行程",
      contactCoverTitle: "每条线路均可按您的日期私人定制",
      contactCoverSubtitle:
        "本手册中所有行程均可根据您的同行人数、徒步节奏与住宿偏好灵活调整。",
      directBookingNote: "摩洛哥本土直营机构 · 艾特布格梅兹 & 马拉喀什",
    },
  },
};
