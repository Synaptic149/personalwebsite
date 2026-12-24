import type { Discipline } from "@/config/work";

export interface Service {
  /** Matches a discipline, so the service can link to the work it produced. */
  key: Discipline;
  title: string;
  /** One line on the homepage list. */
  summary: string;
  /** A paragraph on the services page. */
  description: string;
  deliverables: string[];
  /** The project whose cover floats beside this service on hover. */
  project: string;
}

export const services: Service[] = [
  {
    key: "identity",
    title: "Electrical Engineering",
    summary: "From digital logic and circuit prototyping to hands-on hardware troubleshooting.",
    description:
      "Designing, analyzing, and testing foundational electrical and digital systems from first principles—covering everything from Boolean logic and breadboard assembly to diagnostics, thermal management, and hardware optimization.",
    deliverables: [
      "Digital logic & circuit design",
      "Breadboard prototyping & testing",
      "Component-level debugging",
      "Thermal & power optimization",
      "Technical lab documentation",
    ],
    project: "halden",
  },
  {
    key: "digital",
    title: "Web & Systems Operations",
    summary: "Static web deployments, containerized workflows, and local-first tooling.",
    description:
      "Building, deploying, and maintaining fast static websites and reliable Linux/Docker environments—from Git-based CI/CD pipelines and domain configuration to self-hosted automation and technical troubleshooting.",
    deliverables: [
      "Static site development (Astro, HTML/CSS)",
      "Git & deployment workflows (Vercel, DNS)",
      "Docker & Linux (WSL2) environments",
      "Local automation & system integration",
      "Technical documentation & handoffs",
    ],
    project: "lumio",
  },
  {
    key: "packaging",
    title: "Outreach & Coordination",
    summary: "Campus event logistics, student engagement, and structured team operations.",
    description:
      "Planning and running outreach initiatives, coordinating student government tabling and events, and keeping teams organized with clear documentation and tracking workflows.",
    deliverables: [
      "Event & tabling coordination",
      "Student & community outreach",
      "Task & schedule tracking (Teams/Lists)",
      "Promotional asset design",
      "Operational documentation",
    ],
    project: "kitebird",
  },
  {
    key: "campaign",
    title: "3D CAD Modeling",
    summary: "Custom parametric parts and 3D-printable designs in Autodesk Fusion.",
    description:
      "Turning real-world measurements and constraints into clean, tolerance-checked CAD models ready for 3D printing or fabrication—available for freelance commissions.",
    deliverables: [
      "Parametric modeling (Autodesk Fusion)",
      "Custom mounts, brackets & inserts",
      "Print tolerance & clearance checks",
      "STL & STEP exports",
      "Fit-check revisions",
    ],
    project: "veldt",
  },
  {
    key: "spatial",
    title: "Video Editing",
    summary: "Tight, well-paced reels and promotional cuts in DaVinci Resolve.",
    description:
      "Cutting raw footage into clean, engaging edits with balanced pacing, color grading, and crisp audio—available for freelance post-production work.",
    deliverables: [
      "Timeline editing (DaVinci Resolve)",
      "Short-form reels & social cuts",
      "Promotional & event edits",
      "Color grading & audio cleanup",
      "Platform-ready exports",
    ],
    project: "ostra",
  },
];