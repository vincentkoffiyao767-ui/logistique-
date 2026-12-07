import type {
  CarouselSlideItem,
  DestinationNode,
  GalleryPhotoItem,
  LogisticsServiceItem,
} from '../types/logistics';

export const COMPANY_INFO = {
  name: 'KOFFI LOGISTICS & TRANSPORT',
  shortName: 'KOFFI LOGISTICS',
  location: 'Abidjan, Côte d\'Ivoire',
  sector: 'Logistique, transport et transit',
  slogan: 'Votre partenaire de confiance pour une logistique sans frontières.',
  // Coordonnées à compléter / personnaliser avant la mise en production
  phone: 'Numéro de téléphone à compléter',
  whatsappDisplay: 'Numéro WhatsApp à compléter',
  // Renseigner un numéro international sans "+" ni espaces (ex: "2250700000000") lors de la mise en production
  whatsappDigits: '',
  email: 'Adresse e-mail professionnelle à compléter',
  address: 'Adresse physique à compléter — Abidjan, Côte d\'Ivoire',
  openingHours: [
    {days: 'Lundi – Vendredi', hours: '08h00 – 18h00 (à personnaliser)'},
    {days: 'Samedi', hours: '08h30 – 13h00 (à personnaliser)'},
    {days: 'Dimanche', hours: 'Fermé'},
  ],
  abidjanCenter: {
    lat: 5.3167,
    lng: -4.0167,
  },
};

export const HERO_IMAGE = '/src/assets/images/hero_port_logistics_1796290667544.jpg';

export const ADVANTAGES = [
  {
    index: '01',
    title: 'Rapidité d\'exécution',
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
];

export const SERVICES: LogisticsServiceItem[] = [
  {
    code: 'A',
    id: 'transport-routier',
    title: 'Transport routier',
    shortTitle: 'Transport routier',
    description:
      'Transport de marchandises sur les axes nationaux et internationaux, avec une organisation adaptée aux besoins des clients.',
    highlights: [
      'Liaisons Abidjan – San Pedro – Yamoussoukro – Bouaké – Korhogo',
      'Corridors routiers sous-régionaux en Afrique de l\'Ouest',
      'Chargements complets (FTL) et groupages planifiés (LTL)',
    ],
    image: '/src/assets/images/service_road_freight_1796290666157.jpg',
    imageAlt: 'Camion porte-conteneur assurant le transport routier de marchandises en Côte d\'Ivoire',
    featured: true,
  },
  {
    code: 'B',
    id: 'transport-maritime',
    title: 'Transport maritime',
    shortTitle: 'Transport maritime',
    description:
      'Organisation du transport maritime de marchandises et accompagnement des opérations d\'importation et d\'exportation.',
    highlights: [
      'Conteneurs complets (FCL 20\' / 40\') et groupage maritime (LCL)',
      'Opérations portuaires au Port Autonome d\'Abidjan et San Pedro',
      'Suivi des connaissements et coordination armateurs',
    ],
    image: '/src/assets/images/service_sea_freight_1796290667412.jpg',
    imageAlt: 'Navire porte-conteneurs à quai dans un terminal portuaire moderne',
    featured: true,
  },
  {
    code: 'C',
    id: 'transport-aerien',
    title: 'Transport aérien',
    shortTitle: 'Transport aérien',
    description:
      'Solutions de transport aérien pour les marchandises nécessitant une prise en charge rapide.',
    highlights: [
      'Fret prioritaire et expéditions à délais contraints',
      'Traitement import/export à l\'aéroport international d\'Abidjan',
      'Manutention sécurisée des colis sensibles et urgents',
    ],
    image: '/src/assets/images/service_air_freight_1796290669157.jpg',
    imageAlt: 'Avion cargo en cours de chargement sur le tarmac à la tombée du jour',
  },
  {
    code: 'D',
    id: 'transit-dedouanement',
    title: 'Transit et dédouanement',
    shortTitle: 'Transit et dédouanement',
    description:
      'Accompagnement dans les formalités administratives et douanières liées aux opérations d\'importation et d\'exportation.',
    highlights: [
      'Préparation des dossiers douaniers et contrôle documentaire',
      'Suivi des déclarations import/export et enlèvement sous douane',
      'Conformité réglementaire et coordination avec les autorités portuaires',
    ],
  },
  {
    code: 'E',
    id: 'logistique-entreposage',
    title: 'Logistique et entreposage',
    shortTitle: 'Logistique et entreposage',
    description:
      'Gestion, stockage et organisation des marchandises pour optimiser la chaîne logistique.',
    highlights: [
      'Réception, palettisation et gestion structurée des stocks',
      'Préparation de commandes, conditionnement et contrôle qualité',
      'Zones de stockage sécurisées à proximité des axes stratégiques',
    ],
    image: '/src/assets/images/service_warehouse_logistics_1796290668586.jpg',
    imageAlt: 'Entrepôt logistique structuré avec rayonnages et chariot élévateur',
  },
  {
    code: 'F',
    id: 'livraison-distribution',
    title: 'Livraison et distribution',
    shortTitle: 'Livraison et distribution',
    description:
      'Acheminement et livraison des marchandises vers leur destination finale.',
    highlights: [
      'Distribution urbaine à Abidjan et livraison interurbaine nationale',
      'Planification des tournées et remise contre signature vérifiée',
      'Continuité logistique entre l\'entrepôt et le destinataire final',
    ],
    image: '/src/assets/images/service_distribution_fleet_1796290668697.jpg',
    imageAlt: 'Véhicules utilitaires de livraison et distribution stationnés à quai',
  },
];

export const ABOUT_CONTENT = {
  intro:
    'KOFFI LOGISTICS & TRANSPORT accompagne les entreprises et les particuliers dans leurs opérations de transport et de logistique. Notre ambition est de proposer des solutions adaptées, efficaces et fiables afin de faciliter le déplacement des marchandises en Côte d\'Ivoire et à l\'international.',
  mission:
    'Assurer l\'acheminement sûr, organisé et ponctuel de chaque cargaison en offrant une maîtrise opérationnelle complète, de la prise en charge jusqu\'à la livraison finale.',
  vision:
    'Devenir un acteur logistique de référence en Côte d\'Ivoire et en Afrique de l\'Ouest, reconnu pour sa rigueur documentaire, la qualité de son accompagnement et la fluidité de ses corridors.',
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
};

export const WHY_CHOOSE_US = [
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
    description:
      'Visibilité claire sur l\'avancement de vos opérations et points d\'étape réguliers.',
  },
  {
    number: '05',
    title: 'Une relation client basée sur la confiance',
    description:
      'Des échanges directs, honnêtes et durables avec des partenaires impliqués.',
  },
];

export const DESTINATIONS: DestinationNode[] = [
  {
    id: 'abidjan',
    name: 'Abidjan',
    regionLabel: 'Hub principal · District Autonome d\'Abidjan',
    type: 'hub',
    summary:
      'Centre opérationnel de KOFFI LOGISTICS & TRANSPORT : opérations portuaires, fret aérien, transit douanier, entreposage et distribution urbaine.',
    modes: ['Maritime', 'Aérien', 'Routier', 'Transit & Entreposage'],
    x: 248,
    y: 266,
  },
  {
    id: 'san-pedro',
    name: 'San Pedro',
    regionLabel: 'Pôle maritime Ouest · Bas-Sassandra',
    type: 'national',
    summary:
      'Deuxième façade portuaire du pays, desservie par nos liaisons maritimes et routières pour les flux agro-industriels et conteneurisés.',
    modes: ['Maritime', 'Routier', 'Transit'],
    x: 122,
    y: 290,
  },
  {
    id: 'yamoussoukro',
    name: 'Yamoussoukro',
    regionLabel: 'Carrefour central · Capitale politique',
    type: 'national',
    summary:
      'Nœud autoroutier central assurant le relais rapide vers le centre, le nord et l\'ouest de la Côte d\'Ivoire.',
    modes: ['Routier', 'Distribution'],
    x: 194,
    y: 198,
  },
  {
    id: 'bouake',
    name: 'Bouaké',
    regionLabel: 'Pôle commercial Centre · Vallée du Bandama',
    type: 'national',
    summary:
      'Plateforme stratégique pour la distribution régionale et le transit terrestre vers les axes intérieurs.',
    modes: ['Routier', 'Entreposage', 'Distribution'],
    x: 210,
    y: 152,
  },
  {
    id: 'korhogo',
    name: 'Korhogo',
    regionLabel: 'Grand Nord · Savanes',
    type: 'national',
    summary:
      'Desserte routière régulière reliant le nord ivoirien aux ports d\'Abidjan et de San Pedro et aux corridors transfrontaliers.',
    modes: ['Routier', 'Distribution'],
    x: 185,
    y: 68,
  },
  {
    id: 'autres-villes',
    name: 'Autres villes de Côte d\'Ivoire',
    regionLabel: 'Couverture nationale étendue',
    type: 'national',
    summary:
      'Daloa, Man, Gagnoa, Abengourou, Bondoukou, Odienné et l\'ensemble du territoire national sur demande planifiée.',
    modes: ['Routier', 'Livraison finale'],
    x: 108,
    y: 175,
  },
  {
    id: 'international',
    name: 'Destinations internationales',
    regionLabel: 'Afrique de l\'Ouest · Europe · Asie · Amériques',
    type: 'international',
    summary:
      'Expéditions import/export maritimes, aériennes et routières transfrontalières adaptées aux exigences de chaque corridor.',
    modes: ['Maritime', 'Aérien', 'Routier transfrontalier', 'Transit'],
    x: 378,
    y: 118,
  },
];

// Témoignages fictifs explicitement identifiés comme exemples de démonstration
export const DEMO_TESTIMONIALS = [
  {
    id: 'demo-1',
    quote:
      'La coordination entre l\'enlèvement au port d\'Abidjan et l\'acheminement vers nos dépôts de Bouaké a permis de sécuriser nos approvisionnements sans retard.',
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
    company: 'Atelier Industriel d\'Abidjan (Exemple fictif)',
    corridor: 'Fret Aérien & Transit',
  },
  {
    id: 'demo-3',
    quote:
      'L\'organisation de l\'entreposage et la régularité des livraisons vers San Pedro et Yamoussoukro répondent pleinement à nos exigences de fiabilité.',
    author: 'Jean-Marc Kouassi',
    role: 'Chef Logistique Régional',
    company: 'Réseau Distribution B2B (Exemple fictif)',
    corridor: 'Entreposage & Distribution',
  },
];

export const MASONRY_GALLERY: GalleryPhotoItem[] = [
  {
    id: 'gal-port-cranes',
    title: 'Opérations portuaires sous portiques',
    caption:
      'Manutention de conteneurs à quai et coordination des escales maritimes dès l\'aube.',
    category: 'Transport maritime',
    linkedService: 'Transport maritime',
    axisLabel: 'Terminal portuaire · Import / Export',
    aspectClass: 'aspect-[3/4]',
    image: '/src/assets/images/masonry_port_cranes_vertical_1796292775526.jpg',
    alt: 'Portiques de manutention portuaire bleus et oranges surplombant un porte-conteneurs au lever du soleil',
  },
  {
    id: 'gal-highway-convoy',
    title: 'Acheminement routier longue distance',
    caption:
      'Convois poids lourds assurant la liaison entre le littoral et les pôles commerciaux de l\'intérieur.',
    category: 'Transport routier',
    linkedService: 'Transport routier',
    axisLabel: 'Corridor national · FTL / LTL',
    aspectClass: 'aspect-[16/9]',
    image: '/src/assets/images/masonry_highway_convoy_1796292777626.jpg',
    alt: 'Vue aérienne de camions semi-remorques circulant sur une route moderne à travers des collines verdoyantes',
  },
  {
    id: 'gal-customs-seal',
    title: 'Contrôle des scellés et manifestes',
    caption:
      'Vérification documentaire et inspection physique des conteneurs avant mainlevée douanière.',
    category: 'Transit & Entreposage',
    linkedService: 'Transit et dédouanement',
    axisLabel: 'Transit & Douane · Conformité',
    aspectClass: 'aspect-square',
    image: '/src/assets/images/masonry_customs_inspection_1796292778259.jpg',
    alt: 'Spécialiste logistique vérifiant le scellé de sécurité et le manifeste d\'un conteneur au port',
  },
  {
    id: 'gal-air-cargo-tall',
    title: 'Chargement ULD sur avion cargo',
    caption:
      'Prise en charge prioritaire du fret aérien palettisé pour les expéditions à délais contraints.',
    category: 'Transport aérien',
    linkedService: 'Transport aérien',
    axisLabel: 'Fret aérien · Express international',
    aspectClass: 'aspect-[3/4]',
    image: '/src/assets/images/masonry_air_cargo_tall_1796292777822.jpg',
    alt: 'Soute ouverte d\'un avion cargo blanc lors du chargement de conteneurs ULD en aluminium à la tombée de la nuit',
  },
  {
    id: 'gal-container-yard',
    title: 'Parc à conteneurs intermodal',
    caption:
      'Organisation structurée des zones de stockage et d\'empotage avant mise sur châssis routier.',
    category: 'Transport maritime',
    linkedService: 'Transport maritime',
    axisLabel: 'Dépôt conteneurs · 20\' / 40\'',
    aspectClass: 'aspect-square',
    image: '/src/assets/images/masonry_container_yard_1796292777685.jpg',
    alt: 'Vue aérienne verticale de rangées géométriques de conteneurs maritimes alignés sur un parc portuaire',
  },
  {
    id: 'gal-warehouse-aisle',
    title: 'Entreposage grande hauteur',
    caption:
      'Rayonnages industriels, gestion des palettes filmées et préparation de commandes sécurisée.',
    category: 'Transit & Entreposage',
    linkedService: 'Logistique et entreposage',
    axisLabel: 'Stockage · Préparation',
    aspectClass: 'aspect-[3/4]',
    image: '/src/assets/images/masonry_warehouse_aisle_1796292778252.jpg',
    alt: 'Allée verticale d\'un entrepôt logistique moderne avec rayonnages de palettes et chariot élévateur',
  },
  {
    id: 'gal-road-truck',
    title: 'Tracteur routier porte-conteneur',
    caption:
      'Desserte directe des axes Abidjan, Yamoussoukro, Bouaké, Korhogo et San Pedro.',
    category: 'Transport routier',
    linkedService: 'Transport routier',
    axisLabel: 'Réseau national · Côte d\'Ivoire',
    aspectClass: 'aspect-[4/3]',
    image: '/src/assets/images/service_road_freight_1796290666157.jpg',
    alt: 'Camion tracteur blanc et bleu marine transportant un conteneur sur une route nationale au lever du jour',
  },
  {
    id: 'gal-air-apron',
    title: 'Opérations sur piste cargo',
    caption:
      'Coordination tarmac et transfert rapide entre zone de fret aérien et livraison urbaine.',
    category: 'Transport aérien',
    linkedService: 'Transport aérien',
    axisLabel: 'Aéroport · Manutention tarmac',
    aspectClass: 'aspect-[4/3]',
    image: '/src/assets/images/service_air_freight_1796290669157.jpg',
    alt: 'Avion cargo gros-porteur sur le tarmac d\'un aéroport international avec équipe de chargement au sol',
  },
  {
    id: 'gal-last-mile',
    title: 'Quai de distribution finale',
    caption:
      'Expédition et remise contrôlée des marchandises vers les entrepôts et clients finaux.',
    category: 'Transport routier',
    linkedService: 'Livraison et distribution',
    axisLabel: 'Distribution · Dernier kilomètre',
    aspectClass: 'aspect-[4/3]',
    image: '/src/assets/images/service_distribution_fleet_1796290668697.jpg',
    alt: 'Camion porteur et fourgon de livraison stationnés à quai devant des palettes prêtes au départ',
  },
  {
    id: 'gal-vessel-berth',
    title: 'Navire porte-conteneurs à quai',
    caption:
      'Liaisons maritimes régulières en conteneurs complets et groupage pour vos flux internationaux.',
    category: 'Transport maritime',
    linkedService: 'Transport maritime',
    axisLabel: 'Fret maritime · FCL / LCL',
    aspectClass: 'aspect-[4/3]',
    image: '/src/assets/images/service_sea_freight_1796290667412.jpg',
    alt: 'Grand porte-conteneurs chargé à quai sous des portiques portuaires en plein jour',
  },
];

export const LOGISTICS_CAROUSEL_SLIDES: CarouselSlideItem[] = [
  {
    id: 'slide-port-night',
    index: '01',
    mode: 'Transport maritime',
    corridor: 'Terminal portuaire · Opérations 24h',
    title: 'Chargement & débarquement portuaire coordonné',
    description:
      'Synchronisation des mouvements à quai entre portiques maritimes, formalités de transit et mise sur camion pour réduire les temps d\'attente.',
    linkedService: 'Transport maritime',
    image: '/src/assets/images/carousel_port_terminal_night_1796293000402.jpg',
    alt: 'Terminal maritime éclairé de nuit avec portiques portuaires et file de camions à quai',
  },
  {
    id: 'slide-refrigerated-fleet',
    index: '02',
    mode: 'Transport routier',
    corridor: 'Flotte routière · Chaîne maîtrisée',
    title: 'Acheminement routier et chargements sécurisés',
    description:
      'Véhicules préparés à quai pour le transport de marchandises générales ou sensibles sur les axes nationaux et sous-régionaux.',
    linkedService: 'Transport routier',
    image: '/src/assets/images/carousel_refrigerated_fleet_1796293000845.jpg',
    alt: 'Flotte de camions blancs alignés devant les quais d\'un centre de distribution au lever du jour',
  },
  {
    id: 'slide-air-runway',
    index: '03',
    mode: 'Transport aérien',
    corridor: 'Liaisons aériennes · Prioritaire',
    title: 'Fret aérien express sur corridors internationaux',
    description:
      'Prise en charge accélérée des cargaisons urgentes, pièces techniques et colis à forte valeur depuis et vers Abidjan.',
    linkedService: 'Transport aérien',
    image: '/src/assets/images/carousel_air_freight_runway_1796293002731.jpg',
    alt: 'Avion cargo gros-porteur circulant sur la piste d\'un aéroport international au lever du soleil',
  },
  {
    id: 'slide-multimodal-hub',
    index: '04',
    mode: 'Logistique & Transit',
    corridor: 'Plateforme multimodale · Consolidation',
    title: 'Interconnexion mer, route et entrepôt',
    description:
      'Articulation fluide entre zones de stockage conteneurs, entrepôts sous douane et axes routiers d\'expédition.',
    linkedService: 'Transit et dédouanement',
    image: '/src/assets/images/carousel_multimodal_hub_1796293002112.jpg',
    alt: 'Vue aérienne d\'une plateforme logistique multimodale reliant parc à conteneurs, entrepôts et axes routiers',
  },
  {
    id: 'slide-warehouse',
    index: '05',
    mode: 'Logistique et entreposage',
    corridor: 'Entrepôt · Gestion des stocks',
    title: 'Stockage structuré et préparation de commandes',
    description:
      'Réception, palettisation et suivi rigoureux des marchandises avant dispatch vers Abidjan et les villes de l\'intérieur.',
    linkedService: 'Logistique et entreposage',
    image: '/src/assets/images/service_warehouse_logistics_1796290668586.jpg',
    alt: 'Intérieur d\'un entrepôt logistique moderne avec rayonnages et chariot élévateur',
  },
  {
    id: 'slide-port-intermodal',
    index: '06',
    mode: 'Livraison et distribution',
    corridor: 'Abidjan & Côte d\'Ivoire · Porte-à-porte',
    title: 'Continuité de l\'enlèvement jusqu\'à la livraison',
    description:
      'Un pilotage unique assurant la remise finale de vos conteneurs et lots palettisés dans les délais convenus.',
    linkedService: 'Livraison et distribution',
    image: '/src/assets/images/hero_port_logistics_1796290667544.jpg',
    alt: 'Camion porte-conteneurs et terminal portuaire en Côte d\'Ivoire au coucher du soleil',
  },
];


