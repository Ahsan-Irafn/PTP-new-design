"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { allCourses, assets, fundingNote, links } from "../lib/content";
import styles from "./MotionSections.module.css";

const tones = ["teal", "green", "slate", "mint"];
const media = [
  { src: assets.students, alt: "PTP students at the Adelaide campus" },
  { src: assets.siteVisit, alt: "PTP students at a construction site" },
  { src: assets.siteVisit, alt: "Practical building and construction training" },
  { src: assets.students, alt: "Practical Training Pathways students" },
];

function useCourseMotion(ref) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sectionNav = root.closest("main")?.querySelector("[data-section-nav]");
    const stack = root.querySelector("[data-course-stack]");
    const panels = [...root.querySelectorAll("[data-course-panel]")];
    const header = document.querySelector(".header");
    let observer;
    let animationFrame = 0;

    // Keep the cards below the sticky navigation, including at tablet sizes.
    // If a card cannot fit vertically, preserve normal scrolling instead of
    // pinning part of its content off-screen.
    function measureStack() {
      animationFrame = 0;
      if (!stack) return;
      const stackTop = Math.ceil((header?.getBoundingClientRect().height || 0) + (sectionNav?.getBoundingClientRect().height || 0)) + 18;
      const offset = 14;
      const available = window.innerHeight - stackTop - 20;
      const fits = panels.every((panel, index) =>
        panel.offsetHeight + index * offset <= available
      );
      stack.style.setProperty("--stack-top", `${stackTop}px`);
      stack.style.setProperty("--stack-offset", `${offset}px`);
      stack.dataset.stacking = String(fits && !reducedMotion.matches);
    }
    function scheduleMeasure() {
      if (!animationFrame) animationFrame = window.requestAnimationFrame(measureStack);
    }
    function updatePreference() {
      observer?.disconnect();
      measureStack();
      if (reducedMotion.matches || typeof IntersectionObserver === "undefined") {
        root.removeAttribute("data-motion");
        panels.forEach(panel => { panel.dataset.entered = "true"; panel.dataset.playing = "false"; });
        return;
      }
      root.dataset.motion = "true";
      observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          const panel = entry.target;
          if (entry.isIntersecting) panel.dataset.entered = "true";
          panel.dataset.playing = entry.isIntersecting ? "true" : "false";
        });
      }, { threshold: 0.12, rootMargin: "0px 0px 3% 0px" });
      panels.forEach(panel => observer.observe(panel));
    }
    updatePreference();
    const resizeObserver = typeof ResizeObserver !== "undefined" ? new ResizeObserver(scheduleMeasure) : null;
    panels.forEach(panel => resizeObserver?.observe(panel));
    if (header) resizeObserver?.observe(header);
    if (sectionNav) resizeObserver?.observe(sectionNav);
    window.addEventListener("resize", scheduleMeasure);
    reducedMotion.addEventListener("change", updatePreference);
    return () => {
      observer?.disconnect();
      resizeObserver?.disconnect();
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", scheduleMeasure);
      reducedMotion.removeEventListener("change", updatePreference);
    };
  }, [ref]);
}

export function AnimatedCourses({ catalogue = false, fundedOnly = false }) {
  const root = useRef(null);
  useCourseMotion(root);
  const visibleCourses = fundedOnly ? allCourses.filter(course => course.selfPaced) : allCourses;
  return (
    <section id="courses" className="shell section" ref={root}>
      {fundedOnly ? <div className="section-header"><div><p className="eyebrow">Funded qualifications</p><h2>Two courses.<br/><em>Your next step.</em></h2></div><p>Explore our subsidised live online building and construction qualifications. Participant Eligibility Criteria apply.</p></div> : catalogue ? <div className="section-header"><div><p className="eyebrow">Explore your options</p><h2>Find the right course.</h2></div><p>Choose the qualification and study format that suits your experience, goals and availability.</p></div> : <div className="section-header">
        <div><p className="eyebrow">Our courses</p><h2>Two qualifications.<br/><em>One clear pathway.</em></h2></div>
        <p>Nationally recognised construction training, designed around your working life. Choose live online classes or explore self-paced study.</p>
      </div>}
      <div className={styles.courseStack} data-course-stack>
        {visibleCourses.map((course, index) => (
          <article
            className={styles.coursePanel + " " + styles[tones[index]]}
            data-course-panel
            data-entered="false"
            data-playing="false"
            key={course.slug}
            style={{ "--stack-index": index, "--stack-layer": index + 1, "--reveal-delay": (index % 2) * 70 + "ms" }}
          >
            <div className={styles.courseMedia}>
              <img src={media[index].src} alt={media[index].alt} loading="lazy" />
              <span className={styles.mediaTag}>{course.mode}</span>
            </div>
            <div className={styles.courseCopy}>
              <p className={styles.courseCode}>{course.code}</p>
              <h3>{course.title}</h3>
              <p>{course.description}</p>
              <Link className={styles.courseAction} href={"/courses/" + course.slug}>
                View course <span aria-hidden="true">↗</span>
              </Link>
            </div>
            <dl className={styles.facts}>
              <div><dt>{course.selfPaced ? "Student fee" : "Course fee"}</dt><dd>{course.fee}</dd></div>
              <div><dt>Duration</dt><dd>{course.duration}</dd></div>
              <div><dt>Units</dt><dd>{course.units} <small>{course.unitBreakdown}</small></dd></div>
              <div><dt>Delivery</dt><dd>{course.mode}</dd></div>
            </dl>
          </article>
        ))}
      </div>
      <p className={styles.fundingNote}>{fundingNote} Self-paced courses are fee-for-service and are not subsidised.</p>
    </section>
  );
}

const licenceSteps = [
  ["Get qualified", "Complete the CPC40120 Certificate IV in Building and Construction (Building), which covers the six CBS business criteria units."],
  ["Understand the licence", "Know what CBS requires: supervisor registration, the business criteria and a police check."],
  ["Follow the SA contractor guide", "Our step-by-step guide to the SA Building Work Contractor Licence: requirements, process and eligibility."],
];

export function ExpandingLicensing() {
  const ref = useRef(null);

  // Progress is derived from scroll position; reverse scrolling reverses it.
  // DOM writes are limited to CSS custom properties within a single frame.
  useEffect(() => {
    const section = ref.current;
    if (!section) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    function update() {
      frame = 0;
      const viewport = Math.max(1, window.innerHeight);
      const top = section.getBoundingClientRect().top;
      const start = viewport * 0.82;
      const finish = viewport * 0.13;
      const raw = Math.max(0, Math.min(1, (start - top) / (start - finish)));
      const progress = reducedMotion.matches ? 1 : raw * raw * (3 - 2 * raw);
      const initialInset = Math.min(90, window.innerWidth * (window.innerWidth < 700 ? 0.025 : 0.045));
      section.style.setProperty("--panel-inset", ((1 - progress) * initialInset).toFixed(2) + "px");
      section.style.setProperty("--panel-radius", ((1 - progress) * 28).toFixed(2) + "px");
      section.style.setProperty("--panel-lift", ((1 - progress) * 16).toFixed(2) + "px");
    }
    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reducedMotion.addEventListener("change", schedule);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reducedMotion.removeEventListener("change", schedule);
    };
  }, []);

  return (
    <section ref={ref} className={styles.licenceSection} aria-labelledby="licensing-title">
      <div className={styles.licenceBackground} aria-hidden="true" />
      <div className={styles.licenceContent}>
        <p className={styles.licenceEyebrow}>Licensing in SA</p>
        <h2 id="licensing-title">From classroom to licence</h2>
        <ol className={styles.licenceSteps}>
          {licenceSteps.map(([title, description], index) => (
            <li key={title}>
              <span className={styles.stepNumber} aria-hidden="true">{index + 1}</span>
              <h3>{title}</h3>
              <p>{description}</p>
              {index === 2 && <a className={styles.licenceLink} href="/licensing">Explore the SA licensing pathway <span aria-hidden="true">↗</span></a>}
            </li>
          ))}
        </ol>
        <p className={styles.licenceDisclaimer}>Completing a qualification does not guarantee a licence or registration. CBS SA assesses every application.</p>
      </div>
    </section>
  );
}
