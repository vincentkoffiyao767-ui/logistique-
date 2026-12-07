export type LanguageCode = 'fr' | 'en' | 'ar' | 'zh';

export interface LanguageOption {
  code: LanguageCode;
  shortLabel: string;
  nativeName: string;
  dir: 'ltr' | 'rtl';
}

export interface TranslationDictionary {
  meta: {
    companyLocation: string;
    sector: string;
    slogan: string;
    phonePlaceholder: string;
    whatsappPlaceholder: string;
    emailPlaceholder: string;
    addressPlaceholder: string;
    openingHours: Array<{days: string; hours: string}>;
  };
  loader: {
    ariaLabel: string;
    loadingLabel: string;
    skipButton: string;
  };
  welcome: {
    eyebrow: string;
    title: string;
    closeAria: string;
    description: string;
    ctaQuote: string;
    ctaTracking: string;
    ctaServices: string;
    ctaContinue: string;
  };
  nav: {
    ariaLabel: string;
    mobileAriaLabel: string;
    openMenu: string;
    closeMenu: string;
    languageLabel: string;
    links: {
      accueil: string;
      apropos: string;
      services: string;
      destinations: string;
      suivi: string;
      contact: string;
    };
    ctaQuote: string;
  };
  hero: {
    imageAlt: string;
    title: string;
    subtitle: string;
    ctaQuote: string;
    ctaServices: string;
    advantages: Array<{index: string; title: string; detail: string}>;
  };
  services: {
    eyebrow: string;
    title: string;
    subtitle: string;
    servicePrefix: string;
    ctaQuote: string;
    ctaDistribution: string;
    items: Array<{
      id: string;
      code: 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
      title: string;
      valueKey: string;
      description: string;
      highlights: string[];
      imageAlt: string;
    }>;
  };
  gallery: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filterAria: string;
    expandAriaPrefix: string;
    closeAria: string;
    prevAria: string;
    nextAria: string;
    ctaQuote: string;
    categories: {
      all: string;
      road: string;
      sea: string;
      air: string;
      transitWarehouse: string;
    };
    items: Record<
      string,
      {
        title: string;
        caption: string;
        axisLabel: string;
        alt: string;
      }
    >;
  };
  about: {
    eyebrow: string;
    title: string;
    intro: string;
    missionTitle: string;
    missionText: string;
    visionTitle: string;
    visionText: string;
    valuesTitle: string;
    values: Array<{title: string; description: string}>;
    whyEyebrow: string;
    whyTitle: string;
    whyCta: string;
    whyItems: Array<{number: string; title: string; description: string}>;
  };
  carousel: {
    ariaLabel: string;
    eyebrow: string;
    title: string;
    prevAria: string;
    nextAria: string;
    dotsAria: string;
    showPrefix: string;
    ctaPlan: string;
    helper: string;
    slides: Record<
      string,
      {
        mode: string;
        corridor: string;
        title: string;
        description: string;
        alt: string;
      }
    >;
  };
  destinations: {
    eyebrow: string;
    title: string;
    subtitle: string;
    mapTitle: string;
    mapHint: string;
    mapAria: string;
    gulfLabel: string;
    otherCitiesShort: string;
    internationalShort: string;
    selectAriaPrefix: string;
    modesHeading: string;
    coverageHeading: string;
    coverageText: string;
    ctaQuote: string;
    nodes: Record<
      string,
      {
        name: string;
        regionLabel: string;
        summary: string;
        modes: string[];
      }
    >;
  };
  tracking: {
    eyebrow: string;
    title: string;
    formatHint: string;
    inputLabel: string;
    inputPlaceholder: string;
    submitIdle: string;
    submitLoading: string;
    invalidFormatClient: string;
    networkError: string;
    emptyTitle: string;
    emptySubtitle: string;
    endpointReady: string;
    referencePrefix: string;
    updatedLabel: string;
    searchedPrefix: string;
    statusNotConfiguredTitle: string;
    statusNotFoundTitle: string;
    statusUnavailableTitle: string;
    statusNotConfiguredBody: string;
    statusNotFoundBody: string;
    noFakeStatusNote: string;
    ctaContactOps: string;
  };
  quote: {
    eyebrow: string;
    title: string;
    subtitle: string;
    tipsTitle: string;
    tips: string[];
    confirmedRefPrefix: string;
    confirmedTitle: string;
    confirmedServiceLabel: string;
    confirmedRouteLabel: string;
    confirmedCargoLabel: string;
    confirmedDateLabel: string;
    copySummary: string;
    copiedSummary: string;
    newRequest: string;
    networkError: string;
    fallbackServerError: string;
    localRecordedFallback: string;
    relayedSuccessFallback: string;
    labels: {
      fullName: string;
      companyName: string;
      email: string;
      phone: string;
      serviceType: string;
      originCity: string;
      destinationCity: string;
      cargoNature: string;
      estimatedWeightVolume: string;
      preferredPickupDate: string;
      additionalDescription: string;
    };
    placeholders: {
      fullName: string;
      companyName: string;
      email: string;
      phone: string;
      serviceDefault: string;
      originCity: string;
      destinationCity: string;
      cargoNature: string;
      estimatedWeightVolume: string;
      additionalDescription: string;
    };
    errors: {
      fullName: string;
      email: string;
      phone: string;
      serviceType: string;
      originCity: string;
      destinationCity: string;
      cargoNature: string;
      estimatedWeightVolume: string;
      preferredPickupDate: string;
    };
    submitIdle: string;
    submitLoading: string;
  };
  testimonials: {
    eyebrow: string;
    title: string;
    demoBanner: string;
    demoTag: string;
    items: Array<{
      id: string;
      quote: string;
      author: string;
      role: string;
      company: string;
      corridor: string;
    }>;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    addressLabel: string;
    phoneLabel: string;
    whatsappLabel: string;
    emailLabel: string;
    hoursLabel: string;
    whatsappOpen: string;
    whatsappSetupBtn: string;
    whatsappNotice: string;
    mapHeading: string;
    mapMissingKeyTitle: string;
    mapMissingKeyBody: string;
    mapFailedTitle: string;
    mapFailedBody: string;
    formTitle: string;
    formSubtitle: string;
    confirmedRefPrefix: string;
    confirmedTitle: string;
    sendAnother: string;
    networkError: string;
    fallbackServerError: string;
    localRecordedFallback: string;
    labels: {
      fullName: string;
      email: string;
      phone: string;
      subject: string;
      message: string;
    };
    placeholders: {
      fullName: string;
      email: string;
      phone: string;
      subject: string;
      message: string;
    };
    errors: {
      fullName: string;
      email: string;
      subject: string;
      message: string;
    };
    submitIdle: string;
    submitLoading: string;
  };
  footer: {
    presentation: string;
    socialHeading: string;
    socialNoticeTemplate: string;
    quickLinksHeading: string;
    servicesHeading: string;
    coordinatesHeading: string;
    phonePrefix: string;
    whatsappPrefix: string;
    emailPrefix: string;
    copyrightRights: string;
    legalMentions: string;
    privacyPolicy: string;
    quickLinks: {
      accueil: string;
      apropos: string;
      services: string;
      galerie: string;
      carrousel: string;
      destinations: string;
      suivi: string;
      devis: string;
      contact: string;
    };
  };
  legal: {
    closeAria: string;
    closeBtn: string;
    mentionsTitle: string;
    privacyTitle: string;
    mentionsParagraphs: {
      editorLabel: string;
      editorBody: string;
      addressLabel: string;
      contactLabel: string;
      phonePrefix: string;
      emailPrefix: string;
      idsLabel: string;
      idsBody: string;
      ipLabel: string;
      ipBody: string;
    };
    privacyParagraphs: {
      intro: string;
      dataLabel: string;
      dataBody: string;
      mapsLabel: string;
      mapsBodyBefore: string;
      mapsTermsText: string;
      mapsBodyMiddle: string;
      mapsPrivacyText: string;
      rightsLabel: string;
      rightsBody: string;
    };
  };
}
