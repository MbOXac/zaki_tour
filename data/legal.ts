import type { Locale } from "@/lib/i18n/config";

export interface LegalSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface LegalPageContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  metaTitle: string;
  metaDescription: string;
  lastUpdatedLabel: string;
  lastUpdatedValue: string;
  navLabel: string;
  contactCtaTitle: string;
  contactCtaBody: string;
  contactCtaButton: string;
  sections: LegalSection[];
}

export interface LegalBundle {
  privacy: LegalPageContent;
  terms: LegalPageContent;
}

const LEGAL_BY_LOCALE: Record<Locale, LegalBundle> = {
  en: {
    privacy: {
      eyebrow: "Privacy & Data Protection",
      title: "Privacy Policy",
      subtitle:
        "How Zaki Tours & Adventures collects, safeguards, and uses your personal details when you plan or book a journey across Morocco.",
      metaTitle: "Privacy Policy | Zaki Tours & Adventures",
      metaDescription:
        "GDPR-aligned privacy policy for Zaki Tours & Adventures explaining how inquiry, booking, and custom trip data is handled securely.",
      lastUpdatedLabel: "Last updated",
      lastUpdatedValue: "December 2026",
      navLabel: "Privacy Policy",
      contactCtaTitle: "Questions about your personal data?",
      contactCtaBody:
        "You may request access, correction, or complete deletion of your inquiry or booking records at any time by contacting our team directly.",
      contactCtaButton: "Contact Our Team",
      sections: [
        {
          heading: "1. Who We Are",
          paragraphs: [
            "Zaki Tours & Adventures is a family-run Moroccan travel and trekking operator rooted in Aït Bougmez (High Atlas) and Marrakech, Morocco. We act as the data controller for personal information submitted through this website, email, or WhatsApp.",
          ],
        },
        {
          heading: "2. Information We Collect",
          paragraphs: [
            "We collect only the details you voluntarily provide when requesting a quote, designing a custom itinerary, confirming a booking, or leaving a verified guest review:",
          ],
          bullets: [
            "Contact details: full name, email address, and phone / WhatsApp number.",
            "Trip preferences: travel dates, group size (adults and children), preferred regions, pace, accommodation style, and special requests.",
            "Health & dietary notes: optional allergies or dietary requirements you share so our camp cooks, riads, and guides can look after you safely.",
            "Browser preferences: minimal local storage in your browser to remember your selected display currency and personal packing checklist progress (never shared with advertisers).",
          ],
        },
        {
          heading: "3. How We Use Your Data",
          paragraphs: [
            "Your details are used strictly to deliver your requested travel service — never sold, rented, or traded to third-party marketing brokers:",
          ],
          bullets: [
            "Preparing and delivering personalized itineraries, EUR quotes, and PDF trip proposals via your chosen contact channel (Email and/or WhatsApp).",
            "Coordinating licensed local guides, drivers, mountain gîtes, riads, and desert camps for confirmed departures.",
            "Sending your booking confirmation code, pre-departure briefing, and post-trip review invitation.",
          ],
        },
        {
          heading: "4. Storage, Security & Retention",
          paragraphs: [
            "Inquiries and bookings are stored in secured Google Cloud Firestore infrastructure accessed exclusively via server-side authenticated APIs. Direct public database access is disabled.",
            "We retain inquiry records only as long as needed to coordinate your trip and comply with Moroccan tourism and accounting obligations, or until you request erasure.",
          ],
        },
        {
          heading: "5. Your Rights (GDPR & International Travelers)",
          paragraphs: [
            "Regardless of where you travel from, you have the right to request a copy of the personal data we hold about you, ask us to correct inaccurate details, withdraw consent for future messages, or request permanent deletion of your records. Simply email Zakitour02@gmail.com or message us on WhatsApp and we will respond within 48 hours.",
          ],
        },
      ],
    },
    terms: {
      eyebrow: "Booking Conditions & Policies",
      title: "Booking Terms & Cancellation Policy",
      subtitle:
        "Clear, fair, and transparent conditions for booking private tours, High Atlas treks, and Sahara desert expeditions with Zaki Tours & Adventures.",
      metaTitle: "Booking Terms & Cancellation Policy | Zaki Tours & Adventures",
      metaDescription:
        "Transparent booking terms, EUR pricing, cancellation and rescheduling policy, mountain safety guidelines, and travel insurance requirements for Zaki Tours & Adventures.",
      lastUpdatedLabel: "Last updated",
      lastUpdatedValue: "December 2026",
      navLabel: "Terms & Cancellation",
      contactCtaTitle: "Need flexible dates or custom group terms?",
      contactCtaBody:
        "As a family-run agency, we always look for fair, human solutions if your flights or plans change unexpectedly.",
      contactCtaButton: "Speak With Zaki Tours",
      sections: [
        {
          heading: "1. Quotes, Currency & Booking Confirmation",
          paragraphs: [
            "All website prices are indicative starting rates in Euros (EUR) per person and scale transparently with group size, season, and accommodation tier. Display conversions (USD, GBP, MAD) are provided for convenience; final trip agreements are settled in EUR unless otherwise arranged in writing.",
            "Submitting an inquiry or Custom Trip proposal does not charge you anything. Your booking is formally confirmed only once you approve your written itinerary and submit the agreed deposit (typically 20%–30% of the total trip value), at which point you receive your Zaki Tours Booking Verification Code.",
          ],
        },
        {
          heading: "2. Balance Payment",
          paragraphs: [
            "The remaining trip balance is settled prior to departure or in cash (EUR or equivalent MAD) upon arrival in Marrakech before your excursion begins, as confirmed in your written booking summary.",
          ],
        },
        {
          heading: "3. Fair Cancellation & Free Rescheduling Policy",
          paragraphs: [
            "We understand that international travel plans can shift. If you must cancel a confirmed booking, written notice via email or WhatsApp applies under the following fair schedule:",
          ],
          bullets: [
            "30 days or more before departure: Full refund of your deposit (minus any non-refundable bank/transfer fees), or 100% free date rescheduling within 18 months.",
            "15 to 29 days before departure: 50% of the deposit is refunded, or 100% of your deposit may be applied toward new dates within 18 months.",
            "Less than 14 days before departure or no-show: Deposit is retained to cover pre-reserved riads, vehicles, local guides, muleteers, and camp provisions already committed.",
            "Day excursions (Imlil, Agafay, Amazigh Village): Free cancellation up to 48 hours before pickup time.",
          ],
        },
        {
          heading: "4. Mountain, Desert & Coastal Safety Adjustments",
          paragraphs: [
            "In High Atlas trekking (including Mount M'Goun 4,071m and river gorges), Sahara bivouacs, and Atlantic coastal routes, safety always comes first. Our certified local mountain guides reserve the right to adapt daily stages, pass crossings, or camp sites in the event of severe weather, heavy snow, river flooding, or guest health concerns.",
            "When a safety adjustment is necessary, our team provides the closest equivalent high-quality route and accommodation at no extra charge.",
          ],
        },
        {
          heading: "5. Travel & High-Altitude Insurance",
          paragraphs: [
            "Every traveler joining a multi-day trek or desert expedition must hold valid personal travel and medical insurance covering outdoor trekking (including altitudes up to 4,100m for M'Goun summit itineraries), medical evacuation, and trip cancellation.",
          ],
        },
        {
          heading: "6. Inclusions & Exclusions",
          paragraphs: [
            "Each excursion page and written proposal clearly lists what is included (local certified guide, transport, pack mules/camels, expedition cook, specified riads/gîtes/camps, and trek meals) and what is excluded (international flights, personal travel insurance, city meals not listed, drinks, and discretionary team tips).",
          ],
        },
      ],
    },
  },
  fr: {
    privacy: {
      eyebrow: "Confidentialité & Protection des Données",
      title: "Politique de Confidentialité",
      subtitle:
        "Comment Zaki Tours & Adventures collecte, protège et utilise vos données personnelles lors de la préparation de votre voyage au Maroc.",
      metaTitle: "Politique de Confidentialité | Zaki Tours & Adventures",
      metaDescription:
        "Politique de confidentialité conforme au RGPD de Zaki Tours & Adventures concernant vos demandes de devis, réservations et circuits sur mesure.",
      lastUpdatedLabel: "Dernière mise à jour",
      lastUpdatedValue: "Décembre 2026",
      navLabel: "Confidentialité",
      contactCtaTitle: "Une question sur vos données personnelles ?",
      contactCtaBody:
        "Vous pouvez demander l'accès, la rectification ou la suppression complète de vos données à tout moment en contactant notre équipe.",
      contactCtaButton: "Contacter Notre Équipe",
      sections: [
        {
          heading: "1. Qui sommes-nous ?",
          paragraphs: [
            "Zaki Tours & Adventures est une agence familiale marocaine basée dans la vallée d'Aït Bougmez (Haut Atlas) et à Marrakech. Nous sommes responsables du traitement des informations transmises via ce site, par e-mail ou via WhatsApp.",
          ],
        },
        {
          heading: "2. Données collectées",
          paragraphs: [
            "Nous recueillons uniquement les informations que vous choisissez de partager pour préparer un devis, concevoir un voyage sur mesure ou confirmer une réservation :",
          ],
          bullets: [
            "Coordonnées : nom complet, adresse e-mail et numéro de téléphone / WhatsApp.",
            "Détails du voyage : dates souhaitées, nombre de participants, régions, rythme et style d'hébergement.",
            "Informations alimentaires ou de santé : allergies ou régimes particuliers transmis volontairement pour nos cuisiniers et guides.",
            "Préférences locales du navigateur : sauvegarde légère (devise choisie et liste d'équipement cochée) jamais partagée à des fins publicitaires.",
          ],
        },
        {
          heading: "3. Utilisation de vos informations",
          paragraphs: [
            "Vos données servent exclusivement à organiser votre séjour au Maroc et ne sont jamais vendues ni cédées à des tiers commerciaux :",
          ],
          bullets: [
            "Élaboration et envoi de votre proposition personnalisée et devis PDF par e-mail et/ou WhatsApp selon votre choix.",
            "Coordination avec nos guides diplômés, chauffeurs, gîtes, riads et campements pour les départs confirmés.",
            "Transmission de votre code de réservation vérifié et de vos consignes avant départ.",
          ],
        },
        {
          heading: "4. Stockage & Sécurité",
          paragraphs: [
            "Les demandes et réservations sont stockées sur une infrastructure Google Cloud Firestore sécurisée, accessible uniquement via nos API serveur authentifiées. Tout accès public direct à la base de données est bloqué.",
          ],
        },
        {
          heading: "5. Vos droits (RGPD)",
          paragraphs: [
            "Conformément au RGPD, vous disposez d'un droit d'accès, de rectification, d'opposition et d'effacement de vos données. Écrivez-nous à Zakitour02@gmail.com ou sur WhatsApp : nous répondons sous 48 heures.",
          ],
        },
      ],
    },
    terms: {
      eyebrow: "Conditions de Réservation",
      title: "Conditions Générales & Politique d'Annulation",
      subtitle:
        "Des conditions claires, équitables et transparentes pour réserver vos treks dans le Haut Atlas, bivouacs sahariens et circuits privés avec Zaki Tours & Adventures.",
      metaTitle: "Conditions & Annulation | Zaki Tours & Adventures",
      metaDescription:
        "Conditions générales de réservation, tarification en EUR, politique d'annulation flexible, sécurité en montagne et assurance voyage chez Zaki Tours & Adventures.",
      lastUpdatedLabel: "Dernière mise à jour",
      lastUpdatedValue: "Décembre 2026",
      navLabel: "Conditions & Annulation",
      contactCtaTitle: "Besoin de dates flexibles ou d'un devis de groupe ?",
      contactCtaBody:
        "En tant qu'agence familiale, nous cherchons toujours une solution humaine et juste en cas d'imprévu.",
      contactCtaButton: "Parler à Zaki Tours",
      sections: [
        {
          heading: "1. Devis, Devise & Confirmation",
          paragraphs: [
            "Les tarifs affichés sont des prix indicatifs par personne en Euros (EUR), ajustés selon la taille du groupe, la saison et le niveau d'hébergement. Le règlement s'effectue en EUR (les conversions affichées sont purement indicatives).",
            "Une demande de devis ou un voyage sur mesure est sans engagement. La réservation est confirmée dès validation de votre itinéraire écrit et versement de l'acompte convenu (généralement 20 % à 30 %), donnant lieu à l'émission de votre code de confirmation Zaki Tours.",
          ],
        },
        {
          heading: "2. Solde du Séjour",
          paragraphs: [
            "Le solde restant est réglé avant le départ ou en espèces (EUR ou équivalent MAD) à votre arrivée à Marrakech, selon les modalités précisées sur votre confirmation écrite.",
          ],
        },
        {
          heading: "3. Politique d'Annulation & Report Gratuit",
          paragraphs: [
            "En cas d'annulation notifiée par écrit (e-mail ou WhatsApp), les conditions suivantes s'appliquent :",
          ],
          bullets: [
            "30 jours ou plus avant le départ : remboursement intégral de l'acompte (hors frais bancaires éventuels) ou report gratuit valable 18 mois.",
            "De 15 à 29 jours avant le départ : remboursement de 50 % de l'acompte, ou report à 100 % sur de nouvelles dates sous 18 mois.",
            "Moins de 14 jours avant le départ ou non-présentation : l'acompte est conservé afin de couvrir les prestations déjà engagées (riads, véhicules, guides, muletiers et vivres).",
            "Excursions à la journée (Imlil, Agafay, village amazigh) : annulation gratuite jusqu'à 48 heures avant la prise en charge.",
          ],
        },
        {
          heading: "4. Sécurité en Montagne & Adaptations Météo",
          paragraphs: [
            "Sur les itinéraires de haute montagne (M'Goun 4 071 m, gorges en rivière), dans le désert ou sur la côte atlantique, la sécurité prime toujours. Nos guides diplômés peuvent ajuster une étape ou un bivouac en cas de météo difficile, crue ou fatigue d'un participant, en proposant la meilleure alternative équivalente sans surcoût.",
          ],
        },
        {
          heading: "5. Assurance Voyage & Haute Altitude",
          paragraphs: [
            "Chaque participant à un trek ou circuit multi-jours doit disposer d'une assurance personnelle couvrant la randonnée (jusqu'à 4 100 m pour l'ascension du M'Goun), les frais médicaux, le rapatriement et l'annulation.",
          ],
        },
      ],
    },
  },
  de: {
    privacy: {
      eyebrow: "Datenschutz",
      title: "Datenschutzerklärung",
      subtitle:
        "Wie Zaki Tours & Adventures Ihre persönlichen Daten bei der Planung und Buchung Ihrer Marokko-Reise schützt und verarbeitet.",
      metaTitle: "Datenschutzerklärung | Zaki Tours & Adventures",
      metaDescription:
        "DSGVO-konforme Datenschutzerklärung von Zaki Tours & Adventures für Reiseanfragen, individuelle Routen und Buchungen.",
      lastUpdatedLabel: "Zuletzt aktualisiert",
      lastUpdatedValue: "Dezember 2026",
      navLabel: "Datenschutz",
      contactCtaTitle: "Fragen zu Ihren Daten?",
      contactCtaBody:
        "Sie können jederzeit Auskunft, Berichtigung oder vollständige Löschung Ihrer Anfrage- und Buchungsdaten verlangen.",
      contactCtaButton: "Team Kontaktieren",
      sections: [
        {
          heading: "1. Verantwortliche Stelle",
          paragraphs: [
            "Zaki Tours & Adventures ist eine familiengeführte marokkanische Trekking- und Reiseagentur mit Sitz im Aït-Bougmez-Tal (Hoher Atlas) und Marrakesch.",
          ],
        },
        {
          heading: "2. Welche Daten wir erheben",
          paragraphs: [
            "Wir verarbeiten ausschließlich Daten, die Sie uns freiwillig für eine Reiseanfrage, individuelle Routenplanung oder Buchung mitteilen:",
          ],
          bullets: [
            "Kontaktdaten: Name, E-Mail-Adresse und Telefon-/WhatsApp-Nummer.",
            "Reisewünsche: Reisedaten, Gruppengröße, Regionen, Reisetempo und Unterkunftsart.",
            "Optionale Ernährungs- oder Gesundheitshinweise für unsere Bergköche und Guides.",
            "Lokale Browsereinstellungen für Währungsanzeige und Packliste (keine Weitergabe an Werbenetzwerke).",
          ],
        },
        {
          heading: "3. Zweck & Datensicherheit",
          paragraphs: [
            "Ihre Daten dienen ausschließlich der Angebotserstellung (inkl. PDF-Reisevorschlag per E-Mail/WhatsApp) und der Durchführung Ihrer Reise. Wir verkaufen niemals Kundendaten. Alle Einträge werden sicher in Google Cloud Firestore über serverseitige, authentifizierte Schnittstellen gespeichert.",
          ],
        },
        {
          heading: "4. Ihre Rechte (DSGVO)",
          paragraphs: [
            "Sie haben jederzeit das Recht auf Auskunft, Korrektur oder Löschung Ihrer Daten. Kontaktieren Sie uns einfach unter Zakitour02@gmail.com oder per WhatsApp — wir antworten innerhalb von 48 Stunden.",
          ],
        },
      ],
    },
    terms: {
      eyebrow: "Buchungsbedingungen",
      title: "Reisebedingungen & Stornierungsrichtlinie",
      subtitle:
        "Transparente und faire Konditionen für private Marokko-Touren, Atlas-Trekkings und Sahara-Expeditionen mit Zaki Tours & Adventures.",
      metaTitle: "AGB & Stornierung | Zaki Tours & Adventures",
      metaDescription:
        "Klare Buchungsbedingungen, EUR-Preise, faire Stornierungs- und Umbuchungsregeln sowie Sicherheits- und Versicherungshinweise.",
      lastUpdatedLabel: "Zuletzt aktualisiert",
      lastUpdatedValue: "Dezember 2026",
      navLabel: "AGB & Stornierung",
      contactCtaTitle: "Flexible Termine gewünscht?",
      contactCtaBody:
        "Als familiengeführte Agentur finden wir bei unerwarteten Planänderungen stets eine faire Lösung.",
      contactCtaButton: "Kontakt Aufnehmen",
      sections: [
        {
          heading: "1. Angebote, Währung & Buchungsbestätigung",
          paragraphs: [
            "Alle Preise gelten als Richtwerte pro Person in Euro (EUR) und passen sich transparent an Gruppengröße und Saison an. Eine Anfrage ist unverbindlich; Ihre Reise gilt erst nach schriftlicher Bestätigung und Eingang der vereinbarten Anzahlung (i. d. R. 20–30 %) als verbindlich gebucht.",
          ],
        },
        {
          heading: "2. Stornierung & Kostenlose Umbuchung",
          paragraphs: [
            "Bei schriftlicher Stornierung per E-Mail oder WhatsApp gelten folgende faire Staffeln:",
          ],
          bullets: [
            "Ab 30 Tage vor Reisebeginn: Volle Rückerstattung der Anzahlung (abzgl. eventueller Bankgebühren) oder 100 % kostenlose Umbuchung innerhalb von 18 Monaten.",
            "15 bis 29 Tage vor Reisebeginn: 50 % Erstattung der Anzahlung oder 100 % Anrechnung auf ein neues Reisedatum innerhalb von 18 Monaten.",
            "Unter 14 Tage vor Reisebeginn oder Nichterscheinen: Einbehalt der Anzahlung zur Deckung reservierter Riads, Fahrzeuge und Teams.",
            "Tagestouren (Imlil, Agafay, Amazigh-Dorf): Kostenlose Stornierung bis 48 Stunden vor Abholung.",
          ],
        },
        {
          heading: "3. Sicherheit & Wetteranpassungen",
          paragraphs: [
            "Bei Hochgebirgstouren (inkl. M'Goun 4.071 m und Flussschluchten) sowie Wüstentrekkings hat Sicherheit oberste Priorität. Unsere zertifizierten Bergführer dürfen Etappen oder Lagerplätze bei extremem Wetter oder Hochwasser anpassen.",
          ],
        },
        {
          heading: "4. Reise- & Höhenversicherung",
          paragraphs: [
            "Für mehrtägige Trekkings ist eine gültige persönliche Reise- und Krankenversicherung inkl. Bergrettung (bis 4.100 m für M'Goun-Gipfeltouren) erforderlich.",
          ],
        },
      ],
    },
  },
  es: {
    privacy: {
      eyebrow: "Privacidad y Protección de Datos",
      title: "Política de Privacidad",
      subtitle:
        "Cómo Zaki Tours & Adventures recopila, protege y utiliza tus datos personales al planificar o reservar tu viaje por Marruecos.",
      metaTitle: "Política de Privacidad | Zaki Tours & Adventures",
      metaDescription:
        "Política de privacidad alineada con el RGPD de Zaki Tours & Adventures sobre consultas, propuestas a medida y reservas.",
      lastUpdatedLabel: "Última actualización",
      lastUpdatedValue: "Diciembre 2026",
      navLabel: "Privacidad",
      contactCtaTitle: "¿Dudas sobre tus datos personales?",
      contactCtaBody:
        "Puedes solicitar acceso, rectificación o eliminación completa de tus datos en cualquier momento escribiendo a nuestro equipo.",
      contactCtaButton: "Contactar al Equipo",
      sections: [
        {
          heading: "1. Quiénes Somos",
          paragraphs: [
            "Zaki Tours & Adventures es una agencia familiar marroquí con base en el valle de Aït Bougmez (Alto Atlas) y Marrakech.",
          ],
        },
        {
          heading: "2. Datos que Recopilamos",
          paragraphs: [
            "Solo recopilamos la información que nos facilitas voluntariamente al solicitar presupuesto, diseñar un viaje a medida o confirmar una reserva:",
          ],
          bullets: [
            "Datos de contacto: nombre, correo electrónico y teléfono / WhatsApp.",
            "Preferencias del viaje: fechas, tamaño del grupo, regiones, ritmo y alojamiento.",
            "Notas opcionales de dieta o alergias para nuestros cocineros de expedición y guías.",
            "Preferencias locales en tu navegador (moneda y lista de equipaje) sin rastreadores publicitarios.",
          ],
        },
        {
          heading: "3. Uso y Seguridad de la Información",
          paragraphs: [
            "Usamos tus datos únicamente para preparar tu propuesta (incluido el PDF por correo o WhatsApp) y coordinar tu viaje. Nunca vendemos ni cedemos tus datos. Toda la información se almacena de forma segura en Google Cloud Firestore a través de APIs autenticadas en servidor.",
          ],
        },
        {
          heading: "4. Tus Derechos (RGPD)",
          paragraphs: [
            "Puedes solicitar copia, corrección o borrado definitivo de tus datos escribiendo a Zakitour02@gmail.com o por WhatsApp; respondemos en menos de 48 horas.",
          ],
        },
      ],
    },
    terms: {
      eyebrow: "Condiciones de Reserva",
      title: "Términos de Reserva y Política de Cancelación",
      subtitle:
        "Condiciones claras, justas y transparentes para reservar trekkings en el Alto Atlas, rutas por el Sáhara y viajes privados con Zaki Tours & Adventures.",
      metaTitle: "Términos y Cancelación | Zaki Tours & Adventures",
      metaDescription:
        "Términos de reserva, precios en EUR, política de cancelación flexible y seguro de viaje para Zaki Tours & Adventures.",
      lastUpdatedLabel: "Última actualización",
      lastUpdatedValue: "Diciembre 2026",
      navLabel: "Términos y Cancelación",
      contactCtaTitle: "¿Necesitas fechas flexibles?",
      contactCtaBody:
        "Como agencia familiar, siempre buscamos la mejor solución si tus vuelos o planes cambian.",
      contactCtaButton: "Hablar con Zaki Tours",
      sections: [
        {
          heading: "1. Presupuestos, Moneda y Confirmación",
          paragraphs: [
            "Los precios publicados son tarifas orientativas por persona en Euros (EUR) que se ajustan según tamaño del grupo y temporada. Enviar una consulta es gratuito y sin compromiso; la reserva queda confirmada tras aprobar el itinerario escrito y abonar el depósito acordado (habitualmente 20 %–30 %).",
          ],
        },
        {
          heading: "2. Cancelación y Cambio de Fechas Gratuito",
          paragraphs: [
            "En caso de cancelación por escrito (correo electrónico o WhatsApp):",
          ],
          bullets: [
            "30 días o más antes de la salida: reembolso íntegro del depósito (salvo comisiones bancarias) o cambio gratuito de fechas durante 18 meses.",
            "De 15 a 29 días antes de la salida: reembolso del 50 % del depósito, o 100 % aplicable a nuevas fechas en un plazo de 18 meses.",
            "Menos de 14 días antes de la salida o no presentación: el depósito se retiene para cubrir reservas ya comprometidas.",
            "Excursiones de un día (Imlil, Agafay, aldea amazigh): cancelación gratuita hasta 48 horas antes de la recogida.",
          ],
        },
        {
          heading: "3. Seguridad en Montaña y Clima",
          paragraphs: [
            "En trekkings de alta montaña (M'Goun 4.071 m y gargantas) y travesías del desierto, la seguridad es prioritaria. Nuestros guías certificados pueden ajustar etapas o campamentos ante condiciones meteorológicas adversas ofreciendo la mejor alternativa equivalente sin coste adicional.",
          ],
        },
        {
          heading: "4. Seguro de Viaje y Alta Montaña",
          paragraphs: [
            "Todo viajero en rutas de varios días debe contar con un seguro personal de viaje y salud que cubra senderismo (hasta 4.100 m para la ascensión al M'Goun), evacuación médica y cancelación.",
          ],
        },
      ],
    },
  },
  zh: {
    privacy: {
      eyebrow: "隐私与数据保护",
      title: "隐私政策",
      subtitle:
        "了解 Zaki Tours & Adventures 在您咨询、定制或预订摩洛哥旅程时如何收集、保护及使用您的个人信息。",
      metaTitle: "隐私政策 | Zaki Tours & Adventures",
      metaDescription:
        "Zaki Tours & Adventures 隐私保护政策，说明旅行咨询、定制行程 PDF 及预订信息的安全存储与处理方式。",
      lastUpdatedLabel: "最后更新",
      lastUpdatedValue: "2026年12月",
      navLabel: "隐私政策",
      contactCtaTitle: "对个人数据有任何疑问？",
      contactCtaBody:
        "您可随时联系我们查询、更正或申请永久删除您的咨询与预订记录。",
      contactCtaButton: "联系我们团队",
      sections: [
        {
          heading: "1. 关于我们",
          paragraphs: [
            "Zaki Tours & Adventures 是一家扎根于摩洛哥高阿特拉斯山艾特布格梅兹山谷与马拉喀什的家族经营旅行与徒步机构。",
          ],
        },
        {
          heading: "2. 我们收集的信息",
          paragraphs: [
            "我们仅收集您在提交咨询、定制行程或确认预订时主动提供的必要信息：",
          ],
          bullets: [
            "联系信息：姓名、电子邮箱以及电话 / WhatsApp 号码。",
            "行程偏好：出行日期、成团人数、意向区域、行程节奏与住宿风格。",
            "饮食及健康备注：您自愿告知的过敏史或饮食需求，便于营地厨师与向导妥善安排。",
            "本地浏览器偏好：仅用于保存您选择的显示货币与个人装备清单勾选进度，绝不用于广告追踪。",
          ],
        },
        {
          heading: "3. 信息用途与安全保障",
          paragraphs: [
            "您的信息仅用于制作行程报价单（含邮件/WhatsApp 发送 PDF 方案）及安排向导、车队与营地住宿，绝不向第三方出售。所有记录均安全存储于 Google Cloud Firestore，仅通过服务端认证接口访问。",
          ],
        },
        {
          heading: "4. 您的权利",
          paragraphs: [
            "您随时有权查询、修改或要求彻底删除您的个人记录，请发送邮件至 Zakitour02@gmail.com 或通过 WhatsApp 联系我们，我们将在 48 小时内回复处理。",
          ],
        },
      ],
    },
    terms: {
      eyebrow: "预订须知与退改政策",
      title: "预订条款与取消政策",
      subtitle:
        "Zaki Tours & Adventures 高阿特拉斯徒步、撒哈拉沙漠探险及私人定制行程的透明预订与退改规则。",
      metaTitle: "预订条款与取消政策 | Zaki Tours & Adventures",
      metaDescription:
        "Zaki Tours & Adventures 欧元报价、定金与尾款说明、灵活免费改期与取消政策，以及高原安全与旅行保险须知。",
      lastUpdatedLabel: "最后更新",
      lastUpdatedValue: "2026年12月",
      navLabel: "条款与退改",
      contactCtaTitle: "需要灵活日期或团队定制条款？",
      contactCtaBody:
        "作为家族经营机构，若您的航班或行程计划突发变动，我们始终尽力为您提供人性化解决方案。",
      contactCtaButton: "咨询 Zaki Tours",
      sections: [
        {
          heading: "1. 报价、结算货币与预订确认",
          paragraphs: [
            "网站所示价格为欧元（EUR）单人参考起步价，最终报价按成团人数、季节及住宿等级透明核算。提交咨询或行程定制完全免费；仅在您书面确认行程并支付约定定金（通常为总价 20%–30%）后正式锁定，并为您签发官方预订验证码。",
          ],
        },
        {
          heading: "2. 灵活取消与免费改期政策",
          paragraphs: [
            "如需取消已确认行程，请通过邮件或 WhatsApp 书面通知，按以下标准执行：",
          ],
          bullets: [
            "出发前 30 天及以上：定金全额退还（扣除银行实际转账手续费），或 18 个月内 100% 免费改期。",
            "出发前 15 至 29 天：退还 50% 定金，或将 100% 定金顺延用于 18 个月内的新日期。",
            "出发前不足 14 天或未按时出席：定金用于支付已锁定的庭院旅馆、车辆、向导及后勤成本，恕不退还。",
            "一日游项目（伊姆利勒、阿加菲、阿马齐格村落）：接送前 48 小时以上支持免费取消。",
          ],
        },
        {
          heading: "3. 高山与沙漠安全调整",
          paragraphs: [
            "在高阿特拉斯徒步（含 4,071 米姆贡峰及河谷峡谷）与撒哈拉露营行程中，安全始终居首位。遇极端天气、降雪或河水上涨时，持证向导有权出于安全考虑调整当日路线或营地，并免费提供同等标准的替代安排。",
          ],
        },
        {
          heading: "4. 旅行与高海拔保险要求",
          paragraphs: [
            "所有参加多日徒步或沙漠探险的旅客须自行购买有效的个人旅行及医疗保险，覆盖户外徒步（攀登姆贡峰须覆盖至海拔 4,100 米）、紧急医疗救援及行程取消保障。",
          ],
        },
      ],
    },
  },
};

export function getLegalContent(locale: Locale): LegalBundle {
  return LEGAL_BY_LOCALE[locale] || LEGAL_BY_LOCALE.en;
}
