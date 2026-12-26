"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import site from "@/lib/site.json";

const KEY = "wn-analytics-consent";
type Choice = "granted" | "denied";

function read(): Choice | null {
  try {
    const v = window.localStorage.getItem(KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

function save(choice: Choice) {
  try {
    window.localStorage.setItem(KEY, choice);
  } catch {
    /* private mode: the choice lasts for this page view only */
  }
}

let loaded = false;
/** Adds Google Analytics to the page. Called only after the visitor accepts. */
function loadAnalytics() {
  if (loaded) return;
  loaded = true;
  const lib = document.createElement("script");
  lib.async = true;
  lib.src = `https://www.googletagmanager.com/gtag/js?id=${site.gaId}`;
  document.head.appendChild(lib);
  const boot = document.createElement("script");
  boot.src = "/ga.js";
  document.head.appendChild(boot);
}

/**
 * Cookie notice. Google Analytics is not loaded until the visitor accepts; a
 * Global Privacy Control signal counts as a decline. The footer's "Cookie
 * settings" button reopens the notice.
 */
export default function CookieConsent() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const choice = read();
    const gpc = (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
    if (choice === "granted" && !gpc) loadAnalytics();
    else if (choice === null && !gpc) setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener("wn:cookie-settings", reopen);
    return () => window.removeEventListener("wn:cookie-settings", reopen);
  }, []);

  if (!open) return null;

  const choose = (choice: Choice) => {
    const had = read();
    save(choice);
    setOpen(false);
    if (choice === "granted") loadAnalytics();
    // Analytics already running on this page can only be stopped by a reload.
    else if (had === "granted") window.location.reload();
  };

  return (
    <div role="region" aria-label="Cookie notice" className="fixed inset-x-0 bottom-0 z-50 border-t border-zinc-700 bg-zinc-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row sm:items-center gap-4">
        <p className="font-dmsans text-sm text-zinc-200 flex-1">
          We&apos;d like to use Google Analytics to see which pages are useful. It&apos;s off unless you accept.{" "}
          <Link href="/privacy#cookies" className="text-amber-400 underline underline-offset-2">Privacy Policy</Link>
        </p>
        <div className="flex gap-3">
          <button type="button" onClick={() => choose("denied")}
            className="px-5 py-2.5 border border-zinc-500 text-white font-barlow font-700 uppercase tracking-widest text-sm hover:bg-zinc-800 transition-colors">
            Decline
          </button>
          <button type="button" onClick={() => choose("granted")}
            className="px-5 py-2.5 bg-amber-500 text-zinc-950 font-barlow font-800 uppercase tracking-widest text-sm hover:bg-amber-400 transition-colors">
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
