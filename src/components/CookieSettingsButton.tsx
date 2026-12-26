"use client";

/** Reopens the cookie notice so a visitor can change their analytics choice. */
export default function CookieSettingsButton({ className, label = "open cookie settings" }: { className?: string; label?: string }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event("wn:cookie-settings"))}>
      {label}
    </button>
  );
}
