import Link from "next/link";
import { allCourses, assets, links } from "../lib/content";
import { getCourseDetails } from "../lib/courseDetails";
import { ButtonLink, Arrow } from "./SiteChrome";
import { CourseSectionNav, CourseUnits } from "./CourseInteractions";
import styles from "./CourseDetail.module.css";
import PageMotion from "./PageMotion";
import HeroBackground from "./HeroBackground";

function SectionHeading({ eyebrow, title, children }) {
  return <div className={styles.sectionHeading} data-reveal><div><p className="eyebrow">{eyebrow}</p><h2>{title}</h2></div>{children && <div className={styles.sectionIntro}>{children}</div>}</div>;
}

function Cards({ items, numbered = false }) {
  return <div className={styles.infoCards} data-reveal-group style={{ "--card-count": items.length === 4 ? 2 : Math.min(items.length, 3) }}>{items.map((item, index) => <article className={styles.infoCard} key={item.title}>{numbered && <span className={styles.cardIndex}>{String(index + 1).padStart(2, "0")}</span>}<h3>{item.title}</h3><p>{item.text}</p>{item.href && <Link href={item.href} className={styles.textLink}>{item.action} <Arrow /></Link>}</article>)}</div>;
}

function Checklist({ items }) {
  return <ul className={styles.checklist}>{items.map(item => <li key={item}><span aria-hidden="true">&#10003;</span><span>{item}</span></li>)}</ul>;
}

export default function CourseDetail({ course }) {
  const d = getCourseDetails(course);
  const modeLabel = d.self ? "Self-paced online" : d.diploma ? "Live online + practical" : "Live online";
  const navItems = [["overview","Overview"], ["study","Study options"], ["details","Entry & delivery"], ["units","Units"], ["intakes",d.self ? "Enrolment" : "Intakes"], ["fees","Fees"], ["licensing","Licensing"], ["support","Support"], ["questions","FAQs"]];
  const other = allCourses.find(c => c.slug === d.counterpart);
  const related = allCourses.filter(c => c.slug !== course.slug);
  return <main id="main" className={styles.coursePage}><PageMotion key={course.slug}/>
    <section className={styles.courseHero}>
      <HeroBackground key={course.slug} poster={d.image}/>
      <div className="shell">
        <nav className={styles.breadcrumb} aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/courses">All courses</Link><span aria-hidden="true">/</span><span>{course.code}{d.self ? " self-paced" : ""}</span></nav>
        <div className={styles.heroGrid}>
          <div className={styles.heroText} data-hero-enter>
            <div className={styles.heroKicker}><span className={styles.code}>{course.code}</span><span>{d.self ? "Self-paced · Fee-for-service" : "Government-subsidised · " + modeLabel}</span></div>
            <h1>{d.qualification}{d.self && <em>Self-paced</em>}</h1>
            <p className={styles.heroIntro}>{d.intro}</p>
            <Checklist items={d.highlights}/>
            <div className="hero-actions"><ButtonLink href={links.enrol}>Enrol now</ButtonLink><ButtonLink href={d.self ? links.contact : "/funding#eligibility"} secondary>{d.self ? "Discuss study options" : "Check eligibility"}</ButtonLink></div>
            <p className={styles.heroFine}>Nationally recognised training · RTO 22256</p>
          </div>
          <div className={styles.heroVideoSide} data-hero-enter style={{ "--hero-delay": "120ms" }}>

            <div className={styles.heroFee}><div><span>{d.feeNote}</span><strong>{course.fee}</strong><p>{d.self ? "Fee-for-service" : "Participant Eligibility Criteria apply"}</p></div><a className={styles.guideLink} href={d.guideLink}>Course guide on PTP website <Arrow /></a></div>
          </div>
        </div>
        <dl className={styles.metrics} data-hero-enter style={{ "--hero-delay": "180ms" }}>
          <div><dt>Duration</dt><dd>{course.duration}</dd><span>{d.durationNote}</span></div>
          <div><dt>Delivery</dt><dd>{modeLabel}</dd><span>{d.self ? "Study independently" : "Virtual classroom"}</span></div>
          <div><dt>Course structure</dt><dd>{course.units} units</dd><span>{d.diploma ? "24 core · 3 elective" : "11 core · 8 elective"}</span></div>
          <div><dt>{d.self ? "LMS access" : d.diploma ? "Practical sessions" : "CBS business units"}</dt><dd>{d.self ? "24/7" : d.diploma ? "3 required" : "6 of 6"}</dd><span>{d.self ? "Access anytime" : d.diploma ? "Face-to-face" : "Included in course"}</span></div>
        </dl>
      </div>
    </section>
    <CourseSectionNav items={navItems}/>
    <section id="overview" className={`${styles.contentSection} shell`}>
      <SectionHeading eyebrow="Course overview" title={d.overviewTitle}><p>{d.overview[0]}</p><p>{d.overview[1]}</p></SectionHeading>
      <div className={styles.overviewGrid} data-reveal-group>
        <article className={styles.outcomesPanel}><h3>Where it can lead</h3><div className={styles.outcomeList}>{d.outcomes.map(item => <div key={item}><span aria-hidden="true">&#8599;</span>{item}</div>)}</div><p className={styles.fine}>{d.outcomeNote}</p></article>
        <article className={styles.entryPreview}><p className="eyebrow">Your next step</p><h3>{d.self ? "Study around your life." : "Start with the right support."}</h3><p>{d.self ? "Learn independently online with access to PTP's trainers. Confirm the entry, study and assessment arrangements before you enrol." : "Our team can talk you through entry requirements, eligibility, course delivery and any support you need before starting."}</p><a href="#details" className={styles.textLink}>See entry requirements <Arrow/></a><a href={d.guideLink} className={styles.textLink}>Request the course guide on PTP’s website <Arrow/></a></article>
      </div>
      {d.audience.length > 0 && <div className={styles.audience}><h3>Who this course is for</h3><Cards items={d.audience}/></div>}
    </section>
    <section id="study" className={styles.tintSection}><div className="shell">
      <SectionHeading eyebrow={d.self ? "Your online learning experience" : "Study options"} title={d.self ? "Self-paced. With real support." : "Study around your life."}><p>{d.self ? "Access learning resources, assessment tasks and your trainer through the student portal." : "Discuss your timetable and assessment requirements with PTP during enrolment. Choose the study format that fits your goals."}</p></SectionHeading>
      <Cards items={d.study} numbered/>
      <div className={styles.switchLine} data-reveal><div><h3>{d.self ? "Prefer a scheduled virtual classroom?" : "Prefer to learn independently?"}</h3><p>{d.self ? "Explore the live online delivery option, including funding eligibility." : "The self-paced pathway is available on a fee-for-service basis."}</p></div><ButtonLink href={`/courses/${other.slug}`} secondary>{d.self ? "View live online course" : "View self-paced course"}</ButtonLink></div>
    </div></section>
    <section id="details" className={`${styles.contentSection} shell`}>
      <SectionHeading eyebrow="Entry, delivery and assessment" title="What you need to know."><p>Plan your study before enrolling. Discuss your goals, suitability and support needs with our team.</p></SectionHeading>
      <div className={styles.detailsGrid} data-reveal-group>
        <article><h3>Entry requirements</h3><Checklist items={d.entry}/>{d.entryPractice && <a className={styles.textLink} href={d.entryPractice}>Try the LLN practice test <Arrow/></a>}</article>
        <article><h3>Study requirements</h3><Checklist items={d.requirements}/>{d.self && <a href={links.login} className={styles.textLink}>Access the student LMS <Arrow/></a>}</article>
        <article><h3>Delivery and duration</h3><p>{d.self ? `Complete your training and assessments online at your own pace over ${course.duration}. Confirm any practical assessment and site access arrangements with PTP.` : d.diploma ? "Study through live Microsoft Teams classes for 62 weeks. Attend three mandatory face-to-face sessions, with dates and locations confirmed during enrolment." : "Study for 36 weeks in the virtual classroom. Attend two weekday evening sessions or one weekend session each week."}</p></article>
        <article><h3>Completion and credit transfer</h3><p>Successfully complete {course.units} units to receive the {course.code} {d.qualification}. A Statement of Attainment may be issued for successfully completed individual units, in accordance with applicable requirements. Ask PTP about credit transfer for equivalent units.</p></article>
      </div>
    </section>
    <section id="units" className={styles.tintSection}><div className="shell">
      <SectionHeading eyebrow="Course structure" title={`${course.units} units. ${d.diploma ? "Advanced industry skills." : "Practical construction skills."}`}><p>{d.diploma ? "24 core and 3 elective units in construction management, contracts, technical knowledge, business operations and project quality." : "11 core and 8 elective units. The six CBS business criteria units are marked in the table below."}</p></SectionHeading>
      <CourseUnits key={course.slug} units={d.unitList} prerequisites={d.prerequisites} hasCBS={!d.diploma}/>
    </div></section>
    <section id="intakes" className={`${styles.contentSection} shell`}>
      <SectionHeading eyebrow={d.self ? "Getting started" : "Upcoming intakes"} title={d.self ? "Three steps to enrolment." : "Find your next start date."}><p>{d.self ? "Begin once your enrolment and admission arrangements are confirmed." : "Contact PTP to confirm the next available intake. Class dates and assessment arrangements will be confirmed before enrolment."}</p></SectionHeading>
      <Cards items={d.intakes} numbered/>
      <div className={styles.sectionAction}><ButtonLink href={links.contact}>Speak to the enrolment team</ButtonLink><a href="tel:0861022094" className={styles.textLink}>Call (08) 6102 2094 <Arrow/></a></div>
    </section>
    <section id="fees" className={styles.feesSection}><div className="shell">
      <SectionHeading eyebrow="Fees & payment" title={d.self ? "Flexible study. Clear course fee." : "Make your next move affordable."}><p>{d.self ? "This pathway is offered on a fee-for-service basis, with payment options available to discuss with PTP." : "Government-subsidised training is available for eligible South Australian students. Check your eligibility and confirm your fee before enrolling."}</p></SectionHeading>
      <div className={styles.feeCards} data-reveal-group>
        <article className={styles.primaryFee}><span>{d.feeNote}</span><strong>{course.fee}</strong><h3>{d.self ? "Self-paced course fee" : "Subsidised place"}</h3><p>{d.costText}</p><ButtonLink href={d.self ? links.enrol : "/funding#eligibility"}>{d.self ? "Enrol now" : "Check eligibility"}</ButtonLink></article>
        <article className={styles.secondaryFee}><span>{d.self ? "Payment arrangements" : "Fee-for-service"}</span><strong>{d.self ? "Enquire" : other.fee}</strong><h3>{d.self ? "Discuss payment options" : "Study at your own pace"}</h3><p>{d.self ? "Direct bank transfer or card payment and flexible payment options are available to discuss before enrolling." : `A separate self-paced ${d.diploma ? "Diploma" : "Certificate IV"} is available for learners who prefer independent study or are not eligible for a subsidy.`}</p><ButtonLink secondary href={d.self ? links.contact : `/courses/${other.slug}`}>{d.self ? "Talk to our team" : "View self-paced course"}</ButtonLink></article>
      </div>
      <div className={styles.fundingFine}><p>{d.fundingNote}</p>{!d.self && <img src={assets.government} alt="Supported by the Government of South Australia"/>}</div>
    </div></section>
    <section id="licensing" className={styles.licenceSection} data-expand><div className="shell">
      <SectionHeading eyebrow="South Australian licensing" title="From qualification to licence pathway."><p>{d.diploma ? "The Diploma supports the technical and business capability needed for construction management. CBS assesses licence and registration applications." : "The Certificate IV incorporates the six CBS business criteria units. The next step is to check the relevant licensing requirements."}</p></SectionHeading>
      <div className={styles.licenceSteps} data-reveal-group style={{ "--steps": d.licenceSteps.length }}>{d.licenceSteps.map((item, index) => <article key={item.title}><span>{String(index + 1).padStart(2,"0")}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
      <div className={styles.licenceFooter}><p>{d.licensingNote}{d.self && " For work outside SA, confirm requirements directly with the relevant state or territory regulator."}</p><a href="/licensing" className={styles.lightLink}>Explore the SA licensing pathway <Arrow/></a></div>
    </div></section>
    <section id="support" className={`${styles.contentSection} shell`}>
      <SectionHeading eyebrow="Student support" title="We're here throughout your journey."><p>Ask about learning arrangements, student support and any reasonable adjustments you need before or during training.</p></SectionHeading>
      <Cards items={d.support}/>
      <div className={styles.furtherStudy} data-reveal><h3>Further study</h3><p>{d.further}</p><Link href={d.diploma ? "/contact" : `/courses/${d.self ? "diploma-self-paced" : "diploma"}`} className={styles.textLink}>{d.diploma ? "Discuss further pathways" : "Explore the Diploma"} <Arrow/></Link></div>
    </section>
    <section id="questions" className={styles.tintSection}><div className="shell"><div className={styles.faqGrid} data-reveal-group><div><p className="eyebrow">Frequently asked questions</p><h2>Still have questions?</h2><p>Talk to PTP about your course, fees, entry requirements and study plan.</p><a href="tel:0861022094" className={styles.textLink}>Call (08) 6102 2094 <Arrow/></a></div><div className="faq-list">{d.faqs.map(([q,a]) => <details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div></div></div></section>
    <section className={`${styles.contentSection} shell`}><SectionHeading eyebrow="Explore other PTP courses" title="Find your next pathway."/><div className={styles.relatedGrid} data-reveal-group>{related.map(c => <Link className={styles.relatedCard} key={c.slug} href={`/courses/${c.slug}`}><span>{c.code} · {c.mode}</span><h3>{c.title}</h3><p>{c.duration} · {c.fee}</p><span className={styles.textLink}>View course <Arrow/></span></Link>)}</div></section>
    <section className={styles.readySection}><div className="shell"><div className={styles.readyInner} data-reveal><div><p className="eyebrow">Ready to start?</p><h2>Take your next step.</h2><p>Speak with PTP about your study options, admission requirements and enrolment.</p></div><div className="hero-actions"><ButtonLink href={links.enrol}>Enrol now</ButtonLink><ButtonLink href={d.self ? links.contact : "/funding#eligibility"} secondary>{d.self ? "Contact PTP" : "Check eligibility"}</ButtonLink></div></div></div></section>
  </main>;
}
