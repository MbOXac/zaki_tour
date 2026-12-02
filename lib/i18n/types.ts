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
    gallery: string;
    ourStory: string;
    contact: string;
    whatsapp: string;
    gmail: string;
    customTrip: string;
    planTrip: string;
    languageLabel: string;
    currencyLabel: string;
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
    goodToKnowTitle: string;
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
    instantGmailCta: string;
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
    gmailConcierge: string;
    rightsReserved: string;
    bottomTagline: string;
  };
  floatingWhatsApp: {
    label: string;
    ariaLabel: string;
  };
  floatingGmail: {
    label: string;
    ariaLabel: string;
  };
  currency: ClientFeaturesDictionary["currency"];
  readiness: ClientFeaturesDictionary["readiness"];
  customTrip: ClientFeaturesDictionary["customTrip"];
  bookingPortal: ClientFeaturesDictionary["bookingPortal"];
  gallery: ClientFeaturesDictionary["gallery"];
}

export interface ClientFeaturesDictionary {
  currency: {
    settledInEur: string;
  };
  readiness: {
    difficultyLabel: string;
    maxAltitudeLabel: string;
    bestSeasonsLabel: string;
    gearButton: string;
    gearDrawerTitle: string;
    gearDrawerSubtitle: string;
    gearProgressLabel: string;
    copyList: string;
    copiedList: string;
    printList: string;
    resetList: string;
    close: string;
    levels: {
      easy: string;
      moderate: string;
      challenging: string;
      expert: string;
    };
    seasons: {
      spring: string;
      summer: string;
      autumn: string;
      winter: string;
    };
  };
  customTrip: {
    metaTitle: string;
    metaDescription: string;
    bannerEyebrow: string;
    bannerTitle: string;
    bannerSubtitle: string;
    bannerCta: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    stepLabel: string;
    steps: {
      regions: string;
      pace: string;
      stay: string;
      details: string;
    };
    regionsPrompt: string;
    durationLabel: string;
    daysUnit: string;
    travelMonthLabel: string;
    travelMonthPlaceholder: string;
    pacePrompt: string;
    accommodationPrompt: string;
    adultsLabel: string;
    childrenLabel: string;
    estimateLabel: string;
    estimateNote: string;
    nameLabel: string;
    emailLabel: string;
    whatsappLabel: string;
    notesLabel: string;
    notesPlaceholder: string;
    back: string;
    next: string;
    submitIdle: string;
    submitLoading: string;
    selectRegionError: string;
    regions: { id: string; label: string; hint: string }[];
    paces: { id: string; label: string; description: string }[];
    accommodations: { id: string; label: string; description: string }[];
  };
  bookingPortal: {
    metaTitle: string;
    eyebrow: string;
    unlockTitle: string;
    unlockSubtitle: string;
    bookingCodeLabel: string;
    pinLabel: string;
    pinPlaceholder: string;
    unlockButton: string;
    unlockingButton: string;
    invalidPinError: string;
    rateLimitError: string;
    needHelpPrompt: string;
    statusLabels: {
      confirmed: string;
      in_progress: string;
      completed: string;
      cancelled: string;
    };
    tripDatesLabel: string;
    travelersLabel: string;
    financialTitle: string;
    totalPriceLabel: string;
    depositPaidLabel: string;
    balanceDueLabel: string;
    paidInFull: string;
    guideTitle: string;
    guideLanguagesLabel: string;
    guideRegionLabel: string;
    guideWhatsappCta: string;
    guideFallbackBio: string;
    itineraryTitle: string;
    packingTitle: string;
    packingSubtitle: string;
    notesTitle: string;
    printVoucherCta: string;
    voucherHeaderNote: string;
    lockPortalCta: string;
    demoHint: string;
  };
  gallery: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    allFilter: string;
    photoCountLabel: string;
    closeLightbox: string;
    previousPhoto: string;
    nextPhoto: string;
    viewRelatedExcursion: string;
    exploreExcursionsCta: string;
    planTripCta: string;
    keyboardHint: string;
  };
}
