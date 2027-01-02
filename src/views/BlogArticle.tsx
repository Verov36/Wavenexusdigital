import { Fragment, type ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, Calendar, Phone } from "lucide-react";
import { COMPANY_INFO, TEL_HREF } from "@/lib/constants";
import type { Article, Block } from "@/lib/blog/types";

const ring =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-amber-500 focus-visible:ring-offset-zinc-950";
const ringOnAmber =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-amber-500";

/** Turns **bold** and [label](href) into elements. */
function rich(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
    const bold = part.match(/^\*\*(.+)\*\*$/);
    if (bold) return <strong key={i} className="font-semibold text-white">{bold[1]}</strong>;
    const link = part.match(/^\[(.+)\]\((.+)\)$/);
    if (link) return <a key={i} href={link[2]} className={`text-amber-400 underline underline-offset-4 hover:text-amber-300 ${ring}`}>{link[1]}</a>;
    return <Fragment key={i}>{part}</Fragment>;
  });
}

function ArticleBlock({ block }: { block: Block }) {
  if (block.kind === "p") return <p>{rich(block.text)}</p>;
  const label = block.kind === "check" ? "Check" : block.label;
  return (
    <div className={`border-l-4 pl-5 ${block.kind === "check" ? "border-amber-500" : "border-zinc-600"}`}>
      <p className="mb-1 font-barlow text-base font-700 uppercase tracking-wider text-amber-400">{label}</p>
      <p className="text-white">{rich(block.text)}</p>
    </div>
  );
}

export default function BlogArticle({ article }: { article: Article }) {
  const { category, date, readTime, title, titleAccent, intro, sections, cta } = article;
  return (
    <>
      <section className="border-b border-border bg-zinc-950 pb-16 pt-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link href="/blog" className={`mb-10 inline-flex items-center gap-2 font-dmsans text-base text-zinc-400 transition-colors hover:text-amber-400 ${ring}`}>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to blog
          </Link>
          <div className="mb-6 flex flex-wrap items-center gap-x-5 gap-y-2 font-dmsans text-base text-zinc-400">
            <span className="text-amber-400">{category}</span>
            <span className="inline-flex items-center gap-2"><Calendar className="h-4 w-4" aria-hidden="true" />{date}</span>
            <span className="inline-flex items-center gap-2"><BookOpen className="h-4 w-4" aria-hidden="true" />{readTime} read</span>
          </div>
          <h1 className="text-balance font-barlow text-5xl font-900 uppercase leading-[0.95] text-white sm:text-6xl">
            {title} <span className="text-amber-500">{titleAccent}</span>
          </h1>
        </div>
      </section>

      <article className="border-b border-border bg-zinc-950 py-16">
        <div className="mx-auto max-w-3xl space-y-14 px-4 font-dmsans text-[17px] leading-relaxed text-zinc-300 sm:px-6 lg:px-8">
          <div className="space-y-6">
            {intro.map((text) => <p key={text}>{rich(text)}</p>)}
          </div>
          {sections.map(({ heading, blocks }) => (
            <section key={heading} className="space-y-6">
              <h2 className="text-balance font-barlow text-3xl font-900 uppercase leading-tight text-white sm:text-4xl">{heading}</h2>
              {blocks.map((block) => <ArticleBlock key={block.text} block={block} />)}
            </section>
          ))}
        </div>
      </article>

      <section className="bg-amber-500 py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-4 text-balance font-barlow text-4xl font-900 uppercase leading-none text-zinc-950 sm:text-5xl">{cta.heading}</h2>
          <p className="mb-8 font-dmsans text-lg leading-relaxed text-zinc-950">{cta.text}</p>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link href={cta.primary.href} className={`inline-flex items-center justify-center gap-2 whitespace-nowrap bg-zinc-950 px-7 py-3.5 font-barlow font-800 uppercase tracking-widest text-amber-500 transition-colors hover:bg-zinc-900 ${ringOnAmber}`}>
              {cta.primary.label} <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
            {cta.secondary && (
              <Link href={cta.secondary.href} className={`inline-flex items-center justify-center whitespace-nowrap border-2 border-zinc-950 px-7 py-3.5 font-barlow font-700 uppercase tracking-widest text-zinc-950 transition-colors hover:bg-zinc-950 hover:text-amber-500 ${ringOnAmber}`}>
                {cta.secondary.label}
              </Link>
            )}
            <a href={TEL_HREF} className={`inline-flex items-center justify-center gap-2 whitespace-nowrap border-2 border-zinc-950 px-7 py-3.5 font-barlow font-700 uppercase tracking-widest text-zinc-950 transition-colors hover:bg-zinc-950 hover:text-amber-500 ${ringOnAmber}`}>
              <Phone className="h-4 w-4" aria-hidden="true" /> {COMPANY_INFO.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
