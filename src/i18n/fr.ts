import type {TranslationDictionary} from './types';

export const fr: TranslationDictionary = {
  meta: {
    companyLocation: "Abidjan, Côte d'Ivoire",
    sector: 'Logistique, transport et transit',
    slogan: 'Votre partenaire de confiance pour une logistique sans frontières.',
    phonePlaceholder: 'Numéro de téléphone à compléter',
    whatsappPlaceholder: 'Numéro WhatsApp à compléter',
    emailPlaceholder: 'Adresse e-mail professionnelle à compléter',
    addressPlaceholder: "Adresse physique à compléter — Abidjan, Côte d'Ivoire",
    openingHours: [
      {days: 'Lundi – Vendredi', hours: '08h00 – 18h00 (à personnaliser)'},
      {days: 'Samedi', hours: '08h30 – 13h00 (à personnaliser)'},
      {days: 'Dimanche', hours: 'Fermé'},
    ],
  },
  loader: {
    ariaLabel: 'Chargement du site KOFFI LOGISTICS & TRANSPORT',
    loadingLabel: 'Chargement',
    skipButton: "Passer l'introduction",
  },
  welcome: {
    eyebrow: "Abidjan, Côte d'Ivoire · Logistique, transport et transit",
    title: 'Bienvenue chez KOFFI LOGISTICS & TRANSPORT',
    closeAria: 'Fermer la fenêtre de bienvenue',
    description:
      "Nous accompagnons les entreprises et les particuliers dans leurs opérations de transport routier, maritime, aérien, transit, dédouanement et entreposage en Côte d'Ivoire et à l'international.",
    ctaQuote: 'Demander un devis',
    ctaTracking: 'Suivre un colis',
    ctaServices: 'Découvrir nos services',
    ctaContinue: 'Continuer sur le site',
  },
  nav: {
    ariaLabel: 'Navigation principale',
    mobileAriaLabel: 'Menu mobile',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    languageLabel: 'Langue',
    links: {
      accueil: 'Accueil',
      apropos: 'À propos',
      services: 'Nos services',
      destinations: 'Destinations',
      suivi: 'Suivi colis',
      contact: 'Contact',
    },
    ctaQuote: 'Demander un devis',
  },
  hero: {
    imageAlt: 'Camion porte-conteneurs et portiques portuaires dans un terminal maritime',
    title: 'NOUS TRANSPORTONS VOS AMBITIONS',
    subtitle:
      "Des solutions de transport et de logistique adaptées à vos besoins. De l'enlèvement à la livraison, nous assurons la gestion efficace de vos marchandises.",
    ctaQuote: 'Demander un devis',
    ctaServices: 'Découvrir nos services',
    advantages: [
      {
        index: '01',
        title: "Rapidité d'exécution",
        detail: 'Planification rigoureuse des enlèvements et réactivité sur chaque axe.',
      },
      {
        index: '02',
        title: 'Sécurité des marchandises',
        detail: 'Contrôle des scellés, arrimage normé et protection à chaque étape.',
      },
      {
        index: '03',
        title: 'Fiabilité des opérations',
        detail: 'Respect strict des procédures documentaires et des engagements pris.',
      },
      {
        index: '04',
        title: 'Accompagnement personnalisé',
        detail: 'Un interlocuteur dédié pour piloter vos expéditions de bout en bout.',
      },
    ],
  },
  services: {
    eyebrow: 'Nos services logistiques',
    title: 'Une couverture complète pour chaque maillon de votre chaîne de transport',
    subtitle:
      'Transport terrestre, maritime, aérien, formalités douanières et entreposage coordonnés depuis Abidjan.',
    servicePrefix: 'SERVICE',
    ctaQuote: 'Demander un devis',
    ctaDistribution: 'Planifier une livraison',
    items: [
      {
        id: 'transport-routier',
        code: 'A',
        title: 'Transport routier',
        valueKey: 'Transport routier',
        description:
          'Transport de marchandises sur les axes nationaux et internationaux, avec une organisation adaptée aux besoins des clients.',
        highlights: [
          'Liaisons Abidjan – San Pedro – Yamoussoukro – Bouaké – Korhogo',
          "Corridors routiers sous-régionaux en Afrique de l'Ouest",
          'Chargements complets (FTL) et groupages planifiés (LTL)',
        ],
        imageAlt: "Camion porte-conteneur assurant le transport routier de marchandises en Côte d'Ivoire",
      },
      {
        id: 'transport-maritime',
        code: 'B',
        title: 'Transport maritime',
        valueKey: 'Transport maritime',
        description:
          "Organisation du transport maritime de marchandises et accompagnement des opérations d'importation et d'exportation.",
        highlights: [
          "Conteneurs complets (FCL 20' / 40') et groupage maritime (LCL)",
          "Opérations portuaires au Port Autonome d'Abidjan et San Pedro",
          'Suivi des connaissements et coordination armateurs',
        ],
        imageAlt: 'Navire porte-conteneurs à quai dans un terminal portuaire moderne',
      },
      {
        id: 'transport-aerien',
        code: 'C',
        title: 'Transport aérien',
        valueKey: 'Transport aérien',
        description:
          'Solutions de transport aérien pour les marchandises nécessitant une prise en charge rapide.',
        highlights: [
          'Fret prioritaire et expéditions à délais contraints',
          "Traitement import/export à l'aéroport international d'Abidjan",
          'Manutention sécurisée des colis sensibles et urgents',
        ],
        imageAlt: 'Avion cargo en cours de chargement sur le tarmac à la tombée du jour',
      },
      {
        id: 'transit-dedouanement',
        code: 'D',
        title: 'Transit et dédouanement',
        valueKey: 'Transit et dédouanement',
        description:
          "Accompagnement dans les formalités administratives et douanières liées aux opérations d'importation et d'exportation.",
        highlights: [
          'Préparation des dossiers douaniers et contrôle documentaire',
          'Suivi des déclarations import/export et enlèvement sous douane',
          'Conformité réglementaire et coordination avec les autorités portuaires',
        ],
        imageAlt: 'Transit et dédouanement',
      },
      {
        id: 'logistique-entreposage',
        code: 'E',
        title: 'Logistique et entreposage',
        valueKey: 'Logistique et entreposage',
        description:
          'Gestion, stockage et organisation des marchandises pour optimiser la chaîne logistique.',
        highlights: [
          'Réception, palettisation et gestion structurée des stocks',
          'Préparation de commandes, conditionnement et contrôle qualité',
          'Zones de stockage sécurisées à proximité des axes stratégiques',
        ],
        imageAlt: 'Entrepôt logistique structuré avec rayonnages et chariot élévateur',
      },
      {
        id: 'livraison-distribution',
        code: 'F',
        title: 'Livraison et distribution',
        valueKey: 'Livraison et distribution',
        description: 'Acheminement et livraison des marchandises vers leur destination finale.',
        highlights: [
          'Distribution urbaine à Abidjan et livraison interurbaine nationale',
          'Planification des tournées et remise contre signature vérifiée',
          "Continuité logistique entre l'entrepôt et le destinataire final",
        ],
        imageAlt: 'Véhicules utilitaires de livraison et distribution stationnés à quai',
      },
    ],
  },
  gallery: {
    eyebrow: 'Galerie opérationnelle',
    title: 'Nos opérations de transport et de logistique en images',
    subtitle:
      "Aperçu visuel de nos maillons routiers, maritimes, aériens, douaniers et d'entreposage. Cliquez sur une image pour l'agrandir.",
    filterAria: 'Filtrer la galerie par domaine logistique',
    expandAriaPrefix: 'Agrandir',
    closeAria: 'Fermer la vue agrandie',
    prevAria: 'Image précédente',
    nextAria: 'Image suivante',
    ctaQuote: 'Demander un devis',
    categories: {
      all: 'Tout',
      road: 'Transport routier',
      sea: 'Transport maritime',
      air: 'Transport aérien',
      transitWarehouse: 'Transit & Entreposage',
    },
    items: {
      'gal-port-cranes': {
        title: 'Opérations portuaires sous portiques',
        caption:
          "Manutention de conteneurs à quai et coordination des escales maritimes dès l'aube.",
        axisLabel: 'Terminal portuaire · Import / Export',
        alt: 'Portiques de manutention portuaire bleus et oranges surplombant un porte-conteneurs au lever du soleil',
      },
      'gal-highway-convoy': {
        title: 'Acheminement routier longue distance',
        caption:
          "Convois poids lourds assurant la liaison entre le littoral et les pôles commerciaux de l'intérieur.",
        axisLabel: 'Corridor national · FTL / LTL',
        alt: 'Vue aérienne de camions semi-remorques circulant sur une route moderne à travers des collines verdoyantes',
      },
      'gal-customs-seal': {
        title: 'Contrôle des scellés et manifestes',
        caption:
          'Vérification documentaire et inspection physique des conteneurs avant mainlevée douanière.',
        axisLabel: 'Transit & Douane · Conformité',
        alt: "Spécialiste logistique vérifiant le scellé de sécurité et le manifeste d'un conteneur au port",
      },
      'gal-air-cargo-tall': {
        title: 'Chargement ULD sur avion cargo',
        caption:
          'Prise en charge prioritaire du fret aérien palettisé pour les expéditions à délais contraints.',
        axisLabel: 'Fret aérien · Express international',
        alt: "Soute ouverte d'un avion cargo blanc lors du chargement de conteneurs ULD en aluminium à la tombée de la nuit",
      },
      'gal-container-yard': {
        title: 'Parc à conteneurs intermodal',
        caption:
          "Organisation structurée des zones de stockage et d'empotage avant mise sur châssis routier.",
        axisLabel: "Dépôt conteneurs · 20' / 40'",
        alt: 'Vue aérienne verticale de rangées géométriques de conteneurs maritimes alignés sur un parc portuaire',
      },
      'gal-warehouse-aisle': {
        title: 'Entreposage grande hauteur',
        caption:
          'Rayonnages industriels, gestion des palettes filmées et préparation de commandes sécurisée.',
        axisLabel: 'Stockage · Préparation',
        alt: "Allée verticale d'un entrepôt logistique moderne avec rayonnages de palettes et chariot élévateur",
      },
      'gal-road-truck': {
        title: 'Tracteur routier porte-conteneur',
        caption: 'Desserte directe des axes Abidjan, Yamoussoukro, Bouaké, Korhogo et San Pedro.',
        axisLabel: "Réseau national · Côte d'Ivoire",
        alt: 'Camion tracteur blanc et bleu marine transportant un conteneur sur une route nationale au lever du jour',
      },
      'gal-air-apron': {
        title: 'Opérations sur piste cargo',
        caption:
          'Coordination tarmac et transfert rapide entre zone de fret aérien et livraison urbaine.',
        axisLabel: 'Aéroport · Manutention tarmac',
        alt: "Avion cargo gros-porteur sur le tarmac d'un aéroport international avec équipe de chargement au sol",
      },
      'gal-last-mile': {
        title: 'Quai de distribution finale',
        caption: 'Expédition et remise contrôlée des marchandises vers les entrepôts et clients finaux.',
        axisLabel: 'Distribution · Dernier kilomètre',
        alt: 'Camion porteur et fourgon de livraison stationnés à quai devant des palettes prêtes au départ',
      },
      'gal-vessel-berth': {
        title: 'Navire porte-conteneurs à quai',
        caption:
          'Liaisons maritimes régulières en conteneurs complets et groupage pour vos flux internationaux.',
        axisLabel: 'Fret maritime · FCL / LCL',
        alt: 'Grand porte-conteneurs chargé à quai sous des portiques portuaires en plein jour',
      },
    },
  },
  about: {
    eyebrow: 'À propos de nous',
    title: 'Un partenaire engagé pour la fluidité de vos échanges',
    intro:
      "KOFFI LOGISTICS & TRANSPORT accompagne les entreprises et les particuliers dans leurs opérations de transport et de logistique. Notre ambition est de proposer des solutions adaptées, efficaces et fiables afin de faciliter le déplacement des marchandises en Côte d'Ivoire et à l'international.",
    missionTitle: 'Notre mission',
    missionText:
      "Assurer l'acheminement sûr, organisé et ponctuel de chaque cargaison en offrant une maîtrise opérationnelle complète, de la prise en charge jusqu'à la livraison finale.",
    visionTitle: 'Notre vision',
    visionText:
      "Devenir un acteur logistique de référence en Côte d'Ivoire et en Afrique de l'Ouest, reconnu pour sa rigueur documentaire, la qualité de son accompagnement et la fluidité de ses corridors.",
    valuesTitle: 'Nos valeurs',
    values: [
      {
        title: 'Professionnalisme',
        description: 'Une exécution méthodique portée par des équipes expérimentées du secteur.',
      },
      {
        title: 'Intégrité',
        description: 'Transparence tarifaire, conformité douanière et loyauté envers chaque client.',
      },
      {
        title: 'Respect des engagements',
        description: 'Tenue des délais annoncés et communication proactive à chaque jalon.',
      },
      {
        title: 'Sécurité',
        description: 'Protection physique et traçabilité rigoureuse de vos marchandises confiées.',
      },
      {
        title: 'Satisfaction client',
        description: 'Écoute active et adaptation constante aux impératifs de votre activité.',
      },
    ],
    whyEyebrow: 'Pourquoi nous choisir ?',
    whyTitle: 'Des opérations structurées et une relation de confiance',
    whyCta: 'Démarrer une collaboration',
    whyItems: [
      {
        number: '01',
        title: 'Une équipe professionnelle',
        description:
          'Des spécialistes du transport, du transit et de la manutention mobilisés sur vos dossiers.',
      },
      {
        number: '02',
        title: 'Des solutions logistiques personnalisées',
        description:
          'Chaque flux est dimensionné selon la nature de votre marchandise, vos volumes et vos délais.',
      },
      {
        number: '03',
        title: 'Une bonne organisation des opérations',
        description:
          'Coordination rigoureuse entre enlèvement, formalités, entreposage et acheminement final.',
      },
      {
        number: '04',
        title: 'Un suivi régulier des marchandises',
        description: "Visibilité claire sur l'avancement de vos opérations et points d'étape réguliers.",
      },
      {
        number: '05',
        title: 'Une relation client basée sur la confiance',
        description: 'Des échanges directs, honnêtes et durables avec des partenaires impliqués.',
      },
    ],
  },
  carousel: {
    ariaLabel: 'Carrousel des opérations de logistique et de transport',
    eyebrow: 'Corridors & équipements',
    title: 'Panorama de nos solutions logistiques et de transport',
    prevAria: 'Diapositive précédente',
    nextAria: 'Diapositive suivante',
    dotsAria: 'Sélectionner une diapositive',
    showPrefix: 'Afficher',
    ctaPlan: 'Planifier cette opération',
    helper: 'Faites glisser horizontalement ou utilisez les flèches pour parcourir les opérations.',
    slides: {
      'slide-port-night': {
        mode: 'Transport maritime',
        corridor: 'Terminal portuaire · Opérations 24h',
        title: 'Chargement & débarquement portuaire coordonné',
        description:
          "Synchronisation des mouvements à quai entre portiques maritimes, formalités de transit et mise sur camion pour réduire les temps d'attente.",
        alt: 'Terminal maritime éclairé de nuit avec portiques portuaires et file de camions à quai',
      },
      'slide-refrigerated-fleet': {
        mode: 'Transport routier',
        corridor: 'Flotte routière · Chaîne maîtrisée',
        title: 'Acheminement routier et chargements sécurisés',
        description:
          'Véhicules préparés à quai pour le transport de marchandises générales ou sensibles sur les axes nationaux et sous-régionaux.',
        alt: "Flotte de camions blancs alignés devant les quais d'un centre de distribution au lever du jour",
      },
      'slide-air-runway': {
        mode: 'Transport aérien',
        corridor: 'Liaisons aériennes · Prioritaire',
        title: 'Fret aérien express sur corridors internationaux',
        description:
          'Prise en charge accélérée des cargaisons urgentes, pièces techniques et colis à forte valeur depuis et vers Abidjan.',
        alt: "Avion cargo gros-porteur circulant sur la piste d'un aéroport international au lever du soleil",
      },
      'slide-multimodal-hub': {
        mode: 'Logistique & Transit',
        corridor: 'Plateforme multimodale · Consolidation',
        title: 'Interconnexion mer, route et entrepôt',
        description:
          "Articulation fluide entre zones de stockage conteneurs, entrepôts sous douane et axes routiers d'expédition.",
        alt: "Vue aérienne d'une plateforme logistique multimodale reliant parc à conteneurs, entrepôts et axes routiers",
      },
      'slide-warehouse': {
        mode: 'Logistique et entreposage',
        corridor: 'Entrepôt · Gestion des stocks',
        title: 'Stockage structuré et préparation de commandes',
        description:
          "Réception, palettisation et suivi rigoureux des marchandises avant dispatch vers Abidjan et les villes de l'intérieur.",
        alt: "Intérieur d'un entrepôt logistique moderne avec rayonnages et chariot élévateur",
      },
      'slide-port-intermodal': {
        mode: 'Livraison et distribution',
        corridor: "Abidjan & Côte d'Ivoire · Porte-à-porte",
        title: "Continuité de l'enlèvement jusqu'à la livraison",
        description:
          'Un pilotage unique assurant la remise finale de vos conteneurs et lots palettisés dans les délais convenus.',
        alt: "Camion porte-conteneurs et terminal portuaire en Côte d'Ivoire au coucher du soleil",
      },
    },
  },
  destinations: {
    eyebrow: 'Nos destinations',
    title: "Desserte nationale en Côte d'Ivoire et corridors internationaux",
    subtitle:
      "Sélectionnez une ville ou une zone sur la carte pour consulter les modes d'acheminement disponibles.",
    mapTitle: 'Carte illustrative des axes desservis',
    mapHint: 'Cliquez sur un point pour explorer la liaison',
    mapAria:
      "Carte géographique illustrative de la Côte d'Ivoire et de ses connexions internationales",
    gulfLabel: 'Golfe de Guinée · Routes maritimes',
    otherCitiesShort: 'Autres villes',
    internationalShort: 'International',
    selectAriaPrefix: 'Sélectionner',
    modesHeading: 'Services mobilisables sur cet axe',
    coverageHeading: 'Zones couvertes en continu',
    coverageText:
      "Abidjan · San Pedro · Yamoussoukro · Bouaké · Korhogo · Autres villes de Côte d'Ivoire · Corridors internationaux.",
    ctaQuote: 'Demander un devis vers cette destination',
    nodes: {
      abidjan: {
        name: 'Abidjan',
        regionLabel: "Hub principal · District Autonome d'Abidjan",
        summary:
          'Centre opérationnel de KOFFI LOGISTICS & TRANSPORT : opérations portuaires, fret aérien, transit douanier, entreposage et distribution urbaine.',
        modes: ['Maritime', 'Aérien', 'Routier', 'Transit & Entreposage'],
      },
      'san-pedro': {
        name: 'San Pedro',
        regionLabel: 'Pôle maritime Ouest · Bas-Sassandra',
        summary:
          'Deuxième façade portuaire du pays, desservie par nos liaisons maritimes et routières pour les flux agro-industriels et conteneurisés.',
        modes: ['Maritime', 'Routier', 'Transit'],
      },
      yamoussoukro: {
        name: 'Yamoussoukro',
        regionLabel: 'Carrefour central · Capitale politique',
        summary:
          "Nœud autoroutier central assurant le relais rapide vers le centre, le nord et l'ouest de la Côte d'Ivoire.",
        modes: ['Routier', 'Distribution'],
      },
      bouake: {
        name: 'Bouaké',
        regionLabel: 'Pôle commercial Centre · Vallée du Bandama',
        summary:
          'Plateforme stratégique pour la distribution régionale et le transit terrestre vers les axes intérieurs.',
        modes: ['Routier', 'Entreposage', 'Distribution'],
      },
      korhogo: {
        name: 'Korhogo',
        regionLabel: 'Grand Nord · Savanes',
        summary:
          "Desserte routière régulière reliant le nord ivoirien aux ports d'Abidjan et de San Pedro et aux corridors transfrontaliers.",
        modes: ['Routier', 'Distribution'],
      },
      'autres-villes': {
        name: "Autres villes de Côte d'Ivoire",
        regionLabel: 'Couverture nationale étendue',
        summary:
          "Daloa, Man, Gagnoa, Abengourou, Bondoukou, Odienné et l'ensemble du territoire national sur demande planifiée.",
        modes: ['Routier', 'Livraison finale'],
      },
      international: {
        name: 'Destinations internationales',
        regionLabel: "Afrique de l'Ouest · Europe · Asie · Amériques",
        summary:
          'Expéditions import/export maritimes, aériennes et routières transfrontalières adaptées aux exigences de chaque corridor.',
        modes: ['Maritime', 'Aérien', 'Routier transfrontalier', 'Transit'],
      },
    },
  },
  tracking: {
    eyebrow: 'Suivi des expéditions',
    title: "Suivez l'état de votre marchandise",
    formatHint: 'Format accepté : lettres, chiffres et tirets (ex. KLT-2026-00412)',
    inputLabel: 'Numéro de suivi',
    inputPlaceholder: 'Saisissez votre numéro de suivi ou référence dossier',
    submitIdle: 'SUIVRE MON COLIS',
    submitLoading: 'RECHERCHE EN COURS...',
    invalidFormatClient:
      'Veuillez saisir un numéro de suivi valide (5 à 32 caractères alphanumériques ou tirets).',
    networkError: 'Impossible de joindre le service de suivi pour le moment.',
    emptyTitle: "Statut de l'expédition",
    emptySubtitle: 'Entrez votre référence pour interroger le module de suivi logistique.',
    endpointReady: 'Endpoint prêt : /api/tracking',
    referencePrefix: 'RÉFÉRENCE',
    updatedLabel: 'Mis à jour',
    searchedPrefix: 'RÉFÉRENCE RECHERCHÉE',
    statusNotConfiguredTitle: 'Module de suivi prêt pour connexion API',
    statusNotFoundTitle: 'Expédition introuvable',
    statusUnavailableTitle: 'Information indisponible',
    statusNotConfiguredBody:
      "Aucune API de suivi logistique externe n'est actuellement connectée. L'interface est prête à être reliée à votre système TMS/ERP via la variable TRACKING_API_URL.",
    statusNotFoundBody: 'Aucune expédition trouvée pour ce numéro de suivi.',
    noFakeStatusNote:
      "Aucun statut fictif n'est affiché. Pour obtenir un point d'étape immédiat sur votre dossier, contactez notre équipe d'exploitation.",
    ctaContactOps: 'Contacter le service client',
  },
  quote: {
    eyebrow: 'Demande de devis',
    title: 'Obtenez une proposition logistique sur mesure',
    subtitle:
      "Précisez les caractéristiques de votre expédition. Notre équipe étudie l'itinéraire, les formalités et le mode de transport le plus adapté.",
    tipsTitle: 'Éléments utiles pour chiffrer rapidement',
    tips: [
      "Type de marchandise et conditionnement (palettes, cartons, conteneur 20'/40').",
      'Poids brut estimé (kg ou tonnes) ou volume (m³).',
      "Villes d'enlèvement et de livraison finale souhaitées.",
      'Impératifs de délai ou besoin de dédouanement.',
    ],
    confirmedRefPrefix: 'RÉFÉRENCE DOSSIER',
    confirmedTitle: 'Demande de devis enregistrée',
    confirmedServiceLabel: 'Service demandé',
    confirmedRouteLabel: 'Axe',
    confirmedCargoLabel: 'Marchandise & volume',
    confirmedDateLabel: 'Date souhaitée',
    copySummary: 'Copier le récapitulatif',
    copiedSummary: 'Récapitulatif copié',
    newRequest: 'Faire une autre demande',
    networkError: 'Erreur réseau lors de la soumission du formulaire. Veuillez réessayer.',
    fallbackServerError: 'Impossible de valider votre demande.',
    localRecordedFallback:
      "Votre demande de devis a été validée et enregistrée sur le serveur. Aucun service de messagerie externe (SMTP/CRM) n'est encore connecté sur cet environnement.",
    relayedSuccessFallback:
      'Votre demande de devis a été validée et transmise à notre équipe commerciale.',
    labels: {
      fullName: 'Nom et prénom *',
      companyName: "Nom de l'entreprise",
      email: 'Adresse e-mail *',
      phone: 'Numéro de téléphone *',
      serviceType: 'Type de service souhaité *',
      originCity: 'Ville de départ *',
      destinationCity: 'Ville de destination *',
      cargoNature: 'Nature de la marchandise *',
      estimatedWeightVolume: 'Poids ou volume estimé *',
      preferredPickupDate: 'Date souhaitée de prise en charge *',
      additionalDescription: 'Description complémentaire',
    },
    placeholders: {
      fullName: 'Ex. Kouadio Yao',
      companyName: 'Facultatif pour les particuliers',
      email: 'nom@entreprise.ci',
      phone: '+225 ...',
      serviceDefault: 'Sélectionnez un service',
      originCity: 'Ex. Abidjan',
      destinationCity: 'Ex. Bouaké, San Pedro, Paris...',
      cargoNature: 'Ex. Matériel industriel, denrées, colis...',
      estimatedWeightVolume: "Ex. 2 500 kg / 12 m³ / 1 conteneur 20'",
      additionalDescription:
        "Précisions sur l'emballage, l'accès, les formalités douanières ou les horaires d'enlèvement...",
    },
    errors: {
      fullName: 'Veuillez saisir votre nom et prénom.',
      email: 'Veuillez saisir une adresse e-mail valide.',
      phone: 'Veuillez saisir un numéro de téléphone valide (8 chiffres minimum).',
      serviceType: 'Veuillez sélectionner un type de service.',
      originCity: 'Veuillez indiquer la ville de départ.',
      destinationCity: 'Veuillez indiquer la ville de destination.',
      cargoNature: 'Veuillez préciser la nature de la marchandise.',
      estimatedWeightVolume: 'Veuillez indiquer le poids ou volume estimé.',
      preferredPickupDate: 'Veuillez choisir la date souhaitée de prise en charge.',
    },
    submitIdle: 'ENVOYER MA DEMANDE',
    submitLoading: 'ENVOI EN COURS...',
  },
  testimonials: {
    eyebrow: 'Témoignages clients',
    title: "Retours d'expérience sur nos opérations",
    demoBanner:
      'Exemples de démonstration : ces témoignages fictifs illustrent la présentation et doivent être remplacés par de vrais avis clients vérifiés avant publication.',
    demoTag: 'Exemple de démonstration',
    items: [
      {
        id: 'demo-1',
        quote:
          "La coordination entre l'enlèvement au port d'Abidjan et l'acheminement vers nos dépôts de Bouaké a permis de sécuriser nos approvisionnements sans retard.",
        author: 'Amadou Koné',
        role: 'Responsable Approvisionnement',
        company: 'Société Agro-Alimentaire (Exemple fictif)',
        corridor: 'Import Maritime & Routier',
      },
      {
        id: 'demo-2',
        quote:
          'Un accompagnement clair sur nos formalités de transit et un interlocuteur réactif à chaque étape de nos expéditions aériennes urgentes.',
        author: 'Clarisse Bamba',
        role: 'Directrice des Opérations',
        company: "Atelier Industriel d'Abidjan (Exemple fictif)",
        corridor: 'Fret Aérien & Transit',
      },
      {
        id: 'demo-3',
        quote:
          "L'organisation de l'entreposage et la régularité des livraisons vers San Pedro et Yamoussoukro répondent pleinement à nos exigences de fiabilité.",
        author: 'Jean-Marc Kouassi',
        role: 'Chef Logistique Régional',
        company: 'Réseau Distribution B2B (Exemple fictif)',
        corridor: 'Entreposage & Distribution',
      },
    ],
  },
  contact: {
    eyebrow: 'Contact & localisation',
    title: "Échangez avec notre bureau d'Abidjan",
    subtitle:
      "Pour toute question commerciale, dossier de transit ou demande d'information, contactez notre équipe directement.",
    addressLabel: 'Adresse',
    phoneLabel: 'Téléphone',
    whatsappLabel: 'WhatsApp',
    emailLabel: 'E-mail professionnel',
    hoursLabel: "Horaires d'ouverture",
    whatsappOpen: 'Discuter sur WhatsApp',
    whatsappSetupBtn: 'Contacter via WhatsApp',
    whatsappNotice:
      "Le lien direct WhatsApp s'activera dès que vous aurez renseigné votre numéro professionnel (whatsappDigits) dans la configuration de l'entreprise. Utilisez le formulaire ci-contre en attendant.",
    mapHeading: "Carte interactive · Abidjan, Côte d'Ivoire",
    mapMissingKeyTitle: "Carte Google Maps · Abidjan, Côte d'Ivoire",
    mapMissingKeyBody:
      'Configurez la variable VITE_GOOGLE_MAPS_API_KEY pour afficher la carte interactive centrée sur Abidjan.',
    mapFailedTitle: "Abidjan, Côte d'Ivoire (5.3167° N, 4.0167° O)",
    mapFailedBody:
      "La carte interactive Google Maps n'a pas pu se charger. Vérifiez la clé API ou votre connexion réseau.",
    formTitle: 'Envoyer un message',
    formSubtitle: 'Remplissez ce formulaire pour adresser une demande à notre équipe à Abidjan.',
    confirmedRefPrefix: 'RÉFÉRENCE',
    confirmedTitle: 'Message enregistré',
    sendAnother: 'Envoyer un autre message',
    networkError: "Erreur réseau lors de l'envoi du formulaire. Veuillez réessayer.",
    fallbackServerError: "Impossible d'enregistrer votre message.",
    localRecordedFallback:
      "Votre message a été validé et enregistré sur le serveur. Aucun service d'envoi d'e-mail externe n'est encore connecté sur cet environnement.",
    labels: {
      fullName: 'Nom et prénom *',
      email: 'Adresse e-mail *',
      phone: 'Téléphone',
      subject: 'Objet *',
      message: 'Message *',
    },
    placeholders: {
      fullName: 'Votre nom complet',
      email: 'nom@entreprise.ci',
      phone: '+225 ...',
      subject: 'Ex. Renseignement tarifaire, partenariat, suivi dossier',
      message: 'Décrivez votre besoin ou votre question...',
    },
    errors: {
      fullName: 'Veuillez saisir votre nom complet.',
      email: 'Veuillez saisir une adresse e-mail valide.',
      subject: "Veuillez préciser l'objet de votre message.",
      message: "Veuillez rédiger un message d'au moins 10 caractères.",
    },
    submitIdle: 'ENVOYER LE MESSAGE',
    submitLoading: 'ENVOI EN COURS...',
  },
  footer: {
    presentation:
      "Entreprise de logistique, transport et transit basée à Abidjan, engagée pour la fluidité et la sécurité de vos expéditions en Côte d'Ivoire et à l'international.",
    socialHeading: 'Réseaux sociaux',
    socialNoticeTemplate: 'Profil {network} à renseigner dans la configuration avant publication.',
    quickLinksHeading: 'Liens rapides',
    servicesHeading: 'Nos services',
    coordinatesHeading: 'Coordonnées',
    phonePrefix: 'Tél. :',
    whatsappPrefix: 'WhatsApp :',
    emailPrefix: 'E-mail :',
    copyrightRights: 'Tous droits réservés.',
    legalMentions: 'Mentions légales',
    privacyPolicy: 'Politique de confidentialité',
    quickLinks: {
      accueil: 'Accueil',
      apropos: 'À propos',
      services: 'Nos services',
      galerie: 'Galerie',
      carrousel: 'Corridors & Flotte',
      destinations: 'Destinations',
      suivi: 'Suivi colis',
      devis: 'Demander un devis',
      contact: 'Contact',
    },
  },
  legal: {
    closeAria: 'Fermer',
    closeBtn: 'Fermer',
    mentionsTitle: 'Mentions légales',
    privacyTitle: 'Politique de confidentialité',
    mentionsParagraphs: {
      editorLabel: 'Éditeur du site :',
      editorBody: 'entreprise de logistique, transport et transit basée à',
      addressLabel: 'Adresse :',
      contactLabel: 'Contact :',
      phonePrefix: 'Téléphone :',
      emailPrefix: 'E-mail :',
      idsLabel: 'Identifiants légaux (RCCM / Compte Contribuable) :',
      idsBody: "À compléter par l'entreprise avant la mise en ligne définitive.",
      ipLabel: 'Propriété intellectuelle :',
      ipBody:
        "L'ensemble des textes, visuels, marques et éléments graphiques présents sur ce site est la propriété exclusive de",
    },
    privacyParagraphs: {
      intro:
        'traite les informations saisies dans les formulaires de demande de devis et de contact uniquement pour répondre à vos demandes commerciales et opérationnelles de transport et de logistique.',
      dataLabel: 'Données collectées :',
      dataBody:
        'Nom, entreprise, coordonnées e-mail et téléphoniques, nature de la marchandise, itinéraire et volume estimé. Ces données ne sont jamais vendues à des tiers.',
      mapsLabel: 'Services cartographiques :',
      mapsBodyBefore:
        "Ce site intègre Google Maps Platform pour afficher la localisation d'Abidjan. L'utilisation des fonctionnalités cartographiques est soumise aux",
      mapsTermsText: "Conditions d'utilisation supplémentaires de Google Maps/Google Earth",
      mapsBodyMiddle: 'et aux',
      mapsPrivacyText: 'Règles de confidentialité de Google',
      rightsLabel: 'Vos droits :',
      rightsBody:
        "Vous pouvez demander l'accès, la rectification ou la suppression de vos données en écrivant à notre adresse professionnelle dès son activation.",
    },
  },
};
