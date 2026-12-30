import Link from "next/link";
import { assets, courses, links, licensingNote, fundingNote } from "../lib/content";
import { cbs, residentialScope, pathways, licenceSteps, licensingFAQs } from "../lib/licensing";
import { ButtonLink, Arrow } from "./SiteChrome";
import { CourseSectionNav } from "./CourseInteractions";
import { AnimatedCourses } from "./MotionSections";
import PageMotion from "./PageMotion";
import LicensingExplorer from "./LicensingExplorer";
import styles from "./LicensingPage.module.css";

const nav = [["licence-types","Licence types"],["experience","Experience pathways"],["pathway-explorer","Pathway explorer"],["courses","Courses"],["application","How to apply"],["licensing-questions","FAQs"]];
const concepts = [
  ["Supervise","Supervisor registration","Permission to supervise building work within a particular scope, based on relevant skills, qualifications and experience."],
  ["Contract","Contractor licence","Authorisation to contract for building work as a business or individual, subject to business, financial and other licensing requirements."],
  ["Train","A qualification","Nationally recognised training, such as the Certificate IV or Diploma. A qualification alone does not authorise you to supervise or contract."],
];
const comparison = [
  {title:"Building work supervisor registration",tag:"Supervise the work", items:["Registration is limited to the building work stated in your approved conditions, including relevant building classes and size.","CBS assesses your qualifications and documented experience against the conditions for your chosen scope.","CBS may require a technical interview.","Supervisor registration alone is not a licence to contract for building work."],url:cbs.supervisor, action:"Official supervisor registration requirements"},
  {title:"Building work contractor licence",tag:"Contract for the work",items:["Authorises an individual or business to enter into contracts for building work within the licensed scope.","Business knowledge, financial evidence and a police check may be required, subject to applicable exceptions.","Applicants need an appropriately registered supervisor for the work.","A sole trader may apply for both contractor licensing and supervisor registration."],url:cbs.contractor,action:"Official contractor licensing requirements"},
];
const support = [
  ["Compare the qualifications","Understand how the Certificate IV and Diploma differ, including technical and business units relevant to the pathway you are exploring."],
  ["Plan your study","Discuss live online timetables, self-paced study, practical assessments and how to balance training with work."],
  ["Explore Skills SA funding","Find out whether you may qualify for subsidised training and confirm your contribution fee before enrolling."],
  ["Prepare your questions for CBS","Identify what to ask CBS about the specific work you intend to undertake, your background and evidence. PTP does not make licensing decisions."],
];

function Heading({eyebrow,title,children}) { return <div className={styles.heading} data-reveal><div><p className="eyebrow">{eyebrow}</p><h2>{title}</h2></div>{children&&<div>{children}</div>}</div>; }

export default function LicensingPage(){
  return <main id="main" className={styles.page}>
    <PageMotion/>
    <section className={styles.hero}>
      <div className="shell">
        <nav className={styles.breadcrumb} aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span>Builder licensing</span></nav>
        <div className={styles.heroGrid}>
          <div className={styles.heroCopy} data-hero-enter><p className="eyebrow">South Australian builder licensing</p><h1>Want to become a <em>licensed builder?</em></h1><p>Understand which licence or registration you may need, what evidence Consumer and Business Services (CBS) assesses, and how construction training fits into your pathway.</p><div className="hero-actions"><ButtonLink href="#pathway-explorer">Explore your pathway</ButtonLink><ButtonLink href="#licence-types" secondary>Understand the two licences</ButtonLink></div><span className={styles.heroNote}>Original PTP guide fact-checked 12 November 2026. CBS conditions checked 30 December 2026.</span></div>
          <div className={styles.heroPhoto} data-hero-enter data-hero-media style={{"--hero-delay":"120ms"}}><img src={assets.siteVisit} alt="Practical Training Pathways learners at a construction site" fetchPriority="high"/><div className={styles.photoCaption}><span>Practical Training Pathways</span><strong>Construction site visit</strong></div></div>
        </div>
        <div className={styles.heroBottom} data-hero-enter style={{"--hero-delay":"200ms"}}><a href="#licence-types">Choose your scope <Arrow/></a><a href="#experience">Plan your experience <Arrow/></a><a href="#courses">Compare training <Arrow/></a><a href={cbs.home}>CBS SA is the licensing authority <Arrow/></a></div>
      </div>
    </section>
    <CourseSectionNav items={nav} label="Licensing guide"/>
    <section className={styles.section+" shell"}>
      <Heading eyebrow="Start here" title="Three things to understand."><p>Becoming a licensed builder involves more than completing a course. Registration, a contractor licence and construction qualifications serve different purposes.</p></Heading>
      <div className={styles.conceptGrid} data-reveal-group>{concepts.map(([num,title,copy])=><article key={num}><span>{num}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
      <p className={styles.notice} data-reveal>{licensingNote}</p>
    </section>
    <section id="licence-types" className={styles.compareSection} data-expand><div className="shell">
      <Heading eyebrow="Understand the difference" title="Two approvals. Different responsibilities."><p>Start with the work you plan to take on. You may need both registration and a contractor licence, depending on your circumstances.</p></Heading>
      <div className={styles.comparisonGrid} data-reveal-group>{comparison.map(item=><article key={item.title}><p className="eyebrow">{item.tag}</p><h3>{item.title}</h3><ul>{item.items.map(text=><li key={text}><span aria-hidden="true">&#10003;</span>{text}</li>)}</ul><a href={item.url} className={styles.lightLink}>{item.action} <Arrow/></a></article>)}</div>
      <p className={styles.darkNote} data-reveal>Seek advice from CBS about your intended work. Licence and registration conditions may be different for other types of building work.</p>
    </div></section>
    <section id="experience" className={styles.section+" shell"}>
      <Heading eyebrow="Experience and qualification pathways" title="How much experience do you need?"><p>These examples relate specifically to <strong>{residentialScope}.</strong> The CBS standard registration conditions set different pathways depending on your qualifications and experience.</p></Heading>
      <div className={styles.pathTable} role="table" aria-label="Residential building work supervisor registration pathways">
        <div className={styles.tableHeader} role="row"><span role="columnheader">Experience</span><span role="columnheader">Qualifications / background</span><span role="columnheader">Evidence required</span></div>
        <div role="rowgroup" data-reveal-group>{pathways.map(p=><div role="row" className={styles.pathRow} key={p.id}><div role="cell" className={styles.years}>{p.years?<><strong>{p.years}</strong><span>years</span></>:<><strong className={styles.equiv}>12</strong><span>months prior</span></>}</div><div role="cell"><h3>{p.title}</h3><p>{p.extra}</p></div><div role="cell"><p>{p.experience}</p></div></div>)}</div>
      </div>
      <div className={styles.evidence} data-reveal><div><h3>Document your experience.</h3><p>For the four experience-based pathways above, provide written evidence of relevant on-site experience across the required period, including at least five completed projects that relate to the registration scope. CBS may assess your evidence and invite you to a technical interview.</p></div><a href={cbs.conditions} className={styles.textLink}>Read the official CBS standard conditions <Arrow/></a></div>
    </section>
    <section id="pathway-explorer" className={styles.explorerSection}><div className="shell">
      <Heading eyebrow="Find your starting point" title="Explore your pathway."><p>Use this simple tool to understand an example of the conditions that may apply. Confirm your actual pathway with CBS.</p></Heading>
      <LicensingExplorer/>
    </div></section>
    <AnimatedCourses fundedOnly/>
    <section className={styles.trainingDetails+" shell"} data-reveal>
      <div><p className="eyebrow">Where training fits</p><h2>Qualifications that build capability.</h2><p>The Certificate IV covers six units aligned with one CBS business criteria option. The Diploma develops advanced construction management, structural and legal knowledge. Both courses include assessment requirements; live Diploma students attend three required face-to-face practical sessions.</p></div>
      <div><p>Skills SA subsidised live online courses are available to eligible students. The separately offered self-paced courses are fee-for-service.</p><ButtonLink href="/funding">Explore government funding</ButtonLink><p className={styles.small}>{fundingNote}</p></div>
    </section>
    <section id="application" className={styles.applicationSection}><div className="shell">
      <div className={styles.journeyGrid}><div className={styles.journeyIntro} data-reveal><p className="eyebrow">Your application journey</p><h2>From your first question to a CBS decision.</h2><p>Work through the steps at your own pace. CBS determines the licensing outcome, not your training provider.</p><ButtonLink href={cbs.home}>Visit CBS SA</ButtonLink><a className={styles.textLink} href={links.licence}>Read PTP's complete contractor licence guide <Arrow/></a></div><ol className={styles.steps} data-timeline data-reveal-group>{licenceSteps.map(([title,copy],index)=><li key={title}><span className={styles.stepNumber}>{String(index+1).padStart(2,"0")}</span><div><h3>{title}</h3><p>{copy}</p></div></li>)}</ol></div>
    </div></section>
    <section className={styles.section+" shell"}>
      <Heading eyebrow="How PTP can help" title="Make your next move with confidence."><p>Our focus is your training and learning pathway. The PTP team can help you make an informed choice and prepare for the next stage.</p></Heading>
      <div className={styles.supportGrid} data-reveal-group>{support.map(([title,copy])=><article key={title}><h3>{title}</h3><p>{copy}</p></article>)}</div>
      <div className={styles.supportAction} data-reveal><p>{licensingNote}</p><ButtonLink href={links.contact}>Speak with our team</ButtonLink></div>
    </section>
    <section id="licensing-questions" className={styles.faqSection}><div className="shell"><div className={styles.faqGrid}><div data-reveal><p className="eyebrow">Frequently asked questions</p><h2>Clear answers to common questions.</h2><p>For specific licensing matters, speak directly to CBS. For training, funding and enrolment, PTP is here to help.</p><a className={styles.textLink} href="tel:131882">CBS: 131 882 (option 4) <Arrow/></a><a className={styles.textLink} href="tel:0861022094">PTP: (08) 6102 2094 <Arrow/></a></div><div className="faq-list" data-reveal-group>{licensingFAQs.map(([q,a])=><details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div></div></div></section>
    <section className={styles.sources+" shell"} data-reveal><h3>Official guidance and next steps</h3><div><a href={cbs.conditions}>CBS standard supervisor registration conditions <Arrow/></a><a href={cbs.supervisor}>Building work supervisor registration <Arrow/></a><a href={cbs.contractor}>Building work contractor licence <Arrow/></a><a href={links.licence}>PTP's complete SA contractor licence guide <Arrow/></a></div><p>Check the current CBS requirements before applying. {licensingNote}</p></section>
    <section className={styles.finalSection}><div className="shell" data-reveal><p className="eyebrow">Your construction career</p><h2>Ready to take the next step?</h2><p>Discuss your experience, goals, training options and eligibility with PTP.</p><div className="hero-actions"><ButtonLink href={links.enrol}>Enrol with PTP</ButtonLink><ButtonLink href="tel:0861022094" secondary>Call (08) 6102 2094</ButtonLink></div></div></section>
  </main>;
}