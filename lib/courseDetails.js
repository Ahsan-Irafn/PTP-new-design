// Course information checked against PTP's four public course pages on 30 Dec 2026.
// Self-paced fees confirmed by the PTP website owner: $4,000 and $6,000.
import { assets, fundingNote, links, licensingNote } from "./content";

const certUnits = [
  ["CPCCBC4001", "Apply building codes and standards to the construction process for Class 1 and 10 buildings", "Core"],
  ["CPCCBC4002", "Manage work health and safety in the building and construction workplace", "Core"],
  ["CPCCBC4007", "Plan building or construction work", "Core", true],
  ["CPCCBC4008", "Supervise site communication and administration processes for building and construction projects", "Core"],
  ["CPCCBC4009", "Apply legal requirements to building and construction projects", "Core", true],
  ["CPCCBC4010", "Apply structural principles to residential and commercial constructions", "Core"],
  ["CPCCBC4012", "Read and interpret plans and specifications", "Core"],
  ["CPCCBC4014", "Prepare simple building sketches and drawings", "Core"],
  ["CPCCBC4018", "Apply site surveys and set-out procedures to building and construction projects", "Core"],
  ["CPCCBC4021", "Minimise waste on the building and construction site", "Core"],
  ["CPCCBC4053", "Apply building codes and standards to the construction process for Class 2 to 9, Type C buildings", "Core"],
  ["BSBPMG422", "Apply project quality management techniques", "Elective"],
  ["CPCCBC4003", "Select, prepare and administer a construction contract", "Elective", true],
  ["CPCCBC4004", "Identify and produce estimated costs for building and construction projects", "Elective", true],
  ["CPCCBC4005", "Produce labour and material schedules for ordering", "Elective"],
  ["CPCCBC4006", "Select, procure and store construction materials for building and construction projects", "Elective"],
  ["CPCSUS4002", "Use building science principles to construct energy efficient buildings", "Elective"],
  ["BSBESB407", "Manage finances for new business ventures", "Elective", true],
  ["CPCCBC4024", "Resolve business disputes", "Elective", true],
];

const diplomaUnits = [
  ["CPCCBC4004", "Identify and produce estimated costs for building and construction projects", "Core"],
  ["CPCCBC4008", "Supervise site communication and administration processes for building and construction projects", "Core"],
  ["BSBOPS504", "Manage business risk", "Core"],
  ["CPCCBC4009", "Apply legal requirements to building and construction projects", "Core"],
  ["CPCCBC4053", "Apply building codes and standards to the construction process for Class 2 to 9, Type C buildings", "Core"],
  ["CPCCBC4012", "Read and interpret plans and specifications", "Core"],
  ["CPCCBC4010", "Apply structural principles to residential and commercial constructions", "Core"],
  ["CPCCBC4014", "Prepare simple building sketches and drawings", "Core"],
  ["CPCCBC4018", "Apply site surveys and set-out procedures to building and construction projects", "Core"],
  ["CPCCBC4005", "Produce labour and material schedules for ordering", "Core"],
  ["BSBWHS513", "Lead WHS risk management", "Core"],
  ["CPCCBC4013", "Prepare and evaluate tender documentation", "Core"],
  ["CPCCBC4001", "Apply building codes and standards to the construction process for Class 1 and 10 buildings", "Core"],
  ["CPCCBC4003", "Select, prepare and administer a construction contract", "Core"],
  ["CPCCBC5001", "Apply building codes and standards to the construction process for Type B construction", "Core"],
  ["CPCCBC5002", "Monitor costing systems on complex building and construction projects", "Core"],
  ["CPCCBC5003", "Supervise the planning of on-site building work", "Core"],
  ["CPCCBC5005", "Select and manage building and construction contractors", "Core"],
  ["CPCCBC5007", "Administer the legal obligations of a building and construction contractor", "Core"],
  ["CPCCBC5010", "Manage construction work", "Core"],
  ["CPCCBC5011", "Manage environmental management practices and processes in building and construction", "Core"],
  ["CPCCBC5013", "Manage professional technical and legal reports on building and construction projects", "Core"],
  ["CPCCBC5018", "Apply structural principles to the construction of buildings up to three storeys", "Core"],
  ["CPCCBC5019", "Manage building and construction business finances", "Core"],
  ["BSBPMG538", "Manage project stakeholder engagement", "Elective"],
  ["CPCCBC4052", "Lead and manage teams in the building and construction industry", "Elective"],
  ["BSBPMG532", "Manage project quality", "Elective"],
];

const selfEntry = [
  "Australian or New Zealand citizen, permanent resident or eligible temporary visa holder. International student visa holders are not eligible for this pathway.",
  "Aged 18 years or older.",
  "Suitable English language, literacy and numeracy skills.",
  "Construction Induction Card (White Card) if site access is needed for assessments.",
];
const selfRequirements = [
  "Computer or laptop and dependable internet access.",
  "Microsoft Word and Excel for completing and submitting assessment work.",
  "Confidence using email, uploading files and accessing PTP’s online Learning Hub.",
  "Regular time set aside to study and complete assessments.",
];
const selfStudy = [
  { title: "Enrol and access the LMS", text: "After enrolment is confirmed, you can access the online learning platform without waiting for a scheduled class to begin." },
  { title: "Work through each unit", text: "Use video lessons, learning materials and assessment activities. Complete each unit’s assessment before progressing." },
  { title: "Connect with your trainer", text: "Contact your trainer by email or arrange an individual consultation when you need guidance." },
];
const selfIntakes = [
  { title: "Choose your payment arrangement", text: "Pay directly by bank transfer or card, or speak with PTP about available payment plans." },
  { title: "Submit your enrolment", text: "Complete the online enrolment form and discuss admission and assessment requirements with the team." },
  { title: "Log in and start learning", text: "Once enrolment is confirmed, begin studying in PTP’s LMS on your own schedule." },
];
const certLicence = [
  { title: "Complete your qualification", text: "The Certificate IV includes the six business criteria units identified by Consumer and Business Services (CBS) SA." },
  { title: "Prepare for the technical interview", text: "CBS may assess your technical knowledge and experience when considering building supervisor registration." },
  { title: "Prepare your evidence", text: "Check the current documentation requirements with CBS, including the National Police Certificate requirements." },
  { title: "Apply to CBS", text: "Submit your application to Consumer and Business Services. Contact CBS on 131 882 to confirm your pathway." },
];
const diplomaLicence = [
  { title: "Complete your qualification", text: "Develop construction, technical, business and project management capability through the Diploma." },
  { title: "Check the relevant criteria", text: "Confirm the qualifications, experience and supporting evidence required for your intended licence or registration category with CBS." },
  { title: "Apply to the regulator", text: "Submit the relevant application and evidence. The licensing authority assesses your individual circumstances." },
];

export function getCourseDetails(course) {
  const diploma = course.code === "CPC50220";
  const self = !course.selfPaced;
  const counterpart = self ? (diploma ? "diploma" : "certificate-iv") : course.selfPaced;
  const unitList = diploma ? diplomaUnits : certUnits;
  const qualification = diploma ? "Diploma of Building and Construction (Building)" : "Certificate IV in Building and Construction (Building)";
  const costText = self ? `${course.fee}, fee-for-service. No government subsidy applies; contact PTP to discuss available payment arrangements.` : `${course.fee} is the advertised contribution for eligible subsidised students. Confirm your eligibility and the current fee with PTP.`;
  const overview = diploma ? [
    "Develop the technical, leadership and business skills needed to manage building projects, coordinate contractors and teams, administer agreements, monitor budgets and meet regulatory requirements.",
    `After successfully completing all 27 units, you will receive the nationally recognised ${course.code} ${qualification}.`,
  ] : [
    "Understand how a residential construction project progresses from plans to handover. Study building drawings, codes and standards, estimating, contracts, scheduling, site communication and safe work practices.",
    `Successful completion of all 19 units leads to the nationally recognised ${course.code} ${qualification}. The course incorporates the six CBS business criteria units.`,
  ];
  const audience = self ? (diploma ? [
    { title: "Experienced tradespeople", text: "For professionals seeking to build on trade experience and take greater responsibility on projects." },
    { title: "Certificate IV graduates", text: "Progress to deeper commercial and construction management knowledge; ask about credit transfer." },
    { title: "Site supervisors and foremen", text: "Formalise your construction experience and develop skills for more senior responsibilities." },
    { title: "Busy working professionals", text: "Study around irregular hours, work and family commitments." },
  ] : [
    { title: "Tradespeople moving into management", text: "Develop the business, supervision, contract and legal knowledge needed for more responsibility." },
    { title: "Career changers", text: "Build foundations for entering the construction industry, even without prior trade experience." },
    { title: "Site supervisors", text: "Develop formal construction and business skills to complement your work experience." },
    { title: "Learners who need flexibility", text: "Work through online learning around your own timetable." },
  ]) : [];
  const entry = self ? [...selfEntry, diploma ? "The Diploma is a step-up qualification. Discuss your prior Certificate IV or relevant industry experience with PTP to confirm suitability." : "No previous construction qualification or experience is required."] : diploma ? [
    "Aged 18 years or older.", "Complete a Pre-Training Review and language, literacy and numeracy assessment.", "Access to a computer and reliable internet for virtual classes.", "There are no nationally mandated qualification entry prerequisites; PTP’s admission requirements apply.",
  ] : [
    "Aged 18 years or older.", "Complete a Pre-Training Review.", "No previous construction experience or qualification is required.", "Computer with camera and microphone, plus reliable internet.",
  ];
  // In case live requirements change, the official course-specific information remains linked.
  const study = self ? selfStudy : diploma ? [
    { title: "Live virtual classes", text: "Join instructor-led classes on Microsoft Teams. Learning resources and assessment activities are accessed via the student learning platform." },
    { title: "Three face-to-face sessions", text: "Attend three mandatory practical training and assessment sessions. PTP confirms locations and dates during enrolment." },
    { title: "Self-paced option", text: "A separate fee-for-service pathway is available if you need the flexibility to study independently.", href: `/courses/${counterpart}`, action: "Explore self-paced Diploma" },
  ] : [
    { title: "Weekday evening classes", text: "Choose two evenings from Monday to Thursday, 6 pm to 9 pm: six hours of live learning per week." },
    { title: "Weekend classes", text: "Choose Saturday or Sunday, 9 am to 3 pm, for a weekly live class." },
    { title: "Self-paced option", text: "Learn independently online, with access to your trainer, through the fee-for-service pathway.", href: `/courses/${counterpart}`, action: "Explore self-paced Certificate IV" },
  ];
  const intakes = self ? selfIntakes : diploma ? [
    { title: "Next Diploma intake", text: "Contact PTP to confirm the upcoming class commencement date and available places." },
    { title: "Practical attendance", text: "Confirm the three required practical session dates and locations during enrolment." },
    { title: "Credit transfer", text: "If you already hold relevant units or a Certificate IV, ask PTP to assess your documentation." },
  ] : [
    { title: "Next Certificate IV intake", text: "Contact PTP for the upcoming start date and available places in the 36-week course." },
    { title: "Choose your class schedule", text: "Discuss weekday evening or weekend attendance during your Pre-Training Review." },
    { title: "Check eligibility", text: "Ask our team about admission, Skills SA eligibility and the course fee before enrolment." },
  ];
  const support = self ? [
    { title: "24/7 learning portal", text: "Access course materials, assessments, trainer contacts and your progress dashboard through the LMS." },
    { title: "Trainer assistance", text: "Email your trainer or book an individual consultation for guidance throughout enrolment." },
    { title: "Study at your pace", text: "If your circumstances change, contact student support to discuss your progress and available options. Extensions are assessed individually." },
  ] : [
    { title: "Industry-experienced trainers", text: "Receive guidance during your training and assessments." },
    { title: "Online learning system", text: "Access learning materials, coursework and assessment information through PTP’s online platform." },
    { title: "Student success and wellbeing", text: diploma ? "Eligible funded students can access Skills SA success and wellbeing support. Students with disability are encouraged to discuss support needs." : "Students can access a Success and Wellbeing coach, with language, literacy, numeracy and digital learning support." },
    { title: "South Australian campuses", text: "Connect with the team in Dulwich, Adelaide or Mount Gambier." },
  ];
  const faqs = self ? [
    ["Is the qualification nationally recognised?", `Yes. ${course.code} is a nationally recognised Australian qualification.`],
    ["How long does the course take?", `${course.duration}. ${diploma ? "With consistent study, typical completion is 12–18 months." : "With consistent study, typical completion is 6–12 months."} Your actual duration depends on progress.`],
    ["What is the course fee?", costText],
    ["Do I need prior construction experience?", diploma ? "Discuss your Certificate IV qualification or relevant construction experience with PTP to confirm suitability for the Diploma." : "No minimum construction experience is specified for Certificate IV. New entrants and career changers are welcome."],
    ["Can I study while working full time?", "Yes. This study mode is designed to let you learn around work and other commitments, without scheduled live classes. Confirm any required assessment attendance."],
    ["Where do I access the course materials?", "PTP’s LMS contains course materials, assessments, trainer contact details and a progress dashboard, accessible 24/7."],
    ["What trainer support is available?", "Email and individual trainer consultations are available throughout your enrolment."],
    ["What if I need more time?", "Contact PTP if your study is interrupted. Enrolment can run up to 24 months and extensions are considered individually."],
    ["Will this automatically grant a builder’s licence?", licensingNote + " Ask the relevant state or territory regulator about your intended licence category."],
  ] : [
    ["What qualification will I receive?", `After successful completion of the required units, you receive ${course.code} ${qualification}.`],
    ["Who is this course for?", diploma ? "Aspiring builders, supervisors, site managers and construction professionals seeking to move into management." : "Tradespeople, career changers and people wanting to develop residential construction supervision skills."],
    ["How much does the course cost?", costText],
    ["How long does the course take?", `${course.duration} in the structured course. Confirm your timetable during enrolment.`],
    ["Is the course fully online?", diploma ? "Classes run online through Microsoft Teams; three face-to-face practical sessions are also required." : "Scheduled classes are delivered in a live virtual classroom. Confirm assessment and attendance requirements with PTP before enrolling."],
    ["Can I choose self-paced study?", "Yes. A separate fee-for-service self-paced pathway is available."],
    ...(diploma ? [["Can I receive credit transfer from Certificate IV?", "Ask PTP to review your completed equivalent units and advise on potential credit transfer."]] : [["What if I miss a class?", "Contact the PTP team to confirm attendance and catch-up arrangements."]]),
    ["What support can I access?", diploma ? "Trainer support, the online learning platform and eligible Skills SA student wellbeing support are available." : "Success and Wellbeing coaching and language, literacy, numeracy and digital help are available."],
    ["Will this automatically grant a builder’s licence?", licensingNote],
  ];
  return {
    diploma, self, counterpart, qualification, unitList, audience, entry, overview, study, intakes, support, faqs,
    image: diploma ? assets.siteVisit : assets.students,
    imageAlt: diploma ? "PTP construction site visit" : "Practical Training Pathways students at the Adelaide campus",
    intro: self ? (diploma ? "For experienced construction professionals ready to move into management. Study online around your work and life, with trainer guidance." : "A flexible pathway for tradespeople, career changers and aspiring supervisors. Learn online on your own schedule, with trainer support.") : diploma ? "Take the next step into construction leadership. Develop technical and management skills for coordinating residential and commercial projects from planning through completion." : "Prepare to supervise residential building work in South Australia with the six CBS business criteria units included in your qualification.",
    highlights: self ? ["24/7 online learning platform", "Study around your own schedule", "Individual trainer support"] : diploma ? ["Live virtual classes via Microsoft Teams", "Three mandatory face-to-face practical sessions", "Government funding for eligible SA students"] : ["Evening or weekend virtual classes", "No prior experience required", "Success and Wellbeing support"],
    overviewTitle: diploma ? "Build capability to manage bigger projects." : "Understand every stage of a residential build.",
    durationNote: self ? "Flexible study duration" : diploma ? "Structured delivery" : "Six class hours each week",
    outcomeNote: "Career and licensing outcomes depend on experience, employer requirements and the relevant regulator.",
    outcomes: diploma ? ["Construction manager", "Site manager", "Building project supervisor", "Building estimator", "Building contractor or builder (subject to requirements)", "Further study opportunities"] : ["Site supervisor", "Estimator or contracts administrator", "Building supervisor registration in SA (subject to CBS assessment)", "Further study in CPC50220 Diploma"],
    requirements: self ? selfRequirements : ["Reliable internet connection and access to a computer.", "Participate in scheduled classes and complete the required assessments.", ...(diploma ? ["Arrange attendance at three required face-to-face sessions."] : ["Confirm your study schedule and assessment arrangements during your Pre-Training Review."])],
    prerequisites: diploma ? [["CPCCBC4010", "CPCCBC4001 and CPCCBC4053"], ["CPCCBC5018", "CPCCBC5001 and CPCCBC4053"]] : [["CPCCBC4010", "CPCCBC4001 and CPCCBC4053"]],
    licenceSteps: diploma ? diplomaLicence : certLicence,
    costText, fundingNote: self ? "This is a fee-for-service course. Government funding does not apply." : fundingNote,
    feeNote: self ? "Full course fee" : "Eligible subsidised students",
    further: diploma ? "Ask about advanced diploma-level construction management or related higher education options, subject to the receiving provider’s entry requirements." : "Continue into the CPC50220 Diploma of Building and Construction (Building). Ask about credit transfer for equivalent completed units.",
    guideLink: course.original,
    entryPractice: diploma && !self ? "https://registration.acer.edu.au/materials/cspa/cspa-practice-test/access/create" : null,
    licensingNote, contact: links.contact,
  };
}
