export const SITE = {
  name: "Atlanza Research & Analytics",
  shortName: "Atlanza",
  domain: "atlanzaresearch.com",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://atlanzaresearch.com",
  email: "info@atlanzaresearch.com",
  tagline: "Precision Global B2B & Consumer Survey Sample",
  positioning:
    "Independent market research sample partner connecting research agencies and insights teams with verified B2B decision-makers and consumer respondents across 50+ global markets, with honest feasibility (< 45 min SLA), transparent project-level CPI, pilot waves welcomed, and zero minimum spend.",
  slaLabel: "< 45 min",
  slaDescription: "Honest feasibility & CPI response SLA",
  metrics: [
    { value: "1,000", prefix: "Up to ", label: "completes / project", mono: "CAP-1K" },
    { value: "50+", prefix: "", label: "global markets", mono: "GLB-50" },
    { value: "B2B & B2C", prefix: "", label: "dual-track panels", mono: "AUD-2X" },
    { value: "< 45m", prefix: "", label: "feasibility SLA", mono: "SLA-45" },
  ],
  heroPillars: [
    "Honest feasibility — no inflated counts",
    "Transparent project-level CPI",
    "Pilot waves welcomed",
    "Zero minimum spend",
  ],
  social: {
    linkedin: "https://www.linkedin.com",
  },
} as const;

export const NAV_SOLUTIONS = [
  {
    title: "B2B Sample",
    href: "/b2b",
    description: "C-suite, ITDMs, finance, healthcare, procurement, and verified SMB decision-makers.",
    badge: "B2B",
    stats: "Firmographic + role verified",
  },
  {
    title: "Consumer Sample",
    href: "/consumer",
    description: "Nationally representative Gen-Pop, parents, shoppers, tech adopters, and niche cohorts.",
    badge: "B2C",
    stats: "Mobile-first global panels",
  },
  {
    title: "Global / Multi-country",
    href: "/global-reach",
    description: "Coordinated fieldwork across 50+ markets spanning Americas, Europe, APAC, and MEA.",
    badge: "50+ MKTS",
    stats: "Unified PM & quota control",
  },
] as const;

export const NAV_LINKS = [
  { label: "Capabilities", href: "/capabilities" },
  { label: "Quality", href: "/quality" },
  { label: "Resources", href: "/resources" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const FOOTER_COLUMNS = {
  solutions: [
    { label: "B2B Sample", href: "/b2b" },
    { label: "Consumer Sample", href: "/consumer" },
    { label: "Global Reach (50+ Markets)", href: "/global-reach" },
    { label: "Capabilities & Methods", href: "/capabilities" },
    { label: "Quality & Anti-Fraud", href: "/quality" },
  ],
  company: [
    { label: "About Atlanza", href: "/about" },
    { label: "Resources & FAQs", href: "/resources" },
    { label: "Contact Desk", href: "/contact" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
  ],
  workWithUs: [
    { label: "Request Feasibility", href: "/feasibility" },
    { label: "Start a Pilot Wave", href: "/feasibility?type=Pilot+Wave" },
    { label: "For Sample Vendors", href: "/vendors" },
    { label: "Join Our Panel", href: "/join-panel" },
  ],
} as const;

export interface MarketItem {
  code: string;
  name: string;
  region: RegionKey;
  turnaround: string;
  b2bTier: "Core" | "High" | "Targeted";
  consumerTier: "Core" | "High" | "Targeted";
  languages: string;
  flagCode: string;
}

export type RegionKey = "Americas" | "Europe" | "APAC" | "MEA";

export const REGIONS: Array<{
  key: RegionKey;
  label: string;
  coordinates: string;
  summary: string;
  typicalTurnaround: string;
  hubs: string;
  marketCount: string;
  mapFocus: { x: number; y: number };
}> = [
  {
    key: "Americas",
    label: "Americas",
    coordinates: "39°N · 98°W  →  23°S · 46°W",
    summary: "Deep Gen-Pop and B2B enterprise depth across North America with fast-growing Latin American metro coverage.",
    typicalTurnaround: "24–72 hrs",
    hubs: "New York · Toronto · São Paulo · Mexico City",
    marketCount: "11 Markets",
    mapFocus: { x: 250, y: 210 },
  },
  {
    key: "Europe",
    label: "Europe",
    coordinates: "51°N · 0°W  →  52°N · 21°E",
    summary: "GDPR-aligned panels spanning EU5, Nordics, DACH, Benelux, and Central Europe in native local languages.",
    typicalTurnaround: "24–96 hrs",
    hubs: "London · Frankfurt · Paris · Amsterdam · Stockholm",
    marketCount: "21 Markets",
    mapFocus: { x: 515, y: 155 },
  },
  {
    key: "APAC",
    label: "APAC",
    coordinates: "35°N · 139°E  →  33°S · 151°E",
    summary: "Mobile-first consumer reach and fast-turnaround IT/business professionals across mature and emerging Asia-Pacific.",
    typicalTurnaround: "36–96 hrs",
    hubs: "Singapore · Tokyo · Mumbai · Sydney · Seoul",
    marketCount: "14 Markets",
    mapFocus: { x: 790, y: 220 },
  },
  {
    key: "MEA",
    label: "MEA",
    coordinates: "25°N · 55°E  →  26°S · 28°E",
    summary: "Hard-to-reach Gulf, Levant, and African urban cohorts recruited via vetted local partners with strict geo-checks.",
    typicalTurnaround: "48–120 hrs",
    hubs: "Dubai · Riyadh · Johannesburg · Cairo · Lagos",
    marketCount: "10 Markets",
    mapFocus: { x: 565, y: 265 },
  },
];

export const GLOBAL_MARKETS: MarketItem[] = [
  // Americas (11)
  { code: "US", name: "United States", region: "Americas", turnaround: "12–48 hrs", b2bTier: "Core", consumerTier: "Core", languages: "EN, ES", flagCode: "US" },
  { code: "CA", name: "Canada", region: "Americas", turnaround: "24–48 hrs", b2bTier: "Core", consumerTier: "Core", languages: "EN, FR", flagCode: "CA" },
  { code: "MX", name: "Mexico", region: "Americas", turnaround: "24–72 hrs", b2bTier: "High", consumerTier: "Core", languages: "ES", flagCode: "MX" },
  { code: "BR", name: "Brazil", region: "Americas", turnaround: "24–72 hrs", b2bTier: "High", consumerTier: "Core", languages: "PT", flagCode: "BR" },
  { code: "AR", name: "Argentina", region: "Americas", turnaround: "48–72 hrs", b2bTier: "Targeted", consumerTier: "High", languages: "ES", flagCode: "AR" },
  { code: "CO", name: "Colombia", region: "Americas", turnaround: "48–72 hrs", b2bTier: "Targeted", consumerTier: "High", languages: "ES", flagCode: "CO" },
  { code: "CL", name: "Chile", region: "Americas", turnaround: "48–72 hrs", b2bTier: "Targeted", consumerTier: "High", languages: "ES", flagCode: "CL" },
  { code: "PE", name: "Peru", region: "Americas", turnaround: "48–96 hrs", b2bTier: "Targeted", consumerTier: "Targeted", languages: "ES", flagCode: "PE" },
  { code: "EC", name: "Ecuador", region: "Americas", turnaround: "72–96 hrs", b2bTier: "Targeted", consumerTier: "Targeted", languages: "ES", flagCode: "EC" },
  { code: "CR", name: "Costa Rica", region: "Americas", turnaround: "72–96 hrs", b2bTier: "Targeted", consumerTier: "Targeted", languages: "ES", flagCode: "CR" },
  { code: "PA", name: "Panama", region: "Americas", turnaround: "72–96 hrs", b2bTier: "Targeted", consumerTier: "Targeted", languages: "ES", flagCode: "PA" },

  // Europe (21)
  { code: "GB", name: "United Kingdom", region: "Europe", turnaround: "12–48 hrs", b2bTier: "Core", consumerTier: "Core", languages: "EN", flagCode: "GB" },
  { code: "DE", name: "Germany", region: "Europe", turnaround: "24–48 hrs", b2bTier: "Core", consumerTier: "Core", languages: "DE", flagCode: "DE" },
  { code: "FR", name: "France", region: "Europe", turnaround: "24–48 hrs", b2bTier: "Core", consumerTier: "Core", languages: "FR", flagCode: "FR" },
  { code: "IT", name: "Italy", region: "Europe", turnaround: "24–72 hrs", b2bTier: "Core", consumerTier: "Core", languages: "IT", flagCode: "IT" },
  { code: "ES", name: "Spain", region: "Europe", turnaround: "24–72 hrs", b2bTier: "Core", consumerTier: "Core", languages: "ES", flagCode: "ES" },
  { code: "NL", name: "Netherlands", region: "Europe", turnaround: "24–72 hrs", b2bTier: "High", consumerTier: "Core", languages: "NL, EN", flagCode: "NL" },
  { code: "BE", name: "Belgium", region: "Europe", turnaround: "48–72 hrs", b2bTier: "High", consumerTier: "High", languages: "NL, FR", flagCode: "BE" },
  { code: "CH", name: "Switzerland", region: "Europe", turnaround: "48–96 hrs", b2bTier: "High", consumerTier: "High", languages: "DE, FR, IT", flagCode: "CH" },
  { code: "AT", name: "Austria", region: "Europe", turnaround: "48–96 hrs", b2bTier: "High", consumerTier: "High", languages: "DE", flagCode: "AT" },
  { code: "SE", name: "Sweden", region: "Europe", turnaround: "48–72 hrs", b2bTier: "High", consumerTier: "High", languages: "SV, EN", flagCode: "SE" },
  { code: "NO", name: "Norway", region: "Europe", turnaround: "48–96 hrs", b2bTier: "Targeted", consumerTier: "High", languages: "NO, EN", flagCode: "NO" },
  { code: "DK", name: "Denmark", region: "Europe", turnaround: "48–96 hrs", b2bTier: "Targeted", consumerTier: "High", languages: "DA, EN", flagCode: "DK" },
  { code: "FI", name: "Finland", region: "Europe", turnaround: "48–96 hrs", b2bTier: "Targeted", consumerTier: "High", languages: "FI, EN", flagCode: "FI" },
  { code: "IE", name: "Ireland", region: "Europe", turnaround: "48–96 hrs", b2bTier: "High", consumerTier: "High", languages: "EN", flagCode: "IE" },
  { code: "PT", name: "Portugal", region: "Europe", turnaround: "48–72 hrs", b2bTier: "Targeted", consumerTier: "High", languages: "PT", flagCode: "PT" },
  { code: "PL", name: "Poland", region: "Europe", turnaround: "24–72 hrs", b2bTier: "High", consumerTier: "Core", languages: "PL", flagCode: "PL" },
  { code: "CZ", name: "Czechia", region: "Europe", turnaround: "48–96 hrs", b2bTier: "Targeted", consumerTier: "High", languages: "CS", flagCode: "CZ" },
  { code: "HU", name: "Hungary", region: "Europe", turnaround: "48–96 hrs", b2bTier: "Targeted", consumerTier: "High", languages: "HU", flagCode: "HU" },
  { code: "RO", name: "Romania", region: "Europe", turnaround: "48–96 hrs", b2bTier: "Targeted", consumerTier: "High", languages: "RO", flagCode: "RO" },
  { code: "GR", name: "Greece", region: "Europe", turnaround: "48–96 hrs", b2bTier: "Targeted", consumerTier: "High", languages: "EL", flagCode: "GR" },
  { code: "TR", name: "Turkey", region: "Europe", turnaround: "36–72 hrs", b2bTier: "High", consumerTier: "Core", languages: "TR", flagCode: "TR" },

  // APAC (14)
  { code: "IN", name: "India", region: "APAC", turnaround: "12–48 hrs", b2bTier: "Core", consumerTier: "Core", languages: "EN, HI", flagCode: "IN" },
  { code: "AU", name: "Australia", region: "APAC", turnaround: "24–48 hrs", b2bTier: "Core", consumerTier: "Core", languages: "EN", flagCode: "AU" },
  { code: "SG", name: "Singapore", region: "APAC", turnaround: "24–72 hrs", b2bTier: "Core", consumerTier: "High", languages: "EN, ZH", flagCode: "SG" },
  { code: "JP", name: "Japan", region: "APAC", turnaround: "24–72 hrs", b2bTier: "Core", consumerTier: "Core", languages: "JA", flagCode: "JP" },
  { code: "KR", name: "South Korea", region: "APAC", turnaround: "36–72 hrs", b2bTier: "High", consumerTier: "Core", languages: "KO", flagCode: "KR" },
  { code: "CN", name: "China", region: "APAC", turnaround: "36–96 hrs", b2bTier: "High", consumerTier: "Core", languages: "ZH", flagCode: "CN" },
  { code: "HK", name: "Hong Kong", region: "APAC", turnaround: "48–72 hrs", b2bTier: "High", consumerTier: "High", languages: "ZH, EN", flagCode: "HK" },
  { code: "TW", name: "Taiwan", region: "APAC", turnaround: "48–96 hrs", b2bTier: "Targeted", consumerTier: "High", languages: "ZH", flagCode: "TW" },
  { code: "NZ", name: "New Zealand", region: "APAC", turnaround: "48–72 hrs", b2bTier: "High", consumerTier: "High", languages: "EN", flagCode: "NZ" },
  { code: "ID", name: "Indonesia", region: "APAC", turnaround: "24–72 hrs", b2bTier: "High", consumerTier: "Core", languages: "ID", flagCode: "ID" },
  { code: "MY", name: "Malaysia", region: "APAC", turnaround: "36–72 hrs", b2bTier: "High", consumerTier: "Core", languages: "MS, EN, ZH", flagCode: "MY" },
  { code: "TH", name: "Thailand", region: "APAC", turnaround: "36–72 hrs", b2bTier: "Targeted", consumerTier: "Core", languages: "TH", flagCode: "TH" },
  { code: "PH", name: "Philippines", region: "APAC", turnaround: "24–72 hrs", b2bTier: "High", consumerTier: "Core", languages: "EN, TL", flagCode: "PH" },
  { code: "VN", name: "Vietnam", region: "APAC", turnaround: "36–72 hrs", b2bTier: "Targeted", consumerTier: "High", languages: "VI", flagCode: "VN" },

  // MEA (10)
  { code: "AE", name: "United Arab Emirates", region: "MEA", turnaround: "36–72 hrs", b2bTier: "High", consumerTier: "High", languages: "EN, AR", flagCode: "AE" },
  { code: "SA", name: "Saudi Arabia", region: "MEA", turnaround: "36–96 hrs", b2bTier: "High", consumerTier: "High", languages: "AR, EN", flagCode: "SA" },
  { code: "ZA", name: "South Africa", region: "MEA", turnaround: "36–72 hrs", b2bTier: "High", consumerTier: "Core", languages: "EN", flagCode: "ZA" },
  { code: "EG", name: "Egypt", region: "MEA", turnaround: "48–96 hrs", b2bTier: "Targeted", consumerTier: "High", languages: "AR", flagCode: "EG" },
  { code: "NG", name: "Nigeria", region: "MEA", turnaround: "48–96 hrs", b2bTier: "Targeted", consumerTier: "High", languages: "EN", flagCode: "NG" },
  { code: "KE", name: "Kenya", region: "MEA", turnaround: "48–96 hrs", b2bTier: "Targeted", consumerTier: "Targeted", languages: "EN, SW", flagCode: "KE" },
  { code: "MA", name: "Morocco", region: "MEA", turnaround: "48–96 hrs", b2bTier: "Targeted", consumerTier: "Targeted", languages: "AR, FR", flagCode: "MA" },
  { code: "QA", name: "Qatar", region: "MEA", turnaround: "48–120 hrs", b2bTier: "Targeted", consumerTier: "Targeted", languages: "AR, EN", flagCode: "QA" },
  { code: "KW", name: "Kuwait", region: "MEA", turnaround: "48–120 hrs", b2bTier: "Targeted", consumerTier: "Targeted", languages: "AR, EN", flagCode: "KW" },
  { code: "IL", name: "Israel", region: "MEA", turnaround: "48–96 hrs", b2bTier: "High", consumerTier: "High", languages: "HE, EN", flagCode: "IL" },
];

export const TICKER_ITEMS = [
  "B2B Executive Panels",
  "Consumer Gen-Pop",
  "Pilot Waves Welcomed",
  "< 45m Feasibility SLA",
  "Multi-Country Tracking",
  "Zero Minimum Spend",
  "Open-End Human Review",
  "Device & IP Fingerprinting",
  "GDPR & CCPA Aligned",
  "Transparent Project CPI",
  "ITDM & Security Buyers",
  "Healthcare & HCP Access",
  "Quota-Managed Fieldwork",
  "S2S & Redirect Integration",
] as const;

export const QUALITY_STAGES = [
  {
    id: "01",
    short: "Pre-Entry",
    title: "Device & IP Fingerprinting",
    metric: "100% screened pre-survey",
    summary:
      "Every respondent passes unique digital fingerprinting, session deduplication, and router-level eligibility checks before entering your survey link.",
    checks: [
      "Unique device/browser signature deduplication across waves",
      "Cross-project frequency capping to eliminate professional survey takers",
      "Referrer and HMAC signature validation on survey entry links",
      "Instant termination of automated headless browser signatures",
    ],
  },
  {
    id: "02",
    short: "Geo & VPN",
    title: "Geo, VPN & Bot Screening",
    metric: "Zero proxy tolerance",
    summary:
      "IP intelligence verifies physical market alignment, blocking VPNs, residential proxies, TOR exit nodes, and data-center traffic in real time.",
    checks: [
      "IP-to-country, region, and metro coordinate alignment check",
      "Real-time VPN, proxy, and hosting ASN blocking",
      "Behavioral bot detection (mouse cadence, timing anomalies, copy-paste bursts)",
      "Language-header & locale consistency screening",
    ],
  },
  {
    id: "03",
    short: "In-Survey",
    title: "Speeder & Straight-Liner Traps",
    metric: "Dynamic LOI floor",
    summary:
      "Active in-field monitoring flags respondents completing below 35% of median LOI, flat-lining grid matrices, or failing embedded attention checks.",
    checks: [
      "Rolling median LOI threshold flagging ultra-speeders automatically",
      "Matrix variance scoring to detect straight-lining and diagonal patterns",
      "Logical contradiction cross-checks across screener and core items",
      "Support for custom client red-herring & attention-trap logic",
    ],
  },
  {
    id: "04",
    short: "Human QA",
    title: "Open-End Human Review",
    metric: "Manual analyst pass",
    summary:
      "Verbatim answers are scored for gibberish, repetition, and AI-pasted boilerplate — reviewed by project analysts before reconciliation.",
    checks: [
      "Duplicate and near-duplicate verbatim clustering across respondents",
      "LLM-pattern, off-topic, and translated gibberish detection",
      "B2B role plausibility review (title vs. industry vs. budget authority)",
      "Line-item flagging with transparent replacement rationale",
    ],
  },
  {
    id: "05",
    short: "Delivery",
    title: "Reconcile & Clean Delivery",
    metric: "Audit-ready handoff",
    summary:
      "Final completes are reconciled against your approved ID list, with disqualified cases replaced seamlessly prior to billing.",
    checks: [
      "Standardized ID status codes (Complete, Terminate, Over-Quota, Security)",
      "No charge for verified bad actors or client-flagged fraud IDs",
      "Consolidated field report with IR, median LOI, and drop-off diagnostics",
      "Optional soft-launch pause at n=25–50 before scaling to full quota",
    ],
  },
] as const;

export const AUDIENCE_DATA = {
  b2b: {
    label: "B2B Decision-Makers",
    headline: "Verified professionals with real budget & buying authority",
    description:
      "We pair double opt-in business profiles with job-role plausibility screening so your B2B insights reflect genuine practitioners—never recycled consumer generalists.",
    sla: "Typical B2B feasibility returned in 25–45 mins",
    href: "/b2b",
    segments: [
      {
        title: "C-Suite & Founders",
        role: "CEO, CFO, COO, CMO, Managing Directors",
        targeting: "Company revenue, headcount band, HQ region, strategic ownership",
        useCases: "Brand perception, macro outlook, M&A sentiment, advisory boards",
      },
      {
        title: "ITDMs & Security",
        role: "CIO, CTO, CISO, Cloud Architects, IT Directors",
        targeting: "Tech stack, cloud provider, seat count, cyber/AI budget authority",
        useCases: "SaaS pricing, vendor evaluation, AI adoption, security posture",
      },
      {
        title: "Healthcare & Life Sciences",
        role: "Hospital Admins, Practice Managers, Specialists, Allied HCPs",
        targeting: "Care setting, specialty, bed count, procurement influence",
        useCases: "MedTech concept tests, EHR workflows, diagnostic adoption",
      },
      {
        title: "Finance & Procurement",
        role: "VP Finance, Controllers, Treasury, Category Managers",
        targeting: "Annual spend threshold, ERP ecosystem, risk & compliance role",
        useCases: "Fintech UX, B2B payments, insurance & corporate banking",
      },
      {
        title: "SMB Owners & Operators",
        role: "Founders, Retail/Hospitality Operators, Independent Agencies",
        targeting: "Employee band (1–250), vertical NAICS/SIC, primary sales channel",
        useCases: "POS tools, marketing spend, supply chain, lending intent",
      },
    ],
  },
  consumer: {
    label: "Consumer Audiences",
    headline: "Balanced, mobile-first cohorts across everyday & niche segments",
    description:
      "Reach nationally representative populations or tightly screened behavioral cohorts with clean mobile rendering, balanced quotas, and multi-language localization.",
    sla: "Typical Consumer feasibility returned in 15–35 mins",
    href: "/consumer",
    segments: [
      {
        title: "Gen-Pop (Nat-Rep)",
        role: "Age, gender, region, and income interlocked quotas",
        targeting: "Census-balanced weighting across 50+ global countries",
        useCases: "Brand trackers, ad pre-testing, public opinion, omnibus waves",
      },
      {
        title: "Parents & Households",
        role: "Expecting parents, infant/toddler, school-age & teen households",
        targeting: "Child age brackets, household size, primary grocery buyer",
        useCases: "CPG packaging, ed-tech, family travel, pediatric nutrition",
      },
      {
        title: "Tech Early Adopters",
        role: "Connected home, AI app users, gamers, EV & fintech adopters",
        targeting: "Device OS, subscription stack, hardware ownership, usage cadence",
        useCases: "UX concepts, feature prioritization, subscription pricing",
      },
      {
        title: "Active Shoppers & Retail",
        role: "Category buyers across beauty, apparel, electronics, grocery",
        targeting: "Store affinity, e-commerce frequency, basket spend, brand loyalty",
        useCases: "Shopper path-to-purchase, shelf testing, private-label share",
      },
      {
        title: "Niche Demographics",
        role: "Affluent travelers, pet owners, fitness enthusiasts, caregivers",
        targeting: "Custom screener qualification, lifestyle & wellness attitudes",
        useCases: "Low-IR concept tests, loyalty research, specialized trackers",
      },
    ],
  },
} as const;

export const FAQS = [
  {
    q: "How fast do you deliver feasibility and CPI quotes?",
    a: "Our feasibility desk commits to a < 45 minute SLA during active global coverage hours for standard B2B and consumer specs. For highly niche multi-country or low-incidence studies, we send an immediate acknowledgment and honest realistic timeline rather than inflated estimates.",
  },
  {
    q: "Is there a minimum spend or long-term contract required?",
    a: "No. Atlanza operates with zero minimum spend and zero retainer lock-in. You can run a single n=50 pilot wave to verify respondent quality and field pacing before committing budget to larger studies.",
  },
  {
    q: "What is the maximum number of completes per project?",
    a: "We specialize in agile, high-touch fieldwork up to 1,000 completes per project across B2B and consumer audiences. Keeping project volumes right-sized lets our project managers monitor open-ends, quotas, and fraud signals personally.",
  },
  {
    q: "Can we soft-launch or pilot a wave before full fieldwork?",
    a: "Yes — we actively encourage soft-launching 10% (typically n=25–50) to validate actual incidence rate (IR), real median LOI, redirect stability, and open-end quality before opening full quotas.",
  },
  {
    q: "How do you handle fraudulent completes or bad open-ends?",
    a: "Every study goes through our 5-stage pipeline (device/IP fingerprinting, VPN/bot screening, speeder & straight-liner checks, human open-end review, and ID reconciliation). Verified bad actors are replaced prior to final billing at no extra cost.",
  },
  {
    q: "Which survey platforms and redirect setups do you support?",
    a: "We are platform-agnostic and integrate smoothly with Qualtrics, Decipher/Forsta, Confirmit, Alchemer, SurveyMonkey, Sawtooth, and custom in-house engines via standard URL redirects or S2S postbacks.",
  },
  {
    q: "How are data privacy and respondent consent handled?",
    a: "Panel sourcing follows GDPR, CCPA/CPRA, and ESOMAR-aligned consent principles. Respondents opt in explicitly, survey responses stay pseudonymous via unique IDs, and no PII is shared without documented consent.",
  },
  {
    q: "How can I become an approved sample vendor partner?",
    a: "Submit your panel profile, geographies, methodology, and average B2B/consumer CPI through our Vendors page. Our supply team reviews every applicant through a 4-step vetting process before live routing.",
  },
] as const;

export const AGENCY_PILLARS = [
  {
    code: "01",
    title: "Dedicated PM Desk",
    description: "Work directly with experienced project managers from quote through reconciliation — no ticket queues or handoff gaps.",
  },
  {
    code: "02",
    title: "Rapid Pilot Validation",
    description: "Launch a controlled pilot wave (n=25–100) to confirm real-world IR, median LOI, and verbatim quality before scaling.",
  },
  {
    code: "03",
    title: "Honest Feasibility",
    description: "If a niche quota or market is tight, we flag it up front with adjusted options instead of over-promising and stalling in field.",
  },
  {
    code: "04",
    title: "Zero Lock-In",
    description: "Project-level transparent CPI, zero minimum spend, and no annual commitments. Earn our place study by study.",
  },
] as const;

export const RESOURCES_GUIDES = [
  {
    category: "Feasibility",
    readTime: "4 min checklist",
    title: "The Pre-Field Feasibility Checklist for Agencies",
    summary: "Ten details to include in your RFQ so your sample partner returns an accurate CPI and realistic schedule on the very first reply.",
    points: [
      "Exact target definition (screening logic, not just job titles)",
      "Expected Incidence Rate (IR) and backup fallbacks",
      "True median LOI tested internally with open-ends",
      "Hard vs. soft quota interlocks across markets",
    ],
  },
  {
    category: "Data Quality",
    readTime: "5 min brief",
    title: "Designing Fraud-Resistant Open-End Questions",
    summary: "How subtle prompt phrasing separates authentic practitioner knowledge from generic, copy-pasted, or automated responses.",
    points: [
      "Ask for a recent specific workflow friction, not broad opinions",
      "Pair one contextual open-end with a closed validation item",
      "Monitor paste events and unusually uniform sentence length",
      "Pause at n=30 soft launch to calibrate grading criteria",
    ],
  },
  {
    category: "Multi-Country",
    readTime: "6 min guide",
    title: "Coordinating Waves Across 5+ Global Markets",
    summary: "Practical sequencing tips for running Americas, Europe, APAC, and MEA fieldwork concurrently without quota skew.",
    points: [
      "Align time-zone soft launches for live PM monitoring",
      "Adapt currency, tenure, and title taxonomies per region",
      "Stagger low-IR markets ahead of core Gen-Pop waves",
      "Standardize redirect security codes across local links",
    ],
  },
] as const;
