export interface Tool {
  id: string;
  name: string;
  layer: string;
  initial: string;
  accent: string;
  url: string;
  blurb: string;
}

export const tools: Record<string, Tool> = {
  zoho: {
    id: 'zoho',
    name: 'Zoho Suite',
    layer: 'Core · System of record',
    initial: 'Zo',
    accent: '#A14996',
    url: '#',
    blurb:
      'Every customer, subscription, asset and ticket lives here. It is the single source of business truth the rest of the galaxy orbits — the backbone everything reads from and writes to.',
  },
  'truth-engine': {
    id: 'truth-engine',
    name: 'Truth Engine',
    layer: 'Orbit 01 · Foundation',
    initial: 'TE',
    accent: '#2E8FE6',
    url: '#',
    blurb:
      'Ingests live IoT and telemetry from every installed unit, turning raw device signals into a trusted, query-ready stream the rest of the stack can rely on.',
  },
  'dashboard-360': {
    id: 'dashboard-360',
    name: '360 Dashboard',
    layer: 'Orbit 01 · Foundation',
    initial: '360',
    accent: '#2E8FE6',
    url: '#',
    blurb:
      'Brings all your Zoho data into one place — and lets teams propose corrections without ever touching the source record.',
  },
  'v2-360': {
    id: 'v2-360',
    name: '360 v2',
    layer: 'Orbit 01 · Foundation',
    initial: 'v2',
    accent: '#2E8FE6',
    url: '#',
    blurb:
      'One screen per customer: their Zoho record fused with live telemetry from every device they own, in a single view.',
  },
  cra: {
    id: 'cra',
    name: 'CRA',
    layer: 'Orbit 02 · Intelligence',
    initial: 'CRA',
    accent: '#A14996',
    url: '#',
    blurb:
      'Verifies new customers — identity, address and eligibility — before an installation is ever scheduled.',
  },
  casper: {
    id: 'casper',
    name: 'Casper',
    layer: 'Orbit 02 · Intelligence',
    initial: 'Ca',
    accent: '#A14996',
    url: '#',
    blurb:
      "An AI agent that answers questions about any customer's data in plain language, on demand — no query writing required.",
  },
  inspect: {
    id: 'inspect',
    name: 'Circolife Inspect',
    layer: 'Orbit 02 · Intelligence',
    initial: 'CI',
    accent: '#A14996',
    url: '#',
    blurb:
      'Runs ML on service and installation video, scoring AC work for the PQC team frame by frame so quality is measured, not guessed.',
  },
  'social-loom': {
    id: 'social-loom',
    name: 'Social Loom',
    layer: 'Orbit 02 · Intelligence',
    initial: 'SL',
    accent: '#A14996',
    url: '#',
    blurb:
      "Generates and manages social images and video — the brand's content engine, run end to end from one internal tool.",
  },
  daas: {
    id: 'daas',
    name: 'DAAS',
    layer: 'Orbit 03 · Enablement',
    initial: 'DS',
    accent: '#B46DAB',
    url: '#',
    blurb:
      'Data as a service. Granular, device-level telemetry for every installed unit, packaged and ready to share and build on.',
  },
  savings: {
    id: 'savings',
    name: 'Savings Calculator',
    layer: 'Orbit 03 · Enablement',
    initial: 'SC',
    accent: '#B46DAB',
    url: '#',
    blurb:
      'Shows exactly what a home saves by switching to a Circolife AC versus other brands — a clear number for every conversation.',
  },
  pricing: {
    id: 'pricing',
    name: 'Pricing Plans',
    layer: 'Orbit 03 · Enablement',
    initial: 'PP',
    accent: '#B46DAB',
    url: '#',
    blurb:
      'A living pricing brochure for the sales team to view, share and capture leads from, right where the conversation happens.',
  },
  'app-v2': {
    id: 'app-v2',
    name: 'v2 Application',
    layer: 'Orbit 04 · Customer',
    initial: 'v2',
    accent: '#14A03A',
    url: '#',
    blurb:
      "The customer's app — control units, track savings, manage their subscription and raise tickets, all in one place.",
  },
  b2b: {
    id: 'b2b',
    name: 'B2B Dashboard',
    layer: 'Orbit 04 · Customer',
    initial: 'B2B',
    accent: '#14A03A',
    url: '#',
    blurb:
      'Where business customers manage every location, device and user — controls, access, validity, telemetry, tickets and invoices in a single console.',
  },
};

export interface OrbitNodeConfig {
  toolId: string;
  left: string;
  top: string;
  size: number;
  large?: boolean;
}

export const ring1Nodes: OrbitNodeConfig[] = [
  { toolId: 'truth-engine', left: '50%', top: '27%', size: 60 },
  { toolId: 'dashboard-360', left: '30.08%', top: '61.5%', size: 60 },
  { toolId: 'v2-360', left: '69.92%', top: '61.5%', size: 60 },
];

export const ring2Nodes: OrbitNodeConfig[] = [
  { toolId: 'casper', left: '74.04%', top: '25.96%', size: 58 },
  { toolId: 'cra', left: '25.96%', top: '25.96%', size: 58 },
  { toolId: 'inspect', left: '25.96%', top: '74.04%', size: 58 },
  { toolId: 'social-loom', left: '74.04%', top: '74.04%', size: 58 },
];

export const ring3Nodes: OrbitNodeConfig[] = [
  { toolId: 'savings', left: '87.24%', top: '28.5%', size: 56 },
  { toolId: 'daas', left: '12.76%', top: '28.5%', size: 56 },
  { toolId: 'pricing', left: '50%', top: '93%', size: 56 },
];

export const ring4Nodes: OrbitNodeConfig[] = [
  { toolId: 'app-v2', left: '75%', top: '6.7%', size: 64, large: true },
  { toolId: 'b2b', left: '25%', top: '93.3%', size: 64, large: true },
];

export interface LayerCard {
  title: string;
  description: string;
  iconKey: string;
}

export interface LayerSection {
  label: string;
  labelColor: string;
  title: string;
  description: string;
  iconBg: string;
  iconColor: string;
  cards: LayerCard[];
}

export const layerSections: LayerSection[] = [
  {
    label: 'CORE',
    labelColor: '#A14996',
    title: 'System of record',
    description: 'The single source of business truth the rest of the galaxy orbits.',
    iconBg: 'rgba(161,73,150,.12)',
    iconColor: '#A14996',
    cards: [
      {
        title: 'Zoho Suite',
        description:
          'Every customer, subscription, asset and ticket lives here — the trusted backbone the rest of the stack reads from and writes to.',
        iconKey: 'zoho',
      },
    ],
  },
  {
    label: 'ORBIT 01',
    labelColor: '#2E8FE6',
    title: 'Foundation',
    description:
      'Tools that sit directly on the core data — ingesting live telemetry and fusing it with Zoho into a single, trusted view.',
    iconBg: 'rgba(46,143,230,.12)',
    iconColor: '#2E8FE6',
    cards: [
      {
        title: 'Truth Engine',
        description:
          'Ingests live IoT and telemetry from every installed unit, turning raw device signals into a trusted, query-ready stream.',
        iconKey: 'truth-engine',
      },
      {
        title: '360 Dashboard',
        description:
          'Brings all your Zoho data into one place — and lets teams propose corrections without touching the source.',
        iconKey: 'dashboard-360',
      },
      {
        title: '360 v2',
        description:
          'One screen per customer: their Zoho record fused with live telemetry from every device they own.',
        iconKey: 'v2-360',
      },
    ],
  },
  {
    label: 'ORBIT 02',
    labelColor: '#A14996',
    title: 'Intelligence',
    description: 'Applied AI, ML and verification working on top of the unified data.',
    iconBg: 'rgba(161,73,150,.12)',
    iconColor: '#A14996',
    cards: [
      {
        title: 'CRA',
        description:
          'Verifies new customers — identity, address and eligibility — before an installation is ever scheduled.',
        iconKey: 'cra',
      },
      {
        title: 'Casper',
        description:
          "An AI agent that answers questions about any customer's data in plain language, on demand.",
        iconKey: 'casper',
      },
      {
        title: 'Circolife Inspect',
        description:
          'ML on service and installation video, scoring AC work for the PQC team frame by frame.',
        iconKey: 'inspect',
      },
      {
        title: 'Social Loom',
        description:
          "Generates and manages social images and video — the brand's content engine in one internal tool.",
        iconKey: 'social-loom',
      },
    ],
  },
  {
    label: 'ORBIT 03',
    labelColor: '#B46DAB',
    title: 'Enablement',
    description: 'Packaging data into tools that help sales, partners and decisions.',
    iconBg: 'rgba(180,109,171,.14)',
    iconColor: '#B46DAB',
    cards: [
      {
        title: 'DAAS',
        description:
          'Data as a service. Granular, device-level telemetry for every installed unit, ready to share and build on.',
        iconKey: 'daas',
      },
      {
        title: 'Savings Calculator',
        description:
          'Shows exactly what a home saves by switching to a Circolife AC versus other brands.',
        iconKey: 'savings',
      },
      {
        title: 'Pricing Plans',
        description:
          'A living pricing brochure for the sales team to view, share and capture leads from.',
        iconKey: 'pricing',
      },
    ],
  },
  {
    label: 'ORBIT 04',
    labelColor: '#14A03A',
    title: 'Customer',
    description:
      'Where the data finally reaches the people you serve — the outermost, most important orbit.',
    iconBg: 'rgba(20,160,58,.14)',
    iconColor: '#14A03A',
    cards: [
      {
        title: 'v2 Application',
        description:
          "The customer's app — control units, track savings, manage their subscription and raise tickets.",
        iconKey: 'app-v2',
      },
      {
        title: 'B2B Dashboard',
        description:
          'Where business customers manage every location, device and user — controls, access, validity, telemetry, tickets and invoices in one console.',
        iconKey: 'b2b',
      },
    ],
  },
];

export const legendItems = [
  { color: '#A14996', label: 'Core · Zoho Suite' },
  { color: '#2E8FE6', label: '01 Foundation' },
  { color: '#A14996', label: '02 Intelligence' },
  { color: '#B46DAB', label: '03 Enablement' },
  { color: '#14A03A', label: '04 Customer' },
];
