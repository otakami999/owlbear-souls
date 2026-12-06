import OBR from "https://cdn.jsdelivr.net/npm/@owlbear-rodeo/sdk@3.1.0/+esm";
import {
  CATEGORIES,
  DEFAULT_STYLE,
  FONT_OPTIONS,
  PRESET_TREE,
  buildConfigFromPreset
} from "./presets.js";
import { renderBanner } from "./renderer.js";

const CHANNEL_SHOW = "com.soulsborne.banner/show";
const CHANNEL_CLEAR = "com.soulsborne.banner/clear";
const STORAGE_KEY = "soulsborne_banner_custom_presets_v1";

// DOM Elements
const playerLock = document.getElementById("player-lock");
const gmPanel = document.getElementById("gm-panel");
const envBadge = document.getElementById("env-badge");
const previewStage = document.getElementById("preview-stage");
const btnReplayPreview = document.getElementById("btn-replay-preview");

const categoryTabs = document.getElementById("category-tabs");
const selectGame = document.getElementById("select-game");
const selectPreset = document.getElementById("select-preset");

const inputCaption = document.getElementById("input-caption");
const inputSubcaption = document.getElementById("input-subcaption");
const inputKanji = document.getElementById("input-kanji");
const kanjiField = document.getElementById("kanji-field");

const selectFont = document.getElementById("select-font");
const checkUppercase = document.getElementById("check-uppercase");
const inputFontSize = document.getElementById("input-fontsize");
const inputSpacing = document.getElementById("input-spacing");
const inputBarOpacity = document.getElementById("input-bar-opacity");

const inputColor = document.getElementById("input-color");
const inputGlowColor = document.getElementById("input-glow-color");
const inputGlowSize = document.getElementById("input-glow-size");
const inputGlowOpacity = document.getElementById("input-glow-opacity");

const inputFadeIn = document.getElementById("input-fade-in");
const inputHold = document.getElementById("input-hold");
const inputFadeOut = document.getElementById("input-fade-out");

const btnSaveCustom = document.getElementById("btn-save-custom");
const customPresetsList = document.getElementById("custom-presets-list");

const btnBroadcastAll = document.getElementById("btn-broadcast-all");
const btnPreviewSelf = document.getElementById("btn-preview-self");
const btnClearAll = document.getElementById("btn-clear-all");
const standaloneOverlay = document.getElementById("standalone-overlay");

let state = {
  categoryId: "noun_verbed",
  gameId: "bloodborne",
  presetId: "bb_prey_en",
  config: buildConfigFromPreset("noun_verbed", "bloodborne", "bb_prey_en")
};

let obrReady = false;
let standaloneTimer = null;

// --- Initialization ---

function initFontSelect() {
  selectFont.innerHTML = "";
  FONT_OPTIONS.forEach((f) => {
    const opt = document.createElement("option");
    opt.value = f.id;
    opt.textContent = f.label;
    selectFont.appendChild(opt);
  });
}

function renderCategoryTabs() {
  categoryTabs.innerHTML = "";
  CATEGORIES.forEach((cat) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `tab-btn${cat.id === state.categoryId ? " active" : ""}`;
    btn.textContent = cat.label;
    btn.addEventListener("click", () => {
      state.categoryId = cat.id;
      const games = PRESET_TREE[cat.id] || [];
      state.gameId = games[0]?.gameId || "";
      state.presetId = games[0]?.presets[0]?.id || "";
      applySelectedPreset();
      renderCategoryTabs();
      populateGames();
      populatePresets();
    });
    categoryTabs.appendChild(btn);
  });
}

function populateGames() {
  const games = PRESET_TREE[state.categoryId] || [];
  selectGame.innerHTML = "";
  games.forEach((g) => {
    const opt = document.createElement("option");
    opt.value = g.gameId;
    opt.textContent = g.gameName;
    selectGame.appendChild(opt);
  });
  if (games.some((g) => g.gameId === state.gameId)) {
    selectGame.value = state.gameId;
  } else if (games[0]) {
    state.gameId = games[0].gameId;
    selectGame.value = state.gameId;
  }
}

function populatePresets() {
  const games = PRESET_TREE[state.categoryId] || [];
  const game = games.find((g) => g.gameId === state.gameId) || games[0];
  const presets = game?.presets || [];
  selectPreset.innerHTML = "";
  presets.forEach((p) => {
    const opt = document.createElement("option");
    opt.value = p.id;
    opt.textContent = p.name;
    selectPreset.appendChild(opt);
  });
  if (presets.some((p) => p.id === state.presetId)) {
    selectPreset.value = state.presetId;
  } else if (presets[0]) {
    state.presetId = presets[0].id;
    selectPreset.value = state.presetId;
  }
}

function applySelectedPreset() {
  // Preserve user's custom animation timings when switching presets
  const prevFadeIn = state.config.fadeIn;
  const prevHold = state.config.hold;
  const prevFadeOut = state.config.fadeOut;

  state.config = buildConfigFromPreset(state.categoryId, state.gameId, state.presetId);
  state.config.fadeIn = prevFadeIn;
  state.config.hold = prevHold;
  state.config.fadeOut = prevFadeOut;
  syncInputsFromConfig();
  updateMiniPreview(false);
}

function syncInputsFromConfig() {
  const c = state.config;
  inputCaption.value = c.caption ?? "";
  inputSubcaption.value = c.subCaption ?? "";
  inputKanji.value = c.kanjiText ?? "";
  kanjiField.style.opacity = c.layout === "sekiro" ? "1" : "0.65";

  selectFont.value = c.fontId || "bloodborne";
  checkUppercase.checked = Boolean(c.uppercase);
  inputFontSize.value = c.fontSize ?? 64;
  inputSpacing.value = c.letterSpacing ?? 0.14;
  inputBarOpacity.value = c.barOpacity ?? 0.72;

  inputColor.value = normalizeHex(c.color, "#7edac4");
  inputGlowColor.value = normalizeHex(c.glowColor, "#2eb89a");
  inputGlowSize.value = c.glowSize ?? 22;
  inputGlowOpacity.value = c.glowOpacity ?? 0.85;

  inputFadeIn.value = c.fadeIn ?? 0.8;
  inputHold.value = c.hold ?? 2.8;
  inputFadeOut.value = c.fadeOut ?? 1.2;
}

function normalizeHex(val, fallback) {
  if (typeof val === "string" && /^#[0-9a-fA-F]{6}$/.test(val.trim())) {
    return val.trim();
  }
  return fallback;
}

function readConfigFromInputs() {
  state.config = {
    ...DEFAULT_STYLE,
    ...state.config,
    caption: inputCaption.value,
    subCaption: inputSubcaption.value,
    kanjiText: inputKanji.value,
    fontId: selectFont.value,
    uppercase: checkUppercase.checked,
    fontSize: clampNum(inputFontSize.value, 16, 160, 64),
    letterSpacing: clampNum(inputSpacing.value, -0.05, 0.6, 0.14),
    barOpacity: clampNum(inputBarOpacity.value, 0, 1, 0.72),
    color: inputColor.value,
    glowColor: inputGlowColor.value,
    glowSize: clampNum(inputGlowSize.value, 0, 80, 22),
    glowOpacity: clampNum(inputGlowOpacity.value, 0, 1, 0.85),
    fadeIn: clampNum(inputFadeIn.value, 0.05, 10, 0.8),
    hold: clampNum(inputHold.value, 0.1, 30, 2.8),
    fadeOut: clampNum(inputFadeOut.value, 0.05, 10, 1.2)
  };
  return state.config;
}

function clampNum(raw, min, max, fallback) {
  const n = Number(raw);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

function updateMiniPreview(animate = false) {
  renderBanner(previewStage, state.config, { scale: 0.3, animate });
}

// --- Custom Saved Presets (localStorage) ---

function loadCustomPresets() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveCustomPresets(list) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    // Ignore storage quota errors
  }
}

function renderCustomPresets() {
  const list = loadCustomPresets();
  customPresetsList.innerHTML = "";
  if (!list.length) {
    const empty = document.createElement("span");
    empty.className = "custom-empty";
    empty.textContent = "暂无自定义预设，调好样式后可点右上角保存";
    customPresetsList.appendChild(empty);
    return;
  }

  list.forEach((item, idx) => {
    const chip = document.createElement("div");
    chip.className = "custom-chip";

    const label = document.createElement("span");
    label.textContent = item.label || item.config.caption || `预设 ${idx + 1}`;
    label.addEventListener("click", () => {
      state.config = { ...DEFAULT_STYLE, ...item.config };
      syncInputsFromConfig();
      updateMiniPreview(false);
    });

    const del = document.createElement("span");
    del.className = "del";
    del.textContent = "×";
    del.title = "删除该预设";
    del.addEventListener("click", (e) => {
      e.stopPropagation();
      const updated = loadCustomPresets().filter((_, i) => i !== idx);
      saveCustomPresets(updated);
      renderCustomPresets();
    });

    chip.appendChild(label);
    chip.appendChild(del);
    customPresetsList.appendChild(chip);
  });
}

// --- Broadcast & Preview ---

function playStandalonePreview(cfg) {
  if (standaloneTimer) {
    clearTimeout(standaloneTimer);
    standaloneTimer = null;
  }
  standaloneOverlay.classList.remove("hidden");
  const scale = Math.min(1.1, Math.max(0.42, window.innerWidth / 1280));
  const { totalMs } = renderBanner(standaloneOverlay, cfg, { scale, animate: true });
  standaloneTimer = setTimeout(() => {
    standaloneOverlay.innerHTML = "";
    standaloneOverlay.classList.add("hidden");
  }, totalMs + 100);
}

async function triggerBanner(destination) {
  const cfg = readConfigFromInputs();
  if (obrReady) {
    await OBR.broadcast.sendMessage(CHANNEL_SHOW, cfg, { destination });
  } else {
    playStandalonePreview(cfg);
  }
}

async function clearBanner() {
  if (obrReady) {
    await OBR.broadcast.sendMessage(CHANNEL_CLEAR, { clear: true }, { destination: "ALL" });
  } else {
    if (standaloneTimer) clearTimeout(standaloneTimer);
    standaloneOverlay.innerHTML = "";
    standaloneOverlay.classList.add("hidden");
  }
}

// --- Event Listeners ---

selectGame.addEventListener("change", () => {
  state.gameId = selectGame.value;
  const games = PRESET_TREE[state.categoryId] || [];
  const game = games.find((g) => g.gameId === state.gameId);
  state.presetId = game?.presets[0]?.id || "";
  populatePresets();
  applySelectedPreset();
});

selectPreset.addEventListener("change", () => {
  state.presetId = selectPreset.value;
  applySelectedPreset();
});

[
  inputCaption,
  inputSubcaption,
  inputKanji,
  selectFont,
  checkUppercase,
  inputFontSize,
  inputSpacing,
  inputBarOpacity,
  inputColor,
  inputGlowColor,
  inputGlowSize,
  inputGlowOpacity,
  inputFadeIn,
  inputHold,
  inputFadeOut
].forEach((el) => {
  el.addEventListener("input", () => {
    readConfigFromInputs();
    updateMiniPreview(false);
  });
});

btnReplayPreview.addEventListener("click", () => {
  readConfigFromInputs();
  updateMiniPreview(true);
});

btnSaveCustom.addEventListener("click", () => {
  const cfg = readConfigFromInputs();
  const label = (cfg.caption || cfg.kanjiText || "未命名预设").replace(/\s+/g, " ").slice(0, 18);
  const list = loadCustomPresets();
  list.unshift({ label, config: { ...cfg } });
  saveCustomPresets(list.slice(0, 20));
  renderCustomPresets();
});

btnBroadcastAll.addEventListener("click", () => triggerBanner("ALL"));
btnPreviewSelf.addEventListener("click", () => triggerBanner("LOCAL"));
btnClearAll.addEventListener("click", () => clearBanner());

// --- Role Gate & OBR Connection ---

function updateRoleUI(role) {
  if (role === "GM") {
    playerLock.classList.add("hidden");
    gmPanel.classList.remove("hidden");
    envBadge.textContent = "GM 已连接";
    envBadge.className = "badge ok";
  } else {
    gmPanel.classList.add("hidden");
    playerLock.classList.remove("hidden");
  }
}

initFontSelect();
renderCategoryTabs();
populateGames();
populatePresets();
syncInputsFromConfig();
updateMiniPreview(false);
renderCustomPresets();

if (OBR.isAvailable) {
  OBR.onReady(async () => {
    obrReady = true;
    const role = await OBR.player.getRole();
    updateRoleUI(role);
    OBR.player.onChange((player) => {
      updateRoleUI(player.role);
    });
  });
} else {
  envBadge.textContent = "本地测试模式";
  envBadge.className = "badge local";
  btnBroadcastAll.textContent = "全屏测试效果";
}
