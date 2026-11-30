"use client";
import { useEffect } from "react";

/** Adds .in to [data-reveal] elements as they enter the viewport. Content stays visible without JavaScript. */
export default function Motion() {
  useEffect(() => {
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { threshold: 0.12 },
    );
    document.documentElement.classList.add("motion");
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
    return () => { io.disconnect(); document.documentElement.classList.remove("motion"); };
  }, []);
  return null;
}
