import { BUILDINGS } from "../game/config";
import {
  getBuildingCost,
  getCps,
  getClickPower,
  getAvailableUpgrades,
} from "../game/engine";
import type { GameState } from "../game/state";

export function formatNumber(n: number): string {
  if (n < 1_000) return Math.floor(n).toLocaleString();
  if (n < 1_000_000) return (n / 1_000).toFixed(1) + " thousand";
  if (n < 1_000_000_000) return (n / 1_000_000).toFixed(1) + " million";
  if (n < 1_000_000_000_000) return (n / 1_000_000_000).toFixed(1) + " billion";
  return (n / 1_000_000_000_000).toFixed(1) + " trillion";
}

export function formatCps(n: number): string {
  if (n < 1_000) return n.toFixed(1);
  return formatNumber(n);
}

let lastBuildingCounts: Record<string, number> | null = null;
let lastUpgradeIds: string[] = [];

function fillGradient(pct: number): string {
  return `linear-gradient(to right, rgba(192,132,252,0.2) ${pct}%, var(--panel-bg) ${pct}%)`;
}

export function renderStats(state: GameState): void {
  const cps = getCps(state);
  document.getElementById("cookies-display")!.textContent = formatNumber(state.cookies);
  document.getElementById("total-cookies-display")!.textContent = formatNumber(state.totalCookies);
  document.getElementById("cps-display")!.textContent = formatCps(cps);
  document.getElementById("cpc-display")!.textContent = formatNumber(getClickPower(state));
}

export function renderBuildings(
  state: GameState,
  onBuy: (id: string) => void
): void {
  const counts = state.buildings;
  const container = document.getElementById("buildings-list")!;

  // Rebuild DOM rows only when ownership counts change
  const countsChanged = lastBuildingCounts === null || BUILDINGS.some(
    (def) => (counts[def.id] ?? 0) !== (lastBuildingCounts![def.id] ?? 0)
  );
  if (countsChanged) {
    lastBuildingCounts = { ...counts };
    container.innerHTML = "";
    for (const def of BUILDINGS) {
      const owned = counts[def.id] ?? 0;
      const cost = getBuildingCost(def.id, owned);
      const el = document.createElement("div");
      el.className = "building-row";
      el.dataset.buildingId = def.id;
      el.innerHTML = `
        <span class="building-emoji">${def.emoji}</span>
        <span class="building-info">
          <span class="building-name">${def.name}</span>
          <span class="building-desc">${def.description}</span>
        </span>
        <span class="building-owned">${owned}</span>
        <button class="buy-btn">${formatNumber(cost)}</button>
      `;
      el.addEventListener("click", () => onBuy(def.id));
      container.appendChild(el);
    }
  }

  // Update visibility, affordability, and fill bar every frame
  for (const def of BUILDINGS) {
    const owned = counts[def.id] ?? 0;
    const cost = getBuildingCost(def.id, owned);
    const visible = owned > 0 || state.totalCookies >= def.baseCost * 0.1;
    const canAfford = state.cookies >= cost;
    const pct = Math.min(state.cookies / cost, 1) * 100;
    const row = container.querySelector<HTMLElement>(`[data-building-id="${def.id}"]`);
    if (!row) continue;
    row.style.display = visible ? "" : "none";
    row.style.background = fillGradient(pct);
    row.classList.toggle("affordable", canAfford);
    (row.querySelector(".buy-btn") as HTMLButtonElement).disabled = !canAfford;
  }
}

export function renderUpgrades(
  state: GameState,
  onBuy: (id: string) => void
): void {
  const available = getAvailableUpgrades(state);
  const container = document.getElementById("upgrades-list")!;

  // Rebuild only when the set of available upgrades changes
  const ids = available.map((u) => u.id).join(",");
  if (ids !== lastUpgradeIds.join(",")) {
    lastUpgradeIds = available.map((u) => u.id);
    container.innerHTML = "";
    for (const upgrade of available) {
      const el = document.createElement("div");
      el.className = "upgrade-item";
      el.dataset.upgradeId = upgrade.id;
      el.innerHTML = `
        <span class="upgrade-name">${upgrade.name}</span>
        <span class="upgrade-desc">${upgrade.description}</span>
        <button class="buy-btn">${formatNumber(upgrade.cost)}</button>
      `;
      el.addEventListener("click", () => onBuy(upgrade.id));
      container.appendChild(el);
    }
  }

  // Update affordability and fill bar every frame
  for (const upgrade of available) {
    const canAfford = state.cookies >= upgrade.cost;
    const pct = Math.min(state.cookies / upgrade.cost, 1) * 100;
    const el = container.querySelector<HTMLElement>(`[data-upgrade-id="${upgrade.id}"]`);
    if (!el) continue;
    el.style.background = fillGradient(pct);
    el.classList.toggle("affordable", canAfford);
    (el.querySelector(".buy-btn") as HTMLButtonElement).disabled = !canAfford;
  }
}

function renderTabIndicators(state: GameState): void {
  const counts = state.buildings;

  const hasAffordableBuilding = BUILDINGS.some((def) => {
    const owned = counts[def.id] ?? 0;
    const visible = owned > 0 || state.totalCookies >= def.baseCost * 0.1;
    return visible && state.cookies >= getBuildingCost(def.id, owned);
  });

  const hasAffordableUpgrade = getAvailableUpgrades(state).some(
    (u) => state.cookies >= u.cost
  );

  document.getElementById("tab-buildings")!.classList.toggle("has-available", hasAffordableBuilding);
  document.getElementById("tab-upgrades")!.classList.toggle("has-available", hasAffordableUpgrade);
}

export function renderAll(
  state: GameState,
  onBuyBuilding: (id: string) => void,
  onBuyUpgrade: (id: string) => void
): void {
  renderStats(state);
  renderBuildings(state, onBuyBuilding);
  renderUpgrades(state, onBuyUpgrade);
  renderTabIndicators(state);
}
