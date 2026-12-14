"use client";

import React, { useMemo, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  FolderGit2,
  Code2,
  Globe,
  Layers,
  Briefcase,
  Mail,
  Phone,
  X,
} from "lucide-react";

type TrackKey = "master" | "ai" | "cloud" | "fullstack";
type ProjectFilter = "All" | "AI / GenAI" | "AWS & Security" | "Full-Stack";
type GalleryFilter = "All" | "AWS & Cloud" | "AI & Lab" | "Stage & Portrait";

interface ResumeTrack {
  id: TrackKey;
  label: string;
  badge: string;
  roleTitle: string;
  summary: string;
  highlights: string[];
}

interface ExperienceItem {
  role: string;
  org: string;
  period: string;
  location: string;
  tag: string;
  image?: string;
  imageCaption?: string;
  points: string[];
}

interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectFilter, "All">;
  badge: string;
  stack: string[];
  points: string[];
  flow: string[];
  github: string;
  live?: string;
}

interface GalleryItem {
  src: string;
  title: string;
  eventTag: string;
  dateOrContext: string;
  category: Exclude<GalleryFilter, "All">;
  description: string;
}

const RESUME_TRACKS: Record<TrackKey, ResumeTrack> = {
  master: {
    id: "master",
    label: "All-in-One Master",
    badge: "1-Page ATS",
    roleTitle: "GenAI & Agentic AI Engineer | Python Full-Stack Developer | AWS Cloud & DevOps",
    summary:
      "B.Tech CSE ('27) undergraduate based in Pune building Generative AI microservices, Python full-stack applications, and serverless AWS cloud security systems.",
    highlights: [
      "SAHARA: FastAPI GenAI microservice & React/Node.js/MongoDB wellness platform achieving 86.44% crisis recall on 120-message benchmark.",
      "IAM Guard AI Auditor v2.0: Event-driven AWS Lambda + Amazon Bedrock policy auditor with 0-100 risk scoring & least-privilege diffs.",
      "Nagpur Pulse: 2nd Prize at Viksit Nagpur Hackathon 2026 - XGBoost + TreeSHAP explainable traffic risk & patrol dispatch API.",
    ],
  },
  ai: {
    id: "ai",
    label: "AI / GenAI Eng.",
    badge: "LLMs & RAG",
    roleTitle: "AI / GenAI Engineer & Software Developer | Python | LLMs | FastAPI | RAG",
    summary:
      "Specializing in Generative AI, Agentic AI workflows, RAG pipelines, explainable ML (XGBoost, TreeSHAP), computer vision (PyTorch ResNet18), and tested FastAPI services.",
    highlights: [
      "Multi-turn GenAI clinical risk assessment (PHQ-9/GAD-7) with deterministic fallback responses and Pytest test suites.",
      "AI Fellow @ Handshake AI: RLHF preference ranking, rubric design, terminal CLI benchmarks, and English/Hindi/Marathi evaluation.",
      "180-hour Microsoft, Nirmaan & Redington AI/ML Intensive Program + IndiaAI & TCS iON YUVA AI for All.",
    ],
  },
  cloud: {
    id: "cloud",
    label: "AWS Cloud + AI",
    badge: "Serverless & IaC",
    roleTitle: "AWS Cloud & AI Engineer | Serverless | Amazon Bedrock | DevOps | Cloud Security",
    summary:
      "AWS Academy certified builder designing serverless architectures, automated IAM security guardrails, Docker/ECS/ALB workflows, Terraform IaC, and CI/CD pipelines.",
    highlights: [
      "Real-time IAM JSON policy auditing on AWS Lambda + Amazon Bedrock with Boto3 remediation diffs and Zero-Trust controls.",
      "Codewrkx AWS Graduate Cloud Skills Accelerator: Terraform, VPC, Docker, Amazon ECS, ALB, and GitHub Actions CI/CD.",
      "AWS Academy Graduate (Cloud Foundations & Cloud Architecting) + 4x EduSkills/AWS virtual internships.",
    ],
  },
  fullstack: {
    id: "fullstack",
    label: "Python Full-Stack",
    badge: "FastAPI & React",
    roleTitle: "Python Full-Stack & Cloud Developer | FastAPI | React | Node.js | SQL | AWS",
    summary:
      "Hands-on full-stack developer building RESTful APIs, relational/NoSQL databases (PostgreSQL, MongoDB, DynamoDB, SQLite), JWT refresh-token auth, and responsive UIs.",
    highlights: [
      "Co-Founder @ AsvaTech: React/TypeScript frontend, FastAPI backend with founders-only admin dashboard, and mobile re-commerce/QR platform.",
      "JWT authentication with refresh-token rotation, bcrypt hashing, rate limiting, CORS, and automated Pytest suites.",
      "Training in Python Full Stack at QSpiders (Wakad, Pune) alongside active client & hackathon deployments.",
    ],
  },
};

const EXPERIENCES: ExperienceItem[] = [
  {
    role: "Co-Founder & Full-Stack / Cloud Lead",
    org: "AsvaTech",
    period: "Nov 2026 - Present",
    location: "Pune / Remote",
    tag: "Venture",
    points: [
      "Co-founded a 4-person virtual-first software development, cloud, and AI automation agency delivering web and client platforms.",
      "Architected React/TypeScript frontend, FastAPI backend with founders-only admin controls, and mobile re-commerce + QR verification workflows.",
    ],
  },
  {
    role: "AI Fellow & Model Evaluation Specialist",
    org: "Handshake AI",
    period: "Jul 2026 - Present",
    location: "Remote",
    tag: "RLHF & Eval",
    points: [
      "Perform RLHF preference ranking, LLM quality evaluation, rubric creation, and terminal CLI benchmark tasks.",
      "Conduct cross-lingual model evaluation across English, Hindi, and Marathi.",
    ],
  },
  {
    role: "Python Full Stack Trainee",
    org: "QSpiders",
    period: "Nov 2026 - Present",
    location: "Wakad, Pune",
    tag: "Full-Stack",
    points: [
      "Hands-on training in Python backend development, SQL database querying, REST APIs, and full-stack software workflows.",
    ],
  },
  {
    role: "AWS Graduate Cloud Skills Accelerator",
    org: "Codewrkx",
    period: "Oct 2026",
    location: "Cohort",
    tag: "AWS & Terraform",
    image: "/images/aws-community.jpg",
    imageCaption: "AWS Community Day Nagpur 2026",
    points: [
      "Built production Terraform infrastructure, VPC layouts, Dockerized services, Amazon ECS + ALB setups, and GitHub Actions CI/CD.",
    ],
  },
  {
    role: "AI/ML Intensive Trainee & Capstone",
    org: "Microsoft, Nirmaan & Redington Foundation",
    period: "Jul 2026",
    location: "180-Hr Program",
    tag: "AI / ML",
    image: "/images/microsoft-ai.jpg",
    imageCaption: "Microsoft AI Learning Center",
    points: [
      "Completed 180 hours of intensive AI/ML training plus a 60-hour applied machine learning capstone project.",
    ],
  },
  {
    role: "4x Virtual Cloud & AI Intern",
    org: "EduSkills, AWS Academy & AWS Educate",
    period: "Jul 2024 - Mar 2026",
    location: "Remote",
    tag: "4x Cohorts",
    image: "/images/aws-student.jpg",
    imageCaption: "AWS Student Community Day Nagpur",
    points: [
      "AI-Powered Cloud Engineer (Grade O), Data Engineering (Grade A), Web Full Stack Developer (Grade P), and Cloud Foundations (Grade D).",
    ],
  },
];

const PROJECTS: ProjectItem[] = [
  {
    id: "sahara",
    title: "SAHARA - Safety-Aware AI Mental Healthcare Platform",
    subtitle: "Full-stack wellness web platform & FastAPI GenAI microservice with deterministic crisis guardrails.",
    category: "AI / GenAI",
    badge: "IFGSCET-2026 Paper - 86.44% Recall",
    stack: ["Python", "FastAPI", "React", "Node.js", "Express.js", "MongoDB", "Generative AI", "JWT", "Pytest"],
    points: [
      "Built full-stack wellness workflows with mood tracking, PHQ-9/GAD-7 clinical screening, journaling, and scheduling.",
      "Engineered an async FastAPI GenAI microservice reaching 86.44% crisis detection recall on a 120-message evaluation set with deterministic fallback guardrails.",
      "Implemented JWT auth with refresh-token rotation, bcrypt hashing, rate limiting, CORS, and Pytest test suites.",
    ],
    flow: [
      "React / Node.js + Express Client",
      "JWT Auth & Rate Limiter Middleware",
      "FastAPI GenAI & Crisis Classifier",
      "Deterministic Safety Fallback + MongoDB",
    ],
    github: "https://github.com/abhaypatle",
  },
  {
    id: "iam-guard",
    title: "IAM Guard AI Auditor v2.0",
    subtitle: "Serverless AWS Lambda & Amazon Bedrock security engine enforcing Zero-Trust IAM governance.",
    category: "AWS & Security",
    badge: "Serverless + Bedrock",
    stack: ["Python", "AWS Lambda", "Amazon Bedrock", "IAM", "Boto3", "Terraform", "Serverless"],
    points: [
      "Architected an event-driven AWS Lambda pipeline parsing and auditing IAM policy JSON documents in real time via Amazon Bedrock.",
      "Computed 0-100 security risk scores to flag wildcard permissions, privilege escalation paths, and policy gaps.",
      "Generated least-privilege IAM policy templates with side-by-side diffs using Boto3.",
    ],
    flow: [
      "IAM Policy Event / JSON Input",
      "AWS Lambda Audit Worker",
      "Amazon Bedrock Risk Reasoning (0-100)",
      "Boto3 Least-Privilege Diff Output",
    ],
    github: "https://github.com/abhaypatle",
  },
  {
    id: "nagpur-pulse",
    title: "Nagpur Pulse - Real-Time Traffic Risk & Dispatch Engine",
    subtitle: "Explainable XGBoost + TreeSHAP geospatial risk API for dynamic police patrol allocation.",
    category: "AI / GenAI",
    badge: "2nd Prize - Viksit Nagpur Hackathon 2026",
    stack: ["Python", "XGBoost", "TreeSHAP", "FastAPI", "Scikit-Learn", "Geospatial Analytics"],
    points: [
      "Processed historical accident logs, speed variance, and weather data into structured junction risk features.",
      "Trained a multivariate XGBoost model paired with TreeSHAP explanations for transparent risk inspection.",
      "Served low-latency asynchronous FastAPI endpoints for real-time patrol allocation dashboards.",
    ],
    flow: [
      "Traffic, Weather & Incident Data",
      "Feature ETL & XGBoost Risk Model",
      "TreeSHAP Factor Attribution",
      "Async FastAPI Dispatch Endpoints",
    ],
    github: "https://github.com/abhaypatle",
  },
  {
    id: "plant-ai",
    title: "AI Plant Identifier & Automated Diagnostic Portal",
    subtitle: "Fine-tuned ResNet18 computer vision web app with Top-5 confidence analytics and PDF reports.",
    category: "AI / GenAI",
    badge: "PyTorch ResNet18 + PDF",
    stack: ["Python", "PyTorch", "ResNet18", "Computer Vision", "Streamlit Cloud"],
    points: [
      "Fine-tuned a ResNet18 CNN to classify plant species and leaf diseases with Top-5 confidence rankings.",
      "Deployed an interactive Streamlit Cloud web portal that generates downloadable diagnostic PDF reports.",
    ],
    flow: [
      "Uploaded Leaf Image",
      "Image Preprocessing & ResNet18 Inference",
      "Top-5 Confidence Ranking",
      "Automated Diagnostic PDF Report",
    ],
    github: "https://github.com/abhaypatle",
  },
  {
    id: "architect-ai",
    title: "ArchitectAI - Multi-Agent Codebase & Security Copilot",
    subtitle: "Enterprise multi-agent codebase review and security copilot built at Build with IBM Bob Hack Day.",
    category: "AWS & Security",
    badge: "IBM Bob Hack Day 2026",
    stack: ["Python", "Multi-Agent AI", "LLM Orchestration", "Static Analysis"],
    points: [
      "Built multi-agent workflows to inspect repository structure, identify security risks, and suggest actionable fixes.",
      "Submitted during Build with IBM Bob Hack Day at Ramdeobaba University, Nagpur (Oct 2026).",
    ],
    flow: [
      "Repository & Config Scan",
      "Architecture Agent + Security Agent",
      "Vulnerability & Pattern Synthesis",
      "Remediation Report",
    ],
    github: "https://github.com/abhaypatle",
  },
  {
    id: "library-3d",
    title: "LIBRARY-3D (Avani Library 3D)",
    subtitle: "Interactive 3D digital library web application with persistent catalog backend.",
    category: "Full-Stack",
    badge: "3D Web + SQLite",
    stack: ["Interactive 3D Web", "Node.js", "SQLite", "Vercel", "Render"],
    points: [
      "Created an interactive 3D library experience on Vercel connected to a Node.js and SQLite backend on Render.",
    ],
    flow: [
      "3D Library Scene (Vercel)",
      "REST API Calls",
      "Node.js + SQLite Catalog Store (Render)",
    ],
    github: "https://github.com/abhaypatle",
    live: "https://library-3d-frontend.vercel.app/",
  },
];

const SKILL_GROUPS: Record<string, { name: string; context: string }[]> = {
  "GenAI & ML": [
    { name: "Generative AI & Agentic Workflows", context: "SAHARA, ArchitectAI, LangChain / LangGraph" },
    { name: "RAG & Prompt Engineering", context: "Context retrieval & safety guardrails" },
    { name: "LLM Evaluation & RLHF", context: "Handshake AI Fellow & HAI Rubrics Academy" },
    { name: "XGBoost, Scikit-Learn & TreeSHAP", context: "Nagpur Pulse (2nd Prize Hackathon)" },
    { name: "PyTorch & Computer Vision (ResNet18)", context: "AI Plant Identifier & PDF diagnostics" },
  ],
  "AWS Cloud & DevOps": [
    { name: "AWS Lambda, API Gateway & S3", context: "Serverless event-driven pipelines" },
    { name: "Amazon Bedrock & Boto3", context: "IAM Guard AI Auditor v2.0" },
    { name: "EC2, VPC, RDS, DynamoDB, ECS & ALB", context: "Codewrkx Cloud Accelerator & AWS Academy" },
    { name: "Terraform & Docker", context: "Infrastructure as Code & containerization" },
    { name: "Git, GitHub Actions & Linux", context: "CI/CD automation & server administration" },
  ],
  "Python & Full-Stack": [
    { name: "Python & FastAPI", context: "Async APIs, AI microservices & automation" },
    { name: "React, TypeScript & Next.js", context: "AsvaTech & interactive web apps" },
    { name: "Node.js & Express.js", context: "SAHARA & LIBRARY-3D backend services" },
    { name: "SQL, PostgreSQL, MongoDB & SQLite", context: "Relational & document data modeling" },
  ],
  "Security & Testing": [
    { name: "JWT & Refresh-Token Rotation", context: "Session security & token lifecycle" },
    { name: "IAM Policy Auditing & Zero-Trust", context: "Least-privilege enforcement & diffs" },
    { name: "OWASP Controls & Rate Limiting", context: "API hardening & abuse protection" },
    { name: "Pytest & Unit/Integration Testing", context: "Automated backend verification" },
  ],
};

const GALLERY_ITEMS: GalleryItem[] = [
  {
    src: "/images/blazer.jpg",
    title: "Executive Blazer Portrait",
    eventTag: "Cover Profile",
    dateOrContext: "2026",
    category: "Stage & Portrait",
    description: "Formal charcoal blazer portrait used in the hero introduction.",
  },
  {
    src: "/images/aws-community.jpg",
    title: "AWS Community Day Nagpur 2026",
    eventTag: "AWS User Group Nagpur",
    dateOrContext: "26 Sep 2026",
    category: "AWS & Cloud",
    description: "Attending AWS Community Day Nagpur alongside Coralogix, Persistent, and Grafana Labs.",
  },
  {
    src: "/images/aws-student.jpg",
    title: "AWS Student Community Day Nagpur",
    eventTag: "Student Builders",
    dateOrContext: "1 Aug 2026",
    category: "AWS & Cloud",
    description: "At AWS Student Community Day Nagpur connecting with student cloud builders.",
  },
  {
    src: "/images/microsoft-ai.jpg",
    title: "Microsoft & Nirmaan AI Learning Center",
    eventTag: "180-Hr AI/ML Program",
    dateOrContext: "Jul 2026",
    category: "AI & Lab",
    description: "At the Artificial Intelligence Learning Center during the Microsoft & Nirmaan intensive track.",
  },
  {
    src: "/images/jetson-lab.jpg",
    title: "NVIDIA Jetson & Ubuntu Linux Lab",
    eventTag: "Hardware & CLI",
    dateOrContext: "Lab Session",
    category: "AI & Lab",
    description: "Working with Ubuntu Linux terminal output and embedded Jetson hardware in the lab.",
  },
  {
    src: "/images/podium-blazer.jpg",
    title: "Technical Talk at TGPCET Podium",
    eventTag: "TGPCET Nagpur",
    dateOrContext: "Stage Presentation",
    category: "Stage & Portrait",
    description: "Speaking at the Tulsiramji Gaikwad-Patil College of Engineering & Technology podium.",
  },
  {
    src: "/images/pitch-panel.jpg",
    title: "Project & Hackathon Evaluation Pitch",
    eventTag: "Panel Walkthrough",
    dateOrContext: "Team & Jury",
    category: "Stage & Portrait",
    description: "Presenting project architecture and live demos to the evaluation panel.",
  },
  {
    src: "/images/podium-formal.jpg",
    title: "Academic Seminar - TGPCET Nagpur",
    eventTag: "TGPCET Podium",
    dateOrContext: "Seminar Briefing",
    category: "Stage & Portrait",
    description: "Delivering a technical seminar session at TGPCET, Nagpur.",
  },
  {
    src: "/images/aws-swag.jpg",
    title: "AWS Community Day Builder Kit",
    eventTag: "AWS Swag & Badge",
    dateOrContext: "Sep 2026",
    category: "AWS & Cloud",
    description: "AWS Community Day attendee pass, AWS builder shirt, and cloud service stickers.",
  },
];

export default function PortfolioPage() {
  const [selectedTrack, setSelectedTrack] = useState<TrackKey>("master");
  const [projectFilter, setProjectFilter] = useState<ProjectFilter>("All");
  const [galleryFilter, setGalleryFilter] = useState<GalleryFilter>("All");
  const [activeSkillTab, setActiveSkillTab] = useState<string>("GenAI & ML");
  const [activeFlowProject, setActiveFlowProject] = useState<ProjectItem | null>(null);
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [transformMode, setTransformMode] = useState<0 | 1 | 2>(0);

  const { scrollYProgress } = useScroll();
  const yLayerOne = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const yLayerTwo = useTransform(scrollYProgress, [0, 1], [0, 65]);
  const rotateLayer = useTransform(scrollYProgress, [0, 1], [0, 18]);

  const currentResume = RESUME_TRACKS[selectedTrack];

  const filteredProjects = useMemo(() => {
    if (projectFilter === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.category === projectFilter);
  }, [projectFilter]);

  const filteredGallery = useMemo(() => {
    if (galleryFilter === "All") return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((g) => g.category === galleryFilter);
  }, [galleryFilter]);

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(key);
    setTimeout(() => setCopiedField(null), 1800);
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#060913] text-slate-100 selection:bg-sky-500/30 selection:text-sky-200">
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div
          className="absolute inset-0 opacity-35"
          style={{
            backgroundImage: "radial-gradient(rgba(148, 163, 184, 0.16) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        <motion.div
          animate={{
            opacity: transformMode === 0 ? 0.42 : 0.14,
            scale: transformMode === 0 ? 1.06 : 0.94,
          }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
          style={{ y: yLayerOne }}
          className="absolute -top-32 -left-24 h-[460px] w-[460px] rounded-full bg-sky-500/25 blur-[130px]"
        />

        <motion.div
          animate={{
            opacity: transformMode === 1 ? 0.44 : 0.16,
            scale: transformMode === 1 ? 1.08 : 0.96,
          }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
          style={{ y: yLayerTwo }}
          className="absolute top-1/3 -right-24 h-[480px] w-[480px] rounded-full bg-indigo-500/25 blur-[135px]"
        />

        <motion.div
          animate={{
            opacity: transformMode === 2 ? 0.42 : 0.15,
            scale: transformMode === 2 ? 1.05 : 0.95,
          }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
          className="absolute -bottom-32 left-1/4 h-[440px] w-[440px] rounded-full bg-emerald-500/20 blur-[130px]"
        />

        <motion.div
          style={{ rotate: rotateLayer }}
          animate={{
            rotateZ: transformMode === 0 ? 6 : transformMode === 1 ? 38 : 72,
            scale: transformMode === 1 ? 1.04 : 1,
          }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
          className="absolute top-28 right-[8%] hidden h-64 w-64 rounded-3xl border border-sky-400/15 bg-sky-400/[0.02] lg:block"
        />
        <motion.div
          animate={{
            rotateZ: transformMode === 0 ? -12 : transformMode === 1 ? -45 : -82,
            borderRadius: transformMode === 2 ? "9999px" : "24px",
          }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
          className="absolute bottom-24 left-[6%] hidden h-52 w-52 border border-indigo-400/15 bg-indigo-400/[0.02] lg:block"
        />
      </div>

      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#060913]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
          <a href="#top" className="flex items-center gap-2.5 font-semibold tracking-tight">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-sky-400/30 bg-sky-500/10 text-xs font-bold text-sky-300">
              AP
            </span>
            <span className="text-sm text-white sm:text-base">Abhay Rajesh Patle</span>
          </a>

          <nav className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
            <a href="#experience" className="transition hover:text-sky-300">Experience</a>
            <a href="#projects" className="transition hover:text-sky-300">Projects</a>
            <a href="#skills" className="transition hover:text-sky-300">Skills</a>
            <a href="#gallery" className="transition hover:text-sky-300">Events &amp; Lab</a>
            <a href="#contact" className="transition hover:text-sky-300">Contact</a>
          </nav>

          <button
            onClick={() => setResumeModalOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500 px-3.5 py-2 text-xs font-medium text-slate-950 transition hover:bg-sky-400 sm:text-sm"
          >
            <FileText className="h-4 w-4" />
            <span>Resumes (4)</span>
          </button>
        </div>
      </header>

      <main id="top" className="relative z-10 mx-auto max-w-6xl px-5">
        <section className="grid grid-cols-1 items-center gap-10 pt-12 pb-16 lg:grid-cols-12 lg:pt-16 lg:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="space-y-6 lg:col-span-7"
          >
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-slate-700/80 bg-slate-900/70 px-3.5 py-1.5 text-xs text-slate-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span>Pune, Maharashtra</span>
              <span className="text-slate-600">|</span>
              <span>B.Tech CSE &apos;27</span>
              <span className="text-slate-600">|</span>
              <span className="text-sky-300">AI Fellow @ Handshake AI</span>
              <span className="text-slate-600">|</span>
              <span className="text-amber-300">Co-Founder @ AsvaTech</span>
            </div>

            <div className="space-y-3">
              <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
                Abhay Rajesh Patle
              </h1>
              <p className="text-base font-medium text-sky-300 sm:text-lg">
                {currentResume.roleTitle}
              </p>
              <p className="max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                {currentResume.summary}
              </p>
            </div>

            <div className="space-y-2.5 rounded-2xl border border-slate-800/90 bg-slate-900/60 p-4 backdrop-blur-md">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Select Tailored 1-Page ATS Resume Track</span>
                <span className="rounded bg-slate-800 px-2 py-0.5 text-slate-300">
                  {currentResume.badge}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {(Object.keys(RESUME_TRACKS) as TrackKey[]).map((key) => {
                  const item = RESUME_TRACKS[key];
                  const active = selectedTrack === key;
                  return (
                    <button
                      key={key}
                      onClick={() => setSelectedTrack(key)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                        active
                          ? "bg-sky-500 text-slate-950 shadow-sm"
                          : "border border-slate-800 bg-slate-950/70 text-slate-300 hover:border-slate-700 hover:text-white"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
              >
                <span>Explore Projects</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <button
                onClick={() => setResumeModalOpen(true)}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-2.5 text-sm font-medium text-white transition hover:border-sky-400/60"
              >
                <Download className="h-4 w-4 text-sky-300" />
                <span>View / Print {currentResume.label}</span>
              </button>

              <a
                href="https://github.com/abhaypatle"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900/70 px-3.5 py-2.5 text-sm text-slate-300 transition hover:border-slate-700 hover:text-white"
              >
                <Code2 className="h-4 w-4" />
                <span>GitHub</span>
              </a>

              <a
                href="https://linkedin.com/in/abhay-patle-9622162aa"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900/70 px-3.5 py-2.5 text-sm text-slate-300 transition hover:border-slate-700 hover:text-white"
              >
                <Briefcase className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>

              <a
                href="https://asvatech-site.vercel.app"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3.5 py-2.5 text-sm text-amber-200 transition hover:border-amber-400/60"
              >
                <Globe className="h-4 w-4" />
                <span>AsvaTech</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-sm rounded-3xl border border-slate-800 bg-slate-900/75 p-3 shadow-2xl backdrop-blur-xl">
              <div className="overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-950">
                <img
                  src="/images/blazer.jpg"
                  alt="Abhay Rajesh Patle in formal blazer"
                  className="aspect-[4/4.6] w-full object-cover object-top"
                />
              </div>
              <div className="mt-3 flex items-center justify-between px-1 pb-1">
                <div>
                  <p className="text-sm font-semibold text-white">Abhay Rajesh Patle</p>
                  <p className="text-xs text-slate-400">AWS Cloud | GenAI | FastAPI &amp; React</p>
                </div>
                <span className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-300">
                  CSE &apos;27
                </span>
              </div>
            </div>
          </motion.div>
        </section>

        <section className="grid grid-cols-2 gap-3.5 pb-16 sm:grid-cols-4">
          <div className="rounded-2xl border border-slate-800/90 bg-slate-900/65 p-4 backdrop-blur-md">
            <p className="text-2xl font-bold text-sky-300">86.44%</p>
            <p className="mt-1 text-xs font-medium text-white">Crisis Detection Recall</p>
            <p className="mt-0.5 text-xs text-slate-400">SAHARA 120-msg benchmark</p>
          </div>
          <div className="rounded-2xl border border-slate-800/90 bg-slate-900/65 p-4 backdrop-blur-md">
            <p className="text-2xl font-bold text-amber-300">2nd Prize</p>
            <p className="mt-1 text-xs font-medium text-white">Viksit Nagpur Hackathon 2026</p>
            <p className="mt-0.5 text-xs text-slate-400">Nagpur Pulse | VNIT &amp; RTMNU</p>
          </div>
          <div className="rounded-2xl border border-slate-800/90 bg-slate-900/65 p-4 backdrop-blur-md">
            <p className="text-2xl font-bold text-emerald-300">IFGSCET-2026</p>
            <p className="mt-1 text-xs font-medium text-white">Research Paper Co-Author</p>
            <p className="mt-0.5 text-xs text-slate-400">Safety-Aware AI Wellness</p>
          </div>
          <div className="rounded-2xl border border-slate-800/90 bg-slate-900/65 p-4 backdrop-blur-md">
            <p className="text-2xl font-bold text-indigo-300">4x Cohorts</p>
            <p className="mt-1 text-xs font-medium text-white">AWS &amp; Cloud Internships</p>
            <p className="mt-0.5 text-xs text-slate-400">AWS Academy Certified</p>
          </div>
        </section>

        <section id="experience" className="scroll-mt-20 py-14">
          <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-sky-400">
                Experience &amp; Training
              </p>
              <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
                Roles, Ventures &amp; Accelerators
              </h2>
            </div>
            <p className="text-xs text-slate-400 sm:text-sm">
              Hands-on engineering across AI evaluation, cloud infrastructure &amp; full-stack builds.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {EXPERIENCES.map((exp) => (
              <div
                key={`${exp.org}-${exp.role}`}
                className="flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-slate-900/65 p-5 backdrop-blur-md transition hover:border-slate-700"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-md border border-sky-400/25 bg-sky-500/10 px-2.5 py-0.5 text-xs font-medium text-sky-300">
                      {exp.tag}
                    </span>
                    <span className="text-xs text-slate-400">{exp.period}</span>
                  </div>

                  <h3 className="mt-3 text-lg font-semibold text-white">{exp.role}</h3>
                  <p className="text-sm font-medium text-slate-300">
                    {exp.org} <span className="text-slate-500">| {exp.location}</span>
                  </p>

                  <ul className="mt-3 space-y-2 text-sm text-slate-300">
                    {exp.points.map((pt, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {exp.image && (
                  <div className="mt-4 flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-950/70 p-2.5">
                    <img
                      src={exp.image}
                      alt={exp.imageCaption || exp.org}
                      className="h-12 w-16 shrink-0 rounded-lg object-cover"
                    />
                    <p className="text-xs text-slate-300">{exp.imageCaption}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="scroll-mt-20 py-14">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-sky-400">
                Selected Work
              </p>
              <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
                Projects &amp; Systems
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {(["All", "AI / GenAI", "AWS & Security", "Full-Stack"] as ProjectFilter[]).map(
                (tab) => (
                  <button
                    key={tab}
                    onClick={() => setProjectFilter(tab)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                      projectFilter === tab
                        ? "bg-sky-500 text-slate-950"
                        : "border border-slate-800 bg-slate-900/70 text-slate-300 hover:border-slate-700"
                    }`}
                  >
                    {tab}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {filteredProjects.map((proj) => (
              <div
                key={proj.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-slate-900/65 p-5 backdrop-blur-md transition hover:border-slate-700"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-300">
                      {proj.badge}
                    </span>
                    <span className="text-xs text-slate-400">{proj.category}</span>
                  </div>

                  <h3 className="mt-3 text-lg font-semibold text-white">{proj.title}</h3>
                  <p className="mt-1 text-sm text-slate-300">{proj.subtitle}</p>

                  <ul className="mt-3 space-y-1.5 text-sm text-slate-300">
                    {proj.points.map((pt, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {proj.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-800 bg-slate-950/80 px-2 py-0.5 text-xs text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-slate-800/80 pt-3.5">
                  <button
                    onClick={() => setActiveFlowProject(proj)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-sky-500/30 bg-sky-500/10 px-3 py-1.5 text-xs font-medium text-sky-300 transition hover:bg-sky-500/20"
                  >
                    <Layers className="h-3.5 w-3.5" />
                    <span>System Flow</span>
                  </button>

                  <a
                    href={proj.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-950/70 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-slate-700 hover:text-white"
                  >
                    <FolderGit2 className="h-3.5 w-3.5" />
                    <span>GitHub</span>
                  </a>

                  {proj.live && (
                    <a
                      href={proj.live}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-950/70 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-slate-700 hover:text-white"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="skills" className="scroll-mt-20 py-14">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-sky-400">
                Technical Stack
              </p>
              <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
                Tools &amp; Core Competencies
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {Object.keys(SKILL_GROUPS).map((group) => (
                <button
                  key={group}
                  onClick={() => setActiveSkillTab(group)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                    activeSkillTab === group
                      ? "bg-sky-500 text-slate-950"
                      : "border border-slate-800 bg-slate-900/70 text-slate-300 hover:border-slate-700"
                  }`}
                >
                  {group}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {SKILL_GROUPS[activeSkillTab]?.map((skill) => (
              <div
                key={skill.name}
                className="rounded-2xl border border-slate-800/90 bg-slate-900/65 p-4 backdrop-blur-md"
              >
                <p className="text-sm font-semibold text-white">{skill.name}</p>
                <p className="mt-1 text-xs text-slate-400">{skill.context}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="gallery" className="scroll-mt-20 py-14">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-sky-400">
                Community, Lab &amp; Stage
              </p>
              <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
                Events, Labs &amp; Highlights (9)
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {(
                ["All", "AWS & Cloud", "AI & Lab", "Stage & Portrait"] as GalleryFilter[]
              ).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setGalleryFilter(tab)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                    galleryFilter === tab
                      ? "bg-sky-500 text-slate-950"
                      : "border border-slate-800 bg-slate-900/70 text-slate-300 hover:border-slate-700"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredGallery.map((item) => (
              <button
                key={item.src}
                onClick={() => setLightboxItem(item)}
                className="group overflow-hidden rounded-2xl border border-slate-800/90 bg-slate-900/65 text-left backdrop-blur-md transition hover:border-sky-400/50"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-slate-950">
                  <img
                    src={item.src}
                    alt={item.title}
                    className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                    <span className="font-medium text-sky-300">{item.eventTag}</span>
                    <span>{item.dateOrContext}</span>
                  </div>
                  <h3 className="mt-1.5 text-sm font-semibold text-white">{item.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="py-14">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-800/90 bg-slate-900/65 p-6 backdrop-blur-md">
              <div className="flex items-center gap-2 text-sky-300">
                <Award className="h-5 w-5" />
                <h2 className="text-lg font-semibold text-white">
                  Achievements, Research &amp; Certifications
                </h2>
              </div>
              <ul className="mt-4 space-y-3 text-sm text-slate-300">
                <li>
                  <span className="font-semibold text-white">Research Paper (IFGSCET-2026):</span>{" "}
                  Co-author, &ldquo;SAHARA: A Safety-Aware Architecture for AI-Assisted Mental Wellness Support.&rdquo;
                </li>
                <li>
                  <span className="font-semibold text-white">Hackathon:</span> 2nd Prize at Viksit
                  Nagpur Hackathon 2026 for Nagpur Pulse (Jan Manthan Foundation, RTMNU &amp; VNIT Nagpur).
                </li>
                <li>
                  <span className="font-semibold text-white">AWS Credentials:</span> AWS Academy
                  Graduate (Cloud Foundations &amp; Cloud Architecting), 10 AWS Educate Digital Badges,
                  AWS Emerging Talent Community (2023).
                </li>
                <li>
                  <span className="font-semibold text-white">AI &amp; Assessments:</span> IndiaAI &amp;
                  TCS iON YUVA AI for All (Dec 2026), Kiro Buildathon Finalist, Axlero Solutions 50/50
                  Web Dev Assessment, FutureSkills Prime.
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-800/90 bg-slate-900/65 p-6 backdrop-blur-md">
              <div className="flex items-center gap-2 text-sky-300">
                <BookOpen className="h-5 w-5" />
                <h2 className="text-lg font-semibold text-white">Education</h2>
              </div>
              <div className="mt-4 space-y-4 text-sm text-slate-300">
                <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
                  <p className="font-semibold text-white">
                    B.Tech in Computer Science &amp; Engineering (2023 - 2027)
                  </p>
                  <p className="mt-0.5 text-slate-400">
                    Tulsiramji Gaikwad-Patil College of Engineering &amp; Technology (TGPCET), Nagpur
                  </p>
                  <p className="mt-1 text-xs font-medium text-sky-300">
                    CGPA: 8.5 | SGPA: 8.3
                  </p>
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
                  <p className="font-semibold text-white">
                    Higher Secondary Certificate (HSC, Science) (2022 - 2023)
                  </p>
                  <p className="mt-0.5 text-slate-400">
                    Late Khushal Kapse Junior College, Gondia
                  </p>
                  <p className="mt-1 text-xs font-medium text-emerald-300">Score: 71.50%</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <footer
          id="contact"
          className="scroll-mt-20 border-t border-slate-800/90 pt-12 pb-16"
        >
          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-slate-800/90 bg-slate-900/65 p-6 backdrop-blur-md md:flex-row md:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-sky-400">
                Contact
              </p>
              <h2 className="mt-1 text-2xl font-bold text-white">Get in Touch</h2>
              <p className="mt-1 text-sm text-slate-400">
                Open to AI / GenAI, AWS Cloud, and Python Full-Stack roles in Pune &amp; Bengaluru.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => handleCopy("abhaypatle99@gmail.com", "email")}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-950/80 px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-sky-400"
              >
                <Mail className="h-4 w-4 text-sky-300" />
                <span>abhaypatle99@gmail.com</span>
                {copiedField === "email" ? (
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                ) : (
                  <Copy className="h-3.5 w-3.5 text-slate-400" />
                )}
              </button>

              <button
                onClick={() => handleCopy("+91 9356867020", "phone")}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-950/80 px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-sky-400"
              >
                <Phone className="h-4 w-4 text-sky-300" />
                <span>+91 9356867020</span>
                {copiedField === "phone" ? (
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                ) : (
                  <Copy className="h-3.5 w-3.5 text-slate-400" />
                )}
              </button>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-3 text-xs text-slate-400 sm:flex-row">
            <p>(c) {new Date().getFullYear()} Abhay Rajesh Patle. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <a href="https://github.com/abhaypatle" target="_blank" rel="noreferrer" className="hover:text-white">
                GitHub
              </a>
              <a href="https://linkedin.com/in/abhay-patle-9622162aa" target="_blank" rel="noreferrer" className="hover:text-white">
                LinkedIn
              </a>
              <a href="https://asvatech-site.vercel.app" target="_blank" rel="noreferrer" className="hover:text-white">
                AsvaTech
              </a>
            </div>
          </div>
        </footer>
      </main>

      <div className="fixed right-4 bottom-4 z-40 flex items-center gap-1.5 rounded-full border border-slate-700/90 bg-slate-950/90 p-1.5 text-xs shadow-xl backdrop-blur-md">
        <span className="px-2 text-[11px] text-slate-400">4D Field:</span>
        {[0, 1, 2].map((mode) => (
          <button
            key={mode}
            onClick={() => setTransformMode(mode as 0 | 1 | 2)}
            className={`h-7 w-7 rounded-full font-medium transition ${
              transformMode === mode
                ? "bg-sky-500 text-slate-950"
                : "text-slate-300 hover:bg-slate-800"
            }`}
          >
            {mode + 1}
          </button>
        ))}
      </div>

      <AnimatePresence>
        {activeFlowProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="w-full max-w-lg rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-sky-300">System Flow</p>
                  <h3 className="mt-1 text-lg font-bold text-white">
                    {activeFlowProject.title}
                  </h3>
                </div>
                <button
                  onClick={() => setActiveFlowProject(null)}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-5 space-y-2.5">
                {activeFlowProject.flow.map((step, idx) => (
                  <div
                    key={step}
                    className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-2.5 text-sm text-slate-200"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-500/15 text-xs font-semibold text-sky-300">
                      {idx + 1}
                    </span>
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {lightboxItem && (
          <div
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
                <div>
                  <p className="text-sm font-semibold text-white">{lightboxItem.title}</p>
                  <p className="text-xs text-slate-400">
                    {lightboxItem.eventTag} | {lightboxItem.dateOrContext}
                  </p>
                </div>
                <button
                  onClick={() => setLightboxItem(null)}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="bg-slate-950">
                <img
                  src={lightboxItem.src}
                  alt={lightboxItem.title}
                  className="max-h-[70vh] w-full object-contain"
                />
              </div>
              <div className="p-4 text-xs text-slate-300">{lightboxItem.description}</div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {resumeModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
                <div>
                  <p className="text-xs font-medium text-sky-300">ATS Resume Preview</p>
                  <h3 className="mt-1 text-xl font-bold text-white">
                    Abhay Rajesh Patle - {currentResume.label}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-400">
                    +91 9356867020 | abhaypatle99@gmail.com | Pune, Maharashtra
                  </p>
                </div>
                <button
                  onClick={() => setResumeModalOpen(false)}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {(Object.keys(RESUME_TRACKS) as TrackKey[]).map((key) => (
                  <button
                    key={key}
                    onClick={() => setSelectedTrack(key)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                      selectedTrack === key
                        ? "bg-sky-500 text-slate-950"
                        : "border border-slate-800 bg-slate-950 text-slate-300"
                    }`}
                  >
                    {RESUME_TRACKS[key].label}
                  </button>
                ))}
              </div>

              <div className="mt-5 space-y-4 rounded-xl border border-slate-800 bg-slate-950/70 p-5 text-sm text-slate-200">
                <div>
                  <p className="font-semibold text-sky-300">{currentResume.roleTitle}</p>
                  <p className="mt-1.5 leading-relaxed text-slate-300">
                    {currentResume.summary}
                  </p>
                </div>

                <ul className="space-y-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {currentResume.highlights.map((h, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex justify-end gap-3">
                <button
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
                >
                  <Download className="h-4 w-4" />
                  <span>Print / Save as PDF</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

