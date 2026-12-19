export type FinishKey = 'graphite' | 'lunar' | 'glacier';
export type DroneVersion = 'Nimbaero Standard' | 'Nimbaero Pro';
export type PackOption = 'Essentiel' | 'Pack complet';

const BASE = import.meta.env.BASE_URL;

export const IMAGES = {
  studioHero: `${BASE}src/assets/images/nimbaero_studio_hero_1797673841368.jpg`,
  topView: `${BASE}src/assets/images/nimbaero_top_view_1797673840637.jpg`,
  coastSunrise: `${BASE}src/assets/images/nimbaero_coast_sunrise_1797673841615.jpg`,
  mountainMorning: `${BASE}src/assets/images/nimbaero_mountain_morning_1797673843446.jpg`,
  riverAfternoon: `${BASE}src/assets/images/nimbaero_river_afternoon_1797673843416.jpg`,
  blueHour: `${BASE}src/assets/images/nimbaero_blue_hour_1797673843268.jpg`,
} as const;

export interface FilmChapter {
  id: string;
  navLabel: string;
  code: string;
  title: string;
  desc: string;
  metric: string;
  img: string;
  alt: string;
  progress: number;
  transform: string;
  transformOrigin: string;
  focusLabel?: string;
}

export const FILM_CHAPTERS: FilmChapter[] = [
  {
    id: 'p1',
    navLabel: 'P1 · Révélation',
    code: 'P1 · Ouverture',
    title: 'Révélation en studio noir',
    desc: "Le biseau poli s'illumine en premier le long du châssis replié avant que la lumière ne révèle le drone.",
    metric: '6,5 s',
    img: IMAGES.studioHero,
    alt: 'Drone Nimbaero en studio noir avec son biseau poli',
    progress: 0.14,
    transform: 'scale(1)',
    transformOrigin: '50% 50%',
  },
  {
    id: 'c1',
    navLabel: '01 · Pliable',
    code: '01 · Pliable',
    title: 'Quatre bras repliables',
    desc: 'Les quatre bras se déploient sans outil pour passer du format sac à dos au vol stabilisé.',
    metric: '895 g',
    img: IMAGES.studioHero,
    alt: 'Détail des bras repliables en aluminium anodisé du Nimbaero',
    progress: 0.28,
    transform: 'scale(1.42)',
    transformOrigin: '28% 46%',
    focusLabel: 'Charnière avant',
  },
  {
    id: 'c2',
    navLabel: '02 · Nacelle 3 axes',
    code: '02 · Nacelle 3 axes',
    title: 'Caméra stabilisée grand-angle',
    desc: 'Une nacelle mécanique à trois axes isole le capteur des vibrations et des rafales latérales.',
    metric: '6K 60p',
    img: IMAGES.studioHero,
    alt: 'Gros plan sur la nacelle stabilisée 3 axes et la lentille grand-angle',
    progress: 0.42,
    transform: 'scale(1.78)',
    transformOrigin: '80% 72%',
    focusLabel: 'Optique 24 mm',
  },
  {
    id: 'c3',
    navLabel: '03 · Autonomie',
    code: '03 · Autonomie',
    title: 'Logement batterie intégré',
    desc: 'Batterie haute densité verrouillée dans le châssis pour des séquences continues sans coupure.',
    metric: '46 min',
    img: IMAGES.topView,
    alt: 'Vue supérieure du logement batterie intégré dans le châssis',
    progress: 0.56,
    transform: 'scale(1.52)',
    transformOrigin: '50% 54%',
    focusLabel: 'Cellule haute densité',
  },
  {
    id: 'c4',
    navLabel: '04 · Capteurs',
    code: '04 · Capteurs',
    title: "Détection d'obstacles",
    desc: "Capteurs optiques répartis à l'avant, à l'arrière, sur les côtés et sous le châssis.",
    metric: '360°',
    img: IMAGES.studioHero,
    alt: 'Capteurs optiques de détection d’obstacles à l’avant du Nimbaero',
    progress: 0.7,
    transform: 'scale(1.68)',
    transformOrigin: '72% 30%',
    focusLabel: 'Vision binoculaire',
  },
  {
    id: 'c5',
    navLabel: '05 · Transmission',
    code: '05 · Transmission',
    title: 'Liaison longue portée',
    desc: "Antennes intégrées aux bras avant pour un retour vidéo net jusqu'à 20 km en champ libre.",
    metric: '20 km',
    img: IMAGES.topView,
    alt: 'Bras dépliés intégrant les antennes de transmission longue portée',
    progress: 0.85,
    transform: 'scale(1.32)',
    transformOrigin: '70% 24%',
    focusLabel: 'Antennes intégrées',
  },
  {
    id: 'p7',
    navLabel: 'P7 · Vue de dessus',
    code: 'P7 · Vue de dessus',
    title: 'Prêt pour le décollage',
    desc: 'La caméra monte à la verticale du drone avant que les hélices ne lancent la transition.',
    metric: 'Décollage',
    img: IMAGES.topView,
    alt: 'Vue verticale du drone Nimbaero bras dépliés prêt pour le décollage',
    progress: 1,
    transform: 'scale(1)',
    transformOrigin: '50% 50%',
  },
];

export const HERO_METRICS = [
  { value: '46 min', label: 'Autonomie · à confirmer' },
  { value: '20 km', label: 'Portée · à confirmer' },
  { value: '6K', label: 'Définition · à confirmer' },
  { value: '895 g', label: 'Masse · à confirmer' },
] as const;

export interface FieldScene {
  id: string;
  action: string;
  description: string;
  time: string;
  place: string;
  settings: string;
  img: string;
  alt: string;
}

export const FIELD_SCENES: FieldScene[] = [
  {
    id: 'coast',
    action: 'Décoller',
    description: 'Lever du soleil sur la côte atlantique, déploiement en 12 secondes.',
    time: '06:15',
    place: 'Côte du Finistère — Lever du jour',
    settings: '24 mm · f/2.8 · 1/120 s · ISO 100 · D-Log 10 bits',
    img: IMAGES.coastSunrise,
    alt: 'Falaises côtières du Finistère au lever du soleil',
  },
  {
    id: 'mountain',
    action: 'Filmer',
    description: "Matinée en montagne, nacelle stabilisée face aux rafales d'altitude.",
    time: '10:30',
    place: 'Massif du Mont-Blanc — Matinée',
    settings: '24 mm · f/4.0 · 1/250 s · ISO 100 · D-Log 10 bits',
    img: IMAGES.mountainMorning,
    alt: 'Crête alpine du Mont-Blanc en lumière matinale',
  },
  {
    id: 'river',
    action: 'Suivre',
    description: "Fin d'après-midi sur la rivière, détection d'obstacles active sous couvert.",
    time: '17:45',
    place: "Gorges de l'Ardèche — Fin d'après-midi",
    settings: '24 mm · f/2.8 · 1/100 s · ISO 200 · D-Log 10 bits',
    img: IMAGES.riverAfternoon,
    alt: "Rivière sinueuse dans les gorges de l'Ardèche en fin d'après-midi",
  },
  {
    id: 'lake',
    action: 'Rentrer',
    description: 'Heure bleue sur le lac, retour automatique au point de départ.',
    time: '20:10',
    place: "Lac d'Annecy — Heure bleue",
    settings: '24 mm · f/2.8 · 1/50 s · ISO 400 · D-Log 10 bits',
    img: IMAGES.blueHour,
    alt: "Lac d'Annecy à l'heure bleue",
  },
];

export interface SpecTile {
  title: string;
  status: string;
  value: string;
  description: string;
  barWidth?: string;
}

export const SPEC_TILES: SpecTile[] = [
  {
    title: 'Autonomie',
    status: 'à confirmer',
    value: '46 min',
    description: 'Temps de vol maximal mesuré sans vent.',
    barWidth: 'w-4/5',
  },
  {
    title: 'Portée vidéo',
    status: 'à confirmer',
    value: '20 km',
    description: 'Transmission chiffrée en champ libre (norme CE adaptée).',
  },
  {
    title: 'Définition',
    status: 'à confirmer',
    value: '6K 60p',
    description: 'Enregistrement 10 bits sur capteur grand-angle stabilisé.',
  },
  {
    title: 'Vitesse max',
    status: 'à confirmer',
    value: '72 km/h',
    description: 'Mode Sport en ligne droite au niveau de la mer.',
  },
  {
    title: 'Masse',
    status: 'à confirmer',
    value: '895 g',
    description: 'Batterie et hélices montées incluses.',
  },
  {
    title: 'Tenue au vent',
    status: 'à confirmer',
    value: '12 m/s',
    description: "Maintien stationnaire stable jusqu'à 43 km/h de vent.",
  },
];

export interface FinishItem {
  key: FinishKey;
  name: string;
  label: string;
  swatchClass: string;
  filterClass: string;
  materialNote: string;
  hexPreview: string;
}

export const FINISHES: Record<FinishKey, FinishItem> = {
  graphite: {
    key: 'graphite',
    name: 'Graphite',
    label: 'Graphite — Teinte sombre anti-reflets',
    swatchClass: 'bg-[#2B2A2A]',
    filterClass: 'finish-graphite',
    materialNote: 'Anodisation mate profonde limitant les reflets parasites en studio comme en plein soleil.',
    hexPreview: '#2B2A2A',
  },
  lunar: {
    key: 'lunar',
    name: 'Gris lunaire',
    label: 'Gris lunaire — Anodisation minérale neutre',
    swatchClass: 'bg-[#919095]',
    filterClass: 'finish-lunar',
    materialNote: 'Surface minérale satinée réduisant la montée en température du châssis en vol estival.',
    hexPreview: '#919095',
  },
  glacier: {
    key: 'glacier',
    name: 'Blanc glacier',
    label: 'Blanc glacier — Haute visibilité en ciel couvert',
    swatchClass: 'bg-[#F4F0EF]',
    filterClass: 'finish-glacier',
    materialNote: 'Finition céramique claire facilitant le suivi visuel au-dessus des reliefs boisés ou marins.',
    hexPreview: '#F4F0EF',
  },
};

export const FINISH_LIST: FinishItem[] = [FINISHES.graphite, FINISHES.lunar, FINISHES.glacier];

export interface VersionSpec {
  id: DroneVersion;
  shortName: string;
  price: number;
  summary: string;
  highlighted: boolean;
  ctaLabel: string;
  specs: Array<{ label: string; value: string; tabular?: boolean }>;
}

export const VERSIONS: VersionSpec[] = [
  {
    id: 'Nimbaero Standard',
    shortName: 'Standard',
    price: 1190,
    summary: 'Pour voyager léger et filmer en 4K.',
    highlighted: false,
    ctaLabel: 'Choisir Standard',
    specs: [
      { label: 'Caméra', value: '4K 60 ips · à confirmer', tabular: true },
      { label: 'Autonomie', value: '40 min · à confirmer', tabular: true },
      { label: 'Portée', value: '15 km · à confirmer', tabular: true },
      { label: 'Capteurs', value: 'Avant, arrière, dessous' },
    ],
  },
  {
    id: 'Nimbaero Pro',
    shortName: 'Pro',
    price: 1690,
    summary: 'Pour les tournages exigeants en 6K.',
    highlighted: true,
    ctaLabel: 'Choisir Pro',
    specs: [
      { label: 'Caméra', value: '6K 60 ips 10 bits · à confirmer', tabular: true },
      { label: 'Autonomie', value: '46 min · à confirmer', tabular: true },
      { label: 'Portée', value: '20 km · à confirmer', tabular: true },
      { label: 'Capteurs', value: 'Omnidirectionnels 360°' },
    ],
  },
];

export const PACK_PRICE = 290;

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'license',
    question: 'Faut-il un permis ou une formation pour piloter ce drone ?',
    answer:
      "En France et dans l'Union européenne, la formation en ligne A1/A3 sur AlphaTango est requise pour les appareils de 250 g à 900 g (à vérifier selon la classe finale et la réglementation DGAC).",
  },
  {
    id: 'registration',
    question: 'Faut-il enregistrer le drone, et où peut-on voler ?',
    answer:
      "L'enregistrement d'exploitant d'UAS est obligatoire. Les vols en catégorie ouverte restent autorisés hors agglomération et zones réglementées (carte Géoportail à consulter avant chaque vol).",
  },
  {
    id: 'battery',
    question: 'Combien de temps dure une batterie, et en combien de temps se recharge-t-elle ?',
    answer:
      "Jusqu'à 46 minutes de vol sur la version Pro (40 minutes sur Standard, à confirmer). La recharge complète s'effectue en 55 minutes en USB-C Power Delivery.",
  },
  {
    id: 'signal-loss',
    question: 'Que se passe-t-il si la liaison avec la radiocommande est perdue ?',
    answer:
      "Après trois secondes sans signal, le drone déclenche un retour automatique au point de décollage à l'altitude de sécurité définie, tout en évitant les obstacles détectés.",
  },
  {
    id: 'warranty',
    question: 'Quelle garantie et quel service après-vente ?',
    answer:
      'Garantie légale de 2 ans en France avec atelier de réparation et pièces détachées (bras, hélices, nacelle) disponibles pendant 5 ans (modalités à confirmer).',
  },
  {
    id: 'shipping',
    question: 'Quels délais et quels frais de livraison, et comment faire un retour ?',
    answer:
      'Expédition en France métropolitaine sous 48 h ouvrées, livraison suivie offerte et droit de rétractation de 14 jours (conditions définitives à confirmer avant la mise en ligne).',
  },
];

export type LegalDocKey = 'mentions' | 'confidentialite' | 'cgv' | 'livraison';

export const LEGAL_DOCS: Record<LegalDocKey, { title: string; paragraphs: string[] }> = {
  mentions: {
    title: 'Mentions légales',
    paragraphs: [
      "Cette page présente une maquette produit de démonstration pour Nimbaero. Les caractéristiques techniques, tarifs et disponibilités affichés sont provisoires (à confirmer).",
      'Siège prévu : Annecy, France · Contact : contact@nimbaero.com · Téléphone : +33 1 00 00 00 00.',
    ],
  },
  confidentialite: {
    title: 'Politique de confidentialité',
    paragraphs: [
      'Aucun transfert vers un serveur tiers ni paiement en ligne n’est effectué depuis cette maquette.',
      'Les préférences de configuration saisies dans le formulaire sont conservées localement dans votre navigateur afin de faciliter votre parcours.',
    ],
  },
  cgv: {
    title: 'Conditions générales de vente (projet)',
    paragraphs: [
      'Les versions Nimbaero Standard (1 190 €) et Nimbaero Pro (1 690 €), ainsi que l’option Pack complet (+ 290 €), sont présentées à titre indicatif avant ouverture des commandes.',
      'Toute demande envoyée depuis cette page génère uniquement un récapitulatif préparatoire sans engagement ni débit bancaire.',
    ],
  },
  livraison: {
    title: 'Livraison et retours',
    paragraphs: [
      'Expédition envisagée en France métropolitaine sous 48 h ouvrées avec livraison suivie offerte.',
      'Droit de rétractation légal de 14 jours à compter de la réception de l’appareil dans son emballage d’origine (modalités définitives à confirmer).',
    ],
  },
};

export function formatPriceEur(amount: number): string {
  return new Intl.NumberFormat('fr-FR').format(amount) + ' €';
}

export function calculateTotal(version: DroneVersion, pack: PackOption): number {
  const base = VERSIONS.find((v) => v.id === version)?.price ?? 1190;
  return base + (pack === 'Pack complet' ? PACK_PRICE : 0);
}
