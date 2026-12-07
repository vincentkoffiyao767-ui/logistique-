import type {TranslationDictionary} from './types';

export const en: TranslationDictionary = {
  meta: {
    companyLocation: "Abidjan, Côte d'Ivoire",
    sector: 'Logistics, transport & customs transit',
    slogan: 'Your trusted partner for logistics without borders.',
    phonePlaceholder: 'Phone number to be completed',
    whatsappPlaceholder: 'WhatsApp number to be completed',
    emailPlaceholder: 'Business email address to be completed',
    addressPlaceholder: "Street address to be completed — Abidjan, Côte d'Ivoire",
    openingHours: [
      {days: 'Monday – Friday', hours: '08:00 – 18:00 (to be customized)'},
      {days: 'Saturday', hours: '08:30 – 13:00 (to be customized)'},
      {days: 'Sunday', hours: 'Closed'},
    ],
  },
  loader: {
    ariaLabel: 'Loading KOFFI LOGISTICS & TRANSPORT website',
    loadingLabel: 'Loading',
    skipButton: 'Skip intro',
  },
  welcome: {
    eyebrow: "Abidjan, Côte d'Ivoire · Logistics, transport & transit",
    title: 'Welcome to KOFFI LOGISTICS & TRANSPORT',
    closeAria: 'Close welcome dialog',
    description:
      "We support businesses and individuals across road, maritime, and air freight, customs transit, warehousing, and final delivery throughout Côte d'Ivoire and internationally.",
    ctaQuote: 'Request a quote',
    ctaTracking: 'Track a shipment',
    ctaServices: 'Explore our services',
    ctaContinue: 'Continue to website',
  },
  nav: {
    ariaLabel: 'Primary navigation',
    mobileAriaLabel: 'Mobile menu',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    languageLabel: 'Language',
    links: {
      accueil: 'Home',
      apropos: 'About',
      services: 'Services',
      destinations: 'Destinations',
      suivi: 'Tracking',
      contact: 'Contact',
    },
    ctaQuote: 'Request Quote',
  },
  hero: {
    imageAlt: 'Container semi-truck and port gantry cranes at a maritime terminal',
    title: 'WE TRANSPORT YOUR AMBITIONS',
    subtitle:
      'Transport and logistics solutions tailored to your needs. From pickup to final delivery, we ensure effective management of your cargo.',
    ctaQuote: 'Request a quote',
    ctaServices: 'Explore our services',
    advantages: [
      {
        index: '01',
        title: 'Rapid Execution',
        detail: 'Disciplined pickup scheduling and responsive coordination on every lane.',
      },
      {
        index: '02',
        title: 'Cargo Security',
        detail: 'Seal verification, compliant lashing, and protection at every stage.',
      },
      {
        index: '03',
        title: 'Operational Reliability',
        detail: 'Strict adherence to documentation procedures and committed timelines.',
      },
      {
        index: '04',
        title: 'Dedicated Support',
        detail: 'A single point of contact overseeing your shipments from start to finish.',
      },
    ],
  },
  services: {
    eyebrow: 'Our logistics services',
    title: 'End-to-end coverage for every link in your supply chain',
    subtitle:
      'Road, sea, and air freight, customs clearance, and warehousing coordinated from Abidjan.',
    servicePrefix: 'SERVICE',
    ctaQuote: 'Request a quote',
    ctaDistribution: 'Schedule a delivery',
    items: [
      {
        id: 'transport-routier',
        code: 'A',
        title: 'Road Freight',
        valueKey: 'Transport routier',
        description:
          'Freight transport across national and international corridors, organized around each client’s operational requirements.',
        highlights: [
          'Routes across Abidjan – San Pedro – Yamoussoukro – Bouaké – Korhogo',
          'Cross-border West African road corridors',
          'Full truckload (FTL) and scheduled groupage (LTL)',
        ],
        imageAlt: "Heavy container truck hauling freight along a Côte d'Ivoire highway",
      },
      {
        id: 'transport-maritime',
        code: 'B',
        title: 'Ocean Freight',
        valueKey: 'Transport maritime',
        description:
          'Organization of maritime cargo transport and full support for import and export operations.',
        highlights: [
          "Full container loads (FCL 20' / 40') and ocean consolidation (LCL)",
          'Port operations at the Autonomous Port of Abidjan and San Pedro',
          'Bill of lading tracking and carrier coordination',
        ],
        imageAlt: 'Container vessel berthed at a modern deep-water port terminal',
      },
      {
        id: 'transport-aerien',
        code: 'C',
        title: 'Air Freight',
        valueKey: 'Transport aérien',
        description: 'Air cargo solutions for time-critical shipments requiring rapid handling.',
        highlights: [
          'Priority air freight and time-definite dispatches',
          'Import/export handling at Abidjan International Airport',
          'Secure handling for sensitive and urgent parcels',
        ],
        imageAlt: 'Wide-body cargo aircraft being loaded on the airport apron at dusk',
      },
      {
        id: 'transit-dedouanement',
        code: 'D',
        title: 'Transit & Customs Clearance',
        valueKey: 'Transit et dédouanement',
        description:
          'Guidance through administrative and customs formalities for import and export shipments.',
        highlights: [
          'Customs file preparation and documentary verification',
          'Import/export declaration follow-up and bonded port release',
          'Regulatory compliance and coordination with port authorities',
        ],
        imageAlt: 'Transit and customs clearance',
      },
      {
        id: 'logistique-entreposage',
        code: 'E',
        title: 'Logistics & Warehousing',
        valueKey: 'Logistique et entreposage',
        description:
          'Inventory management, storage, and cargo organization to optimize your supply chain.',
        highlights: [
          'Receiving, palletizing, and structured stock management',
          'Order picking, packaging, and quality inspection',
          'Secured storage zones close to strategic transport axes',
        ],
        imageAlt: 'Modern high-bay logistics warehouse with pallet racks and forklift',
      },
      {
        id: 'livraison-distribution',
        code: 'F',
        title: 'Delivery & Distribution',
        valueKey: 'Livraison et distribution',
        description: 'Routing and final-mile delivery of goods directly to their final destination.',
        highlights: [
          'Urban distribution in Abidjan and nationwide intercity delivery',
          'Route planning and verified proof-of-delivery handover',
          'Seamless continuity from warehouse dock to final consignee',
        ],
        imageAlt: 'Box delivery truck and cargo van parked at a distribution loading dock',
      },
    ],
  },
  gallery: {
    eyebrow: 'Operations gallery',
    title: 'Our transport and logistics operations in pictures',
    subtitle:
      'Visual overview of our road, ocean, air, customs, and warehousing links. Click any photo to enlarge.',
    filterAria: 'Filter gallery by logistics category',
    expandAriaPrefix: 'Enlarge',
    closeAria: 'Close enlarged view',
    prevAria: 'Previous image',
    nextAria: 'Next image',
    ctaQuote: 'Request a quote',
    categories: {
      all: 'All',
      road: 'Road Freight',
      sea: 'Ocean Freight',
      air: 'Air Freight',
      transitWarehouse: 'Transit & Warehousing',
    },
    items: {
      'gal-port-cranes': {
        title: 'Quayside Gantry Operations',
        caption: 'Container handling at berth and maritime vessel coordination from daybreak.',
        axisLabel: 'Port Terminal · Import / Export',
        alt: 'Blue and orange port gantry cranes overlooking a container ship at sunrise',
      },
      'gal-highway-convoy': {
        title: 'Long-Haul Road Corridors',
        caption: 'Heavy freight convoys linking coastal ports with inland commercial centers.',
        axisLabel: 'National Corridor · FTL / LTL',
        alt: 'Aerial view of semi-trailer trucks traveling along a modern highway through green hills',
      },
      'gal-customs-seal': {
        title: 'Seal & Manifest Verification',
        caption: 'Documentary checks and physical container seal inspection prior to customs release.',
        axisLabel: 'Transit & Customs · Compliance',
        alt: 'Logistics specialist checking a container security seal and shipping manifest at the port',
      },
      'gal-air-cargo-tall': {
        title: 'ULD Freighter Loading',
        caption: 'Priority handling of palletized air cargo for urgent international shipments.',
        axisLabel: 'Air Freight · International Express',
        alt: 'Open cargo bay door of a white freighter aircraft loading aluminum ULD containers at dusk',
      },
      'gal-container-yard': {
        title: 'Intermodal Container Yard',
        caption: 'Structured container staging and stuffing zones ahead of road chassis dispatch.',
        axisLabel: "Container Depot · 20' / 40'",
        alt: 'Overhead aerial view of neatly aligned intermodal shipping containers at a port depot',
      },
      'gal-warehouse-aisle': {
        title: 'High-Bay Warehousing',
        caption: 'Industrial racking, shrink-wrapped pallet storage, and secure order fulfillment.',
        axisLabel: 'Storage · Order Prep',
        alt: 'Vertical aisle inside a modern high-bay logistics warehouse with reach truck',
      },
      'gal-road-truck': {
        title: 'Container Haulage Tractor',
        caption: 'Direct service along Abidjan, Yamoussoukro, Bouaké, Korhogo, and San Pedro routes.',
        axisLabel: "National Network · Côte d'Ivoire",
        alt: 'White and navy tractor-trailer hauling a container at sunrise',
      },
      'gal-air-apron': {
        title: 'Air Cargo Apron Handling',
        caption: 'Tarmac coordination and rapid transfer between air freight terminal and city delivery.',
        axisLabel: 'Airport · Apron Operations',
        alt: 'Wide-body cargo freighter on an international airport apron during loading',
      },
      'gal-last-mile': {
        title: 'Final-Mile Dispatch Bay',
        caption: 'Controlled outbound loading and delivery to warehouses and end recipients.',
        axisLabel: 'Distribution · Final Mile',
        alt: 'Delivery truck and van parked at loading bays beside staged pallets',
      },
      'gal-vessel-berth': {
        title: 'Container Vessel at Berth',
        caption: 'Regular FCL and LCL ocean sailings connecting Abidjan with global markets.',
        axisLabel: 'Ocean Freight · FCL / LCL',
        alt: 'Large ocean container ship berthed under gantry cranes in clear daylight',
      },
    },
  },
  about: {
    eyebrow: 'About us',
    title: 'A committed partner for smooth trade operations',
    intro:
      "KOFFI LOGISTICS & TRANSPORT supports businesses and individuals with their transport and logistics operations. Our ambition is to deliver tailored, efficient, and reliable solutions that simplify the movement of goods across Côte d'Ivoire and internationally.",
    missionTitle: 'Our mission',
    missionText:
      'Ensure the safe, organized, and punctual transport of every shipment through end-to-end operational control from pickup to final delivery.',
    visionTitle: 'Our vision',
    visionText:
      "Become a benchmark logistics provider in Côte d'Ivoire and West Africa, recognized for documentary rigor, attentive service, and corridor reliability.",
    valuesTitle: 'Our values',
    values: [
      {
        title: 'Professionalism',
        description: 'Methodical execution led by experienced transport and transit specialists.',
      },
      {
        title: 'Integrity',
        description: 'Transparent pricing, customs compliance, and honesty with every client.',
      },
      {
        title: 'Commitment',
        description: 'Respect for agreed schedules and proactive updates at every milestone.',
      },
      {
        title: 'Safety & Security',
        description: 'Physical protection and rigorous traceability for all entrusted cargo.',
      },
      {
        title: 'Client Satisfaction',
        description: 'Active listening and continuous adaptation to your operational needs.',
      },
    ],
    whyEyebrow: 'Why choose us?',
    whyTitle: 'Structured operations and a relationship built on trust',
    whyCta: 'Start working together',
    whyItems: [
      {
        number: '01',
        title: 'A professional team',
        description: 'Dedicated transport, customs transit, and handling specialists on your files.',
      },
      {
        number: '02',
        title: 'Tailored logistics solutions',
        description: 'Every shipment plan is sized to your cargo nature, volumes, and deadlines.',
      },
      {
        number: '03',
        title: 'Well-organized operations',
        description: 'Tight coordination across pickup, paperwork, warehousing, and final haulage.',
      },
      {
        number: '04',
        title: 'Regular shipment monitoring',
        description: 'Clear visibility on progress and consistent milestone updates.',
      },
      {
        number: '05',
        title: 'Trust-based client relationships',
        description: 'Direct, transparent, and lasting collaboration with responsive teams.',
      },
    ],
  },
  carousel: {
    ariaLabel: 'Logistics and transport operations carousel',
    eyebrow: 'Corridors & equipment',
    title: 'Overview of our logistics and transport solutions',
    prevAria: 'Previous slide',
    nextAria: 'Next slide',
    dotsAria: 'Select a slide',
    showPrefix: 'Show',
    ctaPlan: 'Plan this operation',
    helper: 'Swipe horizontally or use the arrows to browse our operations.',
    slides: {
      'slide-port-night': {
        mode: 'Ocean Freight',
        corridor: 'Port Terminal · 24h Operations',
        title: 'Coordinated quayside loading & discharge',
        description:
          'Synchronized berth movements between port cranes, customs clearance, and truck dispatch to cut waiting times.',
        alt: 'Illuminated maritime container terminal at twilight with gantry cranes and queued trucks',
      },
      'slide-refrigerated-fleet': {
        mode: 'Road Freight',
        corridor: 'Road Fleet · Controlled Chain',
        title: 'Secured road haulage & dock loading',
        description:
          'Dock-ready trucks prepared for general or temperature-sensitive cargo on national and regional corridors.',
        alt: 'White commercial trucks lined up at a distribution warehouse loading bay at sunrise',
      },
      'slide-air-runway': {
        mode: 'Air Freight',
        corridor: 'Air Corridors · Priority',
        title: 'Express air cargo on international lanes',
        description:
          'Accelerated handling for urgent freight, technical spare parts, and high-value parcels to and from Abidjan.',
        alt: 'White wide-body cargo freighter taxiing on an airport runway at sunrise',
      },
      'slide-multimodal-hub': {
        mode: 'Logistics & Transit',
        corridor: 'Multimodal Hub · Consolidation',
        title: 'Sea, road, and warehouse interconnection',
        description:
          'Seamless handover between container yards, bonded warehouses, and outbound highway lanes.',
        alt: 'Aerial view of an integrated multimodal logistics hub connecting containers, warehouses, and highways',
      },
      'slide-warehouse': {
        mode: 'Logistics & Warehousing',
        corridor: 'Warehouse · Inventory Control',
        title: 'Structured storage & order preparation',
        description:
          'Receiving, palletizing, and organized stock control prior to dispatch across Abidjan and inland cities.',
        alt: 'Modern logistics warehouse interior with pallet racking and forklift',
      },
      'slide-port-intermodal': {
        mode: 'Delivery & Distribution',
        corridor: "Abidjan & Côte d'Ivoire · Door-to-Door",
        title: 'Continuity from pickup to final delivery',
        description:
          'Single-point coordination ensuring timely handover of containers and palletized consignments.',
        alt: 'Container semi-truck and port cranes at sunset',
      },
    },
  },
  destinations: {
    eyebrow: 'Our destinations',
    title: "Nationwide coverage in Côte d'Ivoire and international corridors",
    subtitle: 'Select a city or zone on the map to review available transport modes.',
    mapTitle: 'Illustrative map of served routes',
    mapHint: 'Click a marker to inspect the corridor',
    mapAria: "Illustrative geographical map of Côte d'Ivoire and international connections",
    gulfLabel: 'Gulf of Guinea · Maritime lanes',
    otherCitiesShort: 'Other cities',
    internationalShort: 'International',
    selectAriaPrefix: 'Select',
    modesHeading: 'Available services on this route',
    coverageHeading: 'Continuously served zones',
    coverageText:
      "Abidjan · San Pedro · Yamoussoukro · Bouaké · Korhogo · Other cities in Côte d'Ivoire · International corridors.",
    ctaQuote: 'Request a quote for this destination',
    nodes: {
      abidjan: {
        name: 'Abidjan',
        regionLabel: 'Primary Hub · Autonomous District of Abidjan',
        summary:
          'Operational center of KOFFI LOGISTICS & TRANSPORT: port operations, air cargo, customs transit, warehousing, and urban distribution.',
        modes: ['Ocean', 'Air', 'Road', 'Transit & Warehousing'],
      },
      'san-pedro': {
        name: 'San Pedro',
        regionLabel: 'Western Maritime Pole · Bas-Sassandra',
        summary:
          'Second major deep-water port, served by our maritime and road links for agro-industrial and containerized cargo.',
        modes: ['Ocean', 'Road', 'Transit'],
      },
      yamoussoukro: {
        name: 'Yamoussoukro',
        regionLabel: 'Central Crossroads · Political Capital',
        summary:
          "Central highway interchange providing fast relay to central, northern, and western Côte d'Ivoire.",
        modes: ['Road', 'Distribution'],
      },
      bouake: {
        name: 'Bouaké',
        regionLabel: 'Central Commercial Pole · Vallée du Bandama',
        summary: 'Strategic platform for regional distribution and inland road transit.',
        modes: ['Road', 'Warehousing', 'Distribution'],
      },
      korhogo: {
        name: 'Korhogo',
        regionLabel: 'Northern Region · Savanes',
        summary:
          'Scheduled road connections linking northern cities to Abidjan and San Pedro ports and cross-border corridors.',
        modes: ['Road', 'Distribution'],
      },
      'autres-villes': {
        name: "Other cities in Côte d'Ivoire",
        regionLabel: 'Extended Nationwide Coverage',
        summary:
          'Daloa, Man, Gagnoa, Abengourou, Bondoukou, Odienné, and all nationwide destinations on scheduled dispatch.',
        modes: ['Road', 'Final delivery'],
      },
      international: {
        name: 'International Destinations',
        regionLabel: 'West Africa · Europe · Asia · Americas',
        summary:
          'Import/export ocean, air, and cross-border road shipments tailored to each international corridor.',
        modes: ['Ocean', 'Air', 'Cross-border road', 'Transit'],
      },
    },
  },
  tracking: {
    eyebrow: 'Shipment tracking',
    title: 'Track the status of your cargo',
    formatHint: 'Accepted format: letters, numbers, and hyphens (e.g., KLT-2026-00412)',
    inputLabel: 'Tracking number',
    inputPlaceholder: 'Enter your tracking number or file reference',
    submitIdle: 'TRACK MY SHIPMENT',
    submitLoading: 'SEARCHING...',
    invalidFormatClient:
      'Please enter a valid tracking number (5 to 32 alphanumeric characters or hyphens).',
    networkError: 'Unable to reach the tracking service right now.',
    emptyTitle: 'Shipment status',
    emptySubtitle: 'Enter your reference number to query the logistics tracking module.',
    endpointReady: 'Endpoint ready: /api/tracking',
    referencePrefix: 'REFERENCE',
    updatedLabel: 'Updated',
    searchedPrefix: 'SEARCHED REFERENCE',
    statusNotConfiguredTitle: 'Tracking module ready for API connection',
    statusNotFoundTitle: 'Shipment not found',
    statusUnavailableTitle: 'Information unavailable',
    statusNotConfiguredBody:
      'No external logistics tracking API is currently connected. This interface is ready to integrate with your TMS/ERP via TRACKING_API_URL.',
    statusNotFoundBody: 'No shipment was found for this tracking number.',
    noFakeStatusNote:
      'No simulated shipment statuses are displayed. For an immediate status update on your file, please contact our operations desk.',
    ctaContactOps: 'Contact customer support',
  },
  quote: {
    eyebrow: 'Request a quote',
    title: 'Get a tailored logistics proposal',
    subtitle:
      'Specify your shipment details. Our team evaluates the route, customs requirements, and optimal transport mode.',
    tipsTitle: 'Helpful details for a fast quote',
    tips: [
      "Cargo type and packaging (pallets, cartons, 20'/40' container).",
      'Estimated gross weight (kg or tons) or volume (m³).',
      'Desired pickup and final delivery cities.',
      'Timeline constraints or customs clearance needs.',
    ],
    confirmedRefPrefix: 'FILE REFERENCE',
    confirmedTitle: 'Quote request recorded',
    confirmedServiceLabel: 'Requested service',
    confirmedRouteLabel: 'Route',
    confirmedCargoLabel: 'Cargo & volume',
    confirmedDateLabel: 'Preferred date',
    copySummary: 'Copy summary',
    copiedSummary: 'Summary copied',
    newRequest: 'Submit another request',
    networkError: 'Network error while submitting the form. Please try again.',
    fallbackServerError: 'Unable to validate your request.',
    localRecordedFallback:
      'Your quote request has been validated and recorded on the server. No external email/CRM relay is connected in this environment yet.',
    relayedSuccessFallback: 'Your quote request has been validated and forwarded to our commercial team.',
    labels: {
      fullName: 'Full name *',
      companyName: 'Company name',
      email: 'Email address *',
      phone: 'Phone number *',
      serviceType: 'Desired service type *',
      originCity: 'Departure city *',
      destinationCity: 'Destination city *',
      cargoNature: 'Nature of goods *',
      estimatedWeightVolume: 'Estimated weight or volume *',
      preferredPickupDate: 'Preferred pickup date *',
      additionalDescription: 'Additional description',
    },
    placeholders: {
      fullName: 'e.g., Kouadio Yao',
      companyName: 'Optional for individuals',
      email: 'name@company.ci',
      phone: '+225 ...',
      serviceDefault: 'Select a service',
      originCity: 'e.g., Abidjan',
      destinationCity: 'e.g., Bouaké, San Pedro, Paris...',
      cargoNature: 'e.g., Industrial equipment, foodstuffs, parcels...',
      estimatedWeightVolume: "e.g., 2,500 kg / 12 m³ / 1x 20' container",
      additionalDescription:
        'Packaging details, site access, customs requirements, or pickup hours...',
    },
    errors: {
      fullName: 'Please enter your full name.',
      email: 'Please enter a valid email address.',
      phone: 'Please enter a valid phone number (minimum 8 digits).',
      serviceType: 'Please select a service type.',
      originCity: 'Please enter the departure city.',
      destinationCity: 'Please enter the destination city.',
      cargoNature: 'Please specify the nature of the goods.',
      estimatedWeightVolume: 'Please enter the estimated weight or volume.',
      preferredPickupDate: 'Please select a preferred pickup date.',
    },
    submitIdle: 'SEND MY REQUEST',
    submitLoading: 'SENDING...',
  },
  testimonials: {
    eyebrow: 'Client testimonials',
    title: 'Feedback on our logistics operations',
    demoBanner:
      'Demonstration examples: these sample testimonials illustrate the layout and must be replaced with verified client reviews prior to launch.',
    demoTag: 'Demo example',
    items: [
      {
        id: 'demo-1',
        quote:
          'Coordination between port pickup in Abidjan and haulage to our Bouaké depots kept our supply chain on schedule without delays.',
        author: 'Amadou Koné',
        role: 'Procurement Manager',
        company: 'Agri-Food Company (Sample)',
        corridor: 'Ocean Import & Road Haulage',
      },
      {
        id: 'demo-2',
        quote:
          'Clear guidance on customs clearance formalities and a responsive point of contact throughout our urgent air freight shipments.',
        author: 'Clarisse Bamba',
        role: 'Operations Director',
        company: 'Abidjan Industrial Workshop (Sample)',
        corridor: 'Air Freight & Transit',
      },
      {
        id: 'demo-3',
        quote:
          'Structured warehousing and dependable deliveries to San Pedro and Yamoussoukro consistently meet our reliability standards.',
        author: 'Jean-Marc Kouassi',
        role: 'Regional Logistics Lead',
        company: 'B2B Distribution Network (Sample)',
        corridor: 'Warehousing & Distribution',
      },
    ],
  },
  contact: {
    eyebrow: 'Contact & location',
    title: 'Connect with our Abidjan office',
    subtitle:
      'For commercial inquiries, customs transit files, or general information, contact our team directly.',
    addressLabel: 'Address',
    phoneLabel: 'Phone',
    whatsappLabel: 'WhatsApp',
    emailLabel: 'Business email',
    hoursLabel: 'Opening hours',
    whatsappOpen: 'Chat on WhatsApp',
    whatsappSetupBtn: 'Contact via WhatsApp',
    whatsappNotice:
      'Direct WhatsApp chat activates once you enter your business number (whatsappDigits) in the company configuration. Please use the contact form meanwhile.',
    mapHeading: "Interactive map · Abidjan, Côte d'Ivoire",
    mapMissingKeyTitle: "Google Maps · Abidjan, Côte d'Ivoire",
    mapMissingKeyBody:
      'Set VITE_GOOGLE_MAPS_API_KEY to display the interactive map centered on Abidjan.',
    mapFailedTitle: "Abidjan, Côte d'Ivoire (5.3167° N, 4.0167° W)",
    mapFailedBody:
      'The interactive Google Map could not load. Please check your API key or network connection.',
    formTitle: 'Send a message',
    formSubtitle: 'Complete this form to reach our team in Abidjan.',
    confirmedRefPrefix: 'REFERENCE',
    confirmedTitle: 'Message recorded',
    sendAnother: 'Send another message',
    networkError: 'Network error while sending the form. Please try again.',
    fallbackServerError: 'Unable to record your message.',
    localRecordedFallback:
      'Your message has been validated and recorded on the server. No external email service is connected in this environment yet.',
    labels: {
      fullName: 'Full name *',
      email: 'Email address *',
      phone: 'Phone',
      subject: 'Subject *',
      message: 'Message *',
    },
    placeholders: {
      fullName: 'Your full name',
      email: 'name@company.ci',
      phone: '+225 ...',
      subject: 'e.g., Rate inquiry, partnership, shipment follow-up',
      message: 'Describe your inquiry or logistics needs...',
    },
    errors: {
      fullName: 'Please enter your full name.',
      email: 'Please enter a valid email address.',
      subject: 'Please specify the subject.',
      message: 'Please write a message of at least 10 characters.',
    },
    submitIdle: 'SEND MESSAGE',
    submitLoading: 'SENDING...',
  },
  footer: {
    presentation:
      "Logistics, transport, and customs transit company based in Abidjan, committed to smooth and secure cargo movements across Côte d'Ivoire and worldwide.",
    socialHeading: 'Social media',
    socialNoticeTemplate: '{network} profile link to be configured prior to launch.',
    quickLinksHeading: 'Quick links',
    servicesHeading: 'Services',
    coordinatesHeading: 'Contact details',
    phonePrefix: 'Tel:',
    whatsappPrefix: 'WhatsApp:',
    emailPrefix: 'Email:',
    copyrightRights: 'All rights reserved.',
    legalMentions: 'Legal notice',
    privacyPolicy: 'Privacy policy',
    quickLinks: {
      accueil: 'Home',
      apropos: 'About',
      services: 'Services',
      galerie: 'Gallery',
      carrousel: 'Corridors & Fleet',
      destinations: 'Destinations',
      suivi: 'Tracking',
      devis: 'Request Quote',
      contact: 'Contact',
    },
  },
  legal: {
    closeAria: 'Close',
    closeBtn: 'Close',
    mentionsTitle: 'Legal Notice',
    privacyTitle: 'Privacy Policy',
    mentionsParagraphs: {
      editorLabel: 'Publisher:',
      editorBody: 'logistics, transport, and transit company based in',
      addressLabel: 'Address:',
      contactLabel: 'Contact:',
      phonePrefix: 'Phone:',
      emailPrefix: 'Email:',
      idsLabel: 'Legal registrations (RCCM / Tax ID):',
      idsBody: 'To be completed by the company prior to public deployment.',
      ipLabel: 'Intellectual property:',
      ipBody:
        'All texts, imagery, trademarks, and graphic elements on this website are the exclusive property of',
    },
    privacyParagraphs: {
      intro:
        'processes information submitted via quote and contact forms solely to respond to your commercial and operational transport and logistics inquiries.',
      dataLabel: 'Collected data:',
      dataBody:
        'Name, company, email and phone details, cargo nature, route, and estimated volume. This data is never sold to third parties.',
      mapsLabel: 'Mapping services:',
      mapsBodyBefore:
        'This website integrates Google Maps Platform to display the Abidjan location. Use of mapping features is subject to the',
      mapsTermsText: 'Google Maps/Google Earth Additional Terms of Service',
      mapsBodyMiddle: 'and the',
      mapsPrivacyText: 'Google Privacy Policy',
      rightsLabel: 'Your rights:',
      rightsBody:
        'You may request access, correction, or deletion of your personal data by writing to our business email once configured.',
    },
  },
};
