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
        "Design your tailor-made Morocco itinerary combining the High Atlas, Aït Bougmez Valley, and Sahara Desert with instant price estimates.",
      bannerEyebrow: "Tailor-Made Journeys",
      bannerTitle: "Design Your Own Atlas & Sahara Route",
      bannerSubtitle:
        "Combine Aït Bougmez trekking, Todra Gorges, and Erg Chebbi dunes at your own pace with an instant estimated price range.",
      bannerCta: "Build My Custom Trip",
      eyebrow: "Interactive Trip Builder",
      title: "Craft Your Custom Morocco Adventure",
      subtitle:
        "Answer 4 quick steps and receive a personalized itinerary proposal from our local Aït Bougmez team.",
      stepLabel: "Step",
      steps: {
        regions: "Regions & Dates",
        pace: "Pace & Altitude",
        stay: "Accommodation",
        details: "Group & Contact",
      },
      regionsPrompt: "Which regions would you like to include? (Select one or more)",
      durationLabel: "Trip Duration",
      daysUnit: "Days",
      travelMonthLabel: "Preferred Travel Month or Dates",
      travelMonthPlaceholder: "e.g. October 2026 or flexible spring dates",
      pacePrompt: "Choose your preferred pace & mountain altitude level",
      accommodationPrompt: "Choose your preferred accommodation style",
      adultsLabel: "Adults",
      childrenLabel: "Children (under 12)",
      estimateLabel: "Estimated Total Price Range",
      estimateNote:
        "Indicative private trip range based on duration, group size & stays. Final quote tailored to your exact route.",
      nameLabel: "Full Name *",
      emailLabel: "Email Address *",
      whatsappLabel: "WhatsApp / Phone Number",
      notesLabel: "Special Wishes or Notes",
      notesPlaceholder:
        "Dietary preferences, pickup city (Marrakech / Ouarzazate), photography stops, or trekking goals...",
      back: "Back",
      next: "Continue",
      submitIdle: "Request My Custom Itinerary",
      submitLoading: "Sending Custom Plan...",
      selectRegionError: "Please select at least one region to continue.",
      regions: [
        {
          id: "ait-bougmez",
          label: "Aït Bougmez Valley",
          hint: "Happy Valley · 1,800m · Amazigh villages",
        },
        {
          id: "mgoun-trekking",
          label: "M'Goun Trekking",
          hint: "High Atlas ridge & summit · up to 4,068m",
        },
        {
          id: "dades-todra",
          label: "Dades & Todra Gorges",
          hint: "Dramatic canyons & kasbah valleys",
        },
        {
          id: "merzouga-sahara",
          label: "Merzouga / Erg Chebbi Desert",
          hint: "Golden dunes, camel trek & starry bivouac",
        },
        {
          id: "marrakech-ouarzazate",
          label: "Marrakech / Ouarzazate",
          hint: "Red City medina, Tizi n'Tichka & Aït Benhaddou",
        },
      ],
      paces: [
        {
          id: "relaxed",
          label: "Relaxed Cultural",
          description:
            "Gentle village walks, scenic drives, tea with local families, and unhurried cultural discovery.",
        },
        {
          id: "moderate",
          label: "Moderate Valley Walks",
          description:
            "3–5 hours of rewarding hiking per day across valleys, gorges, and foothill passes (up to 2,800m).",
        },
        {
          id: "challenging",
          label: "Challenging High-Altitude Trekking (4,000m+)",
          description:
            "Full-day alpine trekking with mules and mountain crew across high Atlas passes & summits.",
        },
      ],
      accommodations: [
        {
          id: "amazigh-gites",
          label: "Traditional Amazigh Gîtes",
          description:
            "Warm family-run mountain guesthouses with homemade tagines and authentic hospitality.",
        },
        {
          id: "desert-camps",
          label: "Desert Bivouac & Mountain Camps",
          description:
            "Starry desert tents and alpine camps immersed in nature under the Atlas & Sahara skies.",
        },
        {
          id: "boutique-riads",
          label: "Boutique Riads & Kasbahs",
          description:
            "Hand-picked charming riads, heritage kasbahs, and luxury ensuite desert camps.",
        },
        {
          id: "mixed-comfort",
          label: "Mixed Comfort",
          description:
            "Best of both worlds: authentic mountain gîtes on trek days and boutique riads in towns.",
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
        "Concevez votre circuit privé combinant Haut Atlas, vallée d'Aït Bougmez et désert du Sahara avec estimation tarifaire immédiate.",
      bannerEyebrow: "Voyages Sur Mesure",
      bannerTitle: "Créez Votre Propre Circuit Atlas & Sahara",
      bannerSubtitle:
        "Combinez trek à Aït Bougmez, gorges du Todra et dunes de Merzouga à votre rythme avec une estimation instantanée.",
      bannerCta: "Créer Mon Voyage",
      eyebrow: "Configurateur de Voyage",
      title: "Composez Votre Aventure Marocaine",
      subtitle:
        "4 étapes rapides pour recevoir une proposition d'itinéraire personnalisée de notre équipe locale d'Aït Bougmez.",
      stepLabel: "Étape",
      steps: {
        regions: "Régions & Dates",
        pace: "Rythme & Altitude",
        stay: "Hébergement",
        details: "Groupe & Contact",
      },
      regionsPrompt: "Quelles régions souhaitez-vous découvrir ? (Choix multiple)",
      durationLabel: "Durée du Séjour",
      daysUnit: "Jours",
      travelMonthLabel: "Mois ou Dates Souhaitées",
      travelMonthPlaceholder: "ex. Octobre 2026 ou dates flexibles au printemps",
      pacePrompt: "Choisissez votre rythme et niveau d'altitude",
      accommodationPrompt: "Choisissez votre style d'hébergement",
      adultsLabel: "Adultes",
      childrenLabel: "Enfants (-12 ans)",
      estimateLabel: "Fourchette Tarifaire Estimée",
      estimateNote:
        "Estimation indicative pour un circuit privé selon la durée, le groupe et les hébergements. Devis final sur mesure.",
      nameLabel: "Nom Complet *",
      emailLabel: "Adresse E-mail *",
      whatsappLabel: "Numéro WhatsApp / Téléphone",
      notesLabel: "Envies Particulières ou Remarques",
      notesPlaceholder:
        "Régime alimentaire, ville de départ (Marrakech / Ouarzazate), envies photo ou objectifs de trek...",
      back: "Retour",
      next: "Continuer",
      submitIdle: "Demander Mon Itinéraire Sur Mesure",
      submitLoading: "Envoi en cours...",
      selectRegionError: "Veuillez sélectionner au moins une région pour continuer.",
      regions: [
        {
          id: "ait-bougmez",
          label: "Vallée d'Aït Bougmez",
          hint: "Vallée Heureuse · 1 800 m · Villages amazighs",
        },
        {
          id: "mgoun-trekking",
          label: "Trek du M'Goun",
          hint: "Crêtes & sommet du Haut Atlas · jusqu'à 4 068 m",
        },
        {
          id: "dades-todra",
          label: "Gorges du Dadès & Todra",
          hint: "Canyons spectaculaires & vallées des kasbahs",
        },
        {
          id: "merzouga-sahara",
          label: "Désert de Merzouga / Erg Chebbi",
          hint: "Dunes dorées, méharée & bivouac étoilé",
        },
        {
          id: "marrakech-ouarzazate",
          label: "Marrakech / Ouarzazate",
          hint: "Médina, col du Tizi n'Tichka & Aït Benhaddou",
        },
      ],
      paces: [
        {
          id: "relaxed",
          label: "Culturel & Détendu",
          description:
            "Balades douces dans les villages, routes panoramiques, thé chez l'habitant et découvertes culturelles.",
        },
        {
          id: "moderate",
          label: "Randonnées Modérées en Vallée",
          description:
            "3 à 5 heures de marche par jour à travers vallées, gorges et cols accessibles (jusqu'à 2 800 m).",
        },
        {
          id: "challenging",
          label: "Trek Haute Altitude (4 000 m+)",
          description:
            "Journées alpines soutenues avec muletiers et équipe de montagne sur les hauts cols et sommets.",
        },
      ],
      accommodations: [
        {
          id: "amazigh-gites",
          label: "Gîtes Amazighs Traditionnels",
          description:
            "Maisons d'hôtes familiales chaleureuses en montagne avec tajines maison et hospitalité authentique.",
        },
        {
          id: "desert-camps",
          label: "Bivouacs Désert & Camps d'Altitude",
          description:
            "Tentes sous les étoiles dans les dunes et camps de montagne en pleine nature.",
        },
        {
          id: "boutique-riads",
          label: "Riads de Charme & Kasbahs",
          description:
            "Riads sélectionnés avec soin, kasbahs historiques et camps désertiques tout confort.",
        },
        {
          id: "mixed-comfort",
          label: "Confort Mixte",
          description:
            "Le meilleur des deux mondes : gîtes authentiques en montagne et riads de charme en ville.",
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
        "Stellen Sie Ihre maßgeschneiderte Marokko-Route durch Hohen Atlas, Aït Bougmez und Sahara inklusive Preisorientierung zusammen.",
      bannerEyebrow: "Maßgeschneiderte Routen",
      bannerTitle: "Gestalten Sie Ihre Eigene Atlas- & Sahara-Reise",
      bannerSubtitle:
        "Kombinieren Sie Trekking in Aït Bougmez, Todra-Schlucht und Erg Chebbi in Ihrem Tempo mit direkter Preisschätzung.",
      bannerCta: "Reise Zusammenstellen",
      eyebrow: "Interaktiver Reiseplaner",
      title: "Ihre Persönliche Marokko-Route",
      subtitle:
        "In 4 kurzen Schritten zu Ihrem individuellen Routenvorschlag direkt von unserem Team in Aït Bougmez.",
      stepLabel: "Schritt",
      steps: {
        regions: "Regionen & Dauer",
        pace: "Tempo & Höhe",
        stay: "Unterkunft",
        details: "Gruppe & Kontakt",
      },
      regionsPrompt: "Welche Regionen möchten Sie kombinieren? (Mehrfachauswahl)",
      durationLabel: "Reisedauer",
      daysUnit: "Tage",
      travelMonthLabel: "Bevorzugter Reisemonat / Zeitraum",
      travelMonthPlaceholder: "z. B. Oktober 2026 oder flexibles Frühjahr",
      pacePrompt: "Wählen Sie Ihr gewünschtes Tempo & Höhenniveau",
      accommodationPrompt: "Wählen Sie Ihren bevorzugten Unterkunftsstil",
      adultsLabel: "Erwachsene",
      childrenLabel: "Kinder (unter 12)",
      estimateLabel: "Geschätzter Gesamtpreisrahmen",
      estimateNote:
        "Unverbindliche Orientierung für Privatreisen je nach Dauer, Gruppengröße und Unterkunft. Finales Angebot nach Maß.",
      nameLabel: "Vollständiger Name *",
      emailLabel: "E-Mail-Adresse *",
      whatsappLabel: "WhatsApp / Telefonnummer",
      notesLabel: "Besondere Wünsche oder Hinweise",
      notesPlaceholder:
        "Ernährungswünsche, Abholort (Marrakesch / Ouarzazate), Fotostopps oder Gipfelziele...",
      back: "Zurück",
      next: "Weiter",
      submitIdle: "Individuelles Angebot Anfordern",
      submitLoading: "Wird gesendet...",
      selectRegionError: "Bitte wählen Sie mindestens eine Region aus.",
      regions: [
        {
          id: "ait-bougmez",
          label: "Aït Bougmez Tal",
          hint: "Glückliches Tal · 1.800 m · Amazigh-Dörfer",
        },
        {
          id: "mgoun-trekking",
          label: "M'Goun Trekking",
          hint: "Hoher Atlas Grat & Gipfel · bis 4.068 m",
        },
        {
          id: "dades-todra",
          label: "Dadès- & Todra-Schluchten",
          hint: "Spektakuläre Canyons & Kasbah-Täler",
        },
        {
          id: "merzouga-sahara",
          label: "Merzouga / Erg Chebbi Wüste",
          hint: "Goldene Dünen, Kameltrekking & Sternenbiwak",
        },
        {
          id: "marrakech-ouarzazate",
          label: "Marrakesch / Ouarzazate",
          hint: "Medina, Tizi n'Tichka Pass & Aït Benhaddou",
        },
      ],
      paces: [
        {
          id: "relaxed",
          label: "Entspannt & Kulturell",
          description:
            "Gemütliche Dorfspaziergänge, Panoramafahrten, Tee bei Familien und entspannte Kultur.",
        },
        {
          id: "moderate",
          label: "Moderate Talwanderungen",
          description:
            "3–5 Stunden genussvolles Wandern pro Tag durch Täler, Schluchten und Pässe (bis 2.800 m).",
        },
        {
          id: "challenging",
          label: "Anspruchsvolles Hochgebirgs-Trekking (4.000 m+)",
          description:
            "Ganztägige alpine Etappen mit Maultieren und Bergteam über hohe Atlaspässe und Gipfel.",
        },
      ],
      accommodations: [
        {
          id: "amazigh-gites",
          label: "Traditionelle Amazigh-Gîtes",
          description:
            "Herzliche familiengeführte Berggästehäuser mit hausgemachten Tajines.",
        },
        {
          id: "desert-camps",
          label: "Wüstenbiwaks & Bergcamps",
          description:
            "Übernachtung unter dem Sternenhimmel in den Dünen und naturnahen Bergcamps.",
        },
        {
          id: "boutique-riads",
          label: "Boutique-Riads & Kasbahs",
          description:
            "Ausgewählte Boutique-Riads, historische Kasbahs und Komfort-Wüstencamps.",
        },
        {
          id: "mixed-comfort",
          label: "Gemischter Komfort",
          description:
            "Das Beste aus beiden Welten: authentische Berggîtes auf Trekkingtagen und Boutique-Riads in den Städten.",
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
        "Crea tu itinerario privado combinando Alto Atlas, Valle de Aït Bougmez y desierto del Sáhara con estimación de precio al instante.",
      bannerEyebrow: "Viajes a Medida",
      bannerTitle: "Diseña Tu Propia Ruta Atlas y Sáhara",
      bannerSubtitle:
        "Combina senderismo en Aït Bougmez, gargantas del Todra y dunas de Merzouga a tu ritmo con estimación inmediata.",
      bannerCta: "Crear Mi Viaje",
      eyebrow: "Planificador Interactivo",
      title: "Diseña Tu Aventura en Marruecos",
      subtitle:
        "Completa 4 pasos sencillos y recibe una propuesta personalizada de nuestro equipo local en Aït Bougmez.",
      stepLabel: "Paso",
      steps: {
        regions: "Regiones y Fechas",
        pace: "Ritmo y Altitud",
        stay: "Alojamiento",
        details: "Grupo y Contacto",
      },
      regionsPrompt: "¿Qué regiones te gustaría incluir? (Selección múltiple)",
      durationLabel: "Duración del Viaje",
      daysUnit: "Días",
      travelMonthLabel: "Mes o Fechas Preferidas",
      travelMonthPlaceholder: "ej. Octubre 2026 o fechas flexibles en primavera",
      pacePrompt: "Elige tu ritmo preferido y nivel de altitud",
      accommodationPrompt: "Elige tu estilo de alojamiento preferido",
      adultsLabel: "Adultos",
      childrenLabel: "Niños (-12 años)",
      estimateLabel: "Rango de Precio Total Estimado",
      estimateNote:
        "Rango orientativo para viaje privado según duración, grupo y alojamientos. Presupuesto final a medida.",
      nameLabel: "Nombre Completo *",
      emailLabel: "Correo Electrónico *",
      whatsappLabel: "Número de WhatsApp / Teléfono",
      notesLabel: "Peticiones Especiales o Notas",
      notesPlaceholder:
        "Preferencias alimentarias, ciudad de recogida (Marrakech / Ouarzazate), paradas fotográficas...",
      back: "Atrás",
      next: "Continuar",
      submitIdle: "Solicitar Mi Itinerario a Medida",
      submitLoading: "Enviando plan...",
      selectRegionError: "Selecciona al menos una región para continuar.",
      regions: [
        {
          id: "ait-bougmez",
          label: "Valle de Aït Bougmez",
          hint: "Valle Feliz · 1.800 m · Pueblos amazigh",
        },
        {
          id: "mgoun-trekking",
          label: "Trekking del M'Goun",
          hint: "Cresta y cumbre del Alto Atlas · hasta 4.068 m",
        },
        {
          id: "dades-todra",
          label: "Gargantas del Dadès y Todra",
          hint: "Cañones imponentes y valles de kasbahs",
        },
        {
          id: "merzouga-sahara",
          label: "Desierto de Merzouga / Erg Chebbi",
          hint: "Dunas doradas, camellos y vivac estrellado",
        },
        {
          id: "marrakech-ouarzazate",
          label: "Marrakech / Ouarzazate",
          hint: "Medina, puerto Tizi n'Tichka y Aït Benhaddou",
        },
      ],
      paces: [
        {
          id: "relaxed",
          label: "Cultural y Relajado",
          description:
            "Paseos suaves por aldeas, rutas escénicas, té con familias locales y descubrimiento sin prisas.",
        },
        {
          id: "moderate",
          label: "Caminatas Moderadas por Valles",
          description:
            "3–5 horas de senderismo diario por valles, gargantas y puertos accesibles (hasta 2.800 m).",
        },
        {
          id: "challenging",
          label: "Trekking de Alta Montaña (4.000 m+)",
          description:
            "Jornadas alpinas completas con mulas y equipo de montaña por pasos y cumbres del Atlas.",
        },
      ],
      accommodations: [
        {
          id: "amazigh-gites",
          label: "Gîtes Amazigh Tradicionales",
          description:
            "Casas rurales familiares en la montaña con tajines caseros y hospitalidad auténtica.",
        },
        {
          id: "desert-camps",
          label: "Vivacs en el Desierto y Campamentos",
          description:
            "Jaimas bajo las estrellas en las dunas y campamentos de montaña en plena naturaleza.",
        },
        {
          id: "boutique-riads",
          label: "Riads Boutique y Kasbahs",
          description:
            "Riads con encanto, kasbahs históricas y campamentos de lujo en el desierto.",
        },
        {
          id: "mixed-comfort",
          label: "Confort Mixto",
          description:
            "Lo mejor de ambos mundos: gîtes auténticos en montaña y riads boutique en ciudades.",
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
        "自由组合高阿特拉斯山、艾特布格梅兹山谷与撒哈拉沙漠，实时查看摩洛哥私人定制行程预算范围。",
      bannerEyebrow: "专属路线定制",
      bannerTitle: "自由组合您的阿特拉斯与撒哈拉之旅",
      bannerSubtitle:
        "按您的节奏组合艾特布格梅兹徒步、托德拉峡谷与梅尔祖卡沙丘，实时获取价格估算。",
      bannerCta: "开始定制行程",
      eyebrow: "互动行程定制器",
      title: "打造您的摩洛哥私人行程",
      subtitle:
        "仅需 4 步，艾特布格梅兹本地向导团队将为您呈上量身定制的行程方案。",
      stepLabel: "步骤",
      steps: {
        regions: "区域与天数",
        pace: "节奏与海拔",
        stay: "住宿风格",
        details: "人数与联系",
      },
      regionsPrompt: "您希望包含哪些摩洛哥地区？（可多选）",
      durationLabel: "行程天数",
      daysUnit: "天",
      travelMonthLabel: "意向出行月份或日期",
      travelMonthPlaceholder: "例如：2026年10月 或 春季灵活日期",
      pacePrompt: "选择偏好的行程节奏与海拔强度",
      accommodationPrompt: "选择您偏好的住宿风格",
      adultsLabel: "成人人数",
      childrenLabel: "儿童（12岁以下）",
      estimateLabel: "预估总价范围",
      estimateNote:
        "此为私人行程参考价格区间，最终报价将根据您的详细路线与日期定制。",
      nameLabel: "您的姓名 *",
      emailLabel: "电子邮箱 *",
      whatsappLabel: "WhatsApp / 联系电话",
      notesLabel: "特别需求或备注",
      notesPlaceholder:
        "饮食偏好、接送城市（马拉喀什 / 瓦尔扎扎特）、摄影停留或徒步目标……",
      back: "上一步",
      next: "下一步",
      submitIdle: "提交我的定制方案",
      submitLoading: "正在提交定制需求...",
      selectRegionError: "请至少选择一个目的地地区。",
      regions: [
        {
          id: "ait-bougmez",
          label: "艾特布格梅兹山谷",
          hint: "幸福山谷 · 1,800米 · 阿马齐格古村",
        },
        {
          id: "mgoun-trekking",
          label: "姆贡山徒步 (M'Goun)",
          hint: "高阿特拉斯山脊与主峰 · 最高 4,068米",
        },
        {
          id: "dades-todra",
          label: "达德斯与托德拉峡谷",
          hint: "壮丽红岩峡谷与古堡河谷",
        },
        {
          id: "merzouga-sahara",
          label: "梅尔祖卡 / 撒哈拉沙漠",
          hint: "金色沙丘、骆驼骑行与星空营地",
        },
        {
          id: "marrakech-ouarzazate",
          label: "马拉喀什 / 瓦尔扎扎特",
          hint: "红城老城、提济恩提什卡山口与阿伊特本哈杜",
        },
      ],
      paces: [
        {
          id: "relaxed",
          label: "轻松文化漫游",
          description:
            "舒缓的村庄漫步、景观公路、柏柏尔家庭品茶与深度文化体验。",
        },
        {
          id: "moderate",
          label: "中等山谷徒步",
          description:
            "每日 3–5 小时山谷、峡谷及低海拔山口轻徒步（最高 2,800米）。",
        },
        {
          id: "challenging",
          label: "高海拔高山徒步（4,000米+）",
          description:
            "配备骡队与高山后勤团队的全天高海拔山口与峰顶挑战。",
        },
      ],
      accommodations: [
        {
          id: "amazigh-gites",
          label: "传统阿马齐格山居旅舍",
          description:
            "温暖的当地家庭山居，品尝地道手工塔吉锅与纯正山谷待客之道。",
        },
        {
          id: "desert-camps",
          label: "沙漠星空营地与高山露营",
          description:
            "置身撒哈拉沙海与阿特拉斯星空下的沉浸式露营体验。",
        },
        {
          id: "boutique-riads",
          label: "精品庭院 Riad 与古堡酒店",
          description:
            "严选特色精品庭院、历史古堡与豪华独立卫浴沙漠营地。",
        },
        {
          id: "mixed-comfort",
          label: "混合舒适搭配",
          description:
            "徒步期间入住地道山居，城镇与沙漠段升级精品庭院或舒适营地。",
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
  },
};
