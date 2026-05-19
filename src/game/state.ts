export interface GameState {
  cookies: number;
  totalCookies: number;
  cookiesPerClick: number;
  buildings: Record<string, number>;
  upgrades: Set<string>;
  lastTick: number;
}

export function createInitialState(): GameState {
  return {
    cookies: 0,
    totalCookies: 0,
    cookiesPerClick: 1,
    buildings: {},
    upgrades: new Set(),
    lastTick: performance.now(),
  };
}

export interface SaveData {
  cookies: number;
  totalCookies: number;
  cookiesPerClick: number;
  buildings: Record<string, number>;
  upgrades: string[];
  lastTick: number;
}

export function serializeState(state: GameState): SaveData {
  return {
    ...state,
    upgrades: [...state.upgrades],
  };
}

export function deserializeState(data: SaveData): GameState {
  return {
    ...data,
    upgrades: new Set(data.upgrades),
    lastTick: performance.now(),
  };
}
