/**
 * Single source of truth for identity, contact, skills and certifications.
 * Every string here comes from Ishan's resume. Nothing invented.
 */

export type NavItem = { id: string; label: string; index: string };

export type SkillGroup = {
  id: string;
  title: string;
  /** One line on why this group exists in the story. */
  note: string;
  items: string[];
};

export type Certification = {
  id: string;
  name: string;
  issuer: string;
  year?: string;
};

export type ContactLink = {
  label: string;
  value: string;
  href: string;
};

export const profile = {
  name: "Ishan Pathak",
  firstName: "Ishan",
  role: "DevOps Engineer",
  location: "Bangalore, India",
  years: "3+",
  /** Outcome-led, first person, no buzzwords. */
  headline: "I keep systems shipping.",
  intro:
    "Three years of CI/CD, Kubernetes and cloud infrastructure. I have owned pipelines, platforms and the on-call pager — and moved deploys, costs and postmortems in the right direction.",
  /** The PDF in public/resume — the same file Ishan sends to recruiters. */
  resume: {
    url: "/resume/Ishan-Pathak-Resume.pdf",
    label: "Résumé (PDF)",
  },
  /** Short line used under the 3D scene / footer. */
  standing:
    "Most recently at Paytm, running 300+ Airflow pipelines on EKS for analytics workloads.",
  contact: {
    email: "ishaanpathak94@gmail.com",
    links: [
      {
        label: "GitHub",
        value: "github.com/ishanpathak98",
        href: "https://github.com/ishanpathak98",
      },
      {
        label: "LinkedIn",
        value: "linkedin.com/in/ishan-pathak98",
        href: "https://www.linkedin.com/in/ishan-pathak98",
      },
      {
        label: "Email",
        value: "ishaanpathak94@gmail.com",
        href: "mailto:ishaanpathak94@gmail.com",
      },
    ] satisfies ContactLink[],
  },
  /** Chapter list — drives nav + scroll progress labels. */
  chapters: [
    { id: "hero", label: "Intro", index: "01" },
    { id: "pipeline", label: "Pipeline", index: "02" },
    { id: "console", label: "Console", index: "03" },
    { id: "experience", label: "Experience", index: "04" },
    { id: "projects", label: "Projects", index: "05" },
    { id: "contact", label: "Contact", index: "06" },
  ] satisfies NavItem[],
} as const;

export const skillGroups: SkillGroup[] = [
  {
    id: "delivery",
    title: "Delivery",
    note: "Builds, scans and releases that run without me watching.",
    items: ["Jenkins", "Argo CD", "SonarQube", "Trivy"],
  },
  {
    id: "runtime",
    title: "Runtime",
    note: "Containers and clusters, from local compose to EKS.",
    items: ["Docker", "Kubernetes", "Amazon EKS"],
  },
  {
    id: "cloud",
    title: "Cloud & IaC",
    note: "Infrastructure declared in code and reviewed like code.",
    items: ["AWS", "Terraform", "DigitalOcean"],
  },
  {
    id: "observability",
    title: "Observability & data",
    note: "Metrics, dashboards and the pipelines that feed them.",
    items: ["Prometheus", "Grafana", "Airflow"],
  },
  {
    id: "languages",
    title: "Languages",
    note: "The glue: automation scripts and platform tooling.",
    items: ["Python", "Bash"],
  },
  {
    id: "ai",
    title: "AI tooling",
    note: "LLM agents wired into the platform, not bolted on.",
    items: ["Claude Code", "Codex", "LLM agents"],
  },
];

export const certifications: Certification[] = [
  {
    id: "aws-saa",
    name: "AWS Certified Solutions Architect – Associate",
    issuer: "Amazon Web Services",
  },
  {
    id: "ccsp",
    name: "Certified Cyber Security Professional",
    issuer: "US Council",
  },
];
