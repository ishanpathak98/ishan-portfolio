/**
 * Console chapter data.
 *
 * Every number in `kpis` comes from Ishan's resume. `load` and `logs` are
 * simulated telemetry for the interactive panel — the UI labels them as such,
 * so nothing here pretends to be a live production feed.
 */

export type ConsoleKpi = {
  label: string;
  value: string;
  note: string;
};

export type ConsoleStage = {
  id: string;
  name: string;
  tools: string;
  status: string;
  summary: string;
  kpis: ConsoleKpi[];
  logs: string[];
  /** Simulated throughput shape, 0–100. */
  load: number[];
};

export const consoleStages: ConsoleStage[] = [
  {
    id: "commit",
    name: "Commit",
    tools: "Git · Review",
    status: "clean",
    summary:
      "A change is versioned and read by someone else before it is allowed to move.",
    kpis: [
      { label: "Orchestrated DAGs", value: "300+", note: "Airflow, production, on EKS" },
      { label: "Workflow", value: "Git → PR", note: "reviewed before merge" },
      { label: "Automation", value: "Python · Bash", note: "scripts kept in the repo" },
    ],
    logs: [
      "git commit -m \"raise dag concurrency\"",
      "pr #128 opened · review requested",
      "checks queued · lint / typecheck / unit",
    ],
    load: [34, 41, 38, 52, 47, 60, 55, 63, 58, 71, 66, 74],
  },
  {
    id: "build",
    name: "Build",
    tools: "Jenkins · Docker",
    status: "building",
    summary:
      "Jenkins assembles the artifact once, Docker pins the runtime, and the same image travels onward.",
    kpis: [
      { label: "Deploy time", value: "70%", note: "faster after the Jenkins rework" },
      { label: "Build server", value: "Jenkins", note: "CI/CD described as code" },
      { label: "Runtime", value: "Docker", note: "identical from laptop to cluster" },
    ],
    logs: [
      "jenkins · build #412 started",
      "docker build -t api:412 .",
      "image pushed · digest 9f3ac1e",
    ],
    load: [48, 55, 62, 58, 70, 76, 68, 84, 79, 88, 81, 92],
  },
  {
    id: "scan",
    name: "Scan",
    tools: "SonarQube · Trivy",
    status: "gated",
    summary:
      "Quality and vulnerability gates run before a user can find the problem for me.",
    kpis: [
      { label: "Quality gate", value: "SonarQube", note: "fails the build, not the customer" },
      { label: "Images", value: "Trivy", note: "scanned before anything deploys" },
      { label: "Certifications", value: "02", note: "AWS SAA · CCSP" },
    ],
    logs: [
      "sonarqube · 0 new issues",
      "trivy · no HIGH / CRITICAL findings",
      "gate passed · 6.2s",
    ],
    load: [61, 58, 64, 60, 57, 66, 62, 59, 68, 63, 60, 67],
  },
  {
    id: "deploy",
    name: "Deploy",
    tools: "Argo CD · EKS",
    status: "healthy",
    summary:
      "Argo CD reconciles the cluster to the declared state. Nobody types kubectl apply on a Friday.",
    kpis: [
      { label: "Pipeline SLA", value: "99%", note: "300+ DAGs, continuously" },
      { label: "Orchestrator", value: "Argo CD", note: "declared state, reconciled" },
      { label: "Cluster", value: "Amazon EKS", note: "Kubernetes on AWS" },
    ],
    logs: [
      "argocd · sync api-prod",
      "rollout · 12/12 pods ready",
      "health check · /readyz 200",
    ],
    load: [72, 78, 74, 81, 86, 82, 90, 85, 92, 88, 94, 90],
  },
  {
    id: "observe",
    name: "Observe",
    tools: "Prometheus · Grafana",
    status: "steady",
    summary:
      "Metrics prove it worked. Dashboards, alerts and the pager — the part that keeps the promise.",
    kpis: [
      { label: "Infra spend", value: "−50%", note: "$10K → $5K per month" },
      { label: "Incidents", value: "350+", note: "handled per month" },
      { label: "Backups", value: "12h", note: "S3 retention window" },
    ],
    logs: [
      "prometheus · scrape ok · 41 targets",
      "grafana · dashboard published",
      "alert routing · pager clear",
    ],
    load: [83, 88, 85, 91, 87, 94, 90, 96, 92, 97, 93, 99],
  },
];
