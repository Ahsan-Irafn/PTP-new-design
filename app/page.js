import { assets, links } from "../lib/content";
import { ButtonLink } from "../components/SiteChrome";
import { Accreditation, WhyPTP, Testimonials, Campuses, FAQ } from "../components/Sections";
import { AnimatedCourses, ExpandingLicensing } from "../components/MotionSections";
import HeroBackground from "../components/HeroBackground";

export default function Home() {
  return <main id="main">
    <section className="hero hero-with-video"><HeroBackground poster={assets.siteVisit}/><div className="shell hero-grid">
      <div className="hero-copy"><p className="eyebrow hero-eyebrow"><span className="status-dot"/>Government-subsidised training · South Australia</p>
        <h1>Building &amp; construction courses<br/><em>for South Australia.</em></h1>
        <p className="hero-intro">Nationally recognised building and construction courses from Practical Training Pathways. Flexible online study, with campuses in Adelaide and Mount Gambier.</p>
        <div className="hero-actions"><ButtonLink href="/courses">Explore our courses</ButtonLink><ButtonLink href={links.enrol} secondary>Enrol now</ButtonLink></div>
        <div className="hero-benefits"><span>✓ Study online, evenings or weekends</span><span>✓ Industry-focused training</span></div>
      </div>
      <div className="hero-funding-position"><div className="hero-funding"><div><p className="eyebrow">Skills SA funding</p><p className="funding-amount">From $446*</p><p>Eligible South Australian students</p></div><ButtonLink href="/funding" secondary>Find out more</ButtonLink></div></div>
    </div></section>
    <Accreditation/><AnimatedCourses/><ExpandingLicensing/><WhyPTP/><Testimonials/><Campuses/><FAQ/>
  </main>;
}
