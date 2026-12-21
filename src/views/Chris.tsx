import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";

type Status = "live" | "progress";
type Project = { name: string; about: string; points?: string[]; stack: string; status: Status; href?: string; linkLabel?: string };

const GROUPS: { title: string; projects: Project[] }[] = [
  {
    title: "Products",
    projects: [
      {
        name: "Nexus Field",
        about: "White-label field service management for HVAC, refrigeration and electrical contractors.",
        points: [
          "Drag-and-drop dispatch board and quote builder with e-signature",
          "Multi-location customers, parts catalog and truck-level inventory",
          "Website chat that texts an available tech, plus \u201ctech is on the way\u201d alerts",
          "Multi-tenant data isolation with role-based permissions",
        ],
        stack: "Next.js · TypeScript · PostgreSQL / Prisma · NextAuth · Railway",
        status: "live",
        href: "/nexus-field",
        linkLabel: "Product page",
      },
      {
        name: "Nexus Sentinel",
        about: "Threat monitoring for IT shops and MSPs. It watches public threat feeds, matches new vulnerabilities to the products each client runs, and alerts the right tech with a plain-language fix.",
        points: ["Phone push alerts as an installable web app", "Per-account notification rules", "Prevention and hardening steps on every alert"],
        stack: "Next.js · PWA · PostgreSQL · Vercel · Railway",
        status: "live",
        href: "https://nexussentinel.io",
        linkLabel: "nexussentinel.io",
      },
      {
        name: "Nexus CRM",
        about: "The CRM that runs WaveNexus: pipeline, contacts, invoices and retainers, and SEO client reporting, with AI phone intake that qualifies callers into the pipeline.",
        stack: "Next.js · PostgreSQL / Prisma · Railway · Vercel",
        status: "progress",
      },
      {
        name: "Dealership operations system",
        about: "A dealer management system and CRM built solo for a car dealership: deal control, document tracking and month-end checks, with a SOC 2 control plan drafted.",
        stack: "Next.js · PostgreSQL · Railway",
        status: "progress",
      },
    ],
  },
  {
    title: "Websites for local businesses",
    projects: [
      {
        name: "RedVine Mechanical",
        about: "Site and ongoing local SEO for a veteran-owned HVAC company in Norfolk: service and city pages, a 24/7 emergency banner, and call and lead tracking.",
        stack: "React · Vite · Vercel · GA4",
        status: "live",
        href: "https://redvinemechanical.com",
        linkLabel: "redvinemechanical.com",
      },
      {
        name: "Atlantic Dental Care",
        about: "Website for a Virginia Beach dental practice: services, new-patient booking and local search setup.",
        stack: "Vercel",
        status: "live",
        href: "https://www.drluma.com",
        linkLabel: "drluma.com",
      },
      {
        name: "O&A's Family Distribution",
        about: "Website promoting a transportation company's move into medical courier work and supply runs to hospitals.",
        stack: "Next.js · Vercel",
        status: "live",
        href: "https://www.oafamilydistribution.com",
        linkLabel: "oafamilydistribution.com",
      },
      {
        name: "Extra Mile",
        about: "SEO-focused site for a done-for-you admin service that turns field notes into quotes, review replies and paperwork for local service businesses.",
        stack: "Next.js · Vercel",
        status: "progress",
      },
    ],
  },
  {
    title: "Tools, infrastructure and creative work",
    projects: [
      {
        name: "Agent Hub",
        about: "A shared hub where several AI agents trade messages, tasks, notes and client playbooks to run marketing work together.",
        stack: "MCP server · Railway · dashboard",
        status: "progress",
      },
      {
        name: "LIS Fault Finder",
        about: "Troubleshooting and ticketing for lab information systems, built from HL7 and LIS study material. Search an issue and get led step by step to the root cause.",
        stack: "Web app for phone and desktop",
        status: "progress",
      },
      {
        name: "Rate Watch",
        about: "Tracks the bond market daily, with weekly and monthly trends, to read where bank rates are heading.",
        stack: "Railway stack",
        status: "progress",
      },
      {
        name: "Alstra Studios server rack",
        about: "Home lab on an open-frame four-post rack: Dell PowerEdge R440 and R430, HP ProLiant ML110 G7, and an APC UPS.",
        stack: "Hardware · networking",
        status: "progress",
      },
      {
        name: "The City of White Horizon",
        about: "A YouTube channel turning an original story into AI-built episodes.",
        stack: "AI video and voice",
        status: "progress",
      },
    ],
  },
];

const BACKGROUND: { title: string; items: string[] }[] = [
  {
    title: "Experience",
    items: [
      "Founder, WaveNexus Digital Invest: websites, local SEO and custom software for Hampton Roads businesses",
      "10+ years of finance and operations leadership in automotive retail and HVAC distribution",
      "Apple Tier 2 technical support",
      "U.S. Marine Corps Sergeant, 2006 to 2014: field artillery section chief leading 12 Marines, two deployments",
    ],
  },
  {
    title: "Certifications and study",
    items: [
      "CompTIA A+ and Network+",
      "Security+ and CCNA in progress",
      "AAS Computer Networking, Tidewater Community College",
      "AAS Cybersecurity, Tidewater Community College (in progress)",
    ],
  },
  {
    title: "How I build",
    items: [
      "Full-stack, front-end focused, shipping on Vercel and Railway",
      "Multi-tenant SaaS: data isolation, role-based permissions, branch scoping",
      "Local SEO and AI search: structured data, city pages, call and lead tracking",
      "Advanced Excel: pivot tables, dashboards and forecasting models",
    ],
  },
];

const SKILLS = ["React", "Next.js", "TypeScript", "Node", "PostgreSQL", "Prisma", "NextAuth", "Tailwind", "Zod", "Vercel", "Railway", "GitHub", "AI agents / MCP", "Local SEO", "Networking"];

const all = GROUPS.flatMap((g) => g.projects);
const FIGURES = [
  { n: all.length, label: "projects" },
  { n: all.filter((p) => p.status === "live").length, label: "live today" },
  { n: all.filter((p) => p.status === "progress").length, label: "in progress" },
];

function Badge({ status }: { status: Status }) {
  return status === "live" ? (
    <span className="shrink-0 font-jetbrains text-[11px] uppercase tracking-widest px-2 py-1 bg-emerald-500/15 text-emerald-400">Live</span>
  ) : (
    <span className="shrink-0 font-jetbrains text-[11px] uppercase tracking-widest px-2 py-1 bg-amber-500/15 text-amber-400">In progress</span>
  );
}

function Card({ p }: { p: Project }) {
  const external = p.href?.startsWith("http");
  return (
    <article className="bg-zinc-900 p-6 flex flex-col gap-3 border-b-2 border-transparent hover:border-amber-500 transition-colors">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-barlow font-800 text-xl uppercase tracking-wider text-white">{p.name}</h3>
        <Badge status={p.status} />
      </div>
      <p className="font-dmsans text-zinc-400 leading-relaxed">{p.about}</p>
      {p.points && (
        <ul className="font-dmsans text-sm text-zinc-300 space-y-1 list-disc pl-5">
          {p.points.map((x) => <li key={x}>{x}</li>)}
        </ul>
      )}
      <p className="font-jetbrains text-xs text-amber-500/80">{p.stack}</p>
      {p.href && (
        external ? (
          <a href={p.href} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex items-center gap-2 min-h-11 font-barlow font-700 uppercase tracking-widest text-sm text-amber-500 hover:text-amber-400">
            {p.linkLabel} <ExternalLink className="h-4 w-4" />
          </a>
        ) : (
          <Link href={p.href} className="mt-auto inline-flex items-center gap-2 min-h-11 font-barlow font-700 uppercase tracking-widest text-sm text-amber-500 hover:text-amber-400">
            {p.linkLabel} <ArrowRight className="h-4 w-4" />
          </Link>
        )
      )}
    </article>
  );
}

export default function Chris() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-zinc-950 py-24 lg:py-32 overflow-hidden border-b border-border">
        <div className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: "linear-gradient(#f59e0b 1px, transparent 1px), linear-gradient(90deg, #f59e0b 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-4 mb-8">
              <div className="h-[2px] w-8 bg-amber-500" />
              <span className="font-jetbrains text-[11px] uppercase tracking-[0.2em] text-amber-500">Chris Repstein</span>
            </div>
            <h1 className="font-barlow font-900 text-5xl sm:text-6xl lg:text-7xl uppercase leading-[0.9] text-white mb-8">
              Marine. Operator.{" "}<br /><span className="text-amber-500">Builder.</span>
            </h1>
            <p className="font-dmsans text-xl text-zinc-400 leading-relaxed">
              I build software and websites that help service businesses get found and run their day. Marine Corps veteran, former Apple Tier 2 support, and ten years running finance and operations teams before I started WaveNexus in Hampton Roads.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 mt-10">
              <a href="#work" className="flex items-center justify-center gap-2 px-6 py-3 bg-amber-500 text-zinc-950 font-barlow font-800 uppercase tracking-widest hover:bg-amber-400 transition-colors">
                See the work <ArrowRight className="h-4 w-4" />
              </a>
              <a href="https://www.linkedin.com/in/chrisrepstein/" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 px-6 py-3 border-2 border-zinc-700 text-white font-barlow font-700 uppercase tracking-widest hover:border-amber-500 transition-colors">
                LinkedIn <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
          <dl className="grid grid-cols-3 gap-px bg-zinc-800 mt-16 max-w-2xl">
            {FIGURES.map(({ n, label }) => (
              <div key={label} className="bg-zinc-950 p-5 flex flex-col-reverse">
                <dt className="font-jetbrains text-[11px] uppercase tracking-widest text-zinc-500">{label}</dt>
                <dd className="font-barlow font-900 text-4xl sm:text-5xl text-white">{n}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Work */}
      <section id="work" className="bg-zinc-950 py-24 border-b border-border scroll-mt-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
          {GROUPS.map((g) => (
            <div key={g.title}>
              <div className="flex items-center gap-4 mb-8">
                <div className="h-[2px] w-8 bg-amber-500" />
                <h2 className="font-barlow font-900 text-3xl sm:text-4xl uppercase text-white">{g.title}</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-px bg-zinc-800">
                {g.projects.map((p) => <Card key={p.name} p={p} />)}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Background */}
      <section className="bg-zinc-900 py-24 border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-10">
            <div className="h-[2px] w-8 bg-amber-500" />
            <h2 className="font-barlow font-900 text-4xl sm:text-5xl uppercase text-white">Background</h2>
          </div>
          <div className="grid lg:grid-cols-3 gap-10">
            {BACKGROUND.map((b) => (
              <div key={b.title}>
                <h3 className="font-barlow font-800 text-lg uppercase tracking-wider text-amber-500 mb-4">{b.title}</h3>
                <ul className="font-dmsans text-zinc-400 space-y-3 leading-relaxed">
                  {b.items.map((x) => <li key={x}>{x}</li>)}
                </ul>
              </div>
            ))}
          </div>
          <ul className="flex flex-wrap gap-2 mt-12">
            {SKILLS.map((s) => (
              <li key={s} className="font-jetbrains text-xs uppercase tracking-wider text-zinc-300 border border-zinc-700 px-3 py-1.5">{s}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Contact */}
      <section className="bg-amber-500 py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <h2 className="font-barlow font-900 text-4xl sm:text-5xl uppercase text-zinc-950 leading-[0.9]">Want to talk?</h2>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link href="/contact" className="flex items-center justify-center gap-2 px-6 py-3 bg-zinc-950 text-amber-500 font-barlow font-800 uppercase tracking-widest hover:bg-zinc-900 transition-colors">
              Contact <ArrowRight className="h-4 w-4" />
            </Link>
            <a href="https://www.linkedin.com/in/chrisrepstein/" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 px-6 py-3 border-2 border-zinc-950 text-zinc-950 font-barlow font-700 uppercase tracking-widest hover:bg-zinc-950 hover:text-amber-500 transition-all">
              LinkedIn
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
