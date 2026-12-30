export const site = "https://www.pracpathways.com.au";
const uploads = site + "/wp-content/uploads/2026/12/";
export const assets = {
  logo: uploads + "ptp-course-logo-1.png",
  students: uploads + "ptp-adelaide-campus-students.jpg",
  siteVisit: uploads + "ptp-construction-site-visit.jpg",
  government: uploads + "ptp-home-sa-supported-horizontal.png",
  nrt: uploads + "ptp-home-nrt-logo.jpg",
  brochure: site + "/wp-content/uploads/2026/02/Brochure-Cert-IV.pdf",
};
export const links = {
  enrol: site + "/course-enrolment-south/",
  login: "https://lms.pracpathways.com.au/",
  licence: site + "/sa-building-work-contractor-licence-the-complete-guide/",
  builder: site + "/how-to-become-a-licensed-builder-in-south-australia/",
  funding: site + "/government-funding-for-your-building-construction-course/",
  policies: site + "/forms/", blog: site + "/blog-south/",
  contact: site + "/contact-us/", about: site + "/about-us-south/",
};
export const courses = [
  {
    slug: "certificate-iv", code: "CPC40120",
    title: "Certificate IV in Building and Construction (Building)",
    short: "Certificate IV", fee: "$446*", duration: "36 weeks", units: "19", unitBreakdown: "11 core · 8 elective",
    mode: "Live online", description: "Develop the skills to plan, coordinate and supervise building projects in small and medium construction businesses.",
    overview: "Learn how residential building projects progress from plans through handover. Cover building codes, drawings, estimating, contracts, scheduling, safety and site coordination. The course includes the six business criteria units identified by CBS SA.",
    outcomes: ["Site supervisor", "Estimator or contracts administrator", "Building supervisor registration (subject to CBS assessment)", "Further study in construction management"],
    entry: ["Aged 18 years or older", "Complete a Pre-Training Review", "No previous qualification required", "Computer, camera, microphone and reliable internet"],
    study: ["Two live online evening sessions per week, or a weekend session.", "Trainer support and access to learning resources.", "Self-paced, fee-for-service study is also available."],
    original: site + "/cpc40120-certificate-iv-in-building-and-construction-building-course-page/",
    selfPaced: "certificate-iv-self-paced",
  },
  {
    slug: "diploma", code: "CPC50220",
    title: "Diploma of Building and Construction (Building)",
    short: "Diploma", fee: "$1,065*", duration: "62 weeks", units: "27", unitBreakdown: "24 core · 3 elective",
    mode: "Live online + practical", description: "Build technical and management capability for leading residential and commercial construction projects.",
    overview: "Develop the skills needed to manage construction projects, coordinate teams, oversee contracts and address technical, business and compliance requirements. The qualification is nationally recognised.",
    outcomes: ["Construction manager", "Site manager", "Building project supervisor", "Building estimator", "Builder or building contractor (subject to regulator requirements)"],
    entry: ["Aged 18 years or older", "Complete a Pre-Training Review and LLN assessment", "Access to a computer and reliable internet", "No nationally mandated entry prerequisites"],
    study: ["Live virtual classes through Microsoft Teams.", "Three required face-to-face practical sessions.", "Discuss credit transfer and flexible study options with our team."],
    original: site + "/cpc50220-diploma-of-building-and-construction-building/",
    selfPaced: "diploma-self-paced",
  },
];
export const allCourses = [
  ...courses,
  ...courses.map(c => ({
    ...c, slug: c.selfPaced, title: c.title + " — Self-paced", short: c.short + " Self-paced",
    fee: c.code === "CPC40120" ? "$4,000" : "$6,000", duration: c.code === "CPC40120" ? "6–24 months" : "12–24 months", mode: "Self-paced online",
    description: c.code === "CPC40120" ? "Study independently to develop residential construction supervision, estimating and business skills, with trainer support." : "Build on your construction experience and develop advanced project and business management skills at your own pace.",
    overview: c.overview + " The self-paced option is fee-for-service, with flexible online study and trainer support.",
    study: ["Online learning at your own pace.", "Access learning materials and assessments through the student portal.", "Trainer email support and one-to-one consultations are available."],
    original: site + (c.code === "CPC40120" ? "/cpc40120-self-paced/" : "/cpc50220-self-paced/"), selfPaced: null,
  })),
];
export const faqs = [
  ["Am I eligible for government-funded training?", "PTP checks eligibility against Skills SA requirements through a Pre-Training Review. Contact the team to confirm your eligibility before enrolling. Participant Eligibility Criteria apply."],
  ["Do I need construction experience to enrol in the Certificate IV?", "No. The Certificate IV is available to applicants aged 18 and over, including career changers, newcomers to construction and experienced tradespeople."],
  ["Can I study while working full time?", "Yes. Live online learning options include two evening classes or one weekend session each week. Confirm your timetable for your intake."],
  ["What is the difference between the Certificate IV and the Diploma?", "The Certificate IV focuses on planning, supervision and the CBS business criteria. The Diploma develops skills for managing larger residential and commercial projects. Qualification completion does not guarantee a licence."],
];
export const benefits = [
  ["SA licensing knowledge", "Trainers understand the South Australian licensing pathway and its practical requirements."],
  ["Skills SA approved", "Training is delivered under PTP’s Skills SA contract and subsidised training arrangements."],
  ["National recognition", "Build your career with nationally recognised Australian qualifications."],
  ["Industry networks", "Connect your learning with builders, contractors and construction workplaces."],
  ["Extra support", "A qualified team helps you throughout your learning journey."],
  ["State-aligned courses", "Training designed with South Australian construction and licensing requirements in mind."],
];
export const campuses = [
  { name: "Adelaide", address: "Level 3, 169 Fullarton Rd, Dulwich SA 5065", details: "Enrolment, support and assessments by appointment.", map: "https://maps.app.goo.gl/zgH1toarXqCEhvAW8" },
  { name: "Mount Gambier", address: "173 Commercial Street West, Mount Gambier SA 5290", details: "Supporting learners on the Limestone Coast.", map: "https://maps.app.goo.gl/GnfR5Ldgj8RYrcjh9" },
];
export const testimonials = [
  ["From Ambition to Achievement", "https://www.youtube.com/shorts/57NYQjrYRaQ"],
  ["Building Careers, Creating Futures", "https://www.youtube.com/shorts/Xff0K_O6vfQ"],
  ["Student Success Stories", "https://www.youtube.com/shorts/BdDxuCz1LJU"],
];
export const fundingNote = "Subsidised training is funded through Skills SA and supported by the Government of South Australia. Participant Eligibility Criteria apply.";
export const licensingNote = "Completing a qualification does not guarantee a licence or registration. Consumer and Business Services (CBS) SA assesses each application.";
export const infoPages = {
  funding: { title: "Government-funded training in South Australia", intro: "Eligible South Australian learners can access subsidised construction training through Skills SA.", blocks: [
    ["Check your eligibility", "Our team assesses your eligibility during a Pre-Training Review. Contact us before enrolling to discuss your circumstances."],
    ["Student contributions", "The subsidised student fees advertised by PTP are $446 for the Certificate IV and $1,065 for the Diploma. Confirm current fees and eligibility with our team."],
    ["Flexible training", "Learn through live online classes with trainer support and practical sessions where required."],
  ], more: links.funding },
  licensing: { title: "Your pathway towards builder licensing in SA", intro: "Understand the qualifications, business criteria and registration process involved in South Australian building work.", blocks: [
    ["Get qualified", "The CPC40120 Certificate IV incorporates six business criteria units relevant to the CBS pathway."],
    ["Understand registration", "Learn about supervisor registration and contractor licence criteria, including business requirements."],
    ["Explore the complete guide", "Read PTP’s SA Building Work Contractor Licence guide for the detailed process. " + licensingNote],
  ], more: links.licence },
  about: { title: "Practical training. Real pathways.", intro: "Practical Training Pathways (RTO 22256) delivers nationally recognised building and construction qualifications for South Australian learners.", blocks: benefits, more: links.about },
  "student-support": { title: "Support throughout your training", intro: "Learn with access to experienced trainers, course materials, assessment guidance and student support.", blocks: [
    ["Before enrolment", "Discuss your learning goals, study availability and support needs in the Pre-Training Review."],
    ["During your course", "Ask your trainer for guidance on assignments, assessments, practical requirements and your learning progress."],
    ["Student portal", "Access the online learning platform to review materials and manage assessments."],
  ], more: links.login },
  contact: { title: "Let’s talk about your next step.", intro: "Speak with the PTP team about training, eligibility, study options or enrolment.", blocks: campuses.map(c => [c.name, c.address + ". " + c.details]), more: links.contact },
};
