"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { applyChoice, choose, hasGpc, onChoiceInOtherTab, readChoice, type Choice } from "@/lib/consent";

const btn = "px-5 py-2.5 border border-zinc-500 text-white font-barlow font-700 uppercase tracking-widest text-sm hover:bg-zinc-800 transition-colors";

/**
 * Cookie notice. No tracker loads until the visitor accepts (see src/lib/consent.ts), and a
 * Global Privacy Control signal keeps them off. The footer's "Cookie settings" button reopens it.
 */
export default function CookieConsent() {
  const [open, setOpen] = useState(false);
  const [gpc, setGpc] = useState(false);
  const [current, setCurrent] = useState<Choice | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setOpen(applyChoice());
    const reopen = () => {
      opener.current = document.activeElement as HTMLElement | null;
      setGpc(hasGpc());
      setCurrent(readChoice());
      setOpen(true);
      // Move focus to the notice only when the visitor asked for it, not on page load.
      requestAnimationFrame(() => box.current?.focus());
    };
    window.addEventListener("wn:cookie-settings", reopen);
    const stop = onChoiceInOtherTab(() => setOpen(applyChoice()));
    return () => { window.removeEventListener("wn:cookie-settings", reopen); stop(); };
  }, []);

  if (!open) return null;

  const close = () => { setOpen(false); opener.current?.focus(); };
  const pick = (choice: Choice) => { close(); choose(choice); };
  const policy = <Link href="/privacy#cookies" className="text-amber-400 underline underline-offset-2">Privacy Policy</Link>;

  return (
    <div ref={box} tabIndex={-1} role="region" aria-label="Cookie notice" className="fixed inset-x-0 bottom-0 z-50 border-t border-zinc-700 bg-zinc-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row sm:items-center gap-4">
        <p className="font-dmsans text-sm text-zinc-200 flex-1">
          {gpc ? (
            <>Your browser sends a Global Privacy Control signal, so tracking is off on this site. {policy}</>
          ) : (
            <>
              We&apos;d like to use Google Analytics, Metricool and OpenAI to see which pages are useful and whether our
              ads work. They&apos;re off unless you accept. They may set cookies, and they receive the pages you visit, some
              buttons you click and whether you send a form. Google also gets the type of business or service you pick. We
              don&apos;t send them your contact details or message. {policy}
              {current && <> Your current choice: {current === "granted" ? "accepted" : "declined"}.</>}
            </>
          )}
        </p>
        <div className="flex gap-3">
          {gpc ? (
            <button type="button" onClick={close} className={btn}>Close</button>
          ) : (
            <>
              <button type="button" onClick={() => pick("denied")} className={btn}>Decline</button>
              <button type="button" onClick={() => pick("granted")}
                className="px-5 py-2.5 bg-amber-500 text-zinc-950 font-barlow font-800 uppercase tracking-widest text-sm hover:bg-amber-400 transition-colors">
                Accept
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
