"use client";
import { useEffect, useRef, useState } from "react";
import { nav } from "../lib/content";
import { Arrow, Logo } from "./ui";

export default function Header() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); button.current?.focus(); } };
    const wide = window.matchMedia("(min-width: 1024px)");
    const resize = () => { if (wide.matches) setOpen(false); };
    window.addEventListener("keydown", key);
    wide.addEventListener("change", resize);
    const main = document.querySelectorAll("main, footer");
    main.forEach((el) => el.setAttribute("inert", ""));
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", key);
      wide.removeEventListener("change", resize);
      main.forEach((el) => el.removeAttribute("inert"));
    };
  }, [open]);

  const link = "navlink py-2";
  return (
    <header className="absolute inset-x-0 top-0 z-30 text-white">
      <div className="wrap flex h-20 items-center justify-between">
        <div onClick={() => setOpen(false)}>
          <Logo />
        </div>
        <nav aria-label="Main" className="hidden gap-8 text-sm lg:flex">
          {nav.main.map((l) => <a key={l.href} className={link} href={l.href}>{l.label}</a>)}
        </nav>
        <nav aria-label="Secondary" className="hidden items-center gap-8 text-sm lg:flex">
          {nav.side.map((l) => <a key={l.href} className={link} href={l.href}>{l.label}</a>)}
          <a className={`${link} flex items-center gap-2`} href="#contact">Contact Us <Arrow /></a>
        </nav>
        <button ref={button} type="button" className="relative z-40 min-h-11 px-2 text-sm lg:hidden" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
          {open ? "Close −" : "Menu +"}
        </button>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="fixed inset-0 z-30 overflow-y-auto bg-deep px-6 pt-28 pb-10 lg:hidden">
          {[...nav.main, ...nav.side, { label: "Contact Us", href: "#contact" }].map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="flex items-center justify-between border-b border-white/20 py-4 font-display text-2xl">
              {l.label} <Arrow />
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
