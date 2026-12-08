export interface HeroSlide {
  id: string;
  kicker: string;
  headline: string;
  subheadline: string;
  primaryCta: string;
  secondaryCta: string;
  targetCategory: VisaCategoryId;
  targetDestination: DestinationId;
  image: string;
  imageAlt: string;
  highlightNote: string;
}

export interface StatMetric {
  value: string;
  label: string;
  detail: string;
}

export type DestinationId =
  | 'canada'
  | 'australia'
  | 'usa'
  | 'uk'
  | 'new-zealand'
  | 'europe'
  | 'caribbean';

export interface DestinationItem {
  id: DestinationId;
  name: string;
  regionLabel: string;
  headlineProgram: string;
  programs: string[];
  processingNote: string;
  summary: string;
}

export type VisaCategoryId =
  | 'skilled-immigration'
  | 'business-investor'
  | 'study-abroad'
  | 'citizenship-investment'
  | 'work-family';

export interface VisaCategoryItem {
  id: VisaCategoryId;
  code: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  keyPathways: string[];
  idealFor: string;
  typicalTimeline: string;
  featuredDestination: DestinationId;
}

export interface LifecycleStep {
  number: string;
  title: string;
  summary: string;
  deliverables: string[];
  stageWindow: string;
}

export interface GroupPartner {
  id: string;
  name: string;
  acronym: string;
  sector: string;
  description: string;
  highlights: string[];
}

export interface MediaRelease {
  id: string;
  outlet: string;
  date: string;
  category: string;
  headline: string;
  excerpt: string;
  fullBody: string[];
  image?: string;
  imageAlt?: string;
}

export interface OfficeLocation {
  city: string;
  country: string;
  role: string;
  address: string;
  phone: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'skilled-immigration',
    kicker: 'Permanent Residency & Express Entry',
    headline: 'Global Skilled Immigration Backed by Three Decades of Legal Precision',
    subheadline:
      'Navigate Canada Express Entry, Provincial Nominee Programs, and Australia General Skilled Migration with licensed immigration counsel from assessment to post-landing settlement.',
    primaryCta: 'Start Free Assessment',
    secondaryCta: 'Explore Skilled Pathways',
    targetCategory: 'skilled-immigration',
    targetDestination: 'canada',
    image: '/src/assets/images/hero_skilled_immigration_1796641077166.jpg',
    imageAlt: 'Toronto skyline and waterfront at golden hour representing Canadian skilled immigration',
    highlightNote: 'IRCC Express Entry & Provincial Nominee Draws Active',
  },
  {
    id: 'study-abroad',
    kicker: 'International Education & Post-Study Work',
    headline: 'Admissions to Premier Global Universities with Clear Career Pathways',
    subheadline:
      'Structured university shortlisting, scholarship guidance, study permit filing, and post-graduation work transitions across Canada, the UK, Australia, USA, and Europe.',
    primaryCta: 'Evaluate Study Eligibility',
    secondaryCta: 'View Study Destinations',
    targetCategory: 'study-abroad',
    targetDestination: 'uk',
    image: '/src/assets/images/hero_study_abroad_1796641078183.jpg',
    imageAlt: 'International university students walking across a sunlit architectural campus courtyard',
    highlightNote: 'Fall & Winter Intakes Open Across 350+ Partner Institutions',
  },
  {
    id: 'business-investor',
    kicker: 'Residency & Citizenship by Investment',
    headline: 'Expand Your Enterprise Across Borders with Investor & Start-Up Programs',
    subheadline:
      'Dedicated advisory for Canada Start-Up Visa, USA EB-5 Investor Green Card, European Golden Visas, and second citizenship programs across the Caribbean.',
    primaryCta: 'Book Investor Assessment',
    secondaryCta: 'Compare Investor Programs',
    targetCategory: 'business-investor',
    targetDestination: 'usa',
    image: '/src/assets/images/hero_business_investor_1796641078587.jpg',
    imageAlt: 'Executive glass boardroom overlooking a financial skyline at twilight',
    highlightNote: 'Bespoke Legal Structuring via Global Law Offices',
  },
];

export const HERO_STATS: StatMetric[] = [
  { value: '30+ Years', label: 'Global Legacy', detail: 'Established in 1993' },
  { value: '150,000+', label: 'Families Settled', detail: 'Across 7 global regions' },
  { value: '15+', label: 'Global Offices', detail: 'India, Canada, UAE & Australia' },
  { value: '100%', label: 'Transparent Process', detail: 'Licensed legal representation' },
];

export const DESTINATIONS: DestinationItem[] = [
  {
    id: 'canada',
    name: 'Canada',
    regionLabel: 'North America',
    headlineProgram: 'Express Entry & PNP',
    programs: ['Federal Skilled Worker', 'Provincial Nominee (PNP)', 'Canada Start-Up Visa', 'Study Permits'],
    processingNote: '6–12 months typical PR stream',
    summary: 'Leading destination for skilled professionals, entrepreneurs, and international students seeking permanent residency.',
  },
  {
    id: 'australia',
    name: 'Australia',
    regionLabel: 'Oceania',
    headlineProgram: 'Subclass 189 / 190 / 491',
    programs: ['Skilled Independent 189', 'State Nominated 190', 'Employer Sponsored 482', 'Student Subclass 500'],
    processingNote: 'Points-tested & state nomination',
    summary: 'High-demand skilled occupation lists and world-class universities with direct regional settlement benefits.',
  },
  {
    id: 'usa',
    name: 'USA',
    regionLabel: 'North America',
    headlineProgram: 'EB-5 & L-1A Business',
    programs: ['EB-5 Immigrant Investor', 'L-1A Intra-Company Transfer', 'EB-1 / EB-2 NIW', 'F-1 Academic Study'],
    processingNote: 'Green Card & executive mobility',
    summary: 'Structured investor residency, executive corporate transfers, and Ivy League to STEM graduate admissions.',
  },
  {
    id: 'uk',
    name: 'UK',
    regionLabel: 'United Kingdom',
    headlineProgram: 'Skilled Worker & Innovator',
    programs: ['Skilled Worker Visa', 'Innovator Founder Visa', 'Global Talent Route', 'Student & Graduate Route'],
    processingNote: '5-year path to ILR settlement',
    summary: 'Direct employer-sponsored work visas, business founder endorsements, and top Russell Group universities.',
  },
  {
    id: 'new-zealand',
    name: 'New Zealand',
    regionLabel: 'Oceania',
    headlineProgram: 'Skilled Migrant & Green List',
    programs: ['Straight to Residence', 'Skilled Migrant Category', 'Accredited Employer Work', 'Active Investor Plus'],
    processingNote: 'Priority Green List occupations',
    summary: 'Transparent points-based residency for healthcare, engineering, ICT specialists, and global investors.',
  },
  {
    id: 'europe',
    name: 'Europe',
    regionLabel: 'European Union',
    headlineProgram: 'Golden Visas & EU Blue Card',
    programs: ['Portugal D7 & Residency', 'Greece Golden Visa', 'Germany Opportunity Card', 'Malta Permanent Residence'],
    processingNote: 'Schengen mobility & residency',
    summary: 'Access Schengen freedom of movement through work permits, job-seeker pathways, and real-estate or fund residency.',
  },
  {
    id: 'caribbean',
    name: 'Caribbean',
    regionLabel: 'Citizenship by Investment',
    headlineProgram: 'Second Passport Programs',
    programs: ['Dominica Citizenship', 'St. Kitts & Nevis CBI', 'Grenada E-2 Treaty Route', 'Antigua & Barbuda CBI'],
    processingNote: '4–8 months approval cycle',
    summary: 'Fast-track sovereign citizenship offering visa-free global travel to 140+ countries and family legacy planning.',
  },
];

export const VISA_CATEGORIES: VisaCategoryItem[] = [
  {
    id: 'skilled-immigration',
    code: '01',
    title: 'Skilled Immigration & PR',
    shortDesc:
      'Points-based permanent residency for qualified professionals through Canada Express Entry, PNPs, Australia GSM, and New Zealand Green List.',
    fullDesc:
      'Our flagship skilled migration practice evaluates your occupation code (NOC/ANZSCO), language proficiency, and credential equivalency to craft audit-ready permanent residency petitions with maximum points optimization.',
    keyPathways: [
      'Canada Express Entry (FSWP, CEC, FSTP)',
      'Provincial Nominee Programs (OINP, BCPNP, SINP, AAIP)',
      'Australia Skilled Subclass 189, 190 & 491',
      'New Zealand Skilled Migrant & Straight to Residence',
    ],
    idealFor: 'Experienced professionals in IT, Engineering, Healthcare, Finance, and Skilled Trades',
    typicalTimeline: '6 to 14 months depending on draw cutoffs and provincial streams',
    featuredDestination: 'canada',
  },
  {
    id: 'business-investor',
    code: '02',
    title: 'Business & Investor Visas',
    shortDesc:
      'Cross-border enterprise migration including Canada Start-Up Visa, USA EB-5 & L-1A, UK Innovator Founder, and European Golden Visas.',
    fullDesc:
      'Designed for founders, corporate executives, and high-net-worth families expanding operations internationally. Our corporate legal associates coordinate business plans, designated entity letters, and source-of-funds compliance.',
    keyPathways: [
      'Canada Start-Up Visa & Provincial Entrepreneur Streams',
      'USA EB-5 Regional Center & L-1A Executive Transfers',
      'UK Innovator Founder & Expansion Worker',
      'Portugal, Greece & Malta Residency by Investment',
    ],
    idealFor: 'Business owners, senior executives, tech founders, and private investors',
    typicalTimeline: '8 to 24 months with immediate work or residency milestones',
    featuredDestination: 'usa',
  },
  {
    id: 'study-abroad',
    code: '03',
    title: 'Study Abroad & Student Visas',
    shortDesc:
      'End-to-end university admission counseling, SOP mentoring, scholarship guidance, and compliant student visa filing across 7 regions.',
    fullDesc:
      'From career-aligned course selection to GIC/financial documentation and post-study work permit mapping, our education advisors guide students into globally accredited colleges and universities.',
    keyPathways: [
      'Canada Study Permits & PGWP-Eligible Institutions',
      'UK Russell Group & 2-Year Graduate Route',
      'Australia Subclass 500 & Regional Post-Study Work',
      'USA F-1 STEM OPT & Public European Universities',
    ],
    idealFor: 'High school graduates, undergraduate transfers, and postgraduate scholars',
    typicalTimeline: '2 to 5 months ahead of Fall, Winter, or Spring intakes',
    featuredDestination: 'uk',
  },
  {
    id: 'citizenship-investment',
    code: '04',
    title: 'Citizenship by Investment',
    shortDesc:
      'Sovereign second citizenship solutions in Dominica, St. Kitts & Nevis, Grenada, Antigua & Barbuda, and St. Lucia.',
    fullDesc:
      'Obtain direct citizenship for your entire family through government-approved economic contributions or luxury real estate investments, unlocking visa-free access across the UK, Schengen Area, and global hubs.',
    keyPathways: [
      'St. Kitts & Nevis Sustainable Island State Contribution',
      'Grenada Citizenship (Eligible for USA E-2 Treaty Visa)',
      'Dominica Economic Diversification Fund',
      'Antigua & Barbuda National Development Fund',
    ],
    idealFor: 'Global entrepreneurs and families seeking visa-free mobility and asset diversification',
    typicalTimeline: '4 to 8 months from due diligence to passport issuance',
    featuredDestination: 'caribbean',
  },
  {
    id: 'work-family',
    code: '05',
    title: 'Work Permits & Family Sponsorship',
    shortDesc:
      'Employer-driven work permits, LMIA/TSS guidance, spousal sponsorship, parent super visas, and dependent family reunification.',
    fullDesc:
      'Keep families united and careers advancing abroad with legally vetted work permit petitions, spousal open work permits, and parent or grandparent reunification applications.',
    keyPathways: [
      'Spousal & Dependent Child PR Sponsorship',
      'Canada LMIA Work Permits & Parent Super Visa',
      'UK Skilled Worker & Health and Care Worker Visa',
      'Australia Employer Sponsored Subclass 482 & Partner Visas',
    ],
    idealFor: 'Sponsored employees, married partners, and permanent residents sponsoring relatives',
    typicalTimeline: '3 to 12 months based on visa subclass and sponsorship queue',
    featuredDestination: 'canada',
  },
];

export const LIFECYCLE_STEPS: LifecycleStep[] = [
  {
    number: '01',
    title: 'Free Profile Evaluation & Pathway Mapping',
    summary:
      'Comprehensive points calculation across CRS, ANZSCO, and business thresholds to pinpoint your highest-probability immigration stream before any fee commitment.',
    deliverables: [
      'Personalized eligibility scorecard & points breakdown',
      'Occupation code (NOC / ANZSCO) verification',
      'Transparent cost, timeline, and risk roadmap',
    ],
    stageWindow: 'Week 1',
  },
  {
    number: '02',
    title: 'Documentation Audit & Credential Assessment',
    summary:
      'Structured checklist management for WES/IQAS Educational Credential Assessments, skills assessing bodies (ACS, EA, VETASSESS), and verified reference letters.',
    deliverables: [
      'Document verification & notarization checklist',
      'ECA & Skills Assessment filing coordination',
      'Language test (IELTS / CELPIP / PTE) target planning',
    ],
    stageWindow: 'Weeks 2–8',
  },
  {
    number: '03',
    title: 'Legal Representation & Visa Petition Filing',
    summary:
      'Preparation and submission of Expression of Interest (EOI), Express Entry profiles, provincial nominations, and full legal submission letters via licensed counsel.',
    deliverables: [
      'Statutory forms & legal representation brief',
      'EOI / Express Entry pool entry & continuous draw monitoring',
      'Compliance review against latest ministerial instructions',
    ],
    stageWindow: 'Months 2–4',
  },
  {
    number: '04',
    title: 'Interview Preparation & Embassy Liaison',
    summary:
      'Dedicated correspondence handling with immigration authorities, procedural fairness response drafting, biometrics scheduling, and mock visa interview coaching.',
    deliverables: [
      'Direct embassy & IRCC / DHA portal query management',
      'Medical examination & police clearance scheduling',
      'One-on-one consular interview preparation',
    ],
    stageWindow: 'Months 4–9',
  },
  {
    number: '05',
    title: 'Pre-Departure Orientation & Settlement Planning',
    summary:
      'Practical readiness briefings covering landing documentation, proof of funds banking, housing guidance, provincial health registration, and travel logistics.',
    deliverables: [
      'Port-of-Entry landing document binder',
      'International banking & foreign exchange briefing',
      'Destination city cost-of-living and school guide',
    ],
    stageWindow: 'Pre-Travel',
  },
  {
    number: '06',
    title: 'Post-Landing Resettlement & Placement Support',
    summary:
      'On-ground arrival support through our overseas resettlement network—helping families secure SIN/TFN registration, local networking, and career transition assistance.',
    deliverables: [
      'Airport reception & initial accommodation referrals',
      'Resume alignment to North American / Australian standards',
      'Ongoing PR renewal & citizenship milestone advisory',
    ],
    stageWindow: 'Post-Arrival',
  },
];

export const GROUP_PARTNERS: GroupPartner[] = [
  {
    id: 'global-law-offices',
    name: 'Global Law Offices',
    acronym: 'GLO',
    sector: 'International Immigration Law',
    description:
      'Specialized legal practice providing statutory representation, federal court advocacy, business immigration structuring, and compliance auditing for global clients.',
    highlights: ['Licensed Immigration Lawyers', 'Corporate & Investor Compliance', 'Complex Appeal Representation'],
  },
  {
    id: 'cchs',
    name: 'CCHS',
    acronym: 'CCHS',
    sector: 'Continental College of Higher Studies',
    description:
      'Higher education institution within the WWICS Group ecosystem advancing career-focused academic degrees, management studies, and international curriculum pathways.',
    highlights: ['Accredited Degree Programs', 'International Articulation Agreements', 'Career Readiness Focus'],
  },
  {
    id: 'ciet',
    name: 'CIET',
    acronym: 'CIET',
    sector: 'Continental Institute of Engineering & Technology',
    description:
      'Premier engineering and technology campus equipping graduates with globally benchmarked technical qualifications aligned with international STEM standards.',
    highlights: ['Engineering & Computer Science', 'Industry Applied Laboratories', 'Global Alumni Network'],
  },
  {
    id: 'pinnacle-info-edge',
    name: 'Pinnacle Info Edge',
    acronym: 'PIE',
    sector: 'Enterprise Technology & Case Systems',
    description:
      'Digital transformation and secure case-management division powering WWICS client portals, encrypted document workflows, and global branch connectivity.',
    highlights: ['Client Case Tracking Systems', 'Encrypted Document Vaults', 'Multi-Region Operations Tech'],
  },
];

export const MEDIA_RELEASES: MediaRelease[] = [
  {
    id: 'zee-news-express-entry',
    outlet: 'Zee News',
    date: 'October 2026',
    category: 'Skilled Migration',
    headline: 'Canada Express Entry Category-Based Draws Create Strong Openings for Healthcare and STEM Talent',
    excerpt:
      'WWICS immigration analysts break down how targeted category draws and provincial nominations continue to offer competitive PR pathways for qualified Indian and global professionals.',
    fullBody: [
      'With Canada maintaining ambitious multi-year permanent residency targets, targeted Express Entry draws focused on STEM, healthcare, skilled trades, and French-language proficiency have reshaped how applicants qualify.',
      'Speaking with Zee News, senior immigration advisors at WWICS Group emphasized that early credential evaluation (ECA) and strategic provincial nomination alignment remain the fastest levers to boost Comprehensive Ranking System (CRS) competitiveness.',
      'WWICS continues to host regional eligibility clinics across Chandigarh, New Delhi, Mumbai, Dubai, and Toronto to help skilled families assess both federal and provincial streams transparently.',
    ],
    image: '/src/assets/images/media_global_summit_1796641079789.jpg',
    imageAlt: 'Global immigration policy forum covered by Zee News',
  },
  {
    id: 'deccan-herald-investor',
    outlet: 'Deccan Herald',
    date: 'September 2026',
    category: 'Business & Investment',
    headline: 'Rising Demand for Cross-Border Business Residency Among Indian Entrepreneurs and Family Offices',
    excerpt:
      'From the Canada Start-Up Visa and US EB-5 program to European residency and Caribbean second citizenship, WWICS reports sustained growth in corporate mobility advisory.',
    fullBody: [
      'Indian founders and mid-market enterprise owners are increasingly structuring international expansion alongside family residency and global education access.',
      'As reported in Deccan Herald, WWICS Group and Global Law Offices have observed a notable shift toward compliant, business-backed immigration programs including the Canada Start-Up Visa, USA L-1A and EB-5 streams, and European Golden Visas.',
      'Legal due diligence, verified source-of-funds audits, and viable commercial business plans are now central to successful investor petitions—areas where multi-decade institutional experience protects families from costly delays.',
    ],
  },
  {
    id: 'tribune-india-resettlement',
    outlet: 'Tribune India',
    date: 'August 2026',
    category: 'Resettlement & Education',
    headline: 'WWICS Marks Over Three Decades of Global Resettlement and Ethical Overseas Education Guidance',
    excerpt:
      'Founded in 1993 in Chandigarh, WWICS Group reflects on settling more than 150,000 families worldwide while expanding transparent student counseling for Fall and Winter intakes.',
    fullBody: [
      'What began in 1993 as a pioneering immigration consultancy in North India has grown into one of the world’s largest integrated immigration and resettlement groups, spanning over 15 global offices.',
      'In a feature published by Tribune India, WWICS leadership highlighted the group’s commitment to ethical counseling, licensed legal oversight, and comprehensive post-landing resettlement services that support newcomers well after their visa stamp is issued.',
      'Through partnerships with over 350 international colleges and universities, WWICS also provides structured study-abroad mentoring focused on accredited institutions and long-term employability.',
    ],
  },
];

export const GLOBAL_OFFICES: OfficeLocation[] = [
  {
    city: 'Mohali / Chandigarh (HQ)',
    country: 'India',
    role: 'Global Corporate Headquarters',
    address: 'A-12, Industrial Area, Phase VI, Mohali, Punjab 160055',
    phone: '+91-172-502-6000',
  },
  {
    city: 'Toronto / Mississauga',
    country: 'Canada',
    role: 'North America Resettlement Hub',
    address: '201 City Centre Dr, Suite 402, Mississauga, ON L5B 2T4',
    phone: '+1-905-272-8800',
  },
  {
    city: 'Dubai',
    country: 'United Arab Emirates',
    role: 'Middle East Regional Office',
    address: 'Al Makhawi Building, Oud Metha Road, Dubai, UAE',
    phone: '+971-4-336-6220',
  },
  {
    city: 'Sydney',
    country: 'Australia',
    role: 'Oceania Migration Desk',
    address: 'Level 14, 275 Alfred Street, North Sydney NSW 2060',
    phone: '+61-2-9000-4120',
  },
];

export const LEGAL_DOCUMENTS: Record<
  'privacy' | 'disclaimer' | 'terms',
  { title: string; updated: string; paragraphs: string[] }
> = {
  privacy: {
    title: 'Privacy & Data Protection Policy',
    updated: 'Effective January 2026',
    paragraphs: [
      'Worldwide Immigration Consultancy Services (WWICS) respects the confidentiality of every prospective client. Personal details submitted through our Free Assessment form—such as your name, contact information, academic background, and work history—are used strictly to evaluate your immigration or study eligibility.',
      'Client records are handled under encrypted case-management protocols supported by Pinnacle Info Edge and are never sold or leased to third-party marketing brokers.',
      'You may request access to, correction of, or removal of your assessment record at any time by writing to info@wwicsgroup.com.',
    ],
  },
  disclaimer: {
    title: 'Regulatory & Advisory Disclaimer',
    updated: 'Effective January 2026',
    paragraphs: [
      'Information published on this website—including program summaries, estimated timelines, and preliminary eligibility previews—is provided for general informational guidance and does not constitute formal legal advice until a signed retainer agreement is executed.',
      'Final visa issuance, permanent residency invitations, and processing times are determined solely by the respective government immigration authorities (such as IRCC, DHA, USCIS, UKVI, and INZ).',
      'WWICS Group operates exclusively through authorized corporate branches and licensed legal associates.',
    ],
  },
  terms: {
    title: 'Terms of Engagement & Transparency Charter',
    updated: 'Effective January 2026',
    paragraphs: [
      'All formal immigration, study abroad, and investor advisory engagements with WWICS Group are governed by a written Retainer Agreement specifying scope of services, statutory government fees, milestone deliverables, and refund provisions.',
      'Clients are encouraged to verify official receipts for all payments and confirm official WWICS branch addresses prior to submitting original documents.',
    ],
  },
};
