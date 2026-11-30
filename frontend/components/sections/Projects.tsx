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
    return (
      <div className="space-y-2 sm:space-y-4">
        <div className="flex items-center justify-between border-b border-white/10 pb-2 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-white/60 sm:pb-2.5 sm:text-[0.68rem]">
          <span>brexal // telemetry</span>
          <span className="inline-flex items-center gap-1.5 text-[#6b8cff]">
            <span className="size-1.5 animate-pulse rounded-full bg-[#6b8cff]" />
            isolated
          </span>
        </div>
        <svg viewBox="0 0 420 110" className="h-12 w-full overflow-visible sm:h-28" aria-hidden="true">
          <defs>
            <linearGradient id="brexalFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1535f5" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#1535f5" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0 88 H420 M0 55 H420 M0 22 H420" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 4" />
          <path
            d="M0 86 L45 82 L90 84 L135 78 L175 80 L210 18 L245 72 L290 79 L340 76 L420 80 L420 110 L0 110 Z"
            fill="url(#brexalFill)"
          />
          <path
            d="M0 86 L45 82 L90 84 L135 78 L175 80 L210 18 L245 72 L290 79 L340 76 L420 80"
            fill="none"
            stroke="#4a80ff"
            strokeWidth="2"
          />
          <circle cx="210" cy="18" r="5" fill="#1535f5" stroke="#fff" strokeWidth="1.5" />
        </svg>
        <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
          {[
            { name: "Gateway", state: "Healthy", active: false },
            { name: "Inference", state: "Root Cause", active: true },
            { name: "Worker", state: "Synced", active: false },
          ].map((node) => (
            <div
              key={node.name}
              className={`border px-2 py-1.5 font-mono text-[0.6rem] sm:px-3 sm:py-2.5 sm:text-[0.7rem] ${
                node.active ? "border-blue bg-blue/15 text-white" : "border-white/10 bg-white/[0.02] text-white/70"
              }`}
            >
              <p className="truncate font-medium">{node.name}</p>
              <p className={`hidden truncate text-[0.65rem] uppercase tracking-wider sm:mt-0.5 sm:block ${node.active ? "text-[#8aa6ff]" : "text-white/45"}`}>
                {node.state}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (index === 1) {
    return (
      <div className="space-y-2 sm:space-y-4">
        <div className="flex items-center justify-between border-b border-white/10 pb-2 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-white/60 sm:pb-2.5 sm:text-[0.68rem]">
          <span>desktop // workspace</span>
          <span className="border border-white/15 px-1.5 py-0.5 text-[0.58rem] text-white/70">⌘ K</span>
        </div>
        <div className="border border-blue/70 bg-ink/80 px-2.5 py-2 shadow-[0_0_24px_rgba(21,53,245,0.22)] sm:px-3.5 sm:py-3">
          <div className="flex items-center gap-2 font-mono text-[0.68rem] text-white/90 sm:text-xs">
            <span className="text-[#6b8cff]">&gt;</span>
            <span className="truncate">Run local AI agent workflow</span>
            <span className="ml-auto h-3 w-0.5 shrink-0 animate-pulse bg-[#6b8cff]" />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-1.5 sm:gap-2.5">
          {[
            { label: "Agents", meta: "Active" },
            { label: "Context", meta: "Indexed" },
            { label: "Actions", meta: "Ready" },
          ].map((tile, idx) => (
            <div
              key={tile.label}
              className={`border px-2 py-1.5 sm:p-3 ${idx === 0 ? "border-white/25 bg-white/[0.06]" : "border-white/10 bg-white/[0.02]"}`}
            >
              <p className="hidden font-mono text-[0.65rem] uppercase tracking-wider text-[#6b8cff] sm:block">{tile.meta}</p>
              <p className="truncate font-display text-[0.7rem] font-medium text-white sm:mt-1 sm:text-sm">{tile.label}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-2 sm:space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-2 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-white/60 sm:pb-2.5 sm:text-[0.68rem]">
        <span>business // automation</span>
        <span className="text-[#6b8cff]">4 stages</span>
      </div>
      <div className="grid grid-cols-4 gap-1.5 sm:gap-2.5">
        {["Intake", "Doc AI", "Decision", "CRM"].map((step, idx) => (
          <div
            key={step}
            className={`border px-2 py-1.5 sm:px-3 sm:py-3 ${
              idx === 1 || idx === 2 ? "border-blue/70 bg-blue/15" : "border-white/10 bg-white/[0.02]"
            }`}
          >
            <span className="hidden font-mono text-[0.62rem] text-white/50 sm:block">0{idx + 1}</span>
            <p className="truncate font-display text-[0.68rem] font-medium text-white sm:mt-0.5 sm:text-sm">{step}</p>
          </div>
        ))}
      </div>
      <div className="space-y-1.5 pt-0.5 sm:space-y-2">
        {[
          { label: "Document Extraction", w: "86%", hideMobile: false },
          { label: "Workflow Routing", w: "72%", hideMobile: true },
        ].map((bar) => (
          <div key={bar.label} className={`space-y-1 ${bar.hideMobile ? "hidden sm:block" : ""}`}>
            <div className="flex justify-between font-mono text-[0.6rem] uppercase tracking-wider text-white/60 sm:text-[0.65rem]">
              <span>{bar.label}</span>
              <span>{bar.w}</span>
            </div>
            <div className="h-1 w-full bg-white/10 sm:h-1.5">
              <div className="h-full bg-blue" style={{ width: bar.w }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProductCardBody({ index }: { index: number }) {
  const item = products[index];
  return (
    <>
      <ProductPreview index={index} />
      <div className="mt-3.5 flex flex-1 flex-col justify-between border-t border-white/15 pt-3.5 sm:mt-7 sm:pt-6">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="border border-blue/50 bg-blue/15 px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-[#8aa6ff] sm:px-2.5 sm:py-1 sm:text-[0.65rem]">
              {item.status} · Coming Soon
            </span>
            <span className="font-mono text-[0.68rem] text-white/50 sm:text-xs">0{index + 1} / 0{products.length}</span>
          </div>

          <h3 className="mt-2.5 font-display text-lg font-semibold text-white sm:mt-4 sm:text-3xl">{item.title}</h3>
          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-white/75 sm:mt-3 sm:line-clamp-none sm:text-base">{item.text}</p>

          <ul className="mt-3 flex flex-wrap gap-1.5 sm:mt-5 sm:gap-2">
            {item.highlights.map((tag) => (
              <li key={tag} className="border border-white/15 px-2 py-0.5 font-mono text-[0.58rem] uppercase tracking-[0.08em] text-white/75 sm:px-2.5 sm:py-1 sm:text-[0.68rem]">
                {tag}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-4 sm:mt-7">
          <a
            href="#contact"
            onClick={() => discuss("Generative AI", `I would like early access or updates on ${item.title}.`)}
            className="btn min-h-10 w-full justify-center bg-white py-2 text-xs text-ink hover:bg-soft sm:min-h-11 sm:w-auto sm:text-sm"
          >
            Request early access <Arrow />
          </a>
        </div>
      </div>
    </>
  );
}

export default function Projects() {
  const [active, setActive] = useState(0);

  return (
    <section id="products" aria-labelledby="products-title" className="relative overflow-hidden bg-ink py-12 text-white sm:py-24 lg:py-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-1/2 size-[34rem] -translate-y-1/2 rounded-full bg-blue/20 blur-3xl"
      />
      <div className="wrap relative">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <Heading id="products-title">Our products</Heading>
            <p className="mt-3 max-w-xl text-xs leading-relaxed text-white/70 sm:mt-5 sm:text-base">
              Proprietary AI products currently in active development — built from our engineering work and launching soon.
            </p>
          </div>
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-[#6b8cff] lg:hidden">+ Swipe →</p>
          <p className="hidden font-mono text-xs uppercase tracking-[0.16em] text-[#6b8cff] lg:block">+ In development</p>
        </div>

        {/* Mobile: Compact horizontally scrollable dark showcase cards */}
        <div className="mt-6 -mx-5 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-5 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:hidden">
          {products.map((p, i) => (
            <article
              key={p.title}
              className="flex w-[84vw] max-w-[21rem] shrink-0 snap-start flex-col border border-white/15 bg-graphite p-4"
            >
              <ProductCardBody index={i} />
            </article>
          ))}
        </div>

        {/* Desktop: Interactive tabbed dark showcase */}
        <div className="mt-14 hidden items-start gap-14 lg:grid lg:grid-cols-[0.95fr_1.25fr]">
          <div role="tablist" aria-label="Products" className="border-t border-white/15">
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

          <div
            key={products[active].title}
            role="tabpanel"
            className="enter flex flex-col border border-white/15 bg-graphite p-8"
          >
            <ProductCardBody index={active} />
          </div>
        </div>
      </div>
    </section>
  );
}
