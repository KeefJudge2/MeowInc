import "./style.css";
import {
  createInitialState,
  serializeState,
  deserializeState,
} from "./game/state";
import type { SaveData } from "./game/state";
import { tick, click, buyBuilding, buyUpgrade } from "./game/engine";
import { renderAll } from "./ui/render";

const SAVE_KEY = "incremental_save";

function load() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return createInitialState();
    return deserializeState(JSON.parse(raw) as SaveData);
  } catch {
    return createInitialState();
  }
}

function save() {
  localStorage.setItem(SAVE_KEY, JSON.stringify(serializeState(state)));
}

function hardReset() {
  localStorage.removeItem(SAVE_KEY);
  state = createInitialState();
}

let state = load();

const cookieBtn = document.getElementById("big-cookie") as HTMLButtonElement;
cookieBtn.addEventListener("click", () => {
  state = click(state);
});

document.querySelectorAll<HTMLButtonElement>(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll<HTMLElement>(".tab-panel").forEach((p) => (p.style.display = "none"));
    btn.classList.add("active");
    document.getElementById(`${btn.id.replace("tab-", "")}-panel`)!.style.display = "";
  });
});

document.getElementById("save-btn")!.addEventListener("click", () => {
  save();
  showToast("Game saved!");
});

document.getElementById("reset-btn")!.addEventListener("click", () => {
  if (confirm("Hard reset? All progress will be lost.")) {
    hardReset();
    showToast("Reset complete.");
  }
});

function showToast(msg: string) {
  const el = document.getElementById("toast")!;
  el.textContent = msg;
  el.classList.add("visible");
  setTimeout(() => el.classList.remove("visible"), 2000);
}

let lastSave = performance.now();
const SAVE_INTERVAL = 30_000;

function loop(now: number) {
  state = tick(state, now);

  renderAll(
    state,
    (id) => { state = buyBuilding(state, id); },
    (id) => { state = buyUpgrade(state, id); }
  );

  if (now - lastSave > SAVE_INTERVAL) {
    save();
    lastSave = now;
  }

  requestAnimationFrame(loop);
}

requestAnimationFrame(loop);
