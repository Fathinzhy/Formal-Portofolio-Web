export interface MonthlyOlistMetric {
  month: string;
  orders: number;
  lateRatePct: number;
  reviewScore: number;
}

export interface ProjectItem {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  tools: string[];
  githubUrl?: string;
  highlights: string[];
  featured?: boolean;
}

export const PROFILE = {
  name: "Ghazy Fathin Febozsa",
  monogram: "GF",
  roleBadge: "Data & BI Analyst",
  headlineSubtitle: "Insights for decisions, not just charts",
  tagline: "I turn complex datasets into meaningful business insights.",
  education: "Information Technology Graduate · Telkom University",
  location: "Based in Indonesia",
  availability: "Open for opportunities",
  email: "ghazyfathin21@gmail.com",
  linkedin: "https://www.linkedin.com/in/ghazyfathinfebozsa/",
  github: "https://github.com/Fathinzhy",
  olistRepo: "https://github.com/Fathinzhy/olist-ecommerce-analysis",
  cvUrl: "/Ghazy_Fathin_Febozsa_CV.pdf",
};

// Real verified monthly metrics from olist_delivery_analytics_starter/outputs/business_analysis/monthly_delivery_performance.csv
export const OLIST_MONTHLY_TREND: MonthlyOlistMetric[] = [
  { month: "2017-01", orders: 750, lateRatePct: 2.93, reviewScore: 4.06 },
  { month: "2017-03", orders: 2546, lateRatePct: 4.56, reviewScore: 4.07 },
  { month: "2017-05", orders: 3545, lateRatePct: 2.99, reviewScore: 4.14 },
  { month: "2017-07", orders: 3872, lateRatePct: 2.79, reviewScore: 4.18 },
  { month: "2017-09", orders: 4150, lateRatePct: 4.39, reviewScore: 4.19 },
  { month: "2017-11", orders: 7288, lateRatePct: 12.40, reviewScore: 3.91 },
  { month: "2018-01", orders: 7069, lateRatePct: 5.70, reviewScore: 4.04 },
  { month: "2018-02", orders: 6555, lateRatePct: 14.13, reviewScore: 3.83 },
  { month: "2018-03", orders: 7003, lateRatePct: 18.96, reviewScore: 3.75 },
  { month: "2018-04", orders: 6798, lateRatePct: 4.50, reviewScore: 4.16 },
  { month: "2018-06", orders: 6096, lateRatePct: 1.16, reviewScore: 4.28 },
  { month: "2018-08", orders: 6351, lateRatePct: 6.19, reviewScore: 4.26 },
];

export const OLIST_KPIS = [
  { label: "Total Orders", value: "99,441", detail: "96,470 eligible delivered" },
  { label: "On-Time Rate", value: "93.23%", detail: "6.77% late (6,534 orders)" },
  { label: "Review Score Gap", value: "2.02 pts", detail: "4.29 on-time vs 2.27 late" },
  { label: "Low-Rating Share", value: "62.36%", detail: "On late orders vs 9.23% on-time" },
];

export const OLIST_PIPELINE = [
  {
    step: "01",
    name: "Data Loading & Quality Gates",
    detail: "Profiled 9 relational Olist CSVs, normalized timestamps, and built a deduplicated geolocation lookup.",
  },
  {
    step: "02",
    name: "Grain-Safe Analytical Model",
    detail: "Aggregated items, payments, and reviews separately before joining to order_level_analytics.csv.",
  },
  {
    step: "03",
    name: "KPI & Segment Investigation",
    detail: "Identified late-delivery hotspots in MA (17.43%), RJ (659 excess orders), and March 2018 (18.96%).",
  },
  {
    step: "04",
    name: "Power BI Star Schema",
    detail: "Exported dim_date, dim_state, dim_category, dim_seller, fact tables, and DAX measures.",
  },
];

export type SkillIconKey =
  | "python"
  | "sql"
  | "powerbi"
  | "tableau"
  | "excel"
  | "seaborn"
  | "colab"
  | "github";

export interface SkillItem {
  icon: SkillIconKey;
  badge: string;
  badgeStyle: "dark" | "sage" | "gold";
  title: string;
  description: string;
}

export const SKILLS: SkillItem[] = [
  {
    icon: "python",
    badge: "Python",
    badgeStyle: "dark",
    title: "Pandas & NumPy",
    description:
      "Data cleaning, preprocessing, missing-value auditing, and exploratory data analysis.",
  },
  {
    icon: "sql",
    badge: "SQL",
    badgeStyle: "sage",
    title: "BigQuery & MySQL",
    description:
      "Structured analytical queries, CTEs, window functions, and multi-table joins.",
  },
  {
    icon: "powerbi",
    badge: "BI",
    badgeStyle: "gold",
    title: "Power BI",
    description:
      "Star-schema data modeling, DAX measures, and executive KPI performance dashboards.",
  },
  {
    icon: "tableau",
    badge: "Viz",
    badgeStyle: "dark",
    title: "Tableau",
    description:
      "Interactive trend visualizations, regional drilldowns, and business storytelling.",
  },
  {
    icon: "excel",
    badge: "Spreadsheets",
    badgeStyle: "sage",
    title: "Excel & Google Sheets",
    description:
      "Pivot Tables, lookup formulas, GMV tracking, and structured operational reporting.",
  },
  {
    icon: "seaborn",
    badge: "PyViz",
    badgeStyle: "gold",
    title: "Matplotlib & Seaborn",
    description:
      "Statistical distribution plots, correlation heatmaps, and EDA visual diagnostics.",
  },
  {
    icon: "colab",
    badge: "Notebooks",
    badgeStyle: "dark",
    title: "Google Colab & Kaggle",
    description:
      "Reproducible notebook workflows, dataset exploration, and analytical prototyping.",
  },
  {
    icon: "github",
    badge: "Version Control",
    badgeStyle: "sage",
    title: "Git & GitHub",
    description:
      "Structured version control, reproducible project pipelines, and team collaboration.",
  },
];

export const OLIST_RECOMMENDATIONS = [
  {
    title: "Prioritize High-Impact Corridors",
    action:
      "Target RJ (659 excess late orders) for volume impact alongside high-rate states like MA (17.43%) rather than optimizing by rate alone.",
  },
  {
    title: "Audit Fulfillment Stage Bottlenecks",
    action:
      "Break down seller-dispatch vs. carrier-transit delays across high-risk categories (Audio: 11.78%) and peak seasonal cohorts (March 2018: 18.96%).",
  },
  {
    title: "Recalibrate Estimated Delivery Promises",
    action:
      "Adjust regional SLA buffers on long-haul routes and monitor post-intervention low-rating share (currently 62.36% on late orders vs. 9.23% on-time).",
  },
];

export const FOOD_PIPELINE = [
  {
    step: "01",
    name: "WFP Source Ingestion",
    detail: "Downloaded 347,002 raw Indonesian retail food-price rows across 221 markets (Jan 2020 – Nov 2026).",
  },
  {
    step: "02",
    name: "8-Gate Quality Auditing",
    detail: "Cleaned to 140,891 fact rows; flagged 16 market outliers in exceptions.csv without silent deletion.",
  },
  {
    step: "03",
    name: "Province & Ramadan Analysis",
    detail: "Computed same-month provincial price premiums and 7-year Ramadan vs. non-Ramadan shifts.",
  },
  {
    step: "04",
    name: "Tableau Star Schema",
    detail: "Exported dim_market, dim_commodity, dim_date, fact_prices, and Tableau-ready summary CSVs.",
  },
];

export const FOOD_RECOMMENDATIONS = [
  {
    title: "Target Eastern Logistics Subsidies",
    action:
      "Prioritize cold-chain and inter-island shipping support for Maluku Utara (+23.7%), Papua (+23.2%), and Papua Barat (+18.4%), focusing on high-gap staples like shallots (+57.3%).",
  },
  {
    title: "Pre-Position Poultry Before Ramadan",
    action:
      "Build regional chicken buffer stock 6–8 weeks ahead of Ramadan—chicken rose in 6 of 7 years (+5.3% median vs. 0.0% in other months).",
  },
  {
    title: "Guard Against Methodology Shifts",
    action:
      "Keep June 2024 method-change and low-coverage flags active in Tableau filters so policy decisions are not skewed by thin-market months.",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "food-prices",
    tag: "NEWEST CASE STUDY · PUBLIC POLICY & RETAIL BI",
    title: "Indonesia Food Price Monitor (WFP)",
    subtitle: "Regional Staple Price Gaps & Ramadan Seasonality Analytics",
    description:
      "End-to-end 3-notebook Python & Tableau analytics pipeline auditing 347,002 World Food Programme records into 140,891 clean observations across 221 markets and 34 provinces (2020–2026). Quantified eastern Indonesia price premiums (+23.7% in Maluku Utara) and 7-year Ramadan price shifts (+5.3% on chicken).",
    tools: ["Python", "Tableau"],
    highlights: [
      "Maluku Utara (+23.7%) and Papua (+23.2%) average highest above national median vs. Jawa Timur (-10.2%)",
      "Chicken rose in 6 of 7 Ramadan periods (+5.3% median vs. 0.0% in other months); shallots fell in the last 4",
      "8 / 8 automated data-quality gates passing with 16 unusual prices logged in exceptions.csv",
    ],
    featured: true,
  },
  {
    id: "olist",
    tag: "FLAGSHIP CASE STUDY · E-COMMERCE BI",
    title: "Brazilian E-Commerce Public Dataset (Olist)",
    subtitle: "Delivery Reliability, Data Quality Gates & Customer Experience Analytics",
    description:
      "End-to-end 4-notebook analytical pipeline evaluating 99,441 historical orders across 9 relational tables. Built automated data-quality gates and grain-safe joins, quantified how late deliveries (6.77%) drive a 2.02-point drop in customer review scores (2.27 vs 4.29), and delivered a Power BI star schema with targeted operational recommendations.",
    tools: ["Python", "SQL / BigQuery", "Power BI"],
    githubUrl: "https://github.com/Fathinzhy/olist-ecommerce-analysis",
    highlights: [
      "Automated quality gates & exception logs reconciling 9 relational CSVs without silent record drops",
      "Highest state late rate (n >= 500): MA at 17.43%; largest excess volume: RJ with 659 excess late orders",
      "Peak cohort delay: March 2018 at 18.96% vs June 2018 at 1.16%",
    ],
    featured: true,
  },
];
