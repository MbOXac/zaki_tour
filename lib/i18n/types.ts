export interface Dictionary {
  meta: {
    siteTagline: string;
    homeTitle: string;
    homeDescription: string;
    excursionsTitle: string;
    excursionsDescription: string;
    storyTitle: string;
    storyDescription: string;
    contactTitle: string;
    contactDescription: string;
  };
  nav: {
    home: string;
    excursions: string;
    experiences: string;
    ourStory: string;
    contact: string;
    whatsapp: string;
    planTrip: string;
    languageLabel: string;
  };
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    scrollNote: string;
    quickPickLabel: string;
  };
  pillarsSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    exploreAction: string;
  };
  excursionsSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    allFilter: string;
    fromLabel: string;
    perGuest: string;
    viewItinerary: string;
    inquireNow: string;
    viewAllCta: string;
    backToAll: string;
    highlightsTitle: string;
    itineraryTitle: string;
    includedTitle: string;
    excludedTitle: string;
    relatedTitle: string;
    durationLabel: string;
    locationLabel: string;
    groupLabel: string;
    difficultyLabel: string;
    bookThisTour: string;
    bookThisTourSub: string;
  };
  whyZaki: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: {
      title: string;
      description: string;
    }[];
    stats: {
      value: string;
      label: string;
    }[];
  };
  story: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    pullQuote: string;
    pullQuoteAuthor: string;
    paragraphs: string[];
    closingMotto: string[];
    valleyTitle: string;
    valleyCaption: string;
    readFullStory: string;
    legacyBadge: string;
    values: {
      title: string;
      description: string;
    }[];
    ctaTitle: string;
    ctaSubtitle: string;
    ctaButton: string;
  };
  testimonials: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  inquiry: {
    eyebrow: string;
    title: string;
    subtitle: string;
    basedInLabel: string;
    basedInValue: string;
    phoneLabel: string;
    emailLabel: string;
    instantChatPrompt: string;
    instantChatCta: string;
    selectedExcursionLabel: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    emailFieldLabel: string;
    emailPlaceholder: string;
    phoneFieldLabel: string;
    phonePlaceholder: string;
    categoryLabel: string;
    dateLabel: string;
    travelersLabel: string;
    travelerOptions: { value: string; label: string }[];
    messageLabel: string;
    messagePlaceholder: string;
    submitIdle: string;
    submitLoading: string;
    successEyebrow: string;
    successTitle: string;
    successBodyPrefix: string;
    successBodySuffix: string;
    continueWhatsApp: string;
    sendAnother: string;
    genericError: string;
  };
  footer: {
    description: string;
    excursionsHeading: string;
    exploreHeading: string;
    contactHeading: string;
    whatsappConcierge: string;
    rightsReserved: string;
    bottomTagline: string;
  };
  floatingWhatsApp: {
    label: string;
    ariaLabel: string;
  };
}
