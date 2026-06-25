export const schemes = [
  {
    id: "pm-kisan",
    name: "PM Kisan Samman Nidhi",
    type: "Central",
    state: "All",
    category: "Agriculture",
    description: "An initiative by the Government of India that provides up to ₹6,000 per year in three equal installments to all small and marginal landholding farmer families.",
    benefitsText: "₹6,000 per year, paid in 3 equal installments of ₹2,000 directly into the bank accounts of farmers.",
    financialValue: 6000,
    eligibilityRules: {
      farmer: true,
      incomeLimit: null,
      ageMin: 18,
      ageMax: 120,
      student: false
    },
    eligibilityText: "All small and marginal landholding farmer families who own cultivable land in their names. Excludes institutional landholders and high-income taxpayers.",
    requiredDocuments: [
      "Aadhaar Card",
      "Landholding Documents (Khatauni/Patta)",
      "Bank Passbook",
      "Mobile Number linked with Aadhaar"
    ],
    applicationProcess: [
      "Go to the official PM Kisan Portal (pmkisan.gov.in).",
      "Click on 'New Farmer Registration' on the homepage.",
      "Enter your Aadhaar Number and select your State.",
      "Fill in your personal details, land details (Survey Number, Khasra Number), and upload land documents.",
      "Submit the application and complete e-KYC using Aadhaar OTP."
    ],
    officialSource: "https://pmkisan.gov.in",
    lastUpdated: "2026-04-12"
  },
  {
    id: "pm-scholarship",
    name: "Prime Minister's Scholarship Scheme (PMSS)",
    type: "Central",
    state: "All",
    category: "Education",
    description: "Supports higher professional and technical education for the dependent wards and widows of deceased/ex-servicemen of Armed Forces, Paramilitary, and Police Forces.",
    benefitsText: "₹30,000 per year for boys and ₹36,000 per year for girls.",
    financialValue: 36000,
    eligibilityRules: {
      student: true,
      min12thMarks: 60,
      parentExServiceman: true,
      ageMin: 17,
      ageMax: 30
    },
    eligibilityText: "Dependent wards and widows of Ex-Servicemen. Students must have scored 60% or above in 10+2/Diploma/Graduation and be pursuing professional degree courses.",
    requiredDocuments: [
      "Aadhaar Card",
      "Ex-Servicemen Certificate (Discharge Book)",
      "Bonafide Student Certificate from College",
      "10+2 / Diploma / Graduation Marksheets",
      "Bank Passbook (Linked to Aadhaar)"
    ],
    applicationProcess: [
      "Register on the Kendriya Sainik Board (KSB) portal (ksb.gov.in).",
      "Fill out the PMSS Application Form online.",
      "Upload scanned copies of required documents including Discharge Book and college Bonafide Certificate.",
      "Verify the application details and submit online.",
      "Application is forwarded to Rajya Sainik Board for verification and approval."
    ],
    officialSource: "https://ksb.gov.in",
    lastUpdated: "2026-05-18"
  },
  {
    id: "kar-ssp",
    name: "Karnataka State Post-Metric Scholarship (SSP)",
    type: "State",
    state: "Karnataka",
    category: "Education",
    description: "Financial assistance provided by the Government of Karnataka to students belonging to SC, ST, OBC, and Minority communities to pursue post-matriculation courses.",
    benefitsText: "Up to ₹25,000 per year depending on course, tuition fee reimbursement, and maintenance allowance.",
    financialValue: 25000,
    eligibilityRules: {
      student: true,
      state: "Karnataka",
      incomeLimit: 250000,
      casteCategories: ["SC", "ST", "OBC", "Minority"]
    },
    eligibilityText: "Resident of Karnataka, pursuing post-matric courses (PUC, Diploma, Graduation, Post-Graduation). Family income must be under ₹2,50,000 per annum (varies by category).",
    requiredDocuments: [
      "Aadhaar Card of Student & Parent",
      "Caste and Income Certificate (issued by Karnataka revenue dept with RD number)",
      "College Bonafide / Fee Receipt",
      "SSLC (Class 10) Marks Card",
      "Hostel Stay Certificate (if staying in college hostel)"
    ],
    applicationProcess: [
      "Visit SSP Karnataka Portal (ssp.postmatric.karnataka.gov.in).",
      "Create a student account using Aadhaar and SSLC registration details.",
      "Link State e-Attestation Portal to verify academic marks sheets.",
      "Enter Income and Caste Certificate RD numbers for automatic API verification.",
      "Submit the application online and submit a hard copy to the college office."
    ],
    officialSource: "https://ssp.postmatric.karnataka.gov.in",
    lastUpdated: "2026-03-01"
  },
  {
    id: "tel-rythu-bandhu",
    name: "Rythu Bandhu Scheme",
    type: "State",
    state: "Telangana",
    category: "Agriculture",
    description: "An investment support scheme by the Telangana Government that offers financial support to farmers at the start of both Rabi and Kharif cropping seasons.",
    benefitsText: "₹10,000 per acre per year (₹5,000 per acre per season) for agricultural investments like seeds and fertilizers.",
    financialValue: 10000,
    eligibilityRules: {
      farmer: true,
      state: "Telangana"
    },
    eligibilityText: "Farmers residing in Telangana who own cultivable land. There is no landholding size cap, but land must be registered under Pattadar Passbook.",
    requiredDocuments: [
      "Pattadar Dharani Passbook (Land Ownership document)",
      "Aadhaar Card",
      "Telangana Resident Certificate",
      "Bank Account details"
    ],
    applicationProcess: [
      "Ensure land details are updated in the Telangana Dharani Portal.",
      "Submit Rythu Bandhu application form to the local Agriculture Extension Officer (AEO).",
      "Provide Bank Account details and Pattadar Passbook copy.",
      "Verification is conducted by revenue and agriculture officials.",
      "Funds are disbursed via Direct Benefit Transfer (DBT)."
    ],
    officialSource: "https://rythubandhu.telangana.gov.in",
    lastUpdated: "2026-05-22"
  },
  {
    id: "mp-ladli-behna",
    name: "Ladli Behna Yojana",
    type: "State",
    state: "Madhya Pradesh",
    category: "Social Welfare",
    description: "A welfare scheme in Madhya Pradesh aiming to empower women economically, improve their health and nutrition levels, and strengthen their role in the family.",
    benefitsText: "₹1,250 per month (₹15,000 per year) directly credited into the active DBT bank accounts of registered women.",
    financialValue: 15000,
    eligibilityRules: {
      gender: "Female",
      state: "Madhya Pradesh",
      ageMin: 21,
      ageMax: 60,
      incomeLimit: 250000
    },
    eligibilityText: "Married women (including widows, divorced, and abandoned) aged 21 to 60 years who are residents of Madhya Pradesh. Family income must be less than ₹2.5 Lakh per year.",
    requiredDocuments: [
      "Samagra Family ID / Member ID",
      "Aadhaar Card",
      "Mobile Number linked to Samagra & Aadhaar",
      "Bank Account with active DBT and Aadhaar Link"
    ],
    applicationProcess: [
      "Application forms are filled out at local Gram Panchayat offices, Ward offices, or special camps.",
      "The camp officer enters the woman's Samagra ID and uploads her photo live.",
      "Biometric or OTP-based verification is completed.",
      "The system verifies the bank account link to Aadhaar and DBT automatically.",
      "Approved applicants receive SMS confirmations and monthly transfers."
    ],
    officialSource: "https://cmladlibahna.mp.gov.in",
    lastUpdated: "2026-06-10"
  },
  {
    id: "pm-internship",
    name: "PM Internship Scheme",
    type: "Central",
    state: "All",
    category: "Business",
    description: "A pilot scheme targeting youth employment, offering internship opportunities in top 500 partner companies across India to gain real-world business experience.",
    benefitsText: "Monthly stipend of ₹5,000 (total ₹60,000 for 12 months) plus a one-time assistance of ₹6,000 for travel and incidentals.",
    financialValue: 66000,
    eligibilityRules: {
      ageMin: 21,
      ageMax: 24,
      student: false,
      employmentStatus: "Unemployed",
      incomeLimit: 800000
    },
    eligibilityText: "Youth aged 21-24 years who are not in full-time employment or full-time education. Qualification: High school, ITI, Diploma, or Graduate degree. Annual family income must not exceed ₹8 Lakhs.",
    requiredDocuments: [
      "Aadhaar Card",
      "Educational Marksheets (10th/12th/Diploma/Degree)",
      "Self-Declaration of Unemployment",
      "Income Certificate",
      "Bank Account details"
    ],
    applicationProcess: [
      "Register on the PM Internship Portal (pminternship.mca.gov.in).",
      "Complete your profile by entering education, skills, and personal information.",
      "The portal automatically generates a standard CV.",
      "Browse and apply for up to 5 internship listings in your preferred locations/sectors.",
      "Partner companies select candidates and roll out offers."
    ],
    officialSource: "https://pminternship.mca.gov.in",
    lastUpdated: "2026-06-15"
  },
  {
    id: "startup-india-seed",
    name: "Startup India Seed Fund Scheme (SISFS)",
    type: "Central",
    state: "All",
    category: "Business",
    description: "Provides financial assistance to early-stage startups for proof of concept, prototype development, product trials, market entry, and commercialization.",
    benefitsText: "Grants up to ₹20 Lakhs for validation/prototype development and up to ₹50 Lakhs investment through debt or convertible debentures.",
    financialValue: 2000000,
    eligibilityRules: {
      businessOwner: true,
      ageMin: 18,
      ageMax: 120
    },
    eligibilityText: "Startups recognized by DPIIT, incorporated not more than 2 years ago. Must have a business idea with a fit for commercialization, and not received more than ₹10 Lakhs of monetary support.",
    requiredDocuments: [
      "DPIIT Recognition Certificate",
      "Business Pitch Deck & Prototype details",
      "Certificate of Incorporation",
      "Co-founders' Aadhaar and PAN",
      "Bank Account Statements"
    ],
    applicationProcess: [
      "Go to the Startup India Seed Fund Portal.",
      "Log in with your DPIIT credentials.",
      "Fill out the application describing your startup, team, innovation, and funding requirements.",
      "Select incubator centers of your choice to review your application.",
      "Selected startups present to the Incubator Seed Feedback Committee (ISFC) for final grant selection."
    ],
    officialSource: "https://seedfund.startupindia.gov.in",
    lastUpdated: "2026-02-28"
  },
  {
    id: "women-ent-platform",
    name: "Women Entrepreneurship Platform (WEP) Support",
    type: "Central",
    state: "All",
    category: "Business",
    description: "An initiative by NITI Aayog that helps women entrepreneurs access financial aids, mentoring, corporate partnerships, and capacity-building training programs.",
    benefitsText: "Direct networking with funding banks, up to ₹1,00,000 incubation grants, and free business tools & digital mentorship programs.",
    financialValue: 100000,
    eligibilityRules: {
      gender: "Female",
      businessOwner: true
    },
    eligibilityText: "Women entrepreneurs of Indian origin who are either planning to start a venture or are running an existing business (sole proprietorship, partnership, or private limited).",
    requiredDocuments: [
      "Aadhaar Card",
      "Business registration copy (if applicable) or Idea brief",
      "PAN Card",
      "Passport size photo"
    ],
    applicationProcess: [
      "Sign up on the WEP Portal (wep.gov.in) using your mobile number and email.",
      "Complete the Entrepreneur Profile indicating your venture stage (Ideation, Startup, Scale-up).",
      "Access resources and select the 'Funding & Grants' tab.",
      "Apply to partner micro-grant and mentoring programs aligned with NITI Aayog partners."
    ],
    officialSource: "https://wep.gov.in",
    lastUpdated: "2026-05-10"
  },
  {
    id: "pm-awas-urban",
    name: "PM Awas Yojana - Urban (PMAY-U)",
    type: "Central",
    state: "All",
    category: "Housing",
    description: "A flagship mission of the Government of India implemented by the Ministry of Housing and Urban Affairs (MoHUA) aiming to provide all-weather pucca houses to eligible urban households.",
    benefitsText: "Interest subsidy of up to 6.5% on home loans (benefit up to ₹2.67 Lakhs) or direct financial grant of ₹1.5 Lakhs for home construction.",
    financialValue: 267000,
    eligibilityRules: {
      incomeLimit: 1800000,
      ownsPuccaHouse: false
    },
    eligibilityText: "Urban families belonging to Economically Weaker Section (EWS, income < 3L), Low Income Group (LIG, income < 6L), or Middle Income Group (MIG, income < 18L). The beneficiary family must not own a pucca house anywhere in India.",
    requiredDocuments: [
      "Aadhaar Cards of all family members",
      "Income Certificate / Salary Slip / ITR",
      "Affidavit stating the family does not own a pucca house in India",
      "Land Ownership papers (if applying for construction)",
      "Bank Account details"
    ],
    applicationProcess: [
      "Register on the PMAY-U online portal (pmaymis.gov.in).",
      "Choose 'Citizen Assessment' and select your appropriate category (e.g., Credit Linked Subsidy or Beneficiary Led Construction).",
      "Enter Aadhaar and fill out details of income, family members, and current dwelling.",
      "Submit application and save the unique Assessment ID.",
      "Physical verification of the site is conducted by municipality officials before funds are released in phases."
    ],
    officialSource: "https://pmaymis.gov.in",
    lastUpdated: "2026-04-05"
  },
  {
    id: "pm-awas-gramin",
    name: "PM Awas Yojana - Gramin (PMAY-G)",
    type: "Central",
    state: "All",
    category: "Housing",
    description: "A social welfare program by the Government of India designed to provide housing for the rural poor in India, targeting homeless or those living in kutcha/dilapidated houses.",
    benefitsText: "Financial assistance of ₹1.2 Lakhs in plains and ₹1.3 Lakhs in hilly/difficult areas for house construction, plus ₹12,000 for toilet construction.",
    financialValue: 132000,
    eligibilityRules: {
      incomeLimit: 150000,
      ownsPuccaHouse: false
    },
    eligibilityText: "Rural households living in kutcha houses (mud/thatch walls). Priority is based on socio-economic deprivation parameters in the SECC-2011 data.",
    requiredDocuments: [
      "Aadhaar Card",
      "Job Card number (MGNREGA)",
      "Bank Account details linked with Aadhaar",
      "Swachh Bharat Mission (SBM) registration number",
      "Consent form for using Aadhaar"
    ],
    applicationProcess: [
      "Beneficiaries are identified and ranked by Gram Sabhas using SECC-2011 lists.",
      "The local Gram Panchayat inputs the selected candidate details on the AwaasSoft portal.",
      "Details are validated, and a geotagged photo of the old kutcha house is uploaded.",
      "Sanction order is issued, and money is released directly to the bank account in 3 installments based on progress photos."
    ],
    officialSource: "https://pmayg.nic.in",
    lastUpdated: "2026-04-20"
  },
  {
    id: "up-scholarship",
    name: "Uttar Pradesh Post-Matric Scholarship",
    type: "State",
    state: "Uttar Pradesh",
    category: "Education",
    description: "Scholarship scheme offered by the Social Welfare Department of Uttar Pradesh for students pursuing higher education inside or outside the state.",
    benefitsText: "100% tuition fee reimbursement and monthly maintenance allowances up to ₹50,000 per year depending on the course.",
    financialValue: 50000,
    eligibilityRules: {
      student: true,
      state: "Uttar Pradesh",
      incomeLimit: 200000,
      casteCategories: ["SC", "ST", "OBC", "General", "Minority"]
    },
    eligibilityText: "Domicile of Uttar Pradesh, studying in class 11, 12, or higher graduation/diploma courses. Family annual income limit: SC/ST is ₹2.5 Lakh, General/OBC/Minority is ₹2 Lakh.",
    requiredDocuments: [
      "Aadhaar Card of student",
      "UP Domicile Certificate",
      "Caste and Income Certificate (verified online via UP e-district)",
      "High School (Class 10) Certificate & Marksheet",
      "Current Year Fee Receipt & Admission Letter"
    ],
    applicationProcess: [
      "Register on the UP Scholarship portal (scholarship.up.gov.in).",
      "Fill the login profile, choose Post-Matric Intermediate or Post-Matric other than Intermediate.",
      "Fill educational, bank, and fee details.",
      "Perform online authentication of Aadhaar and demographic details.",
      "Lock the application, print out the hard copy, and submit it to the institution with attachments."
    ],
    officialSource: "https://scholarship.up.gov.in",
    lastUpdated: "2026-05-02"
  },
  {
    id: "mahah-scholarship",
    name: "MahaDBT Post-Matric Scholarship",
    type: "State",
    state: "Maharashtra",
    category: "Education",
    description: "A centralized platform of the Government of Maharashtra for providing various scholarships to post-matric students of reserved and minority classes.",
    benefitsText: "Tuition and exam fee concessions, along with a monthly hostel and maintenance allowance of up to ₹20,000 per year.",
    financialValue: 20000,
    eligibilityRules: {
      student: true,
      state: "Maharashtra",
      incomeLimit: 800000,
      casteCategories: ["SC", "ST", "OBC", "SBC", "VJNT", "EBC"]
    },
    eligibilityText: "Resident of Maharashtra. Pursuing professional or non-professional higher courses in Maharashtra. Annual family income must be under ₹8,00,000 for EBC/OBC, and no income limit for SC/ST.",
    requiredDocuments: [
      "Aadhaar Card",
      "Maharashtra Domicile Certificate",
      "Caste Certificate & Income Certificate (Barcoded from Tehsildar)",
      "Previous Class Marksheet",
      "CAP round allotment letter (for professional courses)"
    ],
    applicationProcess: [
      "Visit MahaDBT portal (mahadbt.maharashtra.gov.in).",
      "Create a profile using UID (Aadhaar) authentication.",
      "Add applicant details: address, caste, income, and current course.",
      "Browse eligible schemes and apply to the specific department (e.g. Social Justice/Directorate of Higher Education).",
      "Submit application and follow up with the college clerk for approval."
    ],
    officialSource: "https://mahadbt.maharashtra.gov.in",
    lastUpdated: "2026-04-10"
  },
  {
    id: "mahah-sanjay-gandhi",
    name: "Sanjay Gandhi Niradhar Pension Yojana",
    type: "State",
    state: "Maharashtra",
    category: "Social Welfare",
    description: "Financial assistance scheme in Maharashtra for destitute persons, disabled individuals, widows, and persons suffering from major critical illnesses.",
    benefitsText: "₹1,500 per month (₹18,000 per year) directly credited into the bank accounts of the beneficiaries.",
    financialValue: 18000,
    eligibilityRules: {
      state: "Maharashtra",
      incomeLimit: 21000,
      disabilityOrDestitute: true,
      ageMin: 18,
      ageMax: 65
    },
    eligibilityText: "Resident of Maharashtra under 65 years. Destitute, disabled (40% or more), or suffering from critical illness. Annual family income must not exceed ₹21,000.",
    requiredDocuments: [
      "Aadhaar Card",
      "Age Proof (TC / Birth Certificate)",
      "Income Certificate showing income under ₹21,000 (from Tehsildar)",
      "Disability Certificate (minimum 40% issued by Civil Surgeon / SADAREM)",
      "Maharashtra Residence Proof (Domicile/Ration card)"
    ],
    applicationProcess: [
      "Obtain application form from the Tahsildar Office / Collector Office / Setu Center.",
      "Fill out details and attach verified copies of income and medical certificates.",
      "Submit the application to the Tahsildar or Sanjay Gandhi Committee representative.",
      "The committee holds monthly meetings to review and approve beneficiary cases.",
      "Disbursement is made directly to bank accounts after approval."
    ],
    officialSource: "https://mahasarkar.co.in",
    lastUpdated: "2026-03-20"
  },
  {
    id: "kar-gruha-lakshmi",
    name: "Gruha Lakshmi Scheme",
    type: "State",
    state: "Karnataka",
    category: "Social Welfare",
    description: "Welfare scheme under the Government of Karnataka offering financial aid to the woman head of a household in the state.",
    benefitsText: "₹2,000 per month (₹24,000 per year) transferred to the Aadhaar-seeded bank account of the woman head.",
    financialValue: 24000,
    eligibilityRules: {
      gender: "Female",
      state: "Karnataka",
      isHouseholdHead: true,
      incomeLimit: 400000
    },
    eligibilityText: "Resident of Karnataka, must be designated as the woman head of the family in APL/BPL/Antyodaya Ration Cards. The woman or her husband must not be GST registered or income tax payers.",
    requiredDocuments: [
      "Aadhaar Card of the woman head",
      "Aadhaar Card of the husband",
      "APL / BPL / Antyodaya Ration Card",
      "Mobile number linked to Aadhaar",
      "Bank Account details (Aadhaar linked)"
    ],
    applicationProcess: [
      "Citizens can register at Karnataka One, Bangalore One, Grama One centers, or Bapuji Seva Kendras.",
      "Alternatively, register online on the Seva Sindhu / Guarantee scheme portal.",
      "Provide Ration Card number and Aadhaar details. Biometrics are captured for verification.",
      "The system confirms active DBT status on bank account.",
      "Receipt is generated, and transfers commence on approval."
    ],
    officialSource: "https://sevasindhugs.karnataka.gov.in",
    lastUpdated: "2026-06-01"
  },
  {
    id: "pm-vishwakarma",
    name: "PM Vishwakarma Scheme",
    type: "Central",
    state: "All",
    category: "Business",
    description: "Supports traditional artisans and craftspeople in scaling their trade through training, toolkit incentives, digital transactions, and collateral-free loan opportunities.",
    benefitsText: "Skill training stipend of ₹500/day, a toolkit incentive of ₹15,000, and up to ₹3,00,000 collateral-free credit support at concessional interest.",
    financialValue: 15000,
    eligibilityRules: {
      artisan: true,
      ageMin: 18,
      ageMax: 120
    },
    eligibilityText: "An artisan or craftsperson working in one of the 18 traditional trades (e.g., carpenter, blacksmith, potter, tailor, cobbler). Only one member of a family can register, and govt employees are excluded.",
    requiredDocuments: [
      "Aadhaar Card",
      "Mobile Number (linked to Aadhaar)",
      "Bank Account details",
      "Ration Card (for family mapping)",
      "Trade/Artisan ID (self-declaration validated locally)"
    ],
    applicationProcess: [
      "Visit the PM Vishwakarma Portal (pmvishwakarma.gov.in) and click 'Register'.",
      "Complete mobile and Aadhaar verification.",
      "Fill out the registration form, mapping your trade and upload the required bank details.",
      "Gram Panchayat or Urban Local Body (ULB) reviews and verifies your artisan status.",
      "Once approved, you receive a PM Vishwakarma Digital Certificate and ID card to access stipends and loans."
    ],
    officialSource: "https://pmvishwakarma.gov.in",
    lastUpdated: "2026-05-30"
  },
  {
    id: "national-merit-scholarship",
    name: "National Means-cum-Merit Scholarship (NMMSS)",
    type: "Central",
    state: "All",
    category: "Education",
    description: "Awards scholarships to meritorious students of economically weaker sections to arrest their drop-out rate at class VIII and encourage them to continue studies at secondary stage.",
    benefitsText: "₹12,000 per annum (₹1,000 per month) from Class 9 to Class 12.",
    financialValue: 12000,
    eligibilityRules: {
      student: true,
      classMin: 9,
      classMax: 12,
      min8thMarks: 55,
      incomeLimit: 350000
    },
    eligibilityText: "Students studying in government, government-aided, or local body schools in Class 9, who scored at least 55% in Class 8. Family annual income must not exceed ₹3.5 Lakh.",
    requiredDocuments: [
      "Aadhaar Card of the student",
      "Class 8 Marks Sheet showing 55% or above",
      "Income Certificate (under ₹3.5 Lakh)",
      "Caste Certificate (if applicable)",
      "Disability Certificate (if applicable)"
    ],
    applicationProcess: [
      "Eligible students take the state-level selection examination in Class 8.",
      "Selected students register on the National Scholarship Portal (NSP) (scholarships.gov.in) in Class 9.",
      "Submit registration under Ministry of Education -> National Means-cum-Merit Scholarship.",
      "Schools verify the student records, followed by district and state level validations.",
      "Scholarships are disbursed monthly through DBT into active SBI or nationalized bank accounts."
    ],
    officialSource: "https://scholarships.gov.in",
    lastUpdated: "2026-04-18"
  }
];
