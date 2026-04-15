"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { CurriculumDay } from "@/types/curriculum";
import { githubBlobUrl, githubRepoUrl } from "@/config/site";
import { GitHubFAB } from "./GitHubFAB";

type NavItem = { id: string; label: string; children?: { id: string; label: string }[] };

const NAV: NavItem[] = [
  { id: "intro", label: "Introduction" },
  { id: "llm-wiki", label: "LLM Wiki model" },
  { id: "workflow", label: "Commands & loop" },
  { id: "pillars", label: "Structures" },
  { id: "features", label: "Features" },
  { id: "week", label: "Week program", children: [] },
  { id: "resources", label: "Resource library" },
  { id: "stack", label: "Obsidian stack" },
  { id: "docs", label: "Documentation" },
];

const FEATURES = [
  {
    title: "Single-page curriculum hub",
    desc: "Scroll the full story—hero, LLM Wiki model, week, docs—with sticky section tracking.",
    accent: "from-violet-500/25 to-fuchsia-500/15",
    icon: "◈",
  },
  {
    title: "100 curated links",
    desc: "Filter by Obsidian, Claude Code, MCP, Graphify, Next.js—Karpathy gist & video included.",
    accent: "from-sky-500/25 to-cyan-500/15",
    icon: "◇",
  },
  {
    title: "Day-by-day execution",
    desc: "Ingest, Query, Lint habits with terminal-ready steps and exit checklists.",
    accent: "from-amber-500/25 to-orange-500/15",
    icon: "◆",
  },
  {
    title: "Agent-ready repo",
    desc: "CLAUDE.md and AGENTS.md keep Claude Code aligned with App Router and your rules.",
    accent: "from-emerald-500/25 to-teal-500/15",
    icon: "○",
  },
  {
    title: "Optional code graph",
    desc: "Weekend Graphify block maps the Next.js repo back to your Wiki decisions.",
    accent: "from-rose-500/25 to-pink-500/15",
    icon: "◎",
  },
  {
    title: "Obsidian profile",
    desc: "Tiered plugin rollout so your vault stays fast during deep work blocks.",
    accent: "from-indigo-500/25 to-violet-500/15",
    icon: "□",
  },
];

function NavPanel({
  navWithWeek,
  activeId,
  scrollTo,
  onPick,
}: {
  navWithWeek: NavItem[];
  activeId: string;
  scrollTo: (id: string) => void;
  onPick?: () => void;
}) {
  return (
    <>
      <p className="mb-3 px-1 text-[10px] font-bold uppercase tracking-[0.28em] text-zinc-500 dark:text-zinc-400">
        On this page
      </p>
      <nav className="space-y-0.5 border-l-2 border-emerald-500/25 pl-3 dark:border-emerald-500/20" aria-label="Section navigation">
        {navWithWeek.map((item) => (
          <div key={item.id}>
            <button
              type="button"
              onClick={() => {
                scrollTo(item.id);
                onPick?.();
              }}
              className={`relative mb-0.5 w-full rounded-xl px-3 py-2 text-left text-sm font-medium transition ${
                activeId === item.id || item.children?.some((c) => c.id === activeId)
                  ? "bg-gradient-to-r from-emerald-500/20 to-cyan-500/10 text-emerald-900 shadow-sm ring-1 ring-emerald-500/25 dark:from-emerald-500/15 dark:to-cyan-500/5 dark:text-emerald-100"
                  : "text-zinc-600 hover:bg-white/70 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800/70 dark:hover:text-zinc-100"
              }`}
            >
              {activeId === item.id ? (
                <span className="absolute -left-[14px] top-1/2 h-6 w-1 -translate-y-1/2 rounded-full bg-gradient-to-b from-emerald-400 to-cyan-400" />
              ) : null}
              {item.label}
            </button>
            {item.children && item.children.length > 0 ? (
              <div className="ml-1 space-y-0.5 border-l border-zinc-200/70 pl-3 dark:border-zinc-700/60">
                {item.children.map((child) => (
                  <button
                    key={child.id}
                    type="button"
                    onClick={() => {
                      scrollTo(child.id);
                      onPick?.();
                    }}
                    className={`block w-full rounded-lg px-2 py-1.5 text-left text-xs transition ${
                      activeId === child.id
                        ? "font-semibold text-emerald-700 dark:text-emerald-400"
                        : "text-zinc-500 hover:bg-zinc-100/80 hover:text-zinc-900 dark:text-zinc-500 dark:hover:bg-zinc-800/50 dark:hover:text-zinc-200"
                    }`}
                  >
                    {child.label}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        ))}
      </nav>
      <a
        href={githubRepoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 flex items-center gap-2 rounded-xl border border-zinc-200/90 bg-gradient-to-r from-white to-zinc-50/80 px-3 py-2.5 text-xs font-semibold text-zinc-800 shadow-sm transition hover:border-emerald-400/60 hover:shadow-md dark:border-zinc-700 dark:from-zinc-900/80 dark:to-zinc-950/80 dark:text-zinc-200"
      >
        <span className="text-base" aria-hidden>
          ↗
        </span>
        Repository on GitHub
      </a>
    </>
  );
}

type Props = { week: CurriculumDay[] };

export function HomeLanding({ week }: Props) {
  const [activeId, setActiveId] = useState("intro");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const navWithWeek = NAV.map((item) =>
    item.id === "week"
      ? {
          ...item,
          children: week.map((d) => ({
            id: `day-${d.slug}`,
            label: d.label.replace(/^Day \d+ · /, ""),
          })),
        }
      : item,
  );

  const sectionIds = useRef<string[]>([]);
  useEffect(() => {
    sectionIds.current = [
      "intro",
      "llm-wiki",
      "workflow",
      "pillars",
      "features",
      "week",
      ...week.map((d) => `day-${d.slug}`),
      "resources",
      "stack",
      "docs",
    ];
  }, [week]);

  useEffect(() => {
    const ids = sectionIds.current;
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (els.length === 0) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-10% 0px -52% 0px", threshold: [0, 0.08, 0.2, 0.35, 0.5, 0.75, 1] },
    );

    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [week]);

  const scrollTo = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  useEffect(() => {
    if (!mobileNavOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileNavOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [mobileNavOpen]);

  return (
    <div className="relative min-h-screen">
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-1/4 top-0 h-[min(80vh,720px)] w-[min(80vw,720px)] rounded-full bg-gradient-to-br from-emerald-400/30 via-sky-400/20 to-transparent blur-3xl dark:from-emerald-600/25" />
        <div className="absolute -right-1/4 top-1/4 h-[min(70vh,560px)] w-[min(70vw,560px)] rounded-full bg-gradient-to-bl from-violet-500/25 via-fuchsia-500/15 to-transparent blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-96 w-96 rounded-full bg-gradient-to-tr from-cyan-500/15 to-transparent blur-3xl" />
        <div className="landing-grid absolute inset-0 opacity-[0.4] dark:opacity-[0.22]" />
      </div>

      {/* Mobile: open section menu */}
      <div className="fixed bottom-[5.5rem] left-4 z-[99] flex flex-col gap-2 md:hidden">
        <button
          type="button"
          onClick={() => setMobileNavOpen(true)}
          className="flex items-center gap-2 rounded-2xl border border-emerald-500/40 bg-gradient-to-r from-emerald-600 to-teal-600 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-500/30 transition hover:brightness-110 active:scale-[0.98]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/20" aria-hidden>
            ≡
          </span>
          Sections
        </button>
      </div>

      {mobileNavOpen ? (
        <div className="fixed inset-0 z-[110] md:hidden" role="dialog" aria-modal="true" aria-label="Section navigation">
          <button
            type="button"
            className="absolute inset-0 bg-zinc-950/60 backdrop-blur-sm"
            onClick={() => setMobileNavOpen(false)}
            aria-label="Close menu"
          />
          <div className="absolute left-0 top-0 flex h-full w-[min(100vw-3rem,320px)] flex-col border-r border-zinc-200/90 bg-white p-5 shadow-2xl dark:border-zinc-700 dark:bg-zinc-950">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm font-bold text-zinc-900 dark:text-white">Navigate</p>
              <button
                type="button"
                onClick={() => setMobileNavOpen(false)}
                className="rounded-lg bg-zinc-100 px-3 py-1 text-xs font-semibold text-zinc-800 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700"
              >
                Close
              </button>
            </div>
            <div className="landing-nav-scroll min-h-0 flex-1 overflow-y-auto pr-1">
              <NavPanel
                navWithWeek={navWithWeek}
                activeId={activeId}
                scrollTo={scrollTo}
                onPick={() => setMobileNavOpen(false)}
              />
            </div>
          </div>
        </div>
      ) : null}

      <div className="mx-auto flex max-w-[1680px] gap-0 md:gap-8 md:px-4 lg:gap-10 lg:px-6">
        {/* Left sidebar — scrollable, md+ (tablet & desktop) */}
        <aside className="hidden w-[min(280px,32vw)] shrink-0 md:block">
          <div className="sticky top-[4.5rem] max-h-[calc(100vh-5rem)] overflow-y-auto overscroll-contain py-6 pr-2 landing-nav-scroll lg:py-8 lg:pr-3">
            <NavPanel navWithWeek={navWithWeek} activeId={activeId} scrollTo={scrollTo} />
          </div>
        </aside>

        {/* Main column */}
        <div className="min-w-0 flex-1 space-y-0 px-4 pb-36 pt-6 sm:px-6 md:px-0 md:pt-8 lg:pt-10">
          <section id="intro" className="scroll-mt-28">
            <div className="relative overflow-hidden rounded-[2rem] border border-white/50 bg-gradient-to-br from-white/95 via-emerald-50/40 to-sky-50/30 p-8 shadow-2xl shadow-emerald-500/10 ring-1 ring-emerald-500/15 dark:border-zinc-800/90 dark:from-zinc-900/95 dark:via-emerald-950/40 dark:to-sky-950/25 dark:shadow-none sm:p-12">
              <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-gradient-to-br from-emerald-400/35 to-transparent blur-3xl" />
              <div className="pointer-events-none absolute -bottom-16 left-1/4 h-56 w-56 rounded-full bg-gradient-to-tr from-violet-500/20 to-transparent blur-2xl" />
              <div className="relative max-w-3xl space-y-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-emerald-800 dark:text-emerald-300">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  Greater Seattle · cohort 2026
                </div>
                <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-5xl lg:text-6xl">
                  LLM Wiki lab —{" "}
                  <span className="bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-500 bg-clip-text text-transparent dark:from-emerald-400 dark:via-teal-400 dark:to-cyan-400">
                    garden your knowledge
                  </span>
                </h1>
                <p className="text-lg leading-relaxed text-zinc-700 dark:text-zinc-300">
                  One interactive page for the full program:{" "}
                  <span className="font-medium text-zinc-900 dark:text-white">Raw → Wiki → Query</span> with{" "}
                  <span className="font-medium text-zinc-900 dark:text-white">Ingest · Query · Lint</span> in Obsidian, a{" "}
                  <span className="font-medium text-zinc-900 dark:text-white">Next.js</span> cohort hub, and agents grounded by{" "}
                  <span className="font-medium text-zinc-900 dark:text-white">CLAUDE.md</span> / <span className="font-medium text-zinc-900 dark:text-white">AGENTS.md</span>.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    href="/llm-wiki"
                    className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/30 transition hover:brightness-110"
                  >
                    LLM Wiki reference
                  </Link>
                  <Link
                    href="/week"
                    className="inline-flex items-center justify-center rounded-2xl border border-zinc-300/90 bg-white/90 px-6 py-3.5 text-sm font-semibold text-zinc-900 backdrop-blur transition hover:border-emerald-400/60 dark:border-zinc-600 dark:bg-zinc-900/60 dark:text-white"
                  >
                    Full week plan
                  </Link>
                  <Link
                    href="/resources"
                    className="inline-flex items-center justify-center rounded-2xl border border-zinc-200 bg-white/80 px-6 py-3.5 text-sm font-semibold text-zinc-800 backdrop-blur transition hover:border-sky-400/50 dark:border-zinc-700 dark:bg-zinc-900/40 dark:text-zinc-100"
                  >
                    100 resources
                  </Link>
                  <a
                    href={githubRepoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-2xl border border-zinc-800 bg-zinc-900 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-zinc-800 dark:border-zinc-600"
                  >
                    <svg className="h-4 w-4" viewBox="0 0 98 96" fill="currentColor" aria-hidden>
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M48.854 0C21.839 0 0 22 0 49.217c0 21.756 13.993 40.172 33.405 46.69 2.427.49 3.316-1.059 3.316-2.362 0-1.141-.08-5.052-.08-9.127-13.59 2.934-16.42-5.867-16.42-5.867-2.184-5.704-5.42-7.17-5.42-7.17-4.448-3.015.324-3.015.324-3.015 4.934.326 7.523 5.052 7.523 5.052 4.367 7.496 11.404 5.378 14.235 4.074.404-3.178 1.699-5.378 3.074-6.6-10.839-1.195-22.229-5.378-22.229-24.054 0-5.378 1.94-9.697 5.014-13.1-.485-1.195-2.184-6.275.486-13.038 0 0 4.125-1.304 13.426 5.052a46.97 46.97 0 0 1 12.214-1.63c4.125 0 8.33.571 12.213 1.63 9.302-6.356 13.427-5.052 13.427-5.052 2.67 6.763.97 11.843.485 13.038 3.155 3.422 5.015 7.822 5.015 13.1 0 18.676-11.404 22.859-22.309 24.069 1.754 1.561 3.316 4.547 3.316 9.247 0 6.6-.08 11.897-.08 13.526 0 1.304.89 2.853 3.316 2.364 19.412-6.52 33.405-24.935 33.405-46.691C97.707 22 75.788 0 48.854 0z"
                      />
                    </svg>
                    Star on GitHub
                  </a>
                </div>
              </div>
            </div>
          </section>

          <section id="llm-wiki" className="scroll-mt-28 pt-20">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white sm:text-3xl">The LLM Wiki model</h2>
            <p className="mt-2 max-w-3xl text-zinc-600 dark:text-zinc-400">
              Andrej Karpathy’s pattern: collect messy fragments, curate linked pages, answer from Wiki—not the wild web. Use one vault per domain so Query stays sharp.
            </p>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  t: "Raw",
                  d: "Clips, bullets, URLs—unstructured capture without premature polish.",
                  g: "from-amber-400/90 to-orange-600",
                },
                {
                  t: "Wiki",
                  d: "Consolidated notes the agent helps maintain; Query trusts this layer.",
                  g: "from-emerald-400/90 to-teal-600",
                },
                {
                  t: "Schema",
                  d: "Rules for linking, deduping, and how Ingest behaves—your operator contract.",
                  g: "from-violet-400/90 to-indigo-600",
                },
              ].map((c) => (
                <div
                  key={c.t}
                  className="group relative overflow-hidden rounded-2xl border border-zinc-200/80 bg-white/80 p-6 shadow-md transition hover:-translate-y-1 hover:shadow-xl dark:border-zinc-800 dark:bg-zinc-900/60"
                >
                  <div className={`mb-4 h-1.5 w-14 rounded-full bg-gradient-to-r ${c.g}`} />
                  <h3 className="text-lg font-bold text-zinc-900 dark:text-white">{c.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{c.d}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/llm-wiki"
                className="inline-flex rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition hover:brightness-110"
              >
                Open full reference page
              </Link>
              <a
                href="https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f#file-llm-wiki-md"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-2xl border border-zinc-300 px-6 py-3 text-sm font-semibold text-zinc-800 hover:border-emerald-400/50 dark:border-zinc-600 dark:text-zinc-200"
              >
                Karpathy gist ↗
              </a>
            </div>
          </section>

          <section id="workflow" className="scroll-mt-28 pt-20">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white sm:text-3xl">Commands & loop</h2>
            <p className="mt-2 max-w-2xl text-zinc-600 dark:text-zinc-400">
              Three verbs you run on a cadence—plus shipping the Next.js cohort app with reviewable PRs.
            </p>
            <ol className="mt-10 grid gap-4 sm:grid-cols-2">
              {[
                { step: "01", title: "Ingest", body: "Promote Raw into Wiki with sources and merges.", color: "from-amber-500 to-orange-600" },
                { step: "02", title: "Query", body: "Ask questions answered only from Wiki—demand paths.", color: "from-emerald-500 to-teal-600" },
                { step: "03", title: "Lint", body: "Garden: orphans, duplicates, vault boundaries.", color: "from-rose-500 to-pink-600" },
                { step: "04", title: "Ship", body: "Small Next.js changes with CLAUDE.md + AGENTS.md.", color: "from-sky-500 to-blue-600" },
              ].map((s) => (
                <li
                  key={s.step}
                  className="group relative overflow-hidden rounded-2xl border border-zinc-200/80 bg-white/70 p-6 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900/50"
                >
                  <div
                    className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${s.color} text-lg font-black text-white shadow-lg`}
                  >
                    {s.step}
                  </div>
                  <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{s.body}</p>
                </li>
              ))}
            </ol>
          </section>

          <section id="pillars" className="scroll-mt-28 pt-20">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white sm:text-3xl">What you practice</h2>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {[
                {
                  title: "Obsidian vault",
                  body: "Terminal plugin, graph view, and skills for Ingest / Query / Lint.",
                  gradient: "from-emerald-400/80 to-teal-600",
                },
                {
                  title: "Next.js hub",
                  body: "This site: schedule, resources, and links—same repo agents can edit.",
                  gradient: "from-cyan-400/80 to-blue-600",
                },
                {
                  title: "Claude Code",
                  body: "Terminal edits with repo context; optional MCP on the weekend track.",
                  gradient: "from-fuchsia-400/80 to-violet-600",
                },
              ].map((p) => (
                <div
                  key={p.title}
                  className="relative overflow-hidden rounded-2xl border border-white/20 bg-zinc-900 p-[1px] shadow-xl dark:bg-zinc-800"
                >
                  <div className={`h-2 bg-gradient-to-r ${p.gradient}`} />
                  <div className="rounded-2xl bg-white p-6 dark:bg-zinc-950">
                    <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">{p.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{p.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id="features" className="scroll-mt-28 pt-20">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white sm:text-3xl">Site features</h2>
            <p className="mt-2 max-w-2xl text-zinc-600 dark:text-zinc-400">
              Hover cards highlight what this deployment gives your cohort—scroll the left nav to jump anywhere.
            </p>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {FEATURES.map((f) => (
                <div
                  key={f.title}
                  className={`group relative overflow-hidden rounded-2xl border border-zinc-200/60 bg-gradient-to-br ${f.accent} p-[1px] transition hover:scale-[1.02] hover:shadow-xl dark:border-zinc-700/60`}
                >
                  <div className="h-full rounded-2xl bg-white/95 p-6 dark:bg-zinc-950/95">
                    <span className="text-2xl text-zinc-400 transition group-hover:text-emerald-500" aria-hidden>
                      {f.icon}
                    </span>
                    <h3 className="mt-3 font-semibold text-zinc-900 dark:text-white">{f.title}</h3>
                    <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="pt-20">
            <div id="week" className="scroll-mt-28 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-2xl font-bold text-zinc-900 dark:text-white sm:text-3xl">Week program</h2>
                <p className="mt-1 text-zinc-600 dark:text-zinc-400">Monday–Friday core; weekend optional. Each card links to full steps.</p>
              </div>
              <Link href="/week" className="text-sm font-semibold text-emerald-700 hover:underline dark:text-emerald-400">
                Full schedule →
              </Link>
            </div>
            <div className="mt-10 space-y-4">
              {week.map((day) => (
                <div
                  key={day.slug}
                  id={`day-${day.slug}`}
                  className="scroll-mt-28 rounded-2xl border border-zinc-200/80 bg-white/80 shadow-sm backdrop-blur transition hover:border-emerald-400/40 dark:border-zinc-800 dark:bg-zinc-900/40"
                >
                  <Link
                    href={`/week/${day.slug}`}
                    className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6"
                  >
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">{day.label}</p>
                      <p className="mt-1 text-lg font-semibold text-zinc-900 dark:text-white">{day.title}</p>
                    </div>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400 sm:max-w-xl sm:text-right">{day.summary}</p>
                  </Link>
                </div>
              ))}
            </div>
          </section>

          <section id="resources" className="scroll-mt-28 pt-20">
            <div className="rounded-[2rem] border border-sky-500/25 bg-gradient-to-br from-sky-500/15 via-white to-cyan-500/10 p-8 dark:from-sky-950/50 dark:via-zinc-900 dark:to-cyan-950/25 sm:p-10">
              <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">Resource library</h2>
              <p className="mt-2 max-w-2xl text-zinc-700 dark:text-zinc-300">
                One hundred links with search and filters—including Karpathy’s gist and the Obsidian walkthrough video.
              </p>
              <Link
                href="/resources"
                className="mt-6 inline-flex rounded-2xl bg-sky-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 transition hover:bg-sky-500"
              >
                Open searchable library
              </Link>
            </div>
          </section>

          <section id="stack" className="scroll-mt-28 pt-20">
            <div className="rounded-[2rem] border border-violet-500/25 bg-gradient-to-br from-violet-500/15 via-white to-fuchsia-500/10 p-8 dark:from-violet-950/50 dark:via-zinc-900 dark:to-fuchsia-950/25 sm:p-10">
              <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">Obsidian power stack</h2>
              <p className="mt-2 max-w-2xl text-zinc-700 dark:text-zinc-300">
                Tiered plugins and manifest templates—load heavy visuals only when you need them.
              </p>
              <Link
                href="/obsidian-stack"
                className="mt-6 inline-flex rounded-2xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition hover:bg-violet-500"
              >
                View stack strategy
              </Link>
            </div>
          </section>

          <section id="docs" className="scroll-mt-28 pt-20">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white sm:text-3xl">Documentation</h2>
            <p className="mt-2 text-zinc-600 dark:text-zinc-400">
              Facilitator and engineer docs on GitHub. Set <code className="rounded bg-zinc-200/80 px-1 font-mono text-xs dark:bg-zinc-800">NEXT_PUBLIC_GITHUB_REPO_URL</code> and{" "}
              <code className="rounded bg-zinc-200/80 px-1 font-mono text-xs dark:bg-zinc-800">NEXT_PUBLIC_GITHUB_PROJECT_ROOT</code> if paths differ.
            </p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {(
                [
                  { path: "README.md", label: "README", desc: "Project overview, run instructions, doc index.", root: true },
                  { path: "QUICKSTART.md", label: "Quickstart", desc: "Fast setup and first URLs (~5 min).", root: false },
                  { path: "TUTORIAL.md", label: "Tutorial", desc: "First hour: vault, gist, Claude smoke test.", root: false },
                  { path: "MANUAL.md", label: "Manual", desc: "Operations, content updates, cohort rhythm.", root: false },
                  { path: "marketing/README.md", label: "Marketing", desc: "Channel ad copy index.", root: false },
                ] as const
              ).map((doc) => (
                <li
                  key={doc.path}
                  className="rounded-2xl border border-zinc-200 bg-white p-5 transition hover:border-emerald-400/40 dark:border-zinc-800 dark:bg-zinc-900/50"
                >
                  <p className="font-semibold text-zinc-900 dark:text-white">{doc.label}</p>
                  <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{doc.desc}</p>
                  <a
                    href={doc.root ? githubBlobUrl(doc.path) : githubBlobUrl(`docs/${doc.path}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex text-sm font-medium text-emerald-700 hover:underline dark:text-emerald-400"
                  >
                    View on GitHub →
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <GitHubFAB />
    </div>
  );
}
