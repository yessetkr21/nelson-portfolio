import {
  Workflow,
  Database,
  BarChart3,
  Plug,
  ShieldCheck,
  Briefcase,
  Wrench,
  GitBranch,
  Bot,
  Network,
  LineChart,
  Smartphone,
  Code2,
  Server,
  Users,
  Headset,
  type LucideIcon,
} from "lucide-react";

export const profile = {
  name: "Nelson Córdoba",
  role: "Software Engineer · Quickbase Specialist",
  tagline:
    "I design and build business applications that streamline operations, automate workflows, and improve data visibility using Quickbase, Power Platform, and modern integration tools.",
  about:
    "Quickbase Developer focused on business process automation and low-code app development. I design relational data models, build automated workflows, and integrate external systems into scalable solutions that boost productivity and data accuracy.",
  location: "Medellín, Colombia",
  email: "necordoba22@email.com",
  linkedin: "linkedin.com/in/nelsoncordoba",
  linkedinUrl: "https://linkedin.com/in/nelsoncordoba",
};

export const stats = [
  { target: 2, suffix: "+", label: "Years Experience" },
  { target: 5, suffix: "+", label: "Apps Built" },
  { target: 10, suffix: "+", label: "Automations" },
];

export const services: { icon: LucideIcon; title: string; desc: string }[] = [
  { icon: Workflow, title: "Workflow Automation", desc: "Pipelines that remove manual, repetitive work end to end." },
  { icon: Database, title: "Quickbase Development", desc: "Custom low-code apps built on solid relational models." },
  { icon: BarChart3, title: "Dashboards & Reporting", desc: "Live operational visibility for fast decisions." },
  { icon: Plug, title: "API Integrations", desc: "Connecting Quickbase to the rest of your stack via REST." },
  { icon: ShieldCheck, title: "Roles & Permissions", desc: "Granular access control that keeps data safe." },
  { icon: Briefcase, title: "Process Improvement", desc: "Re-engineering operations for measurable gains." },
];

export const techStack: { icon: LucideIcon; name: string }[] = [
  { icon: Database, name: "Quickbase Development" },
  { icon: Wrench, name: "Quickbase Admin" },
  { icon: GitBranch, name: "Pipelines" },
  { icon: Bot, name: "Workflow Automation" },
  { icon: Network, name: "Data Modeling" },
  { icon: BarChart3, name: "Reports & Dashboards" },
  { icon: Plug, name: "REST APIs" },
  { icon: Network, name: "System Integration" },
  { icon: Workflow, name: "Power Automate" },
  { icon: Smartphone, name: "Power Apps" },
  { icon: LineChart, name: "Power BI" },
  { icon: Code2, name: "Microsoft 365" },
  { icon: Users, name: "Active Directory" },
  { icon: Headset, name: "IT Support L1/L2" },
  { icon: Code2, name: "JavaScript" },
  { icon: Code2, name: "HTML5" },
  { icon: Code2, name: "CSS3" },
  { icon: Server, name: "SQL" },
];

export const projects = [
  {
    title: "Help Desk Management System",
    image: "/project1.jpg",
    desc: "Centralized ticketing platform with automated assignment, SLA tracking, notifications and dashboards.",
    tech: ["Quickbase", "Pipelines", "Email Automation"],
    result: "Reduced response times by 40%",
    metric: "-40%",
    metricLabel: "response time",
  },
  {
    title: "HR One Employee Portal",
    image: "/project2.jpg",
    desc: "Employee self-service portal for vacations, certificates and payroll requests.",
    tech: ["Power Apps", "Power Automate", "SharePoint"],
    result: "Reduced HR manual workload by 50%",
    metric: "-50%",
    metricLabel: "manual work",
  },
  {
    title: "Inventory Management App",
    image: "/project3.jpg",
    desc: "Inventory control solution with supplier management and real-time stock alerts.",
    tech: ["Quickbase", "Reports", "Dashboards"],
    result: "Reduced stock discrepancies by 35%",
    metric: "-35%",
    metricLabel: "discrepancies",
  },
];

export const experience = [
  {
    role: "Quickbase Administrator",
    period: "2024 — Present",
    desc: "Designed and maintained business applications, automations, dashboards and reports.",
  },
  {
    role: "IT Support Specialist",
    period: "2024 — Present",
    desc: "Managed Microsoft 365, troubleshooting, user administration and technical support.",
  },
];

export const certifications = [
  "Quickbase App Foundations",
  "Quickbase App Builder",
];

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#skills", label: "Stack" },
  { href: "#projects", label: "Work" },
  { href: "#contact", label: "Contact" },
];

// editorial-only metadata (derived from real facts above)
export const meta = {
  first: "Nelson",
  last: "Córdoba",
  initials: "NC",
  discipline: "Low-code Systems Designer",
  available: true,
  base: "Medellín, CO",
  tz: "GMT−5",
  since: 2024,
};

// hero ticker — pulled from real specialties
export const tickerWords = [
  "Workflow Automation",
  "Quickbase",
  "Power Platform",
  "Data Modeling",
  "API Integrations",
  "Dashboards",
  "Process Design",
  "Low-code",
];
