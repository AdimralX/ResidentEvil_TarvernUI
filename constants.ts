import { BOWEntity, Item, NewsItem, HealthStatus } from './types';

export const PLACEHOLDER_IMAGE =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="420" viewBox="0 0 320 420">
      <rect width="320" height="420" fill="#0b0f14" />
      <rect x="18" y="18" width="284" height="384" fill="#111827" stroke="#334155" stroke-width="2" />
      <text x="50%" y="50%" fill="#9ca3af" font-family="Consolas, monospace" font-size="16" text-anchor="middle">NO IMAGE</text>
    </svg>`,
  );

export const MOCK_BOWS: BOWEntity[] = [
  {
    id: 'T-001',
    name: 'Tyrant T-103',
    type: 'Power',
    combatPower: 8500,
    mutationLevel: 'Stable',
    hp: 12000,
    maxHp: 12000,
    defenseLevel: 'S',
    status: 'Active',
    affection: 15,
    equipment: {
      weapon: 'Limiter Heavy Claw',
      armor: 'Reinforced Leather',
      accessory: 'Tracking Beacon',
    },
    traits: [
      { name: 'Relentless Pursuit', effect: 'Deals extra damage to fleeing targets.' },
      { name: 'Regeneration', effect: 'Heals a small amount each round.' },
    ],
    image: PLACEHOLDER_IMAGE,
    description: 'A flagship bio-weapon with exceptional durability and execution power.',
  },
  {
    id: 'L-042',
    name: 'Licker Variant',
    type: 'Agility',
    combatPower: 4200,
    mutationLevel: 'High Mutation',
    hp: 3500,
    maxHp: 3500,
    defenseLevel: 'C+',
    status: 'Hungry',
    affection: 65,
    equipment: {
      weapon: 'Razor Talons',
      armor: 'None',
      accessory: 'Auditory Amplifier',
    },
    traits: [
      { name: 'Ambush', effect: 'First strike has a high crit chance.' },
      { name: 'Keen Hearing', effect: 'Cannot be easily evaded.' },
    ],
    image: PLACEHOLDER_IMAGE,
    description: 'A fast-moving hunter with hypersensitive hearing and sharp talons.',
  },
  {
    id: 'N-009',
    name: 'Nemesis',
    type: 'All-Round',
    combatPower: 9999,
    mutationLevel: 'Parasite Symbiosis',
    hp: 25000,
    maxHp: 25000,
    defenseLevel: 'SS',
    status: 'Standby',
    affection: 5,
    equipment: {
      weapon: 'Rocket Launcher',
      armor: 'Blast Harness',
      accessory: 'NE-Alpha Parasite',
    },
    traits: [
      { name: 'Tentacle Assault', effect: 'Has a chance to infect targets.' },
      { name: 'Weapon Mastery', effect: 'Can use heavy weapons.' },
    ],
    image: PLACEHOLDER_IMAGE,
    description: 'A relentless pursuer whose sole objective is target elimination.',
  },
];

export const MOCK_INVENTORY: Item[] = [
  {
    id: 'w-01',
    name: 'Handgun',
    type: 'weapon',
    quantity: 1,
    gridSize: { w: 2, h: 1 },
    image: PLACEHOLDER_IMAGE,
    description: 'Standard 9mm sidearm.',
  },
  {
    id: 'h-01',
    name: 'First Aid Spray',
    type: 'healing',
    quantity: 3,
    gridSize: { w: 1, h: 1 },
    image: PLACEHOLDER_IMAGE,
    description: 'Fully restores health.',
  },
  {
    id: 'h-02',
    name: 'Green Herb',
    type: 'healing',
    quantity: 5,
    gridSize: { w: 1, h: 1 },
    image: PLACEHOLDER_IMAGE,
    description: 'Basic healing herb.',
  },
  {
    id: 'k-01',
    name: 'Crest Key',
    type: 'key_item',
    quantity: 1,
    gridSize: { w: 1, h: 1 },
    image: PLACEHOLDER_IMAGE,
    description: 'An old key with an engraved crest.',
  },
  {
    id: 'a-01',
    name: 'Shotgun Shells',
    type: 'resource',
    quantity: 12,
    gridSize: { w: 1, h: 1 },
    image: PLACEHOLDER_IMAGE,
    description: '12-gauge shells.',
  },
];

export const MOCK_NEWS: NewsItem[] = [
  {
    id: 'n-1',
    headline: 'Raccoon City Lockdown',
    date: '1998-09-19',
    content: 'The city has been sealed with no official statement on the incident.',
    location: 'Raccoon City',
    severity: 'critical',
  },
  {
    id: 'n-2',
    headline: 'Pharma Giant Stock Plunges',
    date: '1998-09-20',
    content: 'Shares fell sharply after reports of a nearby chemical leak.',
    location: 'Global',
    severity: 'medium',
  },
  {
    id: 'n-3',
    headline: 'Strange Creature Sightings',
    date: '1998-10-01',
    content: 'Hikers reported massive unknown creatures in the mountains.',
    location: 'Arklay Mountains',
    severity: 'high',
  },
];

export const PLAYER_INITIAL_STATUS = {
  name: 'Leon',
  hp: 75,
  maxHp: 100,
  status: HealthStatus.CAUTION,
};
