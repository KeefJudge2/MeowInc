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

let lastBuildingCount: Record<string, number> = {};
let lastUpgradeIds: string[] = [];

export function renderStats(state: GameState): void {
  const cps = getCps(state);
  document.getElementById("cookies-display")!.textContent = formatNumber(
    state.cookies
  );
  document.getElementById("total-cookies-display")!.textContent = formatNumber(
    state.totalCookies
  );
  document.getElementById("cps-display")!.textContent = formatCps(cps);
  document.getElementById("cpc-display")!.textContent = formatNumber(
    getClickPower(state)
  );
}

export function renderBuildings(
  state: GameState,
  onBuy: (id: string) => void
): void {
  const counts = state.buildings;
  const countHash = JSON.stringify(counts) + state.cookies.toFixed(0);
  if (countHash === JSON.stringify(lastBuildingCount) + "skip") return;
  lastBuildingCount = { ...counts };

  const container = document.getElementById("buildings-list")!;
  container.innerHTML = "";

  for (const def of BUILDINGS) {
    const owned = counts[def.id] ?? 0;
    const cost = getBuildingCost(def.id, owned);
    const canAfford = state.cookies >= cost;

    const el = document.createElement("div");
    el.className = "building-row" + (canAfford ? " affordable" : "");

    el.innerHTML = `
      <span class="building-emoji">${def.emoji}</span>
      <span class="building-info">
        <span class="building-name">${def.name}</span>
        <span class="building-desc">${def.description}</span>
      </span>
      <span class="building-owned">${owned}</span>
      <button class="buy-btn" ${canAfford ? "" : "disabled"}>
        ${formatNumber(cost)}
      </button>
    `;

    el.querySelector("button")!.addEventListener("click", () => onBuy(def.id));
    container.appendChild(el);
  }
}

export function renderUpgrades(
  state: GameState,
  onBuy: (id: string) => void
): void {
  const available = getAvailableUpgrades(state);
  const ids = available.map((u) => u.id).join(",");
  if (ids === lastUpgradeIds.join(",") && !available.some(u => state.cookies < u.cost)) {
    // re-render anyway to update affordability styling
  }
  lastUpgradeIds = available.map((u) => u.id);

  const container = document.getElementById("upgrades-list")!;
  const section = document.getElementById("upgrades-section")!;

  if (available.length === 0) {
    section.style.display = "none";
    return;
  }
  section.style.display = "";
  container.innerHTML = "";

  for (const upgrade of available) {
    const canAfford = state.cookies >= upgrade.cost;
    const el = document.createElement("div");
    el.className = "upgrade-item" + (canAfford ? " affordable" : "");
    el.innerHTML = `
      <span class="upgrade-name">${upgrade.name}</span>
      <span class="upgrade-desc">${upgrade.description}</span>
      <button class="buy-btn" ${canAfford ? "" : "disabled"}>
        ${formatNumber(upgrade.cost)}
      </button>
    `;
    el.querySelector("button")!.addEventListener("click", () =>
      onBuy(upgrade.id)
    );
    container.appendChild(el);
  }
}

export function renderAll(
  state: GameState,
  onBuyBuilding: (id: string) => void,
  onBuyUpgrade: (id: string) => void
): void {
  renderStats(state);
  renderBuildings(state, onBuyBuilding);
  renderUpgrades(state, onBuyUpgrade);
}
