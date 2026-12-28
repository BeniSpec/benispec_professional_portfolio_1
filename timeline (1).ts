import type { IconName } from "@/utils/icons";

export interface TimelineItem {
  date: string;
  title: string;
  org: string;
  text?: string;
  icon: IconName;
  /** Highlights the entry as current. */
  current?: boolean;
}

/** Oldest first. Edit this list to update the Journey section. */
export const TIMELINE: TimelineItem[] = [
  {
    date: "Mar 2025 – Mar 2028 (expected)",
    title: "BSc Computer Science (Honours)",
    org: "Albukhary International University (AIU)",
    text: "Studying data structures and algorithms, databases, mobile application development, AI and cryptography. Recipient of the Aspire Leadership Award.",
    icon: "graduation",
    current: true,
  },
  {
    date: "Oct 2025 – Present",
    title: "General Member, 3 Zero Club",
    org: "AIU",
    text: "Contributed to Zero Poverty, Zero Unemployment and Zero Carbon outreach campaigns with an international student cohort.",
    icon: "users",
    current: true,
  },
  {
    date: "2026 · Completed",
    title: "Data Science Programme",
    org: "ALX",
    text: "Python, statistics, data analysis and machine learning fundamentals, including an end-to-end data prediction project.",
    icon: "chart",
  },
  {
    date: "May – Jul 2026",
    title: "Aspire Leaders Program",
    org: "Aspire Institute",
    text: "Leadership development and systems thinking.",
    icon: "award",
  },
  {
    date: "2026 – Present",
    title: "Final Year Project: FingerBlood",
    org: "AIU",
    text: "Leading computer vision, explainability and the backend of an explainable-AI mobile app.",
    icon: "cpu",
    current: true,
  },
  {
    date: "Now",
    title: "Online Internships",
    org: "CodeAlpha & DecodeLabs",
    text: "Virtual internships that add practical, hands-on project experience.",
    icon: "briefcase",
    current: true,
  },
];
