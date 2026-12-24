export const PROFILE = {
  name: "Aravindhan B",
  shortName: "Aravindhan",
  roleHeadline: "Data Analyst · Marketing BI · Technical SEO & AEO/GEO",
  availability: "Available Immediately · Remote / Bengaluru / Chennai",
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
      "Built interactive Tableau KPI dashboards (LOD expressions, parameters, context filters, table calculations) and Excel reports integrating Semrush and GA data across high-volume MLB coverage to spot trending queries, decaying posts, and topic-cluster opportunities.",
    tags: ["Tableau", "LOD Expressions", "Semrush & GA", "Topic Clusters", "News SEO"],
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
    tags: ["Tableau", "Parameters", "Advanced Excel", "E-E-A-T", "Technical SEO"],
    accent: "#16a34a",
  },
];

export const EXPERIENCE = [
  {
    role: "Data Analyst",
    company: "CloudHospital Inc.",
    location: "Seoul, South Korea",
    period: "Oct 2025 – Present",
    badge: "SQL · Power BI · Multi-Engine SEO/AEO",
    website: "https://www.icloudhospital.com",
    highlights: [
      "Built Power BI KPI & target-tracking dashboards for 185+ Korean clinic websites using Power Query ETL and Star Schema models, enabling weekly ops monitoring and quarterly multilingual growth reviews.",
      "Tracked patient-inquiry funnel performance pre- vs. post-website optimization across WhatsApp, LINE, WeChat, and form submissions using DAX measures (YoY/QoQ variance, target attainment), Row-Level Security (RLS), and scheduled refreshes.",
      "Wrote SQL (MySQL) queries using joins (with row-grain checks), CTEs, window functions (ROW_NUMBER, RANK, LAG/LEAD), and CASE WHEN logic to rank top-viewed specialty and treatment pages by language market.",
      "Executed SQL data cleaning and reconciliation across cross-clinic datasets—catching duplicate URLs, orphaned pages, NULL gaps, and naming mismatches before KPI reporting.",
      "Maintained reusable SQL views and delivered ad-hoc root-cause analyses, Agile sprint requests, and stakeholder documentation for internal growth and client-success teams.",
      "Linked multi-engine search visibility (Google, Bing, Naver, Yandex) with GA4/GSC, Screaming Frog crawl audits, and AEO regex analysis to explain traffic-to-inquiry shifts across clinics.",
      "Streamlined reporting validation and CMS/social tracking checks using Claude Code, Google Antigravity, and MCP integrations across 185+ hospital and clinic properties.",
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
      "Designed interactive Tableau views with LOD expressions, parameters, context filters, and table calculations so editors could toggle KPIs, rank Top-N topics, and track WoW/MoM trends.",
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
    skills: ["Power Query (ETL)", "Star Schema Modeling", "DAX Measures", "Row-Level Security", "KPI Dashboards"],
  },
  {
    title: "Tableau",
    subtitle: "Sportskeeda Reporting",
    accent: "indigo",
    skills: ["LOD Expressions", "Parameters & Filters", "Context Filters", "Table Calculations", "Relationships"],
  },
  {
    title: "SEO, AEO / GEO & Web Analytics",
    subtitle: "Multi-Engine Visibility",
    accent: "emerald",
    skills: ["GA4 & GSC", "Bing / Naver / Yandex", "Screaming Frog", "Semrush & Ahrefs", "AEO / GEO & Schema"],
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
