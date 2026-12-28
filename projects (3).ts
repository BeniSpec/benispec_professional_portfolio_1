import type { IconName } from "@/utils/icons";

export type ProjectCategory = "data" | "ai" | "software" | "design";

export interface Project {
  title: string;
  /** Short label above the title, e.g. "Final Year Project". */
  kind: string;
  /** Optional status chip, e.g. "In progress". */
  status?: string;
  categories: ProjectCategory[];
  summary: string;
  /** Optional one-line result or key fact. */
  highlight?: string;
  stack: string[];
  icon: IconName;
  /** Spans two columns on desktop; use for your flagship project. */
  featured?: boolean;
  /** Optional link. Leave out if there is no public page yet. */
  href?: string;
  hrefLabel?: string;
}

export const FILTERS: { id: "all" | ProjectCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "data", label: "Data" },
  { id: "ai", label: "AI / ML" },
  { id: "software", label: "Software" },
  { id: "design", label: "Design" },
];

/** Edit this list to add, remove or reorder projects. Cards are built from it. */
export const PROJECTS: Project[] = [
  {
    title: "FingerBlood",
    featured: true,
    kind: "Final Year Project · AIU",
    status: "In progress",
    categories: ["ai", "software", "data"],
    summary:
      "An explainable-AI mobile app that predicts blood group (A, B, AB, O) from fingerprint images and shows why, using Grad-CAM. I lead the computer vision, explainability and FastAPI/PostgreSQL backend work in a team of three.",
    highlight: "Dataset audit: 6,002 raw images cleaned to 5,837 across four blood groups.",
    stack: ["Flutter", "FastAPI", "OpenCV", "Grad-CAM", "PostgreSQL"],
    icon: "cpu",
  },
  {
    title: "AstraBivo Transit",
    kind: "Independent project",
    categories: ["software"],
    summary:
      "A full-stack journey planner for public transport in Addis Ababa, built independently and managed with Git and GitHub.",
    stack: ["Full-stack", "Git & GitHub"],
    icon: "map-pin" as IconName,
    href: "https://github.com/BeniSpec/astrabivo-transit",
    hrefLabel: "View on GitHub",
  },
  {
    title: "Retail Sales Performance & Profitability",
    kind: "Data analytics project",
    categories: ["data"],
    summary:
      "An analysis of retail sales data to assess sales performance and profitability and turn the numbers into clear findings.",
    stack: ["Data analysis", "Visualisation"],
    icon: "chart",
    href: "https://github.com/BeniSpec?tab=repositories&q=retail-sales",
    hrefLabel: "View on GitHub",
  },
  {
    title: "NYC 311 Operations Analysis",
    kind: "Data analytics project",
    categories: ["data"],
    summary:
      "An operations analysis of NYC 311 service requests, looking at how requests are handled and where response patterns can improve.",
    stack: ["Data analysis", "EDA"],
    icon: "database",
    href: "https://github.com/BeniSpec?tab=repositories&q=nyc311",
    hrefLabel: "View on GitHub",
  },
  {
    title: "Data Prediction App",
    kind: "ALX Data Science Programme",
    categories: ["data", "ai"],
    summary:
      "An end-to-end machine learning pipeline: cleaning, exploring and modelling real-world data, then validating predictive models with statistical analysis.",
    stack: ["Python", "Pandas", "scikit-learn"],
    icon: "terminal",
  },
  {
    title: "Ames Housing Price Prediction",
    kind: "Machine learning project",
    status: "In progress",
    categories: ["data", "ai"],
    summary:
      "Regression modelling with data cleaning and feature engineering to predict property sale prices from the Ames Housing dataset.",
    stack: ["Python", "Regression", "Feature engineering"],
    icon: "sparkles",
  },
  {
    title: "This Portfolio",
    kind: "Independent project",
    categories: ["software", "design"],
    summary:
      "A responsive, accessible portfolio built with Vite and TypeScript, deployed on GitHub Pages, with an owner-only manager for the certificate gallery.",
    stack: ["Vite", "TypeScript", "CSS", "GitHub Pages"],
    icon: "code",
    href: "https://github.com/BeniSpec/BenSpec_ProfessionalPortfolio_1",
    hrefLabel: "View source",
  },
  {
    title: "UI/UX Design Portfolio",
    kind: "Design work",
    categories: ["design"],
    summary:
      "Interface designs, wireframes and graphic design work created to build visual communication and user-experience skills.",
    stack: ["Figma", "Wireframes", "UI/UX"],
    icon: "layout",
  },
];
