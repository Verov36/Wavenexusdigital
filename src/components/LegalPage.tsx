import type { ReactNode } from "react";

/** Shared layout for the policy pages (privacy, terms, refunds, accessibility). */
export default function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <div className="bg-zinc-950 border-b border-border">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="flex items-center gap-4 mb-6">
          <div className="h-[2px] w-8 bg-amber-500" />
          <span className="font-jetbrains text-[11px] uppercase tracking-[0.2em] text-amber-500">Policies</span>
        </div>
        <h1 className="font-barlow font-900 text-5xl sm:text-6xl uppercase leading-[0.95] text-white mb-4">{title}</h1>
        <p className="font-jetbrains text-[11px] uppercase tracking-widest text-zinc-400 mb-12">Last updated {updated}</p>
        <div
          className="font-dmsans text-zinc-300 leading-relaxed space-y-5
            [&_h2]:font-barlow [&_h2]:font-800 [&_h2]:text-2xl [&_h2]:uppercase [&_h2]:tracking-wide [&_h2]:text-white [&_h2]:pt-8
            [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2
            [&_a]:text-amber-400 [&_a]:underline [&_a]:underline-offset-2 hover:[&_a]:text-amber-300
            [&_strong]:text-white"
        >
          {children}
        </div>
      </div>
    </div>
  );
}
