import { BUILDINGS, UPGRADES } from "./config";
import type { Multipliers } from "./config";
import type { GameState } from "./state";

function computeMultipliers(state: GameState): Multipliers {
  const m: Multipliers = { click: 1, buildings: {}, global: 1 };
  for (const upgrade of UPGRADES) {
    if (state.upgrades.has(upgrade.id)) {
      upgrade.apply(m);
    }
  }
  return m;
}

export function getCps(state: GameState): number {
  const m = computeMultipliers(state);
  let total = 0;
  for (const def of BUILDINGS) {
    const count = state.buildings[def.id] ?? 0;
    const buildingMult = m.buildings[def.id] ?? 1;
    total += def.baseCps * count * buildingMult * m.global;
  }
  return total;
}

export function getClickPower(state: GameState): number {
  const m = computeMultipliers(state);
  return state.cookiesPerClick * m.click;
}

export function getBuildingCost(buildingId: string, owned: number): number {
  const def = BUILDINGS.find((b) => b.id === buildingId);
  if (!def) return Infinity;
  return Math.ceil(def.baseCost * Math.pow(1.15, owned));
}

export function tick(state: GameState, now: number): GameState {
  const elapsed = (now - state.lastTick) / 1000;
  const cps = getCps(state);
  const gained = cps * elapsed;
  return {
    ...state,
    cookies: state.cookies + gained,
    totalCookies: state.totalCookies + gained,
    lastTick: now,
  };
}

export function click(state: GameState): GameState {
  const power = getClickPower(state);
  return {
    ...state,
    cookies: state.cookies + power,
    totalCookies: state.totalCookies + power,
  };
}

export function buyBuilding(state: GameState, buildingId: string): GameState {
  const owned = state.buildings[buildingId] ?? 0;
  const cost = getBuildingCost(buildingId, owned);
  if (state.cookies < cost) return state;
  return {
    ...state,
    cookies: state.cookies - cost,
    buildings: { ...state.buildings, [buildingId]: owned + 1 },
  };
}

export function buyUpgrade(state: GameState, upgradeId: string): GameState {
  const def = UPGRADES.find((u) => u.id === upgradeId);
  if (!def || state.upgrades.has(upgradeId) || state.cookies < def.cost) {
    return state;
  }
  const newUpgrades = new Set(state.upgrades);
  newUpgrades.add(upgradeId);
  return {
    ...state,
    cookies: state.cookies - def.cost,
    upgrades: newUpgrades,
  };
}

export function getAvailableUpgrades(state: GameState) {
  return UPGRADES.filter(
    (u) => !state.upgrades.has(u.id) && u.condition(state.buildings)
  );
}
