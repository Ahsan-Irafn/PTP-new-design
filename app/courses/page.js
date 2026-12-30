import { assets } from "../../lib/content";
import { AnimatedCourses, ExpandingLicensing } from "../../components/MotionSections";
import { Accreditation } from "../../components/Sections";
import { ButtonLink } from "../../components/SiteChrome";
import styles from "../../components/CourseDetail.module.css";
export const metadata = { title: "Building and Construction Courses in South Australia", description: "Explore PTP’s CPC40120 Certificate IV and CPC50220 Diploma in Building and Construction, live online and self-paced study options." };
export default function CoursesPage() {
  return <main id="main">
    <section className={styles.catalogueHero}><div className="shell"><div className={styles.catalogueGrid}><div><p className="eyebrow">Building &amp; construction courses</p><h1>Build the skills.<br/><em>Choose your pathway.</em></h1><p>Explore nationally recognised Certificate IV and Diploma qualifications. Find your study format: live online training or flexible self-paced study.</p><div className="hero-actions"><ButtonLink href="#courses">Compare courses</ButtonLink><ButtonLink href="/funding#eligibility" secondary>Check funding eligibility</ButtonLink></div></div><img src={assets.siteVisit} alt="Practical Training Pathways construction site visit"/></div></div></section>
    <Accreditation/><AnimatedCourses catalogue/><ExpandingLicensing/>
  </main>;
}
