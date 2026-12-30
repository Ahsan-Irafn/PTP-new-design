"use client";
import { useState } from "react";
import Link from "next/link";
import { assets, links, allCourses, campuses } from "../lib/content";

export function Arrow({ className = "" }) { return <span aria-hidden="true" className={"arrow " + className}>↗</span>; }
export function ButtonLink({ href, children, secondary = false }) {
  return <Link className={"button " + (secondary ? "button-outline" : "button-dark")} href={href}>{children}<Arrow /></Link>;
}
export function Header() {
  const [open, setOpen] = useState(false);
  const [drop, setDrop] = useState(false);
  return <header className="header">
    <div className="shell header-inner">
      <Link className="brand" href="/" aria-label="Practical Training Pathways home" onClick={() => setOpen(false)}>
        <img src={assets.logo} alt="Practical Training Pathways" width="700" height="155" />
      </Link>
      <button className="mobile-toggle" aria-label="Toggle navigation" aria-expanded={open} onClick={() => {setOpen(!open);setDrop(false);}}>{open ? "Close ×" : "Menu ☰"}</button>
      <nav className={open ? "nav open" : "nav"} aria-label="Primary navigation">
        <div className="nav-dropdown" onMouseLeave={() => setDrop(false)}>
          <button className="nav-trigger" aria-expanded={drop} onClick={() => setDrop(!drop)} onMouseEnter={() => setDrop(true)}>Courses <span aria-hidden="true">⌄</span></button>
          {drop && <div className="dropdown-panel"><Link href="/courses" onClick={() => {setDrop(false);setOpen(false);}}>All courses <Arrow /></Link>{allCourses.map(c => <Link key={c.slug} href={"/courses/"+c.slug} onClick={() => {setDrop(false);setOpen(false);}}><span><small>{c.code}</small>{c.short}</span><Arrow /></Link>)}</div>}
        </div>
        {[["Licensing","/licensing"],["Funding","/funding"],["Student support","/student-support"],["About","/about"]].map(([label,href])=><Link key={href} href={href} onClick={()=>setOpen(false)}>{label}</Link>)}
        <a className="nav-login" href={links.login}>Student login</a>
        <a className="nav-cta" href={links.enrol}>Enrol <Arrow /></a>
      </nav>
    </div>
  </header>;
}
export function Footer() {
  return <footer>
    <section className="cta-section"><div className="shell cta-inner"><div><p className="eyebrow">Take your next step</p><h2>Ready to build<br/>your future?</h2><p>Talk to our team about courses, funding and eligibility.</p></div><div className="cta-actions"><ButtonLink href={links.enrol}>Check your eligibility</ButtonLink><a href="tel:0861022094" className="on-dark-link">(08) 6102 2094</a></div></div></section>
    <section className="footer-main"><div className="shell footer-grid">
      <div className="footer-brand"><img src={assets.logo} alt="Practical Training Pathways" /><p>RTO 22256 · Central Job Mart Pty Ltd<br/>ABN 51 090 423 966</p><a href="tel:0861022094">(08) 6102 2094</a><a href="mailto:info@pracpathways.com.au">info@pracpathways.com.au</a></div>
      <div><h3>Courses</h3>{allCourses.map(c=><Link key={c.slug} href={"/courses/"+c.slug}>{c.code} {c.short}</Link>)}<Link href="/funding">Government funding</Link></div>
      <div><h3>Explore PTP</h3><Link href="/licensing">Builder licensing</Link><Link href="/about">About us</Link><Link href="/student-support">Student support</Link><a href={links.policies}>Forms and policies</a><a href={links.blog}>Blog</a><Link href="/contact">Contact</Link></div>
      <div><h3>Campuses</h3>{campuses.map(c=><div key={c.name} className="footer-campus"><strong>{c.name}</strong><p>{c.address}</p></div>)}</div>
    </div><div className="shell footer-bottom"><p>We acknowledge the Traditional Owners and First Peoples of the lands where we live and deliver training, and pay our respects to Elders past, present and emerging.</p><p>© {new Date().getFullYear()} Practical Training Pathways</p></div></section>
  </footer>;
}
