import type { Service } from "@/src/types";

export const services: Service[] = [
  {
    slug: "canada-pr",
    title: "Canada Permanent Residency",
    category: "migrate",
    countrySlug: "canada",
    summary:
      "Canada's Express Entry system manages applications for three federal economic immigration programs. Build your Comprehensive Ranking System (CRS) score and receive an Invitation to Apply for permanent residency.",
    benefits: [
      "Live and work anywhere in Canada",
      "Access to universal healthcare (Medicare)",
      "Path to Canadian citizenship in as little as 3 years",
      "Free public education for children",
      "Freedom to change employers without restriction",
    ],
    eligibility: [
      "Minimum CRS score (typically 470+, varies by draw)",
      "At least 1 year of skilled work experience (NOC TEER 0, 1, 2, or 3)",
      "Valid language test (IELTS or CELPIP) with CLB 7+ for most programs",
      "Educational credential assessment (ECA) for foreign credentials",
    ],
    documents: [
      "Valid passport (minimum 6 months validity)",
      "IELTS / CELPIP language test results",
      "Educational Credential Assessment (ECA)",
      "Proof of work experience (reference letters, pay stubs)",
      "Police clearance certificates",
      "Medical examination results",
      "Proof of funds",
    ],
    process: [
      { step: "Create Express Entry Profile", description: "Submit your expression of interest to Immigration, Refugees and Citizenship Canada (IRCC)." },
      { step: "Receive CRS Score", description: "Your profile is ranked in the Express Entry pool based on factors including age, education, language skills, and work experience." },
      { step: "Receive ITA", description: "If your CRS score meets the draw cut-off, you receive an Invitation to Apply for permanent residency." },
      { step: "Submit PR Application", description: "Complete and submit your full application within 60 days of receiving the ITA." },
      { step: "Medical & Background Checks", description: "Complete required medical examinations and provide police clearance certificates." },
      { step: "Receive PR Confirmation", description: "Receive your Confirmation of Permanent Residence (COPR) and land in Canada as a permanent resident." },
    ],
    faqs: [
      { q: "How long does Express Entry take?", a: "Most applications are processed within 6 months of submission." },
      { q: "What is the minimum CRS score?", a: "CRS cut-offs vary by draw. Recent draws have ranged from 470 to 530+. No-job-offer draws typically have higher cut-offs." },
    ],
  },
  {
    slug: "canada-express-entry",
    title: "Canada Express Entry",
    category: "migrate",
    countrySlug: "canada",
    summary:
      "Express Entry manages applications for the Federal Skilled Worker Program (FSWP), the Federal Skilled Trades Program (FSTP), and the Canadian Experience Class (CEC). It is the fastest route to Canadian PR for most skilled workers.",
    benefits: [
      "Fastest route to Canadian PR — decisions in 6 months",
      "Three programs under one umbrella",
      "Provincial nominations add 600 CRS points",
      "No employer sponsor required (FSWP)",
    ],
    eligibility: [
      "FSWP: 67+ points on selection factors grid",
      "CEC: 1+ year of Canadian work experience",
      "FSTP: 2 years of skilled trades experience",
      "Valid language results for all programs",
    ],
    documents: [
      "Valid passport",
      "Language test results (IELTS/CELPIP for English; TEF/TCF for French)",
      "ECA for foreign credentials",
      "Work experience documents",
      "Proof of funds (unless you have a valid Canadian job offer or are applying under CEC)",
    ],
    process: [
      { step: "Check Eligibility", description: "Determine which of the three Express Entry programs you qualify for." },
      { step: "Gather Documents", description: "Obtain language test results, ECA, and work experience documentation." },
      { step: "Create Profile", description: "Submit your Express Entry profile online through the IRCC portal." },
      { step: "Improve CRS Score", description: "Consider PNP nominations, additional language exams, or a Canadian job offer to boost your score." },
      { step: "Receive ITA & Apply", description: "Accept your ITA and submit the full PR application within 60 days." },
      { step: "Confirm & Land", description: "Complete biometrics, medical, and background checks; receive COPR." },
    ],
    faqs: [
      { q: "Can I apply with a job offer?", a: "Yes, a valid job offer (LMIA-based or exempt) adds 50 or 200 CRS points depending on the NOC level." },
      { q: "What is the Canadian Experience Class?", a: "The CEC is designed for temporary foreign workers and international graduates who already have 1 year of skilled work experience in Canada." },
    ],
  },
  {
    slug: "canada-pnp",
    title: "Canada Provincial Nominee Program (PNP)",
    category: "migrate",
    countrySlug: "canada",
    summary:
      "Canada's 13 provinces and territories run their own nomination programs targeting specific labour market needs. A provincial nomination adds 600 CRS points in Express Entry, almost guaranteeing an ITA.",
    benefits: [
      "+600 CRS points with an Enhanced Nomination",
      "Province-specific streams tailored to your occupation",
      "Some streams have lower language requirements",
      "Direct pathways outside Express Entry (Base streams)",
    ],
    eligibility: [
      "Meet the specific stream criteria of the nominating province",
      "Genuine intention to live and work in that province",
      "Meet federal minimum language and education requirements",
    ],
    documents: [
      "Provincial nomination certificate",
      "Valid passport and language results",
      "Job offer letter (required by some streams)",
      "Proof of relevant work experience or education",
    ],
    process: [
      { step: "Identify Suitable Province", description: "Research provincial streams matching your NOC code, education, and work experience." },
      { step: "Apply to Province", description: "Submit a provincial application; some provinces draw from the Express Entry pool directly." },
      { step: "Receive Nomination", description: "Upon approval, receive a Provincial Nomination Certificate (PNC)." },
      { step: "Apply for PR", description: "Use the nomination to submit your federal PR application via Express Entry or the paper-based process." },
      { step: "Complete Federal Processing", description: "Complete medical, biometric, and security checks for federal PR confirmation." },
    ],
    faqs: [
      { q: "Which province is easiest for PNP?", a: "Manitoba, Saskatchewan, and New Brunswick historically have lower CRS requirements. The best province depends on your occupation and experience." },
    ],
  },
  {
    slug: "canada-work-visa",
    title: "Canada Work Visa",
    category: "work",
    countrySlug: "canada",
    summary:
      "Canada's Temporary Foreign Worker Program (TFWP) and International Mobility Program (IMP) allow employers to hire foreign nationals when qualified Canadians are unavailable. Many work permit holders transition to permanent residency through the Canadian Experience Class.",
    benefits: [
      "Legal authorization to work in Canada temporarily",
      "Pathway to Canadian PR through CEC",
      "Open work permits available for some categories",
      "Spouses of some workers eligible for open work permits",
    ],
    eligibility: [
      "Valid job offer from a Canadian employer",
      "LMIA approval (or LMIA-exempt offer)",
      "Relevant qualifications and experience for the role",
      "Medical examination may be required",
    ],
    documents: [
      "Job offer letter / LMIA documentation",
      "Valid passport",
      "Educational credentials and professional certificates",
      "Resume / CV",
      "Proof of financial support",
    ],
    process: [
      { step: "Secure a Job Offer", description: "Find a Canadian employer willing to hire you, with or without LMIA." },
      { step: "Employer Applies for LMIA", description: "For LMIA-required positions, the employer applies to Employment and Social Development Canada (ESDC)." },
      { step: "Apply for Work Permit", description: "Submit your work permit application to IRCC with the job offer and LMIA details." },
      { step: "Receive Work Permit", description: "Obtain approval and travel to Canada to begin working." },
    ],
    faqs: [
      { q: "What is an LMIA?", a: "A Labour Market Impact Assessment (LMIA) is a document from ESDC that confirms no qualified Canadian worker is available for the position." },
    ],
  },
  {
    slug: "canada-student-visa",
    title: "Canada Student Visa",
    category: "study",
    countrySlug: "canada",
    summary:
      "Study at a Canadian Designated Learning Institution (DLI) on a Student Permit. Canada's Post-Graduate Work Permit (PGWP) allows graduates to stay and work after their studies, creating a direct pathway to PR.",
    benefits: [
      "Work on campus up to 24 hours per week",
      "Off-campus work authorization",
      "PGWP after graduation (up to 3 years)",
      "World-class universities and colleges",
      "Multicultural campus environment",
    ],
    eligibility: [
      "Acceptance letter from a Canadian DLI",
      "Proof of financial support (tuition + living expenses)",
      "Language proficiency (IELTS/TOEFL usually required by institution)",
      "Clean criminal record",
      "Intention to return home after studies (temporary visa category)",
    ],
    documents: [
      "Letter of acceptance from a DLI",
      "Valid passport",
      "Proof of financial support (bank statements)",
      "Language test results",
      "Academic transcripts and certificates",
      "Statement of purpose",
    ],
    process: [
      { step: "Apply to a DLI", description: "Research and apply to a Canadian Designated Learning Institution." },
      { step: "Receive Acceptance Letter", description: "Obtain your letter of acceptance before applying for a student visa." },
      { step: "Apply for Study Permit", description: "Submit your study permit application online or at a visa application centre." },
      { step: "Biometrics & Medical", description: "Complete biometric collection and any required medical examination." },
      { step: "Receive Study Permit & Travel", description: "Receive your permit approval and travel to Canada to begin your studies." },
    ],
    faqs: [
      { q: "Can I work while studying in Canada?", a: "Yes, most full-time students at a DLI can work up to 24 hours per week during sessions and full-time during scheduled breaks." },
    ],
  },
  {
    slug: "australia-pr",
    title: "Australia Permanent Residency",
    category: "migrate",
    countrySlug: "australia",
    summary:
      "Australia's General Skilled Migration (GSM) program is the primary pathway to permanent residency for skilled workers. Points are assessed across age, qualifications, work experience, and language ability.",
    benefits: [
      "Live and work anywhere in Australia",
      "Access to Medicare (Australia's public health system)",
      "Pathway to Australian citizenship after 4 years",
      "Sponsor family members for Australian residency",
      "Access to government-subsidised education (HECS-HELP)",
    ],
    eligibility: [
      "Occupation on the relevant Skilled Occupation List (SOL/MLTSSL/STSOL)",
      "Positive Skills Assessment from the relevant assessing authority",
      "Minimum 65 points on the points test",
      "Under 45 years of age at time of invitation",
      "Competent English (IELTS 6.0 in each band or equivalent)",
    ],
    documents: [
      "Valid passport",
      "Skills Assessment outcome letter",
      "IELTS / PTE / TOEFL language results",
      "Employment reference letters",
      "Educational certificates and transcripts",
      "Police clearance certificates from all countries of residence",
      "Health examination results",
    ],
    process: [
      { step: "Skills Assessment", description: "Have your qualifications assessed by the relevant Australian assessing authority." },
      { step: "Language Test", description: "Achieve the required score in an approved English language test." },
      { step: "Submit Expression of Interest (EOI)", description: "Lodge an EOI in SkillSelect with all your points-eligible factors." },
      { step: "Receive Invitation to Apply", description: "If selected in a SkillSelect round, you receive an ITA within 60 days." },
      { step: "Lodge Visa Application", description: "Submit the full visa application with supporting documents and fees." },
      { step: "Health & Character", description: "Complete health examinations and provide police clearance certificates." },
      { step: "Visa Grant", description: "Receive your visa grant and travel to Australia to activate your PR." },
    ],
    faqs: [
      { q: "What is the difference between Subclass 189 and 190?", a: "Subclass 189 is an independent visa. Subclass 190 requires a state/territory nomination worth 5 points, which also carries a commitment to live in that state for 2 years." },
    ],
  },
  {
    slug: "germany-opportunity-card",
    title: "Germany Opportunity Card (Chancenkarte)",
    category: "work",
    countrySlug: "germany",
    summary:
      "The Chancenkarte allows skilled non-EU nationals to enter Germany for up to 12 months to search for work, without a prior job offer. Points are awarded for qualifications, language skills, German connections, and age.",
    benefits: [
      "Enter Germany without a job offer",
      "Up to 12 months to find employment",
      "Work up to 20 hours per week on trial while searching",
      "Transition to a full work visa upon finding a qualifying job",
      "Gateway to German PR (Niederlassungserlaubnis)",
    ],
    eligibility: [
      "Recognised foreign qualification (university degree or vocational training)",
      "Basic German (A1) or English (B2) language skills",
      "Minimum 1 year of work experience in qualified occupation",
      "Sufficient funds to support yourself during the stay",
      "Score at least 6 points on the Chancenkarte scoring table",
    ],
    documents: [
      "Recognised qualification certificate or equivalency notice",
      "Language test results (German or English)",
      "Proof of work experience",
      "Proof of financial resources (blocked account or similar)",
      "Valid passport",
      "Health insurance for the duration of stay",
    ],
    process: [
      { step: "Check Qualification Recognition", description: "Verify whether your foreign qualification is recognised or can be recognised in Germany." },
      { step: "Calculate Points", description: "Score your Chancenkarte points and confirm you meet the minimum threshold." },
      { step: "Apply at German Embassy", description: "Submit your Chancenkarte application at the German embassy or consulate in your home country." },
      { step: "Travel & Job Search", description: "Arrive in Germany and begin your job search within the 12-month period." },
      { step: "Secure Employment", description: "Accept a qualifying job offer and transition to an employment visa." },
    ],
    faqs: [
      { q: "Can I bring my family with me on a Chancenkarte?", a: "No, dependants cannot accompany you on a Chancenkarte. Once you secure employment and transition to a work visa, family reunification becomes possible." },
    ],
  },
  {
    slug: "germany-student-visa",
    title: "Germany Student Visa",
    category: "study",
    countrySlug: "germany",
    summary:
      "Germany offers free or low-cost university education at state-funded institutions. A German Student Visa allows you to study at a recognised German higher education institution with the option to stay for 18 months after graduation to find work.",
    benefits: [
      "Tuition-free education at most public universities",
      "Part-time work allowance (up to 120 full or 240 half days per year)",
      "18-month post-study job-search permit",
      "Pathway to German PR through employment",
      "Central location for travel across Europe",
    ],
    eligibility: [
      "Unconditional or conditional admission from a recognised German university (or Studienkolleg preparatory course)",
      "Proof of financial resources (currently ~€11,208 per year in a blocked account)",
      "German language proficiency (B2–C1) for German-taught programmes; English proficiency for English-taught programmes",
      "Health insurance coverage",
    ],
    documents: [
      "University admission letter",
      "Proof of blocked account (Sperrkonto)",
      "Language test results",
      "Academic certificates and transcripts",
      "Valid passport",
      "Health insurance proof",
      "Completed visa application form",
    ],
    process: [
      { step: "Apply to University", description: "Apply through uni-assist or directly to your chosen German university." },
      { step: "Receive Admission Letter", description: "Obtain your conditional or unconditional admission letter." },
      { step: "Open Blocked Account", description: "Open a blocked account (Sperrkonto) with the required annual living funds." },
      { step: "Apply for Student Visa", description: "Apply at the German embassy or consulate in your home country." },
      { step: "Enrol & Register", description: "Arrive in Germany, complete university enrolment, and register with the local authorities (Anmeldung)." },
    ],
    faqs: [
      { q: "How much German do I need to study in Germany?", a: "For German-taught programs, B2–C1 German is typically required. Many universities offer English-taught master's programs where B2 English is sufficient." },
    ],
  },
  {
    slug: "uk-skilled-worker",
    title: "UK Skilled Worker Visa",
    category: "work",
    countrySlug: "uk",
    summary:
      "The UK Skilled Worker visa replaced the Tier 2 (General) work visa after Brexit. It allows employers to recruit qualified workers from outside the UK for roles that meet the skills and salary thresholds.",
    benefits: [
      "Work in the UK for up to 5 years (extendable)",
      "Bring dependants (spouse/partner and children)",
      "Eligibility for Indefinite Leave to Remain (ILR) after 5 years",
      "No cap on the number of visas issued",
      "Access to NHS services",
    ],
    eligibility: [
      "Job offer from a licensed UK sponsor (employer)",
      "Role at RQF Level 3 or above (A-level equivalent)",
      "Salary meeting the general threshold (£38,700/year) or the going rate, whichever is higher",
      "English language proficiency (B1 level on CEFR)",
    ],
    documents: [
      "Certificate of Sponsorship (CoS) from UK employer",
      "Valid passport",
      "English language test results (or exempt by nationality/qualification)",
      "Proof of financial means (£1,270 in account for 28 days unless exempted)",
      "Tuberculosis test results (if applicable by country of residence)",
    ],
    process: [
      { step: "Secure a Job Offer", description: "Find a UK employer with a valid sponsor licence willing to issue a Certificate of Sponsorship." },
      { step: "Employer Issues CoS", description: "Your employer assigns you a Certificate of Sponsorship reference number." },
      { step: "Apply Online", description: "Complete the Skilled Worker visa application online and pay the visa fee and Immigration Health Surcharge." },
      { step: "Biometrics & Document Check", description: "Visit a visa application centre for biometrics and document verification." },
      { step: "Receive Visa & Travel", description: "Receive your visa decision and travel to the UK to start work." },
    ],
    faqs: [
      { q: "What is the Immigration Health Surcharge (IHS)?", a: "The IHS is an annual fee (currently £1,035 per year per applicant) that grants access to the NHS during your stay in the UK." },
    ],
  },
  {
    slug: "uk-student-visa",
    title: "UK Student Visa",
    category: "study",
    countrySlug: "uk",
    summary:
      "Study at a UK Higher Education Provider holding a Student Sponsor licence. After completing a qualifying degree, the Graduate Route allows you to work in the UK for up to 2 years (3 years for PhD graduates).",
    benefits: [
      "Access to world-ranked UK universities",
      "Work part-time during term (up to 20 hours/week)",
      "Graduate Route — work in UK for 2–3 years post-study",
      "Pathway to Skilled Worker visa and eventual ILR",
    ],
    eligibility: [
      "Unconditional offer (CAS) from a licensed UK university or college",
      "English language proficiency (B2 CEFR / IELTS 5.5+)",
      "Proof of financial means to cover tuition and living costs",
      "Intention to study and comply with visa conditions",
    ],
    documents: [
      "Confirmation of Acceptance for Studies (CAS) reference",
      "Valid passport",
      "IELTS or equivalent English test results",
      "Financial documents (bank statements showing required funds)",
      "Academic transcripts and certificates",
      "ATAS clearance certificate (if required for your course)",
    ],
    process: [
      { step: "Apply to UK University", description: "Apply through UCAS (undergraduate) or directly to the university (postgraduate)." },
      { step: "Receive Unconditional Offer & CAS", description: "Once your place is confirmed, the university assigns a CAS reference number." },
      { step: "Apply for Student Visa", description: "Apply online up to 6 months before the course starts." },
      { step: "Biometrics & Documents", description: "Attend a visa application centre for biometrics." },
      { step: "Receive Visa & Travel", description: "Arrive in the UK and collect your Biometric Residence Permit (BRP)." },
    ],
    faqs: [
      { q: "What is the Graduate Route?", a: "The Graduate Route is a 2-year (3 years for PhD) post-study work visa that allows UK graduates to work in any sector without employer sponsorship." },
    ],
  },
  {
    slug: "uae-work-visa",
    title: "UAE Work Visa",
    category: "work",
    countrySlug: "uae",
    summary:
      "The UAE work visa (employment visa) allows foreign nationals to live and work in the UAE under employer sponsorship. The UAE's zero income tax policy and world-class lifestyle make it one of the most popular work destinations globally.",
    benefits: [
      "Zero personal income tax",
      "High-standard accommodation and infrastructure",
      "Ability to bring family members as dependants",
      "Access to world-class healthcare and international schools",
      "Opportunity to transition to UAE Golden Visa",
    ],
    eligibility: [
      "Valid job offer from a UAE-registered employer",
      "Educational qualifications and experience relevant to the role",
      "Medical fitness clearance",
      "Clean criminal record",
    ],
    documents: [
      "Job offer letter from UAE employer",
      "Valid passport (minimum 6 months validity)",
      "Educational certificates (attested)",
      "Medical fitness test results",
      "Emirates ID application",
    ],
    process: [
      { step: "Receive Job Offer", description: "Secure a job offer from a UAE-registered company." },
      { step: "Employer Initiates Visa", description: "The employer applies for entry permit approval from the UAE Ministry of HR." },
      { step: "Medical Fitness Test", description: "Complete medical fitness test at an approved centre after arriving in the UAE on an entry permit." },
      { step: "Emirates ID & Residency Visa", description: "Complete the Emirates ID registration and receive your UAE residency visa stamped in your passport." },
    ],
    faqs: [
      { q: "How long is a UAE work visa valid?", a: "UAE employment visas are typically valid for 2–3 years and are renewable as long as you are employed by the sponsoring company." },
    ],
  },
  {
    slug: "uae-golden-visa",
    title: "UAE Golden Visa",
    category: "migrate",
    countrySlug: "uae",
    summary:
      "The UAE Golden Visa is a long-term residence visa (5 or 10 years, renewable) for investors, entrepreneurs, outstanding students, and specialised talent. It eliminates the need for traditional employer sponsorship.",
    benefits: [
      "10-year renewable residency (no employer sponsor needed)",
      "Freedom to live, work, and study in the UAE",
      "Sponsor unlimited family members",
      "Sponsor domestic helpers",
      "Validity maintained for 6 months outside the UAE",
    ],
    eligibility: [
      "Investors: AED 2 million+ in real estate or approved funds",
      "Entrepreneurs: approved by UAE business incubators",
      "Specialised Talent: doctors, scientists, engineers, artists with proven excellence",
      "Outstanding Students: top academic graduates",
    ],
    documents: [
      "Valid passport",
      "Proof of qualifying investment or achievement",
      "Existing UAE residency (if applicable)",
      "Sponsor documents (for family members)",
    ],
    process: [
      { step: "Confirm Eligibility Category", description: "Identify the category (investor, talent, student, entrepreneur) that applies to you." },
      { step: "Gather Evidence", description: "Compile proof of investment, qualification, or achievement." },
      { step: "Apply via ICP or Authorised Sponsor", description: "Submit your application through the UAE Federal Authority for Identity, Citizenship (ICP) or the relevant authority." },
      { step: "Receive Golden Visa", description: "Upon approval, receive your 5- or 10-year residency visa." },
    ],
    faqs: [
      { q: "Can I be outside the UAE on a Golden Visa?", a: "Yes. Golden Visa holders can remain outside the UAE for more than 6 months without their visa being cancelled, unlike regular residency visas." },
    ],
  },
  {
    slug: "canada-pgwp",
    title: "Canada Post-Graduation Work Permit (PGWP)",
    category: "work",
    countrySlug: "canada",
    summary:
      "The Post-Graduation Work Permit allows international graduates from eligible Canadian Designated Learning Institutions to gain valuable Canadian work experience for up to 3 years.",
    benefits: [
      "Open work permit valid for up to 3 years depending on programme length",
      "Work for any eligible employer anywhere in Canada",
      "Canadian work experience counts toward Canadian Experience Class (CEC)",
      "Spouse or common-law partner may qualify for an open work permit",
    ],
    eligibility: [
      "Completed an eligible programme of at least 8 months at a PGWP-eligible DLI",
      "Maintained full-time student status during each academic session",
      "Apply within 180 days of receiving final transcripts or completion letter",
      "Meet current IRCC language proficiency requirements",
    ],
    documents: [
      "Official transcripts and completion letter from your DLI",
      "Valid passport and current study permit",
      "Approved language test results",
      "Completed IRCC online application forms",
    ],
    process: [
      { step: "Confirm DLI Eligibility", description: "Verify that your institution and programme qualify for a PGWP under current IRCC rules." },
      { step: "Collect Academic Records", description: "Obtain official final transcripts and your formal graduation confirmation letter." },
      { step: "Submit PGWP Application", description: "Apply online via IRCC within 180 days of programme completion." },
      { step: "Transition to PR", description: "After 1 year of skilled work experience, build your Express Entry CEC profile." },
    ],
    faqs: [
      { q: "Can I work while waiting for my PGWP decision?", a: "Yes, if you held a valid study permit and applied before it expired, you can generally work full-time while awaiting a decision." },
    ],
  },
  {
    slug: "canada-visit-visa",
    title: "Canada Visit Visa (TRV)",
    category: "visit",
    countrySlug: "canada",
    summary:
      "Travel to Canada for tourism, family visits, or short business meetings with a Temporary Resident Visa (TRV) or Super Visa for parents and grandparents.",
    benefits: [
      "Stay up to 6 months per visit (up to 5 years per entry on Super Visa)",
      "Multiple-entry visas valid for up to 10 years or passport expiry",
      "Explore Canadian cities and meet prospective schools or employers",
    ],
    eligibility: [
      "Valid passport and good travel or home-country ties",
      "Sufficient funds to cover travel and accommodation expenses",
      "Clear purpose of visit and intention to depart before visa expiry",
    ],
    documents: [
      "Valid passport",
      "Bank statements and proof of employment or business",
      "Travel itinerary and invitation letter (if visiting family/friends)",
      "Biometrics confirmation",
    ],
    process: [
      { step: "Assess Profile & Ties", description: "Review travel history, financial documents, and home-country ties." },
      { step: "Prepare Application", description: "Draft a clear cover letter, itinerary, and supporting financial package." },
      { step: "Submit & Biometrics", description: "Lodge your TRV online and complete biometrics at a VAC." },
      { step: "Passport Stamping", description: "Submit passport for visa stamping upon approval." },
    ],
    faqs: [
      { q: "How long does a Canada visit visa take?", a: "Processing varies by country, typically between 3 and 8 weeks after biometrics." },
    ],
  },
  {
    slug: "canada-lmia",
    title: "Canada LMIA Jobs & Employer Permits",
    category: "work",
    countrySlug: "canada",
    summary:
      "Guidance on Labour Market Impact Assessment (LMIA) backed employment pathways in Canada for employers and skilled international professionals.",
    benefits: [
      "Supports employer-specific Canadian work permit applications",
      "Structured compliance for Global Talent Stream and High-Wage roles",
      "Canadian experience strengthens future Express Entry eligibility",
    ],
    eligibility: [
      "Confirmed job offer from a Canadian employer with a positive LMIA",
      "Qualifications and work experience matching the NOC job duties",
      "Language proficiency suited to the role",
    ],
    documents: [
      "Positive LMIA letter and LMIA number",
      "Signed employment contract",
      "Educational credentials and reference letters",
      "Valid passport",
    ],
    process: [
      { step: "Employer LMIA Filing", description: "Canadian employer completes recruitment and submits LMIA to ESDC." },
      { step: "Receive Positive LMIA", description: "ESDC issues a positive or neutral assessment." },
      { step: "Work Permit Application", description: "Apply for an employer-specific work permit with IRCC." },
    ],
    faqs: [
      { q: "Does Elevora Services guarantee a job?", a: "No ethical consultancy guarantees job offers; we support job-search readiness, profile positioning, and visa compliance once an offer is secured." },
    ],
  },
  {
    slug: "australia-skilled",
    title: "Australia Skilled Migration (Subclass 189 / 190 / 491)",
    category: "migrate",
    countrySlug: "australia",
    summary:
      "Navigate Australia's independent (189), state-nominated (190), and regional provisional (491) skilled migration pathways with structured skills assessment and EOI planning.",
    benefits: [
      "Direct PR with Subclass 189 and 190",
      "Additional +5 points for state nomination (190) or +15 for regional (491)",
      "Full work and study rights across Australia",
    ],
    eligibility: [
      "Nominated occupation on an eligible skilled occupation list",
      "Positive Skills Assessment and at least 65 SkillSelect points",
      "Under 45 years of age at invitation",
    ],
    documents: [
      "Positive Skills Assessment",
      "Approved English test (IELTS / PTE / TOEFL)",
      "Employment references and tax/pay records",
      "Police and health clearances",
    ],
    process: [
      { step: "Occupation & Points Audit", description: "Map your ANZSCO occupation and calculate SkillSelect points." },
      { step: "Skills Assessment", description: "Submit qualifications and employment proof to the relevant authority." },
      { step: "EOI & State Nomination", description: "Lodge your SkillSelect EOI and apply for state nomination if targeting 190/491." },
      { step: "Visa Grant", description: "Respond to your ITA within 60 days and complete final checks." },
    ],
    faqs: [
      { q: "What is Subclass 491?", a: "Subclass 491 is a 5-year regional provisional visa that provides a pathway to permanent residency (Subclass 191) after meeting residence and income requirements." },
    ],
  },
  {
    slug: "australia-work-visa",
    title: "Australia Work Visa (Subclass 482 SID)",
    category: "work",
    countrySlug: "australia",
    summary:
      "Employer-sponsored Skills in Demand (Subclass 482) visa enabling skilled international professionals to work in Australia with pathways to permanent residency.",
    benefits: [
      "Work in Australia for an approved sponsor for up to 4 years",
      "Bring eligible spouse and dependent children",
      "Clearer pathway to Subclass 186 permanent residency",
    ],
    eligibility: [
      "Sponsorship and nomination from an approved Australian employer",
      "Relevant skilled work experience and qualifications",
      "Meet English language and salary thresholds",
    ],
    documents: [
      "Employer sponsorship & nomination details",
      "Skills / qualification evidence and CV",
      "English language test results",
      "Health insurance and police clearances",
    ],
    process: [
      { step: "Employer Sponsorship", description: "Sponsoring employer obtains approval and lodges nomination." },
      { step: "Visa Application", description: "Submit Subclass 482 visa application with supporting evidence." },
      { step: "Travel & Commence Work", description: "Arrive in Australia and begin employment." },
    ],
    faqs: [
      { q: "Can 482 holders transition to PR?", a: "Yes, many Subclass 482 holders qualify for the Employer Nomination Scheme (Subclass 186) Temporary Residence Transition stream." },
    ],
  },
  {
    slug: "australia-student-visa",
    title: "Australia Student Visa (Subclass 500)",
    category: "study",
    countrySlug: "australia",
    summary:
      "Enrol at leading Australian universities and colleges with part-time work rights during study and post-study Temporary Graduate (Subclass 485) work opportunities.",
    benefits: [
      "Study at globally ranked Group of Eight and Australian universities",
      "Work part-time up to 48 hours per fortnight during term",
      "Eligible for Temporary Graduate Visa (Subclass 485) post-study",
    ],
    eligibility: [
      "Confirmation of Enrolment (CoE) from an Australian institution",
      "Meet Genuine Student (GS) requirement and English criteria",
      "Overseas Student Health Cover (OSHC) and financial capacity",
    ],
    documents: [
      "Confirmation of Enrolment (CoE)",
      "OSHC policy certificate",
      "Academic transcripts and English scores",
      "Financial evidence and Genuine Student statement",
    ],
    process: [
      { step: "Course Selection & Offer", description: "Shortlist courses and secure a Letter of Offer." },
      { step: "Receive CoE & OSHC", description: "Accept offer, pay initial deposit, and arrange OSHC." },
      { step: "Lodge Subclass 500", description: "Submit visa application with GS statement and financials." },
    ],
    faqs: [
      { q: "Can dependants join on Subclass 500?", a: "Yes, eligible partners and children can be included in your student visa application." },
    ],
  },
  {
    slug: "australia-partner",
    title: "Australia Partner Visa (Subclass 820/801 & 309/100)",
    category: "migrate",
    countrySlug: "australia",
    summary:
      "Reunite with your Australian citizen, permanent resident, or eligible New Zealand citizen spouse or de facto partner in Australia.",
    benefits: [
      "Live, work, and study in Australia with full Medicare access",
      "Two-stage pathway leading directly to permanent residency",
      "No occupation list or points test required",
    ],
    eligibility: [
      "Married or in a genuine 12-month de facto relationship with an eligible sponsor",
      "Meet health and character requirements",
      "Comprehensive relationship evidence across financial, social, and household pillars",
    ],
    documents: [
      "Identity and civil status documents",
      "Joint financial, lease, and travel evidence",
      "Relationship statements and Form 888 statutory declarations",
      "Police clearances and health checks",
    ],
    process: [
      { step: "Evidence Audit", description: "Structure relationship proof across all four Home Affairs pillars." },
      { step: "Stage 1 Application", description: "Lodge temporary partner visa and sponsorship." },
      { step: "Stage 2 Permanent Assessment", description: "Submit permanent stage documents after the qualifying period." },
    ],
    faqs: [
      { q: "What is the difference between 820 and 309?", a: "Subclass 820/801 is lodged onshore in Australia, while Subclass 309/100 is lodged offshore outside Australia." },
    ],
  },
  {
    slug: "australia-visit-visa",
    title: "Australia Visit Visa (Subclass 600)",
    category: "visit",
    countrySlug: "australia",
    summary:
      "Visit Australia for holidays, family reunions, or short business visitor activities under the Visitor Visa (Subclass 600).",
    benefits: [
      "Stays of 3, 6, or up to 12 months depending on stream",
      "Multiple-entry options available",
      "Fully online application via ImmiAccount",
    ],
    eligibility: [
      "Genuine temporary visitor intention",
      "Sufficient funds for your stay",
      "Meet health and character criteria",
    ],
    documents: [
      "Valid passport",
      "Bank statements and income proof",
      "Employment leave letter or business registration",
      "Invitation letter if visiting family",
    ],
    process: [
      { step: "Choose Visitor Stream", description: "Select Tourist, Sponsored Family, or Business Visitor stream." },
      { step: "Prepare Financial & Tie Proof", description: "Assemble employment, asset, and itinerary records." },
      { step: "Lodge via ImmiAccount", description: "Submit application and complete biometrics if requested." },
    ],
    faqs: [
      { q: "Can I work on a Subclass 600 visa?", a: "No, paid employment is not permitted on a Visitor Visa." },
    ],
  },
  {
    slug: "germany-work-visa",
    title: "Germany Work Visa & EU Blue Card",
    category: "work",
    countrySlug: "germany",
    summary:
      "Relocate to Germany with a confirmed job offer via the EU Blue Card or Skilled Worker Residence Permit, with rapid pathways to German permanent residency.",
    benefits: [
      "EU Blue Card leads to PR in 21–27 months",
      "Family reunification with work rights for your spouse",
      "Access to German public healthcare and social security",
    ],
    eligibility: [
      "Binding job offer or contract in Germany",
      "Recognised university degree or vocational qualification",
      "Salary meeting EU Blue Card or skilled worker thresholds",
    ],
    documents: [
      "Signed German employment contract",
      "Degree certificate & Anabin / ZAB recognition proof",
      "Valid passport and biometric photos",
      "Health insurance confirmation",
    ],
    process: [
      { step: "Verify Degree Recognition", description: "Check Anabin database or apply for ZAB Statement of Comparability." },
      { step: "Embassy Appointment", description: "Submit national D-visa application at the German mission." },
      { step: "Residence Permit Conversion", description: "Convert entry visa to EU Blue Card or work permit after arrival." },
    ],
    faqs: [
      { q: "How fast can EU Blue Card holders get PR?", a: "With B1 German, Blue Card holders can apply for permanent settlement after 21 months (or 27 months with A1 German)." },
    ],
  },
  {
    slug: "germany-job-seeker",
    title: "Germany Job Seeker Pathway",
    category: "work",
    countrySlug: "germany",
    summary:
      "Explore Germany's job-search options (now streamlined under the Opportunity Card / Chancenkarte) to interview directly with German employers on the ground.",
    benefits: [
      "Attend in-person interviews across Germany",
      "Part-time trial work permitted under Opportunity Card rules",
      "Convert directly to a work residence permit inside Germany",
    ],
    eligibility: [
      "Recognised academic or vocational qualification",
      "Proof of financial means (blocked account or sponsor)",
      "Basic German (A1) or English (B2) proficiency",
    ],
    documents: [
      "Degree & recognition proof",
      "Blocked account (Sperrkonto) confirmation",
      "CV, cover letter, and health insurance",
    ],
    process: [
      { step: "Points & Recognition Check", description: "Assess eligibility under Germany's Chancenkarte rules." },
      { step: "Financial & Document Prep", description: "Set up blocked account and travel health cover." },
      { step: "Apply & Travel", description: "Lodge visa at the embassy and start interviewing in Germany." },
    ],
    faqs: [
      { q: "Did the Opportunity Card replace the old Job Seeker Visa?", a: "Yes, the Chancenkarte replaced the previous §20 job-seeker visa for most skilled applicants and added part-time trial work rights." },
    ],
  },
  {
    slug: "germany-pr",
    title: "Germany Permanent Residency (Niederlassungserlaubnis)",
    category: "migrate",
    countrySlug: "germany",
    summary:
      "Transition from a German work permit, EU Blue Card, or graduate residence permit to permanent settlement (Niederlassungserlaubnis) in Germany.",
    benefits: [
      "Unrestricted right to live and work in Germany",
      "No longer tied to a specific employer",
      "Stepping stone to German citizenship",
    ],
    eligibility: [
      "Qualifying residence period (21–33 months on Blue Card, or 3–4 years on skilled permits)",
      "Pension insurance contributions and secure livelihood",
      "Required German language level (A1/B1 depending on route) and Living in Germany test",
    ],
    documents: [
      "Employment contract and recent payslips",
      "Pension contribution statement (Rentenversicherungsverlauf)",
      "German language and integration test certificates",
      "Proof of accommodation and health insurance",
    ],
    process: [
      { step: "Eligibility Review", description: "Verify qualifying months and pension contribution history." },
      { step: "Compile Authority Dossier", description: "Prepare landlord, tax, and language documentation." },
      { step: "Ausländerbehörde Filing", description: "Submit application to your local Foreigners' Office." },
    ],
    faqs: [
      { q: "Can graduates get German PR faster?", a: "Yes, graduates of German universities can qualify for PR after just 2 years of skilled employment." },
    ],
  },
  {
    slug: "uk-ilr",
    title: "UK Indefinite Leave to Remain (ILR)",
    category: "migrate",
    countrySlug: "uk",
    summary:
      "Secure permanent settlement in the UK through Indefinite Leave to Remain (ILR) after 5 years on an eligible route such as Skilled Worker or Global Talent.",
    benefits: [
      "Live, work, and study in the UK with no visa expiry",
      "No further Immigration Health Surcharge fees",
      "Eligible to apply for British citizenship 12 months later",
    ],
    eligibility: [
      "5 years of continuous lawful residence on a qualifying route",
      "Pass the Life in the UK test and meet English language requirements",
      "Meet salary and absence limits (no more than 180 days in any 12-month period)",
    ],
    documents: [
      "Passports and BRP / eVisa records covering 5 years",
      "Life in the UK pass certificate",
      "Employer confirmation letter and payslips",
      "Travel history log",
    ],
    process: [
      { step: "Absence & Eligibility Audit", description: "Verify continuous residence dates and absence calculations." },
      { step: "Life in the UK Test", description: "Complete test and compile employer and income records." },
      { step: "Submit ILR Application", description: "Lodge online (standard or priority service) up to 28 days before 5 years." },
    ],
    faqs: [
      { q: "Can I apply using Priority service?", a: "Yes, UKVI typically offers Priority (5 working days) and Super Priority (next working day) options for ILR." },
    ],
  },
  {
    slug: "uk-visit-visa",
    title: "UK Standard Visitor Visa",
    category: "visit",
    countrySlug: "uk",
    summary:
      "Visit the United Kingdom for tourism, family visits, academic conferences, or permitted business engagements for up to 6 months.",
    benefits: [
      "Up to 6 months stay per visit",
      "Long-term 2, 5, and 10-year multiple-entry options available",
      "Covers tourism, family visits, and permitted business events",
    ],
    eligibility: [
      "Genuine visitor planning to leave at the end of the stay",
      "Sufficient funds for travel, stay, and return",
      "Strong personal or economic ties to home country",
    ],
    documents: [
      "Valid passport",
      "6 months of bank statements and income proof",
      "Employment / business documentation",
      "Accommodation and invitation details",
    ],
    process: [
      { step: "Document Assessment", description: "Ensure financial inflows and ties are clearly documented." },
      { step: "Online UKVI Form", description: "Complete application and book biometrics appointment." },
      { step: "Decision & Travel", description: "Receive vignette or eVisa approval and travel." },
    ],
    faqs: [
      { q: "How early can I apply for a UK visit visa?", a: "You can apply up to 3 months before your intended date of travel." },
    ],
  },
  {
    slug: "uae-visit-visa",
    title: "UAE Visit & Tourist Visa",
    category: "visit",
    countrySlug: "uae",
    summary:
      "Hassle-free 30-day and 60-day UAE tourist, family, and business visit visas for Dubai, Abu Dhabi, and all seven Emirates.",
    benefits: [
      "Fast e-visa processing in days",
      "Single and multiple-entry 30-day or 60-day options",
      "5-year multiple-entry tourist visa guidance for eligible travellers",
    ],
    eligibility: [
      "Passport valid for at least 6 months",
      "Confirmed return flight and accommodation details",
      "Sufficient travel funds",
    ],
    documents: [
      "Passport colour scan",
      "Recent passport-size photograph",
      "Flight itinerary and hotel/host details",
    ],
    process: [
      { step: "Select Duration", description: "Choose 30-day, 60-day, or multi-entry tourist option." },
      { step: "Submit Digital Docs", description: "Share passport scan and photograph for e-visa filing." },
      { step: "Receive e-Visa", description: "Download your approved UAE entry permit PDF." },
    ],
    faqs: [
      { q: "Is a UAE visit visa electronic?", a: "Yes, UAE tourist and visit visas are issued electronically as a PDF entry permit." },
    ],
  },
  {
    slug: "uae-business",
    title: "UAE Business Setup & Investor Visa",
    category: "business",
    countrySlug: "uae",
    summary:
      "Launch a Mainland or Free Zone company in the UAE with investor/partner residency visas and corporate banking guidance.",
    benefits: [
      "100% foreign ownership across most Free Zone and Mainland activities",
      "Zero personal income tax and streamlined licensing",
      "Sponsor yourself, employees, and family members",
    ],
    eligibility: [
      "Valid passport and clean background",
      "Defined business activity matching UAE licensing jurisdictions",
      "Initial capital or licence package readiness",
    ],
    documents: [
      "Passport copies of shareholders",
      "Preferred trade names and activity description",
      "Proof of address and entry stamp (if in UAE)",
    ],
    process: [
      { step: "Jurisdiction Selection", description: "Compare Mainland vs Free Zone costs and visa quotas." },
      { step: "Trade Licence Issuance", description: "Reserve trade name and obtain company licence." },
      { step: "Investor Visa & Emirates ID", description: "Complete medical, biometrics, and residency stamping." },
    ],
    faqs: [
      { q: "How long does UAE company setup take?", a: "Many Free Zone licences are issued within 5–10 working days once documents are approved." },
    ],
  },
  {
    slug: "schengen-visa",
    title: "Europe Schengen Visa",
    category: "visit",
    countrySlug: "europe",
    summary:
      "Travel seamlessly across 29 Schengen member nations on a single short-stay visa for tourism, family visits, or business trips up to 90 days.",
    benefits: [
      "Access 29 European Schengen countries on one visa",
      "Up to 90 days stay within any 180-day window",
      "Structured embassy file preparation to minimise refusal risk",
    ],
    eligibility: [
      "Clear primary destination and detailed itinerary",
      "Schengen-compliant travel medical insurance (€30,000+ cover)",
      "Proof of sufficient funds and strong home-country return ties",
    ],
    documents: [
      "Valid passport (issued within 10 years, 2 blank pages)",
      "Travel insurance policy (€30,000 minimum)",
      "Confirmed flight and hotel reservations",
      "3–6 months bank statements and employment/leave proof",
    ],
    process: [
      { step: "Determine Main Embassy", description: "Identify the consulate of your longest stay or first entry." },
      { step: "Compile Embassy File", description: "Prepare cover letter, itinerary, insurance, and financials." },
      { step: "VFS / BLS Biometrics", description: "Attend appointment for document submission and fingerprints." },
    ],
    faqs: [
      { q: "Which Schengen country should I apply to?", a: "Apply to the country where you will spend the most nights; if nights are equal, apply to your port of first entry." },
    ],
  },
  {
    slug: "work-in-europe",
    title: "Work in Europe Pathways",
    category: "work",
    countrySlug: "europe",
    summary:
      "Comprehensive guidance on European work permits, EU Blue Cards, and employer-sponsored relocation across Germany, Netherlands, Ireland, and Portugal.",
    benefits: [
      "High worker protections, generous annual leave, and healthcare",
      "EU Blue Card mobility across participating member states",
      "Family accompaniment and clear PR timelines",
    ],
    eligibility: [
      "Recognised degree or skilled trade experience",
      "Job offer from a licensed European employer (or job-seeker route where eligible)",
      "Language readiness suited to the role",
    ],
    documents: [
      "Apostilled degree & transcripts",
      "Signed European employment contract",
      "Europass / localized CV and passport",
      "Police clearance and health insurance",
    ],
    process: [
      { step: "Target Country Mapping", description: "Match your occupation and salary band to top EU labour markets." },
      { step: "Credential & CV Readiness", description: "Prepare EU-standard resumes and degree attestations." },
      { step: "Work Permit Filing", description: "Coordinate employer work authorisation and embassy D-visa." },
    ],
    faqs: [
      { q: "Which EU countries offer English-friendly tech jobs?", a: "Germany, the Netherlands, Ireland, and Sweden have large English-speaking tech and engineering ecosystems." },
    ],
  },
  {
    slug: "job-seeker-europe",
    title: "Europe Job Seeker Visas",
    category: "work",
    countrySlug: "europe",
    summary:
      "Compare and apply for European job-seeker permits — including Germany's Opportunity Card, Portugal's Job Seeker Visa, and Austria's Red-White-Red Job Seeker pathway.",
    benefits: [
      "Legal stay of 4–12 months in Europe to search for skilled work",
      "Direct in-person networking and employer interviews",
      "Convert to a full work & residence permit once hired",
    ],
    eligibility: [
      "Qualifying higher education or skilled vocational credentials",
      "Maintenance funds for the search period",
      "Clean criminal record and travel health insurance",
    ],
    documents: [
      "Valid passport",
      "Proof of accommodation and subsistence funds",
      "Educational certificates and work experience letters",
    ],
    process: [
      { step: "Country Comparison", description: "Compare Germany, Portugal, and Austria criteria for your profile." },
      { step: "Embassy Dossier", description: "Assemble attested credentials and financial guarantees." },
      { step: "Search & Convert", description: "Travel to Europe and transition to a work permit upon offer." },
    ],
    faqs: [
      { q: "Can I extend a European job seeker visa?", a: "Portugal allows a 60-day extension on its 120-day job seeker visa, while Germany's Opportunity Card is granted for up to 12 months." },
    ],
  },
  {
    slug: "portugal-d7",
    title: "Portugal D7 Passive Income & Digital Nomad Visas",
    category: "migrate",
    countrySlug: "europe",
    summary:
      "Relocate to Portugal under the D7 (passive income) or D8 (remote work) residence visa, with Schengen mobility and citizenship eligibility after 5 years of legal residency.",
    benefits: [
      "Live in one of Europe's safest, most affordable coastal nations",
      "Visa-free travel across the 29-country Schengen Area",
      "Pathway to Portuguese PR and citizenship after 5 years",
    ],
    eligibility: [
      "Consistent passive income (D7) or remote employment income (D8) above threshold",
      "Portuguese NIF tax number, bank account, and 12-month accommodation proof",
      "Clean criminal record and comprehensive health insurance",
    ],
    documents: [
      "Proof of regular income and Portuguese bank balance",
      "Portuguese NIF and long-term lease agreement",
      "Apostilled police clearance certificate",
      "Valid passport and health insurance",
    ],
    process: [
      { step: "NIF & Bank Setup", description: "Obtain a Portuguese tax number and open a local bank account." },
      { step: "Secure Accommodation", description: "Arrange qualifying 12-month residential lease or property." },
      { step: "Consulate & AIMA", description: "Apply for D7/D8 visa at consulate and complete AIMA residency biometrics." },
    ],
    faqs: [
      { q: "What is the difference between D7 and D8 in Portugal?", a: "D7 is designed for retirees and passive-income earners (pensions, dividends, rental income), while D8 is tailored for remote employees and freelancers." },
    ],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function getServicesByCategory(category: string): Service[] {
  return services.filter((s) => s.category === category);
}

export function getServicesByCountry(countrySlug: string): Service[] {
  return services.filter((s) => s.countrySlug === countrySlug);
}
