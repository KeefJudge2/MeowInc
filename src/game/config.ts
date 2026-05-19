export interface BuildingDef {
  id: string;
  name: string;
  emoji: string;
  baseCost: number;
  baseCps: number;
  description: string;
}

export interface UpgradeDef {
  id: string;
  name: string;
  cost: number;
  description: string;
  condition: (owned: Record<string, number>) => boolean;
  apply: (multipliers: Multipliers) => void;
}

export interface Multipliers {
  click: number;
  buildings: Record<string, number>;
  global: number;
}

export const BUILDINGS: BuildingDef[] = [
  {
    id: "kitten",
    name: "Kitten",
    emoji: "🐱",
    baseCost: 15,
    baseCps: 0.1,
    description: "Bats a paw at passing fish every now and then.",
  },
  {
    id: "cat_lady",
    name: "Cat Lady",
    emoji: "👵",
    baseCost: 100,
    baseCps: 1,
    description: "Has twelve cats. They all bring fish.",
  },
  {
    id: "fish_pond",
    name: "Fish Pond",
    emoji: "🎣",
    baseCost: 1_100,
    baseCps: 8,
    description: "A well-stocked pond that never runs dry.",
  },
  {
    id: "cannery",
    name: "Cannery",
    emoji: "🥫",
    baseCost: 12_000,
    baseCps: 47,
    description: "Tins fish around the clock.",
  },
  {
    id: "fishery",
    name: "Fishery",
    emoji: "🚢",
    baseCost: 130_000,
    baseCps: 260,
    description: "Deep-sea trawlers hauling in the catch.",
  },
  {
    id: "cat_cafe",
    name: "Cat Café",
    emoji: "☕",
    baseCost: 1_400_000,
    baseCps: 1_400,
    description: "Every table has a cat. Every cat brings fish.",
  },
  {
    id: "cat_temple",
    name: "Cat Temple",
    emoji: "⛩️",
    baseCost: 20_000_000,
    baseCps: 7_800,
    description: "Ancient feline deities demand tuna tributes.",
  },
  {
    id: "wizard_cat",
    name: "Wizard Cat",
    emoji: "🧙",
    baseCost: 330_000_000,
    baseCps: 44_000,
    description: "Conjures fish from thin air with arcane meows.",
  },
];

export const UPGRADES: UpgradeDef[] = [
  {
    id: "sharper_claws",
    name: "Sharper Claws",
    cost: 100,
    description: "Your paws and kittens are twice as efficient.",
    condition: (owned) => (owned["kitten"] ?? 0) >= 1,
    apply: (m) => {
      m.click *= 2;
      m.buildings["kitten"] = (m.buildings["kitten"] ?? 1) * 2;
    },
  },
  {
    id: "extra_toes",
    name: "Extra Toes",
    cost: 500,
    description: "Polydactyl advantage: your paws and kittens are twice as efficient.",
    condition: (owned) => (owned["kitten"] ?? 0) >= 10,
    apply: (m) => {
      m.click *= 2;
      m.buildings["kitten"] = (m.buildings["kitten"] ?? 1) * 2;
    },
  },
  {
    id: "premium_kibble",
    name: "Premium Kibble",
    cost: 1_000,
    description: "Well-fed cat ladies attract twice as many fish.",
    condition: (owned) => (owned["cat_lady"] ?? 0) >= 1,
    apply: (m) => {
      m.buildings["cat_lady"] = (m.buildings["cat_lady"] ?? 1) * 2;
    },
  },
  {
    id: "laser_pointer",
    name: "Laser Pointer",
    cost: 5_000,
    description: "Excited cats are productive cats. Cat ladies twice as efficient.",
    condition: (owned) => (owned["cat_lady"] ?? 0) >= 5,
    apply: (m) => {
      m.buildings["cat_lady"] = (m.buildings["cat_lady"] ?? 1) * 2;
    },
  },
  {
    id: "bigger_pond",
    name: "Bigger Pond",
    cost: 11_000,
    description: "More water, more fish. Fish ponds are twice as efficient.",
    condition: (owned) => (owned["fish_pond"] ?? 0) >= 1,
    apply: (m) => {
      m.buildings["fish_pond"] = (m.buildings["fish_pond"] ?? 1) * 2;
    },
  },
  {
    id: "better_bait",
    name: "Better Bait",
    cost: 55_000,
    description: "Fish can't resist. Fish ponds are twice as efficient.",
    condition: (owned) => (owned["fish_pond"] ?? 0) >= 5,
    apply: (m) => {
      m.buildings["fish_pond"] = (m.buildings["fish_pond"] ?? 1) * 2;
    },
  },
  {
    id: "turbo_conveyor",
    name: "Turbo Conveyor",
    cost: 120_000,
    description: "Canneries process fish twice as fast.",
    condition: (owned) => (owned["cannery"] ?? 0) >= 1,
    apply: (m) => {
      m.buildings["cannery"] = (m.buildings["cannery"] ?? 1) * 2;
    },
  },
  {
    id: "flash_freezing",
    name: "Flash Freezing",
    cost: 600_000,
    description: "Preserves freshness and doubles cannery output.",
    condition: (owned) => (owned["cannery"] ?? 0) >= 5,
    apply: (m) => {
      m.buildings["cannery"] = (m.buildings["cannery"] ?? 1) * 2;
    },
  },
  {
    id: "gps_tracking",
    name: "GPS Fish Tracking",
    cost: 1_300_000,
    description: "Fisheries always know where the big schools are.",
    condition: (owned) => (owned["fishery"] ?? 0) >= 1,
    apply: (m) => {
      m.buildings["fishery"] = (m.buildings["fishery"] ?? 1) * 2;
    },
  },
  {
    id: "sonar_array",
    name: "Sonar Array",
    cost: 6_500_000,
    description: "Fisheries detect fish at twice the range.",
    condition: (owned) => (owned["fishery"] ?? 0) >= 5,
    apply: (m) => {
      m.buildings["fishery"] = (m.buildings["fishery"] ?? 1) * 2;
    },
  },
];
