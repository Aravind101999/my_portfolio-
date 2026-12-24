export const PROFILE = {
  name: "Aravindhan B",
  shortName: "Aravindhan",
  roleHeadline: "Data Analyst · SQL, Power BI & Tableau · Web & Funnel Analytics",
  availability: "Available Immediately · Remote / Open to Relocation",
  location: "Vellore, Tamil Nadu, India",
  experienceYears: "2+ Years",
  email: "aravindbala101@gmail.com",
  phone: "+91-6383085644",
  linkedin: "https://www.linkedin.com/in/aravindhan-b-08a126220",
  github: "https://github.com/Aravind101999",
  portfolio: "https://aravindhan-portfolio-b.netlify.app/",
  resumes: {
    dataAnalyst: "https://www.canva.com/d/P83DTEgaCJjLgD3",
    seoTech: "https://www.canva.com/d/xizSN3kwuLt8p0u",
  },
  summary:
    "MBA in Business Analytics (89%) with 2 years of experience turning marketing, web, and inquiry funnel data into Power BI & Tableau KPI dashboards, SQL reporting workflows, and measurable organic growth across 185+ healthcare clinic websites, 16,000+ B2B e-commerce products, and high-volume sports publishing.",
};

export const KPI_STATS = [
  { value: "185+", label: "Korean Clinic Sites", sub: "BI, SEO & Multilingual Growth" },
  { value: "16,000+", label: "B2B Product SKUs", sub: "Horeca Store Catalogue" },
  { value: "+120%", label: "Organic Traffic Lift", sub: "60+ Priority Sports Articles" },
  { value: "50+/day", label: "Daily Articles Tracked", sub: "NFL & MLB Publishing" },
];

export const FEATURED_WEBSITES = [
  {
    id: "horeca",
    title: "Horeca Store — Dubai, UAE",
    role: "Marketing Analyst · Power BI & B2B SEO",
    period: "Jun 2025 – Oct 2025",
    url: "https://www.horecastore.ae",
    thumbnail: "/thumbnails/horecastore.png",
    metric: "16,000+ B2B Products",
    description:
      "Built Power BI dashboards integrating GA4 and Google Search Console via Power Query to track traffic, user flow, CTR, and category KPIs across a 16,000+ product B2B catalogue. Prioritized Product/FAQ schema and internal linking fixes from crawl and demand data.",
    tags: ["Power BI", "Power Query", "Star Schema", "GA4 & GSC", "B2B SEO"],
    accent: "#0284c7",
  },
  {
    id: "sportskeeda-mlb",
    title: "Sportskeeda — MLB Coverage",
    role: "SEO & BI Analyst · Tableau & Editorial SEO",
    period: "Aug 2024 – Jun 2025",
    url: "https://www.sportskeeda.com/baseball",
    thumbnail: "/thumbnails/sportskeeda-mlb.png",
    metric: "+120% Organic Traffic",
    description:
      "Built interactive Tableau KPI dashboards (Relationships, filters, calculated fields, quick table calculations) and Excel reports integrating Semrush and GA data across high-volume MLB coverage to spot trending topics and weekly performance shifts.",
    tags: ["Tableau", "Relationships", "Table Calcs", "Semrush & GA", "News Analytics"],
    accent: "#dc2626",
  },
  {
    id: "sportskeeda-nfl",
    title: "Sportskeeda — NFL Coverage",
    role: "SEO & BI Analyst · Tableau & High-Volume News",
    period: "Aug 2024 – Jun 2025",
    url: "https://www.sportskeeda.com/nfl",
    thumbnail: "/thumbnails/sportskeeda-nfl.png",
    metric: "50+ Daily Articles",
    description:
      "Tracked daily performance and cannibalization across 50+ NFL articles per day using Tableau Relationships, dual-axis trend charts, and stakeholder briefs. Executed rapid-discovery indexing checks, schema, robots.txt, and E-E-A-T pillar page structuring.",
    tags: ["Tableau", "Filter Actions", "Advanced Excel", "Dual-Axis Charts", "Publishing KPIs"],
    accent: "#16a34a",
  },
];

export const EXPERIENCE = [
  {
    role: "Data Analyst",
    company: "CloudHospital Inc.",
    location: "Seoul, South Korea",
    period: "Oct 2025 – Present",
    badge: "SQL · Power BI · GA4 / GTM Funnel Data",
    website: "https://www.icloudhospital.com",
    highlights: [
      "Built Power BI KPI dashboards for 185+ Korean clinic websites using Power Query and a star-schema model to track traffic, targets, hospital tiers (Small/Mid/Large), and multilingual demand.",
      "Consolidated raw GA4, GTM, and Search Console exports with clinic channel logs (WhatsApp, LINE, WeChat, KakaoTalk, web chat, forms) into MySQL and Power BI to track pre- vs. post-update funnel KPIs.",
      "Wrote MySQL queries using joins, CTEs, and window functions (ROW_NUMBER, LAG) to rank top-viewed specialty/treatment pages, compare traffic sources (Google Ads, Meta, YouTube, direct), and compute MoM changes.",
      "Cleaned and reconciled multi-clinic datasets in SQL to catch duplicate page records, duplicate inquiry logs, unmatched clinic IDs, and missing language or specialty labels before reporting.",
      "Combined separate channel exports and standardized inconsistent page paths and clinic names using SQL UNION ALL, date formatting, and CASE WHEN logic to keep cross-clinic totals aligned.",
      "Maintained reusable SQL views for recurring Power BI reports, reducing repeated manual export steps and supporting weekly ops and quarterly account-manager reviews.",
      "Delivered ad-hoc clinic comparison pulls, onboarding/billing cohort checks, and data-validation checks in SQL and Excel with clear KPI definitions for product and account teams.",
    ],
  },
  {
    role: "Marketing Analyst",
    company: "Horeca Store",
    location: "Dubai, UAE (Remote)",
    period: "Jun 2025 – Oct 2025",
    badge: "Power BI · B2B E-Commerce",
    website: "https://www.horecastore.ae",
    highlights: [
      "Integrated GA4 and GSC into Power BI via Power Query to track traffic, user flow, CTR, and product/category views across 16,000+ B2B products.",
      "Modeled product, category, and date tables in a Star Schema with DAX KPIs for variance vs. target and period trends in weekly commercial reviews.",
      "Cleaned, deduplicated, and reconciled overlapping catalog data in Power Query and Advanced Excel to fix metadata gaps and reporting mismatches.",
      "Prioritized internal linking and Product/FAQ schema updates using Screaming Frog crawls, keyword demand, and competitor visibility benchmarks.",
    ],
  },
  {
    role: "SEO & BI Analyst",
    company: "Sportskeeda",
    location: "Bengaluru, India",
    period: "Aug 2024 – Jun 2025",
    badge: "Tableau · High-Volume Publishing",
    website: "https://www.sportskeeda.com/nfl",
    highlights: [
      "Built Tableau KPI dashboards and Advanced Excel reports using Semrush and GA for 50+ daily NFL/MLB articles, driving 120% organic traffic growth across 60+ priority articles.",
      "Designed interactive Tableau dashboards with filters, calculated fields, and quick table calculations (% of Total, WoW/MoM %, Rank) so editors could track Top-N topics and weekly trends.",
      "Combined multi-source publishing data with Tableau Relationships to keep metrics accurate across KPI cards, dual-axis trend charts, and drill-down views.",
      "Delivered daily and weekly stakeholder reports highlighting trending queries, decaying content to refresh, and top-performing topic clusters.",
      "Structured NFL/MLB coverage into pillar pages and topic clusters, tracking cannibalization and query performance alongside indexing, schema, and crawl-budget checks.",
    ],
  },
];

export const SKILL_GROUPS = [
  {
    title: "SQL & Data Quality",
    subtitle: "CloudHospital Inc.",
    accent: "blue",
    skills: ["SQL (MySQL)", "CTEs & Window Functions", "Joins & SQL Views", "Data Cleaning", "Validation & QA"],
  },
  {
    title: "Power BI",
    subtitle: "CloudHospital & Horeca Store",
    accent: "amber",
    skills: ["Power Query (ETL)", "Star Schema Modeling", "Core DAX Measures", "Slicers & Drill-Through", "KPI Dashboards"],
  },
  {
    title: "Tableau",
    subtitle: "Sportskeeda Reporting",
    accent: "indigo",
    skills: ["Relationships", "Filters & Top-N", "Calculated Fields", "Table Calculations", "Filter Actions"],
  },
  {
    title: "Web & Funnel Event Sources",
    subtitle: "Raw Event & Source Feeds",
    accent: "emerald",
    skills: ["GA4 & GTM", "Traffic Attribution", "Funnel Event QA", "Multichannel Logs", "Data Reconciliation"],
  },
  {
    title: "Delivery, Web & AI Automation",
    subtitle: "Modern Workflows",
    accent: "slate",
    skills: ["Advanced Excel", "Agile Scrum", "HTML / CSS / React", "Claude Code & MCP", "Google Antigravity"],
  },
];

export const EDUCATION = [
  {
    degree: "MBA / PGDM — Business Analysis",
    school: "SRM University, Chennai",
    year: "2025",
    score: "Marks: 89%",
  },
  {
    degree: "B.Tech / B.E. — Mechanical Engineering",
    school: "Kingston Engineering College, Vellore",
    year: "2022",
    score: "Marks: 81%",
  },
  {
    degree: "Certification — Full Stack Developer Program",
    school: "GUVI HCL Zen Class (IIT Madras incubated)",
    year: "Certified",
    score: "MERN Stack & SQL",
  },
];
