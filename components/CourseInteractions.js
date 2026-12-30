"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./CourseDetail.module.css";

export function CourseSectionNav({ items, label = "Course sections" }) {
  const ref = useRef(null);
  const listRef = useRef(null);
  const [active, setActive] = useState(items[0]?.[0]);
  useEffect(() => {
    const node = ref.current;
    const wrapper = node?.closest("main");
    const header = document.querySelector(".header");
    if (!node || !wrapper) return;
    let frame = 0;
    function update() {
      frame = 0;
      const headerHeight = header?.getBoundingClientRect().height || 0;
      wrapper.style.setProperty("--course-anchor-top", `${Math.ceil(headerHeight + node.offsetHeight + 16)}px`);
      node.style.setProperty("--course-nav-top", `${Math.ceil(headerHeight)}px`);
      const cutoff = headerHeight + node.offsetHeight + 36;
      let current = items[0][0];
      items.forEach(([id]) => { const target = document.getElementById(id); if (target && target.getBoundingClientRect().top <= cutoff) current = id; });
      setActive(current);
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(update); }
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(schedule) : null;
    observer?.observe(node);
    if (header) observer?.observe(header);
    return () => { window.removeEventListener("scroll", schedule); window.removeEventListener("resize", schedule); observer?.disconnect(); if (frame) cancelAnimationFrame(frame); };
  }, [items]);
  useEffect(() => {
    const list = listRef.current;
    const link = list?.querySelector('[aria-current="location"]');
    if (link && list) {
      const left = link.getBoundingClientRect().left - list.getBoundingClientRect().left + list.scrollLeft;
      if (left < list.scrollLeft || left + link.offsetWidth > list.scrollLeft + list.clientWidth) list.scrollTo({ left: Math.max(0, left - 16), behavior: "auto" });
    }
  }, [active]);
  return <nav className={styles.sectionNav} ref={ref} data-section-nav aria-label={label}><div className="shell"><div ref={listRef} className={styles.navLinks}>{items.map(([id, label]) => <a href={`#${id}`} key={id} aria-current={active === id ? "location" : undefined} onClick={() => setActive(id)}>{label}</a>)}</div></div></nav>;
}

export function CourseUnits({ units, prerequisites, hasCBS }) {
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const count = name => name === "All" ? units.length : name === "CBS" ? units.filter(unit => unit[3]).length : units.filter(unit => unit[2] === name).length;
  const matches = units.filter(([code, title, type, cbs]) => (filter === "All" || (filter === "CBS" ? cbs : type === filter)) && `${code} ${title}`.toLowerCase().includes(query.trim().toLowerCase()));
  return <div className={styles.unitsBox} data-reveal>
    <div className={styles.unitsToolbar}>
      <div className={styles.unitFilters} role="group" aria-label="Filter units of competency">{["All", "Core", "Elective", ...(hasCBS ? ["CBS"] : [])].map(name => <button type="button" key={name} aria-pressed={filter === name} onClick={() => setFilter(name)}>{name === "All" ? "All units" : name === "CBS" ? "CBS business units" : name} ({count(name)})</button>)}</div>
      <label className={styles.unitSearch}><span>Search units</span><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Code or unit title" type="search" /></label>
    </div>
    <p className={styles.unitCount} aria-live="polite">Showing {matches.length} of {units.length} units</p>
    <div className={styles.unitTableWrap}><table className={styles.unitTable}><thead><tr><th scope="col">Unit code</th><th scope="col">Unit of competency</th><th scope="col">Type</th>{hasCBS && <th scope="col">CBS business unit</th>}</tr></thead><tbody>{matches.length ? matches.map(([code, title, type, cbs]) => <tr key={code}><th scope="row"><span>{code}</span></th><td>{title}</td><td><span className={type === "Core" ? styles.corePill : styles.electivePill}>{type}</span></td>{hasCBS && <td>{cbs ? <span className={styles.cbsMark}>Yes</span> : "—"}</td>}</tr>) : <tr><td colSpan={hasCBS ? 4 : 3}>No matching units. Try another filter or search term.</td></tr>}</tbody></table></div>
    <div className={styles.prerequisites}><h3>Unit prerequisites</h3>{prerequisites.map(([code, required]) => <p key={code}><strong>{code}</strong> requires {required}.</p>)}</div>
  </div>;
}
