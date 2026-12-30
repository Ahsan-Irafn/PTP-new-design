import Link from "next/link";
import { assets, courses, fundingNote, licensingNote, links, site } from "../lib/content";
import { ButtonLink, Arrow } from "./SiteChrome";
import { Accreditation } from "./Sections";
import { AnimatedCourses } from "./MotionSections";
import { CourseSectionNav } from "./CourseInteractions";
import PageMotion from "./PageMotion";
import styles from "./FundingPage.module.css";

// Content based on PTP's public funding page, checked against Skills SA's
// current eligibility and UAN guidance (30 December 2026).
const enrol = `${site}/redesign-enrol-with-ptp-ptp/`;
const contact = `${site}/redesign-contact-us-ptp/`;
const eligibilitySource = "https://mytraining.skills.sa.gov.au/training/thinking-about-vet/subsidised-training";
const uanSource = "https://providers.skills.sa.gov.au/upfront-assessment-of-need";
const eligible = [
  ["Live or work in SA", "You live or work in South Australia."],
  ["Residency or visa status", "You are an Australian or New Zealand citizen, permanent Australian resident or a holder of an eligible visa."],
  ["Age and school status", "For adult subsidised training, Skills SA requires age 16 or over and not being enrolled at school. PTP enrols students aged 18 and over."],
  ["Course entry and suitability", "Meet PTP's course admission requirements and complete the Upfront Assessment of Need before enrolment."],
];
const visaGroups = [
  { title: "Skilled and partner visas", items: ["Skilled Work Regional (491)", "Skilled Regional (Provisional) (489)", "Skilled Employer Sponsored Regional (494)", "Business Innovation and Investment (Provisional) (188)", "Temporary partner (820, 309)"] },
  { title: "Humanitarian and protection visas", items: ["Safe Haven Enterprise (790)", "Temporary Protection (785)", "Temporary Humanitarian Stay (449)", "Temporary Humanitarian Concern (786)"] },
  { title: "Certain repealed provisional visas", items: ["Skilled Regional Sponsored (475, 487)", "Skilled Independent Regional (495)", "Certain business and investor provisional visas (161–165)"] },
  { title: "Bridging visa holders", description: "Subclasses 010, 020, 050, 051 and 060 may qualify only while awaiting a decision on a permanent or eligible temporary visa application, subject to all other requirements." },
];
const uan = [
  ["Suitability assessment", "A Pre-Training Review helps us understand your experience, career goals and whether the chosen qualification is right for you."],
  ["Supports assessment", "Discuss your individual support needs, including learning and personal support. We can identify suitable help and refer you to wellbeing services if needed."],
  ["Literacy and numeracy assessment", "Complete a short literacy and numeracy check, using the ACER Core Skills Profile for Adults where applicable, to identify any learning or foundation skills support."],
];
const journey = [
  ["Submit an enquiry", "Send an online enquiry or call (08) 6102 2094 to discuss your course."],
  ["Speak with a course adviser", "Discuss your goals, course options, timetable and how a subsidised place works."],
  ["Complete your UAN", "Work through the suitability, support needs and literacy and numeracy assessments."],
  ["Confirm your eligibility", "PTP confirms your eligibility and the student contribution fee before you commit."],
  ["Complete your enrolment", "Provide the required identification, Unique Student Identifier (USI) and enrolment paperwork."],
  ["Commence your training", "Begin scheduled learning with trainer support and access to our South Australian campuses."],
];
const faqs = [
  ["How much will I actually pay?", "The advertised student contribution is $446 for eligible CPC40120 Certificate IV students or $1,065 for eligible CPC50220 Diploma students. PTP confirms your eligibility, the applicable fee and payment arrangements before enrolment."],
  ["How do I know whether I am eligible?", "It depends on where you live or work, your citizenship or visa status, age, course admission and applicable Skills SA conditions. Speak to a PTP adviser for a no-obligation assessment."],
  ["What is the Upfront Assessment of Need?", "The UAN is a process completed before a funded training account is created. It assesses course suitability, personal and learning support needs, and literacy and numeracy. It is intended to identify support, not simply to pass or fail applicants."],
  ["Do I need construction experience to access funding?", "No previous construction qualification is needed for the Certificate IV. Funding eligibility is separate from the entry requirements and evidence needed for any building licence application."],
  ["Will previous study affect my eligibility?", "Current Skills SA guidance allows eligible adult learners to access subsidised training regardless of previous study, although particular courses and entitlements may have additional conditions. PTP checks your individual circumstances before enrolling you."],
  ["Can I study online and still receive funding?", "Eligible learners can access PTP's advertised subsidised live online classes. Diploma learners also attend the required face-to-face practical sessions. The separate self-paced, fee-for-service options are not subsidised."],
];
const navItems = [["how-it-works","How it works"],["eligibility","Eligibility"],["uan","Assessment of need"],["enrolment","Enrolment"],["courses","Funded courses"],["funding-faq","FAQs"]];

function Heading({ eyebrow, title, children }) {
  return <div className={styles.heading} data-reveal><div><p className="eyebrow">{eyebrow}</p><h2>{title}</h2></div>{children && <div className={styles.headingCopy}>{children}</div>}</div>;
}

export default function FundingPage() {
  return <main id="main" className={styles.fundingPage}>
    <PageMotion/>
    <section className={styles.hero}>
      <div className="shell">
        <nav className={styles.breadcrumb} aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span>Government funding</span></nav>
        <div className={styles.heroGrid}>
          <div className={styles.heroCopy} data-hero-enter><p className="eyebrow">Skills SA subsidised training · RTO 22256</p><h1>Government funding<span>*</span><br/><em>for your construction career.</em></h1><p>Practical Training Pathways delivers nationally recognised building and construction qualifications under a Skills SA contract. Eligible students may access subsidised training, with eligibility and fees confirmed before enrolment.</p><div className="hero-actions"><ButtonLink href={enrol}>Check your eligibility</ButtonLink><ButtonLink href="#enrolment" secondary>See enrolment steps</ButtonLink></div><p className={styles.heroNote}>Participant Eligibility Criteria apply. No obligation to enquire.</p></div>
          <div className={styles.heroCards} data-hero-enter style={{ "--hero-delay": "120ms" }}><div className={styles.contributionHeader}><p className="eyebrow">Your student contribution fee</p><p>Eligible SA students</p></div>{courses.map(course => <Link href={`/courses/${course.slug}`} key={course.slug} className={styles.contributionCard}><div><span>{course.code}</span><h2>{course.short} in Building and Construction (Building)</h2></div><div><strong>{course.fee}</strong><Arrow/></div></Link>)}<p className={styles.contributionNote}>*Subsidised student fees. Government funding covers the remaining course cost for eligible funded places. Confirm your fee with PTP before enrolling.</p></div>
        </div>
      </div>
    </section>
    <Accreditation/>
    <CourseSectionNav items={navItems} label="Funding information"/>

    <section id="how-it-works" className={`${styles.section} shell`}>
      <Heading eyebrow="Funding explained" title="How SA Government funding works."><p>Skills SA subsidises selected vocational qualifications. When you qualify for a funded place, you pay the applicable student contribution rather than the full course cost.</p><p>PTP offers two subsidised construction qualifications. You complete an Upfront Assessment of Need (UAN) and confirm your eligibility before enrolling.</p></Heading>
      <div className={styles.explainer} data-reveal-group><div className={styles.explainerPhoto} data-hero-media><img src={assets.siteVisit} alt="PTP learners on a construction site visit" loading="lazy"/><span>Practical training. Real pathways.</span></div><div className={styles.explainerCard}><div className={styles.miniLogo}><img src={assets.government} alt="Supported by the Government of South Australia" loading="lazy"/></div><h3>Not sure if you qualify?</h3><p>Speak to a course adviser before making a commitment. We can help you understand the eligibility criteria, the contribution fee and the training options available to you.</p><ButtonLink href={contact}>Talk to our team</ButtonLink><a href={eligibilitySource} className={styles.textLink}>Read current Skills SA eligibility information <Arrow/></a></div></div>
    </section>

    <section id="eligibility" className={styles.eligibilitySection}><div className="shell">
      <Heading eyebrow="Am I eligible?" title="Skills SA eligibility criteria."><p>These are the key conditions for PTP's adult funded training. Your eligibility and study entitlement are confirmed individually by the PTP team.</p></Heading>
      <div className={styles.criteriaGrid} data-reveal-group>{eligible.map(([title, text]) => <article key={title}><span className={styles.check} aria-hidden="true">&#10003;</span><h3>{title}</h3><p>{text}</p></article>)}</div>
      <div className={styles.visaPanel} data-reveal><div><p className="eyebrow">Visa information</p><h3>Eligible visa holders</h3><p>Permanent Australian residency and certain temporary, provisional and bridging visas may qualify. Expand each group for examples.</p><p className={styles.visaNote}>This is a guide, not a final determination. Verify your visa with <a href="https://immi.homeaffairs.gov.au/">Home Affairs</a> and check the <a href={eligibilitySource}>current Skills SA list</a>.</p></div><div className={styles.visaList}>{visaGroups.map(group => <details key={group.title}><summary>{group.title}<span aria-hidden="true">+</span></summary>{group.items ? <ul>{group.items.map(item => <li key={item}>{item}</li>)}</ul> : <p>{group.description}</p>}</details>)}</div></div>
      <div className={styles.inlineCTA} data-reveal><h3>Check your eligibility with PTP.</h3><ButtonLink href={enrol}>Start your enquiry</ButtonLink></div>
    </div></section>

    <section id="uan" className={styles.uanSection} data-expand><div className="shell">
      <Heading eyebrow="Before you enrol" title="The Upfront Assessment of Need."><p>Every eligible prospective Skills SA learner completes a UAN before a funded training account is created. It helps identify training suitability and support needs; it is not simply a pass or fail test.</p></Heading>
      <div className={styles.uanCards} data-reveal-group>{uan.map(([title,text],index) => <article key={title}><span>{String(index+1).padStart(2,"0")}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
      <div className={styles.uanSupport} data-reveal><div><h3>Need a hand before starting?</h3><p>If the assessment identifies a need, eligible learners may access fee-free foundation skills or subsidised bridging training. Ask PTP about the support options available to you.</p></div><a href={uanSource} className={styles.lightLink}>Read about the UAN <Arrow/></a></div>
    </div></section>

    <section id="enrolment" className={`${styles.section} shell`}>
      <div className={styles.journeyGrid}><div className={styles.journeyIntro} data-reveal><p className="eyebrow">Your enrolment journey</p><h2>From enquiry to your first class.</h2><p>Our team helps you understand your options, confirm funding eligibility and prepare before your training begins.</p><ButtonLink href={enrol}>Get started</ButtonLink><a href="tel:0861022094" className={styles.textLink}>Call (08) 6102 2094 <Arrow/></a></div><ol className={styles.journeySteps} data-timeline data-reveal-group>{journey.map(([title,text],index) => <li key={title}><span className={styles.journeyNumber}>{String(index+1).padStart(2,"0")}</span><div><h3>{title}</h3><p>{text}</p></div></li>)}</ol></div>
    </section>

    <AnimatedCourses fundedOnly/>

    <section id="funding-faq" className={styles.faqSection}><div className="shell"><div className={styles.faqGrid}><div data-reveal><p className="eyebrow">Frequently asked questions</p><h2>Common questions.</h2><p>Ask our team about funding, eligibility, student support and the next course intake.</p><ButtonLink href={contact}>Talk to PTP</ButtonLink></div><div className="faq-list" data-reveal-group>{faqs.map(([q,a]) => <details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div></div></div></section>

    <section className={`${styles.section} shell`}><div className={styles.licenceCallout} data-reveal><div><p className="eyebrow">South Australian licensing</p><h2>Plan your pathway towards a licence.</h2><p>Read our guide to the South Australian Building Work Contractor Licence, including the process, requirements and documentation.</p><p className={styles.small}>{licensingNote}</p></div><ButtonLink href="/licensing" secondary>Explore the licensing pathway</ButtonLink></div></section>
    <section className={styles.finalSection}><div className="shell" data-reveal><p className="eyebrow">How to apply</p><h2>Take your next step with PTP.</h2><p>Check your eligibility online or speak to our team at (08) 6102 2094.</p><div className="hero-actions"><ButtonLink href={enrol}>Check your eligibility</ButtonLink><ButtonLink href="tel:0861022094" secondary>Call our team</ButtonLink></div><p className={styles.small}>{fundingNote}</p></div></section>
  </main>;
}
