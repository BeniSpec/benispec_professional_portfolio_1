import type { IconName } from "@/utils/icons";

export interface SkillItem {
  name: string;
  /** Shown with a dashed outline so visitors can see what you are still learning. */
  learning?: boolean;
}

export interface SkillGroup {
  title: string;
  blurb: string;
  icon: IconName;
  items: SkillItem[];
}

/** Edit this list to change the Skills section. Only list what you can discuss in an interview. */
export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Data Analytics",
    blurb: "Turning raw data into clear, validated findings.",
    icon: "chart",
    items: [
      { name: "Python (Pandas, NumPy)" },
      { name: "Exploratory data analysis" },
      { name: "Data cleaning" },
      { name: "Statistical analysis" },
      { name: "Data visualisation" },
      { name: "Microsoft Excel" },
      { name: "Power BI", learning: true },
      { name: "SQL optimisation", learning: true },
    ],
  },
  {
    title: "Data Science & XAI",
    blurb: "Models that perform well and can explain themselves.",
    icon: "cpu",
    items: [
      { name: "scikit-learn" },
      { name: "Regression & classification" },
      { name: "Feature engineering" },
      { name: "Model evaluation" },
      { name: "OpenCV" },
      { name: "Grad-CAM" },
      { name: "Jupyter Notebook" },
      { name: "ML deployment", learning: true },
    ],
  },
  {
    title: "Mobile & Full-Stack",
    blurb: "Shipping models and data inside real applications.",
    icon: "smartphone",
    items: [
      { name: "FastAPI & REST APIs" },
      { name: "PostgreSQL & MySQL" },
      { name: "JavaScript & TypeScript" },
      { name: "HTML & CSS" },
      { name: "Java (OOP)" },
      { name: "Flutter & Dart" },
    ],
  },
  {
    title: "Design & Tools",
    blurb: "Clean interfaces and a tidy, version-controlled workflow.",
    icon: "layout",
    items: [
      { name: "Figma (wireframes)" },
      { name: "UI/UX design" },
      { name: "Git & GitHub" },
      { name: "GitHub Pages & Vite" },
      { name: "VS Code" },
      { name: "Postman" },
    ],
  },
];
