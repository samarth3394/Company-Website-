"use client";
import { useState } from "react";
import { products } from "../../lib/content";
import { Arrow, Heading } from "../ui";

function discuss(service: string, description: string) {
  window.dispatchEvent(
    new CustomEvent("bn:select-service", {
      detail: { service, description },
    })
  );
}

function ProductPreview({ index }: { index: number }) {
  if (index === 0) {
    // BREXAL: Observability & Anomaly Correlation preview
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-white/10 pb-3 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-white/60">
          <span>brexal // live telemetry</span>
          <span className="inline-flex items-center gap-1.5 text-[#6b8cff]">
            <span className="size-1.5 animate-pulse rounded-full bg-[#6b8cff]" />
            anomaly isolated
          </span>
        </div>
        <svg viewBox="0 0 420 120" className="h-28 w-full overflow-visible" aria-hidden="true">
          <defs>
            <linearGradient id="brexalFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1535f5" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#1535f5" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0 95 H420 M0 60 H420 M0 25 H420" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 4" />
          <path
            d="M0 92 L45 88 L90 90 L135 84 L175 86 L210 22 L245 78 L290 85 L340 82 L420 86 L420 120 L0 120 Z"
            fill="url(#brexalFill)"
          />
          <path
            d="M0 92 L45 88 L90 90 L135 84 L175 86 L210 22 L245 78 L290 85 L340 82 L420 86"
            fill="none"
            stroke="#4a80ff"
            strokeWidth="2"
          />
          <circle cx="210" cy="22" r="5" fill="#1535f5" stroke="#fff" strokeWidth="1.5" />
        </svg>
        <div className="grid gap-2 sm:grid-cols-3">
          {[
            { name: "API Gateway", state: "Healthy", active: false },
            { name: "Inference Node", state: "Root Cause", active: true },
            { name: "Queue Worker", state: "Synced", active: false },
          ].map((node) => (
            <div
              key={node.name}
              className={`border px-3 py-2.5 font-mono text-[0.7rem] ${
                node.active ? "border-blue bg-blue/15 text-white" : "border-white/10 bg-white/[0.02] text-white/70"
              }`}
            >
              <p className="truncate font-medium">{node.name}</p>
              <p className={`mt-1 text-[0.65rem] uppercase tracking-wider ${node.active ? "text-[#8aa6ff]" : "text-white/45"}`}>
                {node.state}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (index === 1) {
    // AI Desktop Environment: Command Palette & Agent Workspace
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-white/10 pb-3 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-white/60">
          <span>desktop // workspace</span>
          <span className="border border-white/15 px-1.5 py-0.5 text-[0.62rem] text-white/70">⌘ K</span>
        </div>
        <div className="border border-blue/70 bg-ink/80 px-3.5 py-3 shadow-[0_0_24px_rgba(21,53,245,0.22)]">
          <div className="flex items-center gap-2.5 font-mono text-xs text-white/90">
            <span className="text-[#6b8cff]">&gt;</span>
            <span>Summarize local specs &amp; draft release checklist</span>
            <span className="ml-auto h-3.5 w-0.5 animate-pulse bg-[#6b8cff]" />
          </div>
        </div>
        <div className="grid gap-2.5 sm:grid-cols-3">
          {[
            { label: "Agent Runtime", meta: "Active" },
            { label: "Local Context", meta: "Indexed" },
            { label: "System Actions", meta: "Ready" },
          ].map((tile, idx) => (
            <div
              key={tile.label}
              className={`border p-3 ${idx === 0 ? "border-white/25 bg-white/[0.06]" : "border-white/10 bg-white/[0.02]"}`}
            >
              <p className="font-mono text-[0.65rem] uppercase tracking-wider text-[#6b8cff]">{tile.meta}</p>
              <p className="mt-1.5 font-display text-sm font-medium text-white">{tile.label}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Bharti AI Business Tool: Workflow Pipeline & Analytics
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-white/60">
        <span>business suite // automation</span>
        <span className="text-[#6b8cff]">4 stages active</span>
      </div>
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {["Intake", "Doc AI", "Decision", "CRM Sync"].map((step, idx) => (
          <div
            key={step}
            className={`relative border px-3 py-3 ${
              idx === 1 || idx === 2 ? "border-blue/70 bg-blue/15" : "border-white/10 bg-white/[0.02]"
            }`}
          >
            <span className="font-mono text-[0.62rem] text-white/50">0{idx + 1}</span>
            <p className="mt-1 font-display text-sm font-medium text-white">{step}</p>
          </div>
        ))}
      </div>
      <div className="space-y-2 pt-1">
        {[
          { label: "Document Extraction", w: "86%" },
          { label: "Workflow Routing", w: "72%" },
        ].map((bar) => (
          <div key={bar.label} className="space-y-1">
            <div className="flex justify-between font-mono text-[0.65rem] uppercase tracking-wider text-white/60">
              <span>{bar.label}</span>
              <span>{bar.w}</span>
            </div>
            <div className="h-1.5 w-full bg-white/10">
              <div className="h-full bg-blue" style={{ width: bar.w }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Projects() {
  const [active, setActive] = useState(0);
  const current = products[active];

  return (
    <section id="products" aria-labelledby="products-title" className="relative overflow-hidden bg-ink py-16 text-white sm:py-24 lg:py-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-1/2 size-[34rem] -translate-y-1/2 rounded-full bg-blue/20 blur-3xl"
      />
      <div className="wrap relative">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Heading id="products-title">Our products</Heading>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/70 sm:text-base">
              Proprietary AI products currently in active development — built from our engineering work and launching soon.
            </p>
          </div>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#6b8cff]">+ In development</p>
        </div>

        {/* Mobile horizontal scrollable product tabs */}
        <div
          role="tablist"
          aria-label="Products"
          className="mt-8 -mx-5 flex snap-x snap-mandatory gap-2.5 overflow-x-auto px-5 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:hidden"
        >
          {products.map((p, i) => {
            const selected = active === i;
            return (
              <button
                key={p.title}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActive(i)}
                className={`min-h-11 shrink-0 snap-start border px-4 py-2.5 text-left font-mono text-xs uppercase tracking-[0.12em] transition-colors ${
                  selected
                    ? "border-blue bg-blue text-white"
                    : "border-white/15 bg-white/[0.03] text-white/75 hover:border-white/35"
                }`}
              >
                0{i + 1} · {p.title}
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid items-start gap-8 lg:mt-14 lg:grid-cols-[0.95fr_1.25fr] lg:gap-14">
          {/* Desktop interactive product selector */}
          <div role="tablist" aria-label="Products" className="hidden border-t border-white/15 lg:block">
            {products.map((p, i) => {
              const selected = active === i;
              return (
                <button
                  key={p.title}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActive(i)}
                  className={`group flex w-full items-start justify-between gap-4 border-b border-white/15 py-6 pl-5 pr-4 text-left transition-colors ${
                    selected ? "border-l-2 border-l-blue bg-white/[0.04]" : "border-l-2 border-l-transparent hover:bg-white/[0.02]"
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-3 font-mono text-[0.7rem] uppercase tracking-[0.14em]">
                      <span className={selected ? "text-[#6b8cff]" : "text-white/45"}>0{i + 1}</span>
                      <span className="inline-flex items-center gap-1.5 text-white/60">
                        <span className={`size-1.5 rounded-full ${selected ? "animate-pulse bg-[#6b8cff]" : "bg-white/30"}`} />
                        {p.status}
                      </span>
                    </div>
                    <h3 className={`mt-2 font-display text-2xl font-semibold transition-colors ${selected ? "text-white" : "text-white/65 group-hover:text-white"}`}>
                      {p.title}
                    </h3>
                  </div>
                  <Arrow className={`mt-2 shrink-0 transition-opacity ${selected ? "text-[#6b8cff] opacity-100" : "opacity-30 group-hover:opacity-80"}`} />
                </button>
              );
            })}
          </div>

          {/* Interactive Dark Showcase Panel */}
          <div
            key={current.title}
            role="tabpanel"
            className="enter border border-white/15 bg-graphite p-6 sm:p-8"
          >
            <ProductPreview index={active} />

            <div className="mt-7 border-t border-white/15 pt-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="border border-blue/50 bg-blue/15 px-2.5 py-1 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-[#8aa6ff]">
                  {current.status} · Coming Soon
                </span>
                <span className="font-mono text-xs text-white/50">0{active + 1} / 0{products.length}</span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-semibold text-white sm:text-3xl">{current.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">{current.text}</p>

              <ul className="mt-5 flex flex-wrap gap-2">
                {current.highlights.map((item) => (
                  <li key={item} className="border border-white/15 px-2.5 py-1 font-mono text-[0.68rem] uppercase tracking-[0.1em] text-white/75">
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-7">
                <a
                  href="#contact"
                  onClick={() => discuss("Generative AI", `I would like early access or updates on ${current.title}.`)}
                  className="btn w-full justify-center bg-white text-sm text-ink hover:bg-soft sm:w-auto"
                >
                  Request early access <Arrow />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
