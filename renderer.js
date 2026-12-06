import { DEFAULT_STYLE, getFontFamily } from "./presets.js";

/**
 * UTF-8 safe Base64URL encode/decode for passing banner payload via modal URL.
 */
export function encodePayload(obj) {
  const json = JSON.stringify(obj);
  const bytes = new TextEncoder().encode(json);
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export function decodePayload(str) {
  if (!str) return null;
  let b64 = str.replace(/-/g, "+").replace(/_/g, "/");
  while (b64.length % 4) b64 += "=";
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return JSON.parse(new TextDecoder().decode(bytes));
}

function hexToRgba(hex, alpha) {
  const clean = (hex || "#000000").replace("#", "").trim();
  const full = clean.length === 3
    ? clean.split("").map((c) => c + c).join("")
    : clean.padEnd(6, "0").slice(0, 6);
  const r = parseInt(full.slice(0, 2), 16) || 0;
  const g = parseInt(full.slice(2, 4), 16) || 0;
  const b = parseInt(full.slice(4, 6), 16) || 0;
  return `rgba(${r}, ${g}, ${b}, ${Math.max(0, Math.min(1, alpha))})`;
}

// Traditional / Japanese Kanji not present in Simplified-only Ma Shan Zheng
const TRAD_OR_JP_PATTERN = /[殺斬仏竜復涙憑払見靈龍淚滅斬劍獵魘夢藝國學體戰撃關開門長風雲飛馬鳥魚黒]/;
// Common Simplified-only characters not present in Japanese-only Yuji Boku
const SIMPLIFIED_ONLY_PATTERN = /[杀斩龙泪凭见猎魇梦复灭剑艺国学体战击关开门长风云飞马鸟鱼黑苇发现痊愈]/;

/**
 * Selects a unified brush font so every character in a Sekiro Kanji/Hanzi phrase
 * renders in the exact same typeface without mixed-font fallback.
 */
function pickBrushFontFamily(text) {
  const str = text || "";
  if (SIMPLIFIED_ONLY_PATTERN.test(str) && !TRAD_OR_JP_PATTERN.test(str)) {
    return "'Ma Shan Zheng', 'Kaiti SC', 'STKaiti', 'KaiTi', serif";
  }
  return "'Yuji Boku', 'Kaiti SC', 'STKaiti', 'KaiTi', serif";
}

/**
 * Renders the Soulsborne / Non-FromSoft banner DOM inside `container`.
 * `scale` adjusts sizes for mini preview (e.g. 0.3) vs fullscreen overlay (1.0).
 */
export function renderBanner(container, rawConfig, options = {}) {
  const cfg = { ...DEFAULT_STYLE, ...rawConfig };
  const scale = options.scale ?? 1.0;
  const animate = Boolean(options.animate);

  container.innerHTML = "";

  const stage = document.createElement("div");
  stage.className = `sb-stage sb-layout-${cfg.layout}`;
  stage.style.position = "relative";
  stage.style.width = "100%";
  stage.style.height = "100%";
  stage.style.display = "flex";
  stage.style.alignItems = "center";
  stage.style.justifyContent = "center";
  stage.style.pointerEvents = "none";
  stage.style.userSelect = "none";
  stage.style.overflow = "hidden";

  // 1. Horizontal feathered dark translucent bar (keeps Owlbear map visible!)
  if (cfg.barOpacity > 0.01) {
    const bar = document.createElement("div");
    bar.className = "sb-bar";
    const barH = Math.round(cfg.barHeight * scale);
    bar.style.position = "absolute";
    bar.style.left = "0";
    bar.style.right = "0";
    bar.style.height = `${barH}px`;
    bar.style.pointerEvents = "none";

    if (cfg.layout === "area_sekiro") {
      bar.style.width = "68%";
      bar.style.margin = "0 auto";
      bar.style.background = `radial-gradient(ellipse at center, rgba(6,6,8,${cfg.barOpacity}) 0%, rgba(6,6,8,${cfg.barOpacity * 0.72}) 52%, rgba(6,6,8,0) 80%)`;
    } else {
      bar.style.background = `linear-gradient(180deg,
        rgba(0,0,0,0) 0%,
        rgba(0,0,0,${cfg.barOpacity * 0.72}) 22%,
        rgba(0,0,0,${cfg.barOpacity}) 50%,
        rgba(0,0,0,${cfg.barOpacity * 0.72}) 78%,
        rgba(0,0,0,0) 100%)`;
    }
    stage.appendChild(bar);
  }

  // 2. Content wrapper
  const content = document.createElement("div");
  content.className = "sb-content";
  content.style.position = "relative";
  content.style.display = "flex";
  content.style.flexDirection = "column";
  content.style.alignItems = "center";
  content.style.justifyContent = "center";
  content.style.textAlign = "center";
  content.style.padding = `0 ${Math.round(48 * scale)}px`;
  content.style.maxWidth = "92%";

  const displayCaption = cfg.uppercase ? (cfg.caption || "").toUpperCase() : (cfg.caption || "");
  const fontFamily = cfg.fontId === "sekiro_brush"
    ? pickBrushFontFamily(displayCaption)
    : getFontFamily(cfg.fontId);
  const glowRgba = hexToRgba(cfg.glowColor, cfg.glowOpacity);
  const glowSoft = hexToRgba(cfg.glowColor, cfg.glowOpacity * 0.55);
  const glowPx = Math.max(0, cfg.glowSize * scale);
  const textShadow = glowPx > 0
    ? `0 0 ${glowPx * 0.35}px ${glowRgba}, 0 0 ${glowPx}px ${glowRgba}, 0 0 ${glowPx * 1.9}px ${glowSoft}, 0 ${Math.max(1, 2 * scale)}px ${Math.max(3, 8 * scale)}px rgba(0,0,0,0.85)`
    : `0 ${Math.max(1, 2 * scale)}px ${Math.max(3, 8 * scale)}px rgba(0,0,0,0.85)`;

  // Special layout: Lethal Company HUD scanner box
  if (cfg.layout === "lethal") {
    content.style.border = `${Math.max(1.5, 2.5 * scale)}px solid ${cfg.color}`;
    content.style.padding = `${Math.round(16 * scale)}px ${Math.round(32 * scale)}px`;
    content.style.background = hexToRgba(cfg.color, 0.12);
    content.style.boxShadow = `0 0 ${glowPx}px ${glowRgba}, inset 0 0 ${glowPx * 0.7}px ${glowSoft}`;
    content.style.borderRadius = `${Math.max(2, 4 * scale)}px`;
  }

  // Sekiro decorative large Kanji / Hanzi (auto-selects unified brush font for SC vs TC/JP)
  if (cfg.layout === "sekiro" && cfg.kanjiText && cfg.kanjiText.trim()) {
    const kanji = document.createElement("div");
    kanji.className = "sb-kanji";
    kanji.textContent = cfg.kanjiText;
    kanji.style.fontFamily = pickBrushFontFamily(cfg.kanjiText);
    kanji.style.fontSize = `${Math.round(Math.max(60, cfg.fontSize * 3.0) * scale)}px`;
    kanji.style.lineHeight = "1.05";
    kanji.style.letterSpacing = "0.08em";
    kanji.style.color = cfg.glowColor;
    kanji.style.textShadow = `0 0 ${glowPx * 0.8}px ${glowRgba}, 0 0 ${glowPx * 2.0}px ${glowSoft}, 0 ${Math.max(2, 4 * scale)}px ${Math.max(6, 14 * scale)}px rgba(0,0,0,0.9)`;
    kanji.style.marginBottom = `${Math.round(6 * scale)}px`;
    content.appendChild(kanji);
  }

  // Main caption container (holds both ghosted echo & sharp foreground)
  const titleWrap = document.createElement("div");
  titleWrap.className = "sb-title-wrap";
  titleWrap.style.position = "relative";
  titleWrap.style.display = "inline-flex";
  titleWrap.style.alignItems = "center";
  titleWrap.style.justifyContent = "center";

  const fontSizePx = Math.max(12, Math.round(cfg.fontSize * scale));

  // Ghosted stretched echo layer (signature FromSoft look)
  let echoEl = null;
  if (cfg.echoOpacity > 0.01 && ["banner", "area"].includes(cfg.layout)) {
    echoEl = document.createElement("div");
    echoEl.className = "sb-echo";
    echoEl.textContent = displayCaption;
    echoEl.setAttribute("aria-hidden", "true");
    echoEl.style.position = "absolute";
    echoEl.style.inset = "0";
    echoEl.style.display = "flex";
    echoEl.style.alignItems = "center";
    echoEl.style.justifyContent = "center";
    echoEl.style.whiteSpace = "pre-wrap";
    echoEl.style.fontFamily = fontFamily;
    echoEl.style.fontSize = `${fontSizePx}px`;
    echoEl.style.fontWeight = String(cfg.fontWeight);
    echoEl.style.letterSpacing = `${cfg.letterSpacing}em`;
    echoEl.style.lineHeight = "1.15";
    echoEl.style.color = cfg.color;
    echoEl.style.opacity = String(cfg.echoOpacity);
    echoEl.style.transform = `scaleX(${cfg.echoSpread || 1.06}) scaleY(${cfg.verticalScale || 1})`;
    echoEl.style.filter = `blur(${Math.max(1, 3.5 * scale)}px)`;
    echoEl.style.pointerEvents = "none";
    titleWrap.appendChild(echoEl);
  }

  // Foreground main caption
  const title = document.createElement("div");
  title.className = "sb-title";
  title.textContent = displayCaption;
  title.style.position = "relative";
  title.style.whiteSpace = "pre-wrap";
  title.style.fontFamily = fontFamily;
  title.style.fontSize = `${fontSizePx}px`;
  title.style.fontWeight = String(cfg.fontWeight);
  title.style.letterSpacing = `${cfg.letterSpacing}em`;
  title.style.lineHeight = "1.15";
  title.style.color = cfg.color;
  title.style.transform = cfg.layout === "melee"
    ? "skewX(-10deg)"
    : `scaleY(${cfg.verticalScale || 1})`;

  if (cfg.gradient) {
    title.style.backgroundImage = cfg.gradient;
    title.style.webkitBackgroundClip = "text";
    title.style.backgroundClip = "text";
    title.style.color = "transparent";
    title.style.filter = `drop-shadow(0 0 ${glowPx * 0.7}px ${glowRgba}) drop-shadow(0 ${Math.max(2, 4 * scale)}px ${Math.max(4, 10 * scale)}px rgba(0,0,0,0.9))`;
  } else {
    title.style.textShadow = textShadow;
  }

  if (cfg.outlineWidth > 0) {
    const ow = Math.max(1, cfg.outlineWidth * scale);
    title.style.webkitTextStroke = `${ow}px ${cfg.outlineColor || "#000000"}`;
    title.style.paintOrder = "stroke fill";
  }

  titleWrap.appendChild(title);
  content.appendChild(titleWrap);

  // Decorative tapered horizontal underline for Area Name styles
  if (cfg.decorationLine) {
    const line = document.createElement("div");
    line.className = "sb-rule";
    line.style.width = `${Math.round(Math.max(240, displayCaption.length * cfg.fontSize * 0.8) * scale)}px`;
    line.style.maxWidth = "80vw";
    line.style.height = `${Math.max(1, 2 * scale)}px`;
    line.style.marginTop = `${Math.round(10 * scale)}px`;
    line.style.background = `linear-gradient(90deg, transparent 0%, ${cfg.lineColor || cfg.color} 20%, ${cfg.lineColor || cfg.color} 80%, transparent 100%)`;
    line.style.opacity = "0.85";
    content.appendChild(line);
  }

  // Optional sub-caption (always uses clean serif for Sekiro area subtitles)
  if (cfg.subCaption && cfg.subCaption.trim()) {
    const sub = document.createElement("div");
    sub.className = "sb-sub";
    sub.textContent = cfg.subCaption;
    sub.style.marginTop = `${Math.round(12 * scale)}px`;
    sub.style.fontFamily = cfg.layout === "area_sekiro"
      ? "'Cormorant Garamond', 'Noto Serif SC', 'Songti SC', Georgia, serif"
      : fontFamily;
    sub.style.fontSize = `${Math.max(10, Math.round(cfg.fontSize * 0.36 * scale))}px`;
    sub.style.letterSpacing = cfg.layout === "gta_passed" || cfg.layout === "area_sekiro" ? "0.18em" : "0.08em";
    sub.style.color = cfg.layout === "gta_passed" ? "#ffffff" : cfg.color;
    sub.style.opacity = "0.92";
    sub.style.textShadow = `0 0 ${glowPx * 0.5}px ${glowSoft}, 0 ${Math.max(1, 2 * scale)}px ${Math.max(3, 6 * scale)}px rgba(0,0,0,0.9)`;
    content.appendChild(sub);
  }

  stage.appendChild(content);
  container.appendChild(stage);

  // 3. Smooth classic Soulsborne timeline animation
  if (animate) {
    const fadeInMs = Math.max(50, Number(cfg.fadeIn ?? 0.8) * 1000);
    const holdMs = Math.max(100, Number(cfg.hold ?? 2.8) * 1000);
    const fadeOutMs = Math.max(50, Number(cfg.fadeOut ?? 1.2) * 1000);
    const totalMs = fadeInMs + holdMs + fadeOutMs;

    const p1 = fadeInMs / totalMs;
    const p2 = (fadeInMs + holdMs) / totalMs;

    stage.animate(
      [
        { opacity: 0, offset: 0 },
        { opacity: 1, offset: p1 },
        { opacity: 1, offset: p2 },
        { opacity: 0, offset: 1 }
      ],
      { duration: totalMs, easing: "ease-in-out", fill: "forwards" }
    );

    content.animate(
      [
        { transform: "scale(0.95)", offset: 0 },
        { transform: "scale(1.0)", offset: p1 },
        { transform: "scale(1.025)", offset: p2 },
        { transform: "scale(1.05)", offset: 1 }
      ],
      { duration: totalMs, easing: "cubic-bezier(0.22, 0.61, 0.36, 1)", fill: "forwards" }
    );

    if (echoEl) {
      const spread = cfg.echoSpread || 1.06;
      echoEl.animate(
        [
          { transform: `scaleX(${spread * 0.96}) scaleY(${cfg.verticalScale || 1})`, opacity: 0, offset: 0 },
          { transform: `scaleX(${spread}) scaleY(${cfg.verticalScale || 1})`, opacity: cfg.echoOpacity, offset: p1 },
          { transform: `scaleX(${spread + 0.05}) scaleY(${cfg.verticalScale || 1})`, opacity: cfg.echoOpacity * 0.85, offset: p2 },
          { transform: `scaleX(${spread + 0.1}) scaleY(${cfg.verticalScale || 1})`, opacity: 0, offset: 1 }
        ],
        { duration: totalMs, easing: "ease-out", fill: "forwards" }
      );
    }

    return { totalMs };
  }

  return { totalMs: 0 };
}
