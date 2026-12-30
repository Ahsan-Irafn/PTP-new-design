import { notFound } from "next/navigation";
import { infoPages, links } from "../../lib/content";
import { ButtonLink } from "../../components/SiteChrome";
import FundingPage from "../../components/FundingPage";
import LicensingPage from "../../components/LicensingPage";
export function generateStaticParams(){return Object.keys(infoPages).map(section=>({section}));}
export async function generateMetadata({params}){const {section}=await params;if(section==="licensing")return{title:"How to Become a Licensed Builder in South Australia",description:"Understand building work supervisor registration, contractor licensing, CBS experience pathways and construction training options with Practical Training Pathways."};if(section==="funding")return{title:"Government Funding for Building and Construction Courses",description:"Explore Skills SA subsidised building and construction courses, student contribution fees, eligibility requirements and the enrolment process with Practical Training Pathways."};return infoPages[section]?{title:infoPages[section].title,description:infoPages[section].intro}:{};}
export default async function InfoPage({params}){
  const {section}=await params;const page=infoPages[section];if(!page)notFound();
  if(section === "funding") return <FundingPage/>;
  if(section === "licensing") return <LicensingPage/>;
  return <main id="main"><section className="subhero"><div className="shell"><p className="eyebrow">Practical Training Pathways</p><h1>{page.title}</h1><p>{page.intro}</p><div className="hero-actions"><ButtonLink href={links.enrol}>Check eligibility</ButtonLink><ButtonLink href={page.more} secondary>More information</ButtonLink></div></div></section><section className="shell section"><div className="info-rows">{page.blocks.map(([title,desc])=><article key={title}><h2>{title}</h2><p>{desc}</p></article>)}</div>{section==="contact"&&<div className="contact-links"><a href="tel:0861022094">Call (08) 6102 2094</a><a href="mailto:info@pracpathways.com.au">Email info@pracpathways.com.au</a></div>}</section></main>;
}
