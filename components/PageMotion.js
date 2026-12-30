"use client";

import { useEffect, useRef } from "react";
import "./PageMotion.css";

// Progressive enhancement only: server-rendered content is always readable.
export default function PageMotion() {
  const marker = useRef(null);
  useEffect(() => {
    const root = marker.current?.closest("main");
    if (!root) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const nodes = [...new Set(root.querySelectorAll("[data-reveal], [data-reveal-group] > *"))];
    const expands = [...root.querySelectorAll("[data-expand]")];
    const timelines = [...root.querySelectorAll("[data-timeline]")];
    let observer;
    let frame = 0;

    function updateScroll() {
      frame = 0;
      const height = window.innerHeight || 1;
      const reduced = preference.matches;
      const clamp = value => Math.max(0, Math.min(1, value));
      expands.forEach(panel => {
        const top = panel.getBoundingClientRect().top;
        const progress = reduced ? 1 : clamp((height * .87 - top) / (height * .69));
        const eased = progress * progress * (3 - 2 * progress);
        const maxInset = Math.min(60, window.innerWidth * (window.innerWidth < 700 ? .022 : .04));
        panel.style.setProperty("--expand-inset", `${((1 - eased) * maxInset).toFixed(2)}px`);
        panel.style.setProperty("--expand-radius", `${((1 - eased) * 24).toFixed(2)}px`);
      });
      timelines.forEach(timeline => {
        const bounds = timeline.getBoundingClientRect();
        const progress = reduced ? 1 : clamp((height * .56 - bounds.top) / Math.max(1, bounds.height - 24));
        timeline.style.setProperty("--timeline-progress", `${(progress * 100).toFixed(2)}%`);
      });
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(updateScroll); }
    function configure() {
      observer?.disconnect();
      if (preference.matches || typeof IntersectionObserver === "undefined") {
        root.removeAttribute("data-motion-active");
        nodes.forEach(node => node.removeAttribute("data-reveal-state"));
        updateScroll();
        return;
      }
      root.dataset.motionActive = "true";
      const viewport = window.innerHeight || 1;
      observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
            entry.target.dataset.revealState = "shown";
            observer.unobserve(entry.target);
          }
        });
      }, { rootMargin: "0px 0px -18px 0px", threshold: 0 });
      nodes.forEach(node => {
        // Never hide content already visible when navigation/hydration completes.
        if (node.dataset.revealState === "shown" || node.getBoundingClientRect().top <= viewport * .92) {
          node.dataset.revealState = "shown";
          return;
        }
        const group = node.parentElement?.hasAttribute("data-reveal-group") ? node.parentElement : null;
        const index = group ? [...group.children].indexOf(node) : 0;
        node.style.setProperty("--reveal-delay", `${(index % 4) * 70}ms`);
        node.dataset.revealState = "pending";
        observer.observe(node);
      });
      updateScroll();
    }
    configure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    preference.addEventListener("change", configure);
    return () => {
      observer?.disconnect();
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      preference.removeEventListener("change", configure);
      nodes.forEach(node => { node.removeAttribute("data-reveal-state"); node.style.removeProperty("--reveal-delay"); });
      root.removeAttribute("data-motion-active");
    };
  }, []);
  return <span ref={marker} hidden aria-hidden="true"/>;
}
