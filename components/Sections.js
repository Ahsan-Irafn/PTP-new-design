import Link from "next/link";
import { Arrow, ButtonLink } from "./SiteChrome";
import { assets, courses, campuses, fundingNote, faqs, testimonials, benefits, licensingNote, links } from "../lib/content";

export function CourseCard({ course, index = 0 }) {
  return <article className={"course-card course-card-"+(index%2)}><div className="course-card-top"><span className="course-code">{course.code}</span><span>{course.mode}</span></div><h3>{course.title}</h3><p>{course.description}</p><div className="course-metrics"><div><strong>{course.fee}</strong><small>Student fee</small></div><div><strong>{course.duration}</strong><small>Duration</small></div><div><strong>{course.units}</strong><small>Units · {course.unitBreakdown}</small></div></div><Link className="course-link" href={"/courses/"+course.slug}>View course <Arrow /></Link></article>;
}
export function CourseSection() {
  return <section id="courses" className="section shell"><div className="section-header"><div><p className="eyebrow">Our courses</p><h2>Two qualifications.<br/><em>One clear pathway.</em></h2></div><p>Career-focused, nationally recognised construction training, designed around your working life.</p></div><div className="course-grid">{courses.map((c,i)=><CourseCard course={c} index={i} key={c.slug}/>)}</div><div className="course-footer"><Link href="/courses">Explore self-paced study options <Arrow /></Link><p className="small">{fundingNote}</p></div></section>;
}
export function Accreditation() {
  return <section className="accreditation"><div className="shell accreditation-inner"><div><p className="eyebrow">Nationally recognised training</p><strong>RTO 22256</strong></div><img src={assets.government} alt="Supported by Government of South Australia"/><img src={assets.nrt} alt="Nationally Recognised Training"/><p>{fundingNote}</p></div></section>;
}
export function Licensing() {
  const steps = [["Get qualified","Complete the Certificate IV with the six CBS business criteria units."],["Understand the requirements","Explore supervisor registration, the business criteria and police check requirements."],["Plan your next step","Use our SA building contractor licence guide to prepare for the application process."]];
  return <section className="licensing-section"><div className="shell licensing-inner"><div className="licensing-picture"><img src={assets.siteVisit} alt="PTP students visiting a construction site"/><div className="photo-label">Learning beyond the classroom.</div></div><div><p className="eyebrow">Licensing in South Australia</p><h2>From classroom<br/>to licence.</h2><div className="steps">{steps.map(([title,desc],i)=><div className="step" key={title}><span>{String(i+1).padStart(2,"0")}</span><div><h3>{title}</h3><p>{desc}</p></div></div>)}</div><ButtonLink href="/licensing" secondary>Explore the licensing pathway</ButtonLink><p className="small disclaimer">{licensingNote}</p></div></div></section>;
}
export function WhyPTP() {
  return <section className="section shell"><div className="section-header"><div><p className="eyebrow">Why PTP</p><h2>Build knowledge.<br/><em>Build confidence.</em></h2></div><p>Industry-focused training with the expertise and support to help you take the next step.</p></div><div className="benefit-grid">{benefits.map(([title,desc],i)=><article key={title}><span className="benefit-marker">{["↗","◎","✦","⇄","＋","✓"][i]}</span><h3>{title}</h3><p>{desc}</p></article>)}</div></section>;
}
export function Testimonials() {
  return <section className="testimonials section"><div className="shell"><div className="section-header"><div><p className="eyebrow">Hear from our students</p><h2>In their own words.</h2></div><p>Meet learners who have chosen PTP to develop their construction careers.</p></div><div className="testimonial-grid">{testimonials.map(([title,href])=><a className="testimonial" href={href} key={title} target="_blank" rel="noreferrer"><div className="testimonial-image" style={{backgroundColor:"#235d54",backgroundImage:"linear-gradient(0deg,rgba(12,56,53,.55),transparent), url(https://i.ytimg.com/vi/"+href.split("/").at(-1)+"/hqdefault.jpg)"}}><span className="play" aria-hidden="true">▶</span></div><div className="testimonial-caption"><h3>{title}</h3><Arrow /></div></a>)}</div></div></section>;
}
export function Campuses() {
  return <section className="section shell" id="campuses"><div className="section-header"><div><p className="eyebrow">Our campuses</p><h2>Local to South Australia.</h2></div><p>Two campuses, with flexible training and support.</p></div><div className="campus-grid">{campuses.map(c=><article key={c.name}><div><h3>{c.name}</h3><p>{c.address}</p><p>{c.details}</p></div><a href={c.map} target="_blank" rel="noreferrer" className="button button-outline">Get directions <Arrow /></a></article>)}</div></section>;
}
export function FAQ() {
  return <section className="faq-section" id="faq"><div className="shell faq-inner"><div><p className="eyebrow">Frequently asked questions</p><h2>Before you<br/>enrol.</h2><p>Have another question? <Link href="/contact">Talk to our team.</Link></p></div><div className="faq-list">{faqs.map(([q,a])=><details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div></div></section>;
}
