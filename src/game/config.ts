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
    id: "cursor",
    name: "Cursor",
    emoji: "👆",
    baseCost: 15,
    baseCps: 0.1,
    description: "Autoclicks once every 10 seconds.",
  },
  {
    id: "grandma",
    name: "Grandma",
    emoji: "👵",
    baseCost: 100,
    baseCps: 1,
    description: "A nice grandma to bake more cookies.",
  },
  {
    id: "farm",
    name: "Farm",
    emoji: "🌾",
    baseCost: 1_100,
    baseCps: 8,
    description: "Grows cookie plants from cookie seeds.",
  },
  {
    id: "mine",
    name: "Mine",
    emoji: "⛏️",
    baseCost: 12_000,
    baseCps: 47,
    description: "Mines out cookie dough and chocolate chips.",
  },
  {
    id: "factory",
    name: "Factory",
    emoji: "🏭",
    baseCost: 130_000,
    baseCps: 260,
    description: "Mass-produces cookies.",
  },
  {
    id: "bank",
    name: "Bank",
    emoji: "🏦",
    baseCost: 1_400_000,
    baseCps: 1_400,
    description: "Generates cookies from interest.",
  },
  {
    id: "temple",
    name: "Temple",
    emoji: "🛕",
    baseCost: 20_000_000,
    baseCps: 7_800,
    description: "Full of cookie deities.",
  },
  {
    id: "wizard",
    name: "Wizard Tower",
    emoji: "🧙",
    baseCost: 330_000_000,
    baseCps: 44_000,
    description: "Summons cookies with magic spells.",
  },
];

export const UPGRADES: UpgradeDef[] = [
  {
    id: "reinforced_index_finger",
    name: "Reinforced Index Finger",
    cost: 100,
    description: "The mouse and cursors are twice as efficient.",
    condition: (owned) => (owned["cursor"] ?? 0) >= 1,
    apply: (m) => {
      m.click *= 2;
      m.buildings["cursor"] = (m.buildings["cursor"] ?? 1) * 2;
    },
  },
  {
    id: "carpal_tunnel_prevention",
    name: "Carpal Tunnel Prevention",
    cost: 500,
    description: "The mouse and cursors are twice as efficient.",
    condition: (owned) => (owned["cursor"] ?? 0) >= 10,
    apply: (m) => {
      m.click *= 2;
      m.buildings["cursor"] = (m.buildings["cursor"] ?? 1) * 2;
    },
  },
  {
    id: "forwards_from_grandma",
    name: "Forwards From Grandma",
    cost: 1_000,
    description: "Grandmas are twice as efficient.",
    condition: (owned) => (owned["grandma"] ?? 0) >= 1,
    apply: (m) => {
      m.buildings["grandma"] = (m.buildings["grandma"] ?? 1) * 2;
    },
  },
  {
    id: "steel_plated_rolling_pins",
    name: "Steel-Plated Rolling Pins",
    cost: 5_000,
    description: "Grandmas are twice as efficient.",
    condition: (owned) => (owned["grandma"] ?? 0) >= 5,
    apply: (m) => {
      m.buildings["grandma"] = (m.buildings["grandma"] ?? 1) * 2;
    },
  },
  {
    id: "cheap_hoes",
    name: "Cheap Hoes",
    cost: 11_000,
    description: "Farms are twice as efficient.",
    condition: (owned) => (owned["farm"] ?? 0) >= 1,
    apply: (m) => {
      m.buildings["farm"] = (m.buildings["farm"] ?? 1) * 2;
    },
  },
  {
    id: "fertilizer",
    name: "Fertilizer",
    cost: 55_000,
    description: "Farms are twice as efficient.",
    condition: (owned) => (owned["farm"] ?? 0) >= 5,
    apply: (m) => {
      m.buildings["farm"] = (m.buildings["farm"] ?? 1) * 2;
    },
  },
  {
    id: "sugar_gas",
    name: "Sugar Gas",
    cost: 120_000,
    description: "Mines are twice as efficient.",
    condition: (owned) => (owned["mine"] ?? 0) >= 1,
    apply: (m) => {
      m.buildings["mine"] = (m.buildings["mine"] ?? 1) * 2;
    },
  },
  {
    id: "megadrill",
    name: "Megadrill",
    cost: 600_000,
    description: "Mines are twice as efficient.",
    condition: (owned) => (owned["mine"] ?? 0) >= 5,
    apply: (m) => {
      m.buildings["mine"] = (m.buildings["mine"] ?? 1) * 2;
    },
  },
  {
    id: "sturdier_conveyor_belts",
    name: "Sturdier Conveyor Belts",
    cost: 1_300_000,
    description: "Factories are twice as efficient.",
    condition: (owned) => (owned["factory"] ?? 0) >= 1,
    apply: (m) => {
      m.buildings["factory"] = (m.buildings["factory"] ?? 1) * 2;
    },
  },
  {
    id: "child_labor",
    name: "Child Labor",
    cost: 6_500_000,
    description: "Factories are twice as efficient.",
    condition: (owned) => (owned["factory"] ?? 0) >= 5,
    apply: (m) => {
      m.buildings["factory"] = (m.buildings["factory"] ?? 1) * 2;
    },
  },
];
