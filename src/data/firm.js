// Single source of truth for firm content used across the site:
// homepage sections, contact form dropdown, footer links and SEO.
import {
  PiBuildingsLight,
  PiHandshakeLight,
  PiHouseLineLight,
  PiKeyLight,
  PiReceiptLight,
  PiScalesLight,
  PiScrollLight,
  PiShieldCheckLight,
} from "react-icons/pi";

export const FIRM = {
  name: "Collins Kipkemoi Sang & Company Advocates",
  short: "Kipkemoi Advocates",
  founded: 2025,
  city: "Nairobi, Kenya",
  address: "Kirima House, Moktar Daddah Street, Nairobi, Kenya",
  addressLines: ["Kirima House", "Moktar Daddah Street", "Nairobi, Kenya"],
  phone: "+254 718 076 309",
  phoneHref: "tel:+254718076309",
  email: "collins@kipkemoisangadvocates.com",
  lsk: "P105/25457/25",
  hours: "Mon–Fri 8:00 am – 5:30 pm · Sat by appointment",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Kirima House, Moktar Daddah Street, Nairobi, Kenya"),
  // Set to an international number (digits only, e.g. "254718076309") once the
  // firm confirms a WhatsApp line. While null, no WhatsApp action is shown.
  whatsapp: null,
  blurb:
    "A full-service law firm committed to delivering justice, integrity, and excellence to every client — grounded in the timeless principle that justice must roll on like a never-failing stream.",
};

export const NAV_LINKS = [
  { label: "About", href: "/#about", id: "about" },
  { label: "Practice", href: "/#practice", id: "practice" },
  { label: "Team", href: "/#team", id: "team" },
  { label: "Why Us", href: "/#why", id: "why" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/#contact", id: "contact" },
];

export const PRACTICE_AREAS = [
  {
    slug: "succession-estate-planning",
    title: "Succession & Estate Planning",
    short: "Succession & Estate",
    Icon: PiScrollLight,
    desc: "Expert administration of estates, probate proceedings, grant applications, and comprehensive succession planning for families and institutions.",
  },
  {
    slug: "property-conveyancing",
    title: "Property Law & Conveyancing",
    short: "Property & Conveyancing",
    Icon: PiHouseLineLight,
    desc: "Full-service property advisory covering acquisitions, disposals, land regularisation, leases, and real estate transactions across Kenya.",
  },
  {
    slug: "company-corporate",
    title: "Company & Corporate Law",
    short: "Company & Corporate",
    Icon: PiBuildingsLight,
    desc: "Comprehensive corporate services from incorporation through ongoing governance, transactions, and regulatory compliance for all business sizes.",
  },
  {
    slug: "tax-advisory-appeals",
    title: "Tax Advisory & Appeals",
    short: "Tax Advisory",
    Icon: PiReceiptLight,
    desc: "Expert representation before the Tax Appeals Tribunal, dispute resolution, and advisory services for full compliance with Kenyan tax law.",
  },
  {
    slug: "information-technology-law",
    title: "Information Technology Law",
    short: "IT Law",
    Icon: PiShieldCheckLight,
    desc: "Specialist advisory in data protection, digital contracts, technology transactions, and cybersecurity law for modern businesses.",
  },
  {
    slug: "litigation-dispute-resolution",
    title: "Litigation & Dispute Resolution",
    short: "Litigation",
    Icon: PiScalesLight,
    desc: "Vigorous representation across all levels of the Kenyan courts — civil, commercial, and family matters.",
  },
  {
    slug: "property-management",
    title: "Property Management",
    short: "Property Management",
    Icon: PiKeyLight,
    desc: "End-to-end legal and administrative management of residential and commercial properties — protecting landlords' investments.",
  },
  {
    slug: "landlord-tenant-rental-disputes",
    title: "Landlord, Tenant & Rental Disputes",
    short: "Rental & Tenancy",
    Icon: PiHandshakeLight,
    desc: "Specialist representation in rental disputes before the BPRT, magistrates' courts, and the Environment & Land Court.",
  },
];

export const DIFFERENTIATORS = [
  {
    n: "01",
    title: "International Perspective",
    desc: "Advising on Kenyan law in the context of cross-border transactions, foreign investment, and multi-jurisdictional matters.",
  },
  {
    n: "02",
    title: "Multidisciplinary Team",
    desc: "From property conveyancing to company incorporation, our team covers a comprehensive spectrum of legal disciplines.",
  },
  {
    n: "03",
    title: "Client-Centred Approach",
    desc: "Lasting relationships grounded in transparency, rigorous communication, and an unwavering commitment to your objectives.",
  },
  {
    n: "04",
    title: "Technology-Forward Practice",
    desc: "Modern legal technology and document management systems to deliver efficient, timely, well-organised client service.",
  },
];

export const TEAM = [
  {
    initials: "CKS",
    name: "Collins Kipkemoi Sang",
    role: "Managing Partner & Founder",
    qual: "LLB (Hons) · Advocate of the High Court of Kenya",
    bio: "Collins is the founding Managing Partner of the firm. He brings extensive experience in succession law and estate administration, complex property matters, and high-value commercial litigation. His practice includes emerging fields such as information technology law and digital regulation.",
    tags: ["Succession", "Litigation", "IT Law", "Property", "Corporate"],
    email: "collins@kipkemoisangadvocates.com",
    photo: "/photos/web/sang.webp",
    photoFallback: "/photos/sang.png",
    photoPosition: "50% 18%",
  },
  {
    initials: "WO",
    name: "Wesley Omondi Okoth",
    role: "Partner",
    qual: "LLB (Hons) · Advocate of the High Court of Kenya",
    bio: "Wesley Omondi Okoth is an Advocate of the High Court of Kenya whose practice focuses on corporate and commercial law, TMT and technology, intellectual property, regulatory compliance, and cross-border advisory across East Africa. He advises businesses on commercial contracts, governance, restructurings, market entry, product and operational legal risk, data protection, employment, and sector-facing regulatory issues.\n\nHis work includes drafting and negotiating supply, distribution, franchise, licensing, SaaS, outsourcing, employment, consultancy, and data-processing agreements; supporting M&A, JV, and secured lending matters; and coordinating filings and approvals involving CAK, COMESA, ODPC, CBK, and KRA. Through Trademarkia, he leads East Africa-facing intellectual property advisory, helping businesses navigate brand protection, filing strategy, and market entry across Kenya, Uganda, Tanzania, Rwanda, Ethiopia, and ARIPO.\n\nSelected client and matter experience includes advice involving M-Pesa, Starlink, Amazon, Netflix, MTN, SIEMENS, Deel, Bolt, the World Bank, a leading Pan-African bank on a USD 57 million shared-services-centre assessment, a Dubai-based logistics company on a KES 32 million automotive acquisition, and a regional oil marketing company on a USD 52 million fuel transaction.",
    tags: ["Corporate & Commercial", "TMT / Tech", "IP", "Compliance", "Employment", "ESG"],
    email: "wesomondi@kipkemoisangadvocates.com",
    photo: "/photos/web/wesley.webp",
    photoFallback: "/photos/wesley.png",
    photoPosition: "50% 15%",
  },
  {
    initials: "JN",
    name: "Joseph Nzanga",
    role: "Associate Advocate",
    qual: "LLB (Hons) · Advocate of the High Court of Kenya",
    bio: "Joseph is an Associate Advocate supporting the firm's litigation, property, and corporate teams. He brings sharp analytical skills and meticulous attention to detail to every matter — from thorough legal research to front-line court proceedings.",
    tags: ["Litigation", "Conveyancing", "Debt Recovery", "Research"],
    email: "nzanga@kipkemoisangadvocates.com",
    photo: null,
  },
];

export const SUPPORT_TEAM = [
  {
    initials: "CN",
    name: "Caroline Nyokabi",
    role: "Firm Administrator",
    qual: "LLB (Hons)",
    bio: "Caroline oversees the day-to-day operations of the firm. Her legal background equips her to manage client onboarding, file management, scheduling, and administrative processes with precision.",
    tags: ["Firm Operations", "Client Relations", "Administration"],
    photo: "/photos/web/caroline.webp",
    photoFallback: "/photos/caroline.png",
    photoPosition: "50% 12%",
  },
  {
    initials: "PMK",
    name: "Peter Musyoka Kavoi",
    role: "Legal Researcher",
    qual: "LLB (Hons) · Postgraduate Studies, Kenya School of Law",
    bio: "Peter supports the firm's attorneys with in-depth legal research, case law analysis, statutory interpretation, and preparation of legal opinions and briefs across all practice areas.",
    tags: ["Legal Research", "Case Analysis", "Legal Writing"],
    photo: "/photos/web/peter-kavoi.webp",
    photoFallback: "/photos/peter-kavoi.png",
    photoPosition: "50% 15%",
  },
  {
    initials: "SW",
    name: "Sydney Wachira",
    role: "Legal Researcher",
    qual: "LLB (Hons) · Postgraduate Studies, Kenya School of Law",
    bio: "Sydney supports the firm's attorneys with in-depth legal research, case law analysis, statutory interpretation, and preparation of legal opinions and briefs across all practice areas.",
    tags: ["Legal Research", "Case Analysis", "Legal Writing"],
    photo: "/photos/web/sydney.webp",
    photoFallback: "/photos/sydney.png",
    photoPosition: "50% 20%",
  },
  {
    initials: "HMN",
    name: "Harriet Muthoni Ndiritu",
    role: "Firm's Tax Consultant",
    qual: "BCom (Finance & Marketing) · CPA-K Candidate",
    bio: "Harriet Muthoni Ndiritu is the firm's Tax Consultant, working alongside our legal team to deliver integrated tax and legal solutions for individuals and businesses.\n\nShe began her career at the Kenya Revenue Authority, where she gained hands-on experience assisting taxpayers with VAT, PAYE, Monthly Rental Income, and withholding tax filings, and supported the national rollout of eTIMS. She went on to strengthen her expertise in audit and financial management at Geoffe & Associates LLP, handling bank reconciliations, general ledger management, and statutory compliance across VAT, PAYE, WHT, MRI, NHIF, and NSSF. She currently serves as Finance and Business Development Officer for a private estate and family trust, overseeing its financial operations and statutory compliance.\n\nHarriet is progressing toward her CPA-K qualification (CPA Section 3) and holds a Bachelor of Commerce in Finance and Marketing from Strathmore University, where she is also pursuing a Master of Commerce.\n\nHer practice focuses on KRA PIN registration, VAT and PAYE filing, Turnover Tax, Monthly Rental Income, eTIMS compliance, bookkeeping and payroll, and resolving KRA disputes and penalties for individuals and SMEs.",
    tags: ["Tax Advisory", "Statutory Compliance", "Finance"],
    photo: "/photos/web/harriet.webp",
    photoFallback: "/photos/harriet.png",
    photoPosition: "50% 20%",
  },
];

export const WHY_ITEMS = [
  {
    title: "Deep Kenyan Market Knowledge",
    desc: "Decades of combined experience navigating Kenya's legal landscape, from the Land Registry to the Court of Appeal.",
  },
  {
    title: "International Standards, Local Insight",
    desc: "Our attorneys combine internationally-regarded qualifications with intimate knowledge of Kenyan law and practice.",
  },
  {
    title: "Transparent Communication",
    desc: "We believe clients deserve clear, honest updates at every stage. No jargon, no surprises — just straightforward guidance.",
  },
  {
    title: "Full-Service Capability",
    desc: "From registering your company on day one to resolving a complex estate dispute, we are your firm for life.",
  },
];

export const CREDIBILITY = [
  { value: "8+", label: "Practice Areas" },
  { value: "East Africa", label: "Regional Reach" },
  { value: "LSK", label: "Registered Advocates" },
  { value: "Client-Centred", label: "Counsel" },
];
