import OBR from "https://cdn.jsdelivr.net/npm/@owlbear-rodeo/sdk@3.1.0/+esm";
import { encodePayload } from "./renderer.js";

export const CHANNEL_SHOW = "com.soulsborne.banner/show";
export const CHANNEL_CLEAR = "com.soulsborne.banner/clear";
const MODAL_ID = "com.soulsborne.banner/overlay";

let closeTimer = null;

function getOverlayBasePath() {
  return window.location.pathname.replace(/[^/]*$/, "");
}

async function closeOverlay() {
  if (closeTimer) {
    clearTimeout(closeTimer);
    closeTimer = null;
  }
  try {
    await OBR.modal.close(MODAL_ID);
  } catch {
    // Modal may already be closed
  }
}

async function openOverlay(config) {
  await closeOverlay();

  const fadeIn = Math.max(0.05, Number(config?.fadeIn ?? 0.8));
  const hold = Math.max(0.1, Number(config?.hold ?? 2.8));
  const fadeOut = Math.max(0.05, Number(config?.fadeOut ?? 1.2));
  const totalMs = Math.round((fadeIn + hold + fadeOut) * 1000) + 250;

  const encoded = encodePayload({ ...config, fadeIn, hold, fadeOut });
  const overlayUrl = `${getOverlayBasePath()}overlay.html?p=${encoded}&t=${Date.now()}`;

  await OBR.modal.open({
    id: MODAL_ID,
    url: overlayUrl,
    fullScreen: true,
    hideBackdrop: true,
    hidePaper: true,
    disablePointerEvents: true
  });

  closeTimer = setTimeout(() => {
    closeOverlay();
  }, totalMs);
}

OBR.onReady(() => {
  OBR.broadcast.onMessage(CHANNEL_SHOW, (event) => {
    if (!event || !event.data) return;
    openOverlay(event.data);
  });

  OBR.broadcast.onMessage(CHANNEL_CLEAR, () => {
    closeOverlay();
  });
});
