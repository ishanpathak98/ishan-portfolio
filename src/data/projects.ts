/**
 * Projects. Facts come from the repositories themselves — descriptions and
 * READMEs on github.com/ishanpathak98 — never from guesswork. `repo` is null
 * only where there is no published URL, and the UI says so instead of
 * rendering a dead link.
 */

export type ProjectStatus = "shipped" | "in-progress" | "experiment";

export type ProjectDetail = {
  problem: string;
  approach: string;
  outcome: string;
};

export type Project = {
  id: string;
  name: string;
  /** Short sub-line: what it is, in five words or fewer. */
  kind: string;
  year: string;
  summary: string;
  stack: string[];
  /** null when there is no published remote yet. */
  repo: string | null;
  /** Shown when repo is null, so the absence is explained. */
  repoNote?: string;
  language?: string;
  status: ProjectStatus;
  /** Present on the one project written up in full. */
  detail?: ProjectDetail;
};

/**
 * The featured case study. Facts read from the Parakrami build itself
 * (README, docs/ARCHITECTURE.md, docs/ASSETS.md and content/site-content.json),
 * not from a live deployment: the repository is private and the old company
 * site is untouched.
 */
export const showcase = {
  id: "prakramis",
  name: "PRAKRAMiS Advisors",
  kicker: "Client work · website rebuild",
  year: "2026",
  summary:
    "A full rebuild of the marketing site for a firm of Chartered Accountants, ex-bankers and ex-MNC operators. One content source, ten static routes and a consultation path that works on a phone.",
  problem:
    "The firm's live site was one homepage. Every sub-page returned a 404, so four practice areas, 21 services and ten sectors had nowhere to live.",
  approach:
    "Next.js App Router with company facts held in one JSON file and typed lookups. A cinematic hero crossfades three locally hosted clips, then falls back to a poster for reduced motion, save-data and slow connections. Services and sectors became static template routes.",
  outcome:
    "Ten routes, an accessible consultation form validated with zod and delivered through Resend, a build-time QR code that opens that form, plus sitemap, robots and Organization JSON-LD built only from verified facts. Without an email key the form says so instead of faking success.",
  role: "Design and build",
  repoNote: "Private repository — code walkthrough on request.",
  stack: [
    "Next.js 16",
    "React 19",
    "TypeScript",
    "Tailwind CSS 4",
    "Motion",
    "React Three Fiber",
    "zod",
    "Resend",
  ],
  shots: [
    {
      src: "/showcase/prakramis-home.webp",
      alt: "Home page of the PRAKRAMiS Advisors site: a full-screen video of an advisor at work, the headline Capital. Clarity. Confidence., and a scan-to-book QR card.",
      caption: "Home — cinematic hero, three clips, scan-to-book card.",
    },
    {
      src: "/showcase/prakramis-services.webp",
      alt: "Expertise page: the heading Four practice areas, one capital conversation, above the first practice area, Corporate Finance and Fundraising.",
      caption: "Expertise — four practice areas across 21 services.",
    },
    {
      src: "/showcase/prakramis-about.webp",
      alt: "About page: the heading Chartered accountants, bankers and operators — under one roof, the firm statement and two buttons.",
      caption: "The firm — partners, principles and offices.",
    },
    {
      src: "/showcase/prakramis-contact.webp",
      alt: "Contact page: the heading A conversation is the shortest route to clarity, a phone number, an email address and the consultation form.",
      caption: "Contact — phone, email and the validated form.",
    },
  ],
} as const;

const GH = "https://github.com/ishanpathak98";

export const projects: Project[] = [
  {
    id: "jarvis",
    name: "JARVIS",
    kind: "God's Eye integration",
    year: "2025",
    summary:
      "A desktop assistant that acts on Windows, queries live geospatial data and keeps memory — with deny-by-default tool access.",
    stack: ["Python", "FastAPI", "MCP", "OpenJarvis", "DeepSeek", "SQLite"],
    repo: null,
    repoNote: "Repository not published yet — source lives locally.",
    status: "in-progress",
    detail: {
      problem:
        "A desktop assistant that can act on Windows, query live geospatial data and hold memory — without becoming a shell one prompt injection away from disaster.",
      approach:
        "An integration layer rather than a fork: OpenJarvis for orchestration, DeepSeek for inference, God's Eye View reached over MCP. Windows automation runs deny-by-default behind allowlists, argv-only subprocess calls and resolved-path file roots.",
      outcome:
        "Working local API and dashboard on 127.0.0.1, SQLite memory, audited tool calls, and unit plus integration tests with mocked transports and an injected MCP loader.",
    },
  },
  {
    id: "ai-sre-platform",
    name: "ai-sre-platform",
    kind: "AI-assisted SRE platform",
    year: "2026",
    summary:
      "The reliability platform JARVIS and the DevOps agent plug into: signals in, diagnosis and remediation out. Actively being built.",
    stack: ["Shell", "AWS", "Terraform", "Prometheus", "LLM agents"],
    repo: `${GH}/ai-sre-platform`,
    language: "Shell",
    status: "in-progress",
  },
  {
    id: "devops-agent",
    name: "Multi-Tool DevOps Agent",
    kind: "Detect, explain, remediate",
    year: "2025",
    summary:
      "Monitors CPU with Prometheus Node Exporter, catches a spike over 80% for two minutes, reads the logs in that window, and lets an LLM name the root cause — then restarts the service and reports to Slack.",
    stack: ["Python", "Prometheus", "OpenAI", "Ollama", "Terraform", "AWS"],
    repo: `${GH}/AI-powered-Multi-Tool-DevOps-Agent`,
    language: "Shell · Python",
    status: "shipped",
  },
  {
    id: "one-click-infra",
    name: "one-click-infra",
    kind: "One command, whole VPC",
    year: "2025",
    summary:
      "Terraform plus a Node API behind an ALB: two public and two private subnets, NAT gateway, an ASG with no public IPs, and SSM-only access. Deploy, test and destroy scripts included.",
    stack: ["Terraform", "AWS VPC", "ALB", "ASG", "Node.js", "SSM"],
    repo: `${GH}/one-click-infra`,
    language: "HCL",
    status: "shipped",
  },
  {
    id: "dummy-api-infra",
    name: "Dummy Data Generator API",
    kind: "Blue-green on ECS",
    year: "2025",
    summary:
      "Production-shaped infrastructure for a containerised Node API on AWS ECS: blue-green deploys, authentication, rate limiting, and the Terraform and Jenkins pipeline to run it.",
    stack: ["Terraform", "AWS ECS", "Docker", "Jenkins", "Node.js"],
    repo: `${GH}/Dummy-Data-Generator-API-Infrastructure`,
    language: "HCL",
    status: "shipped",
  },
  {
    id: "devsecops-cicd",
    name: "DEVSECOPS-CI-CD",
    kind: "Netflix clone, secured build",
    year: "2025",
    summary:
      "A React Netflix clone taken from commit to cluster through a Jenkins-led DevSecOps pipeline on AWS — the build fails on findings before anything ships.",
    stack: ["Jenkins", "SonarQube", "Trivy", "Docker", "Argo CD", "EKS"],
    repo: `${GH}/DEVSECOPS-CI-CD`,
    language: "TypeScript",
    status: "shipped",
  },
  {
    id: "three-tier-eks",
    name: "Three-Tier on EKS",
    kind: "GitOps end to end",
    year: "2024",
    summary:
      "DevSecOps three-tier application delivered with AWS EKS, Argo CD, Jenkins, Prometheus and Grafana — the reference build the later platform work grew out of.",
    stack: ["Amazon EKS", "Argo CD", "Jenkins", "Prometheus", "Grafana"],
    repo: `${GH}/End-to-End-CI-CD-Three-Tier-Project-Pipeline`,
    language: "JavaScript",
    status: "shipped",
  },
  {
    id: "reddit-clone",
    name: "Reddit Clone Deployment",
    kind: "Kubernetes from scratch",
    year: "2024",
    summary:
      "A Next.js Reddit clone containerised and deployed to Kubernetes locally with Minikube, wired for CI/CD, monitoring and logging rather than just a running pod.",
    stack: ["Docker", "Kubernetes", "Minikube", "CI/CD", "Monitoring"],
    repo: `${GH}/Reddit-Clone-Deployment`,
    language: "TypeScript",
    status: "shipped",
  },
  {
    id: "declarative-cicd",
    name: "Declarative CI/CD",
    kind: "Notes app, real pipeline",
    year: "2024",
    summary:
      "A React and Django notes app shipped by a declarative Jenkins pipeline on EC2, with Docker as the build agent and the whole flow described as code.",
    stack: ["Jenkins", "Docker", "Amazon EC2", "React", "Django"],
    repo: `${GH}/cicd-pipeline-declarative`,
    language: "JavaScript",
    status: "shipped",
  },
];

/** The rest of the account: smaller originals plus forks worth reading. */
export type MoreRepo = {
  name: string;
  note: string;
  repo: string;
  language?: string;
};

export const moreRepos: MoreRepo[] = [
  {
    name: "yaml-sum-to-s3-pipeline",
    note: "Jenkins reads environment data from YAML, Python sums it, the result lands in S3.",
    repo: `${GH}/yaml-sum-to-s3-pipeline`,
    language: "Python",
  },
  {
    name: "CI-CD-Pipeline-For-Multi-Tier-Application",
    note: "Containerised frontend and backend, deployed to Kubernetes on EKS.",
    repo: `${GH}/CI-CD-Pipeline-For-Multi-Tier-Application`,
    language: "JavaScript",
  },
  {
    name: "Automated-Deployment-on-EC2-with-K8s-and-Argo-CD",
    note: "Kubernetes and Argo CD on EC2, from the .NET side of the estate.",
    repo: `${GH}/Automated-Deployment-of-Scalable-Applications-on-AWS-EC2-with-Kubernetes-and-Argo-CD`,
    language: "C#",
  },
  {
    name: "CI-CD-Pipeline-For-Node-JS",
    note: "Jenkins pipeline for a Node.js service — build, image, deploy.",
    repo: `${GH}/CI-CD-Pipeline-For-Node-JS`,
    language: "EJS",
  },
  {
    name: "Orbit",
    note: "Windows batch launcher, kept deliberately small.",
    repo: `${GH}/Orbit`,
    language: "Batchfile",
  },

  {
    name: "gods-eye-view",
    note: "Spatial intelligence on a 3D globe — the data source JARVIS reaches over MCP.",
    repo: `${GH}/gods-eye-view`,
    language: "JavaScript",
  },
  {
    name: "reverse_eng",
    note: "Agentic reverse engineering, from app behaviour down to native binaries.",
    repo: `${GH}/reverse_eng`,
    language: "TypeScript",
  },
  {
    name: "devops-exercises",
    note: "Interview-grade reference across Linux, Kubernetes, Terraform and SRE.",
    repo: `${GH}/devops-exercises`,
  },
  {
    name: "k8s-500-prod-issues",
    note: "Field notes on the failures that only show up in production.",
    repo: `${GH}/k8s-500-prod-issues`,
  },
  {
    name: "robot-shop-eks-deployment",
    note: "Twelve microservices, three tiers, one EKS deployment to study.",
    repo: `${GH}/robot-shop-eks-deployment`,
  },
  {
    name: "Three-Tier-DevSecOps-MERN-Stack-Project",
    note: "MERN three-tier reference for the security-first pipeline pattern.",
    repo: `${GH}/Three-Tier-DevSecOps-MERN-Stack-Project`,
    language: "JavaScript",
  },
  {
    name: "CI-CD-Jenkins-Java-Application",
    note: "Jenkins with Docker agents, Argo CD and GitOps deployment to Kubernetes.",
    repo: `${GH}/CI-CD-Jenkins-Java-Application`,
  },
  {
    name: "Virtual-Browser",
    note: "Browser isolation experiment — useful when automating untrusted pages.",
    repo: `${GH}/Virtual-Browser`,
    language: "Go",
  },
];

export const githubProfile = {
  url: `${GH}`,
  handle: "ishanpathak98",
  publicRepos: 38,
  note: "38 public repositories — the nine below are the ones with something to show.",
};

/** Safe accessor for the featured card. */
export const featuredProject = projects[0];
