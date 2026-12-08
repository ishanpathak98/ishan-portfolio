/**
 * Work history. Each role is a "cluster" the camera flies to in chapter 03.
 * Metrics are the resume's own numbers; `metric` drives CountUp, which only
 * animates while the chapter is in view (Phase 3).
 */

export type Metric = {
  /** Numeric part, used by CountUp. */
  value: number;
  prefix?: string;
  suffix?: string;
  /** Full sentence, already including the number — read as text, never split. */
  label: string;
};

export type Role = {
  id: string;
  company: string;
  title: string;
  period: string;
  /** Space-separated positions along the timeline, 0 = earliest. */
  order: number;
  summary: string;
  /** What I changed, each line outcome-first. */
  highlights: string[];
  metrics: Metric[];
  stack: string[];
};

export const roles: Role[] = [
  {
    id: "paytm",
    company: "Paytm",
    title: "DevOps Engineer",
    period: "Jan 2026 — Jun 2026",
    order: 2,
    summary:
      "Analytics platform reliability: Airflow on EKS, plus LLM agents that do the first pass of the boring parts.",
    highlights: [
      "Monitor 300+ Airflow DAGs and OLAP workflows against a 99% availability SLA.",
      "Built AI/LLM agents that root-cause and optimise SQL queries before a human opens the ticket.",
      "Generate OLAP and DAG scaffolding with AI, cutting development time by 80%.",
      "Run the orchestration layer on Amazon EKS with capacity and upgrade ownership.",
    ],
    metrics: [
      { value: 300, suffix: "+", label: "300+ Airflow DAGs under monitoring" },
      { value: 99, suffix: "%", label: "99% availability SLA held" },
      { value: 80, suffix: "%", label: "80% less dev time on new OLAP and DAG work" },
    ],
    stack: ["Airflow", "Amazon EKS", "Kubernetes", "Python", "LLM agents"],
  },
  {
    id: "welcomescreen",
    company: "WelcomeScreen",
    title: "DevOps Engineer",
    period: "2025",
    order: 1,
    summary:
      "Streaming-side infrastructure: Kafka workflows across three TV platforms, with backups and metrics that had to exist before launch.",
    highlights: [
      "Shipped Kafka-driven workflows spanning Roku, Android TV and Apple TV clients.",
      "Moved builds to Jenkins, making deploys 70% faster.",
      "Scheduled 12-hour database backups to S3 with restore paths tested, not assumed.",
      "Instrumented services with Prometheus metrics for platform-level visibility.",
      "Standardised multi-environment PostgreSQL with RBAC, SSL and zero-downtime migrations.",
    ],
    metrics: [
      { value: 70, suffix: "%", label: "70% faster deploys after the Jenkins migration" },
      { value: 12, suffix: "h", label: "12-hour backup cadence to S3" },
      { value: 3, label: "3 TV platforms covered by one Kafka workflow" },
    ],
    stack: ["Kafka", "Jenkins", "PostgreSQL", "Prometheus", "AWS S3"],
  },
  {
    id: "accenture",
    company: "Accenture",
    title: "Cloud & DevOps Engineer",
    period: "2022 — 2024",
    order: 0,
    summary:
      "Where the fundamentals were built: CI/CD migrations, monitoring that paid for itself, and an on-call rota measured in hundreds of incidents.",
    highlights: [
      "Rebuilt Grafana monitoring and cut infrastructure cost 50%, from $10K to $5K a month.",
      "Migrated Jenkins and the surrounding CI/CD estate to a maintainable pipeline setup.",
      "Handled 350+ incidents a month across client environments.",
      "Hardened AWS IAM policies, tightening least-privilege access across accounts.",
    ],
    metrics: [
      { value: 50, suffix: "%", label: "50% cut in monitoring spend" },
      { value: 350, suffix: "+", label: "350+ incidents handled per month" },
    ],
    stack: ["Grafana", "Jenkins", "AWS IAM", "Prometheus", "Bash"],
  },
];
