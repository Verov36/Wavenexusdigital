// Visitor consent for tracking. Nothing here runs until the visitor accepts, and this is the only
// place trackers are loaded: add any new one to loadTrackers(), the cookie notice and /privacy.
import site from "@/lib/site.json";

const KEY = "wn-tracking-consent";
export type Choice = "granted" | "denied";

export function readChoice(): Choice | null {
  try {
    const v = window.localStorage.getItem(KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

function saveChoice(choice: Choice) {
  try {
    window.localStorage.setItem(KEY, choice);
  } catch {
    /* storage unavailable: the choice lasts for this page load only */
  }
}

/** Global Privacy Control: a browser-level opt-out. It always wins over the notice. */
export function hasGpc(): boolean {
  return (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
}

let loaded = false;

function addScript(src: string) {
  const s = document.createElement("script");
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

function loadTrackers() {
  if (loaded || hasGpc()) return;
  loaded = true;
  // Google Analytics
  addScript(`https://www.googletagmanager.com/gtag/js?id=${site.gaId}`);
  addScript("/ga.js");
  // OpenAI (ChatGPT Ads) conversion pixel
  addScript("/openai-pixel.js");
  // Metricool visit counter. The referrer policy sends the page address, so visits are counted per page.
  const img = new Image(1, 1);
  img.referrerPolicy = "no-referrer-when-downgrade";
  img.src = "https://tracker.metricool.com/c3po.jpg?hash=74335865e70acada9ec295f2625724b2";
}

/** The site sets no cookies and stores only KEY, so everything else readable here came from a tracker. */
function clearTrackerStorage() {
  const host = window.location.hostname;
  const domains = ["", host, `.${host}`, `.${host.replace(/^www\./, "")}`];
  for (const pair of document.cookie.split(";")) {
    const name = pair.split("=")[0].trim();
    if (!name) continue;
    for (const d of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${d ? `; domain=${d}` : ""}`;
    }
  }
  try {
    for (const k of Object.keys(window.localStorage)) if (k !== KEY) window.localStorage.removeItem(k);
  } catch {
    /* storage unavailable: nothing to clear */
  }
}

/** Brings the page in line with the saved choice. Returns true if the visitor still has to choose. */
export function applyChoice(): boolean {
  const choice = readChoice();
  if (choice === "granted" && !hasGpc()) {
    loadTrackers();
    return false;
  }
  clearTrackerStorage();
  // Trackers already running on a page can only be stopped by a reload.
  if (loaded) window.location.reload();
  return choice === null && !hasGpc();
}

export function choose(choice: Choice) {
  saveChoice(choice);
  if (choice === "granted") {
    loadTrackers();
    return;
  }
  clearTrackerStorage();
  if (loaded) window.location.reload();
}

/** Runs fn when the choice changes in another tab. */
export function onChoiceInOtherTab(fn: () => void) {
  const listener = (e: StorageEvent) => { if (e.key === KEY || e.key === null) fn(); };
  window.addEventListener("storage", listener);
  return () => window.removeEventListener("storage", listener);
}
