export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  type: "Full-Time" | "Freelance" | "Contract";
  description: string[];
  skills: string[];
}

export interface CertificationItem {
  name: string;
  issuer: string;
  year: string;
  badgeColor: string;
  pdfPath: string;
}

export const RESUME_DATA = {
  name: "Franz Lyster L. Tagalogon",
  shortName: "Franz Lyster",
  title: "GHL Automation Specialist & Full-Stack Web Developer",
  summary:
    "GoHighLevel (GHL) Automation Specialist, Python Engineer, and Full-Stack Web Developer building speed-to-lead, appointment confirmation, and lead reactivation systems in GHL, AI pipelines in n8n and Python, and fast Next.js and WordPress websites.",
  education: {
    degree: "Bachelor of Science in Computer Engineering",
    school: "Jose Rizal Memorial State University - Main Campus",
    period: "2019 - 2023",
  },
  skills: {
    automation: [
      "GoHighLevel (GHL)",
      "GHL Workflows & Pipelines",
      "GHL Conversation AI",
      "Speed-to-Lead SMS",
      "AI Agents (Gemini / OpenAI)",
      "n8n Workflows",
      "Webhooks & REST APIs",
      "Cron Triggers",
    ],
    frontend: [
      "Next.js 14",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Technical SEO",
    ],
    wordpress: [
      "WordPress",
      "PHP",
      "Custom Theme Development",
      "Custom Plugin Development",
    ],
    backend: [
      "Python",
      "Python Automation & Scripting",
      "REST APIs & Webhooks",
      "Appwrite BaaS",
      "Supabase",
      "Serverless Functions",
      "Azure AI",
    ],
    devopsSecurity: [
      "Linux",
      "Git",
      "Vercel",
      "Google Cybersecurity",
      "Penetration Testing",
    ],
  },
  experience: [
    {
      role: "GoHighLevel (GHL) Automation Specialist",
      company: "Freelance, Agency & Local Business Clients",
      period: "2024 - Present (2+ yrs)",
      type: "Freelance",
      description: [
        "Built speed-to-lead workflows that fire personalized SMS within a second of quiz or form submission, tagging and prioritizing leads automatically.",
        "Deployed high-value consultation pipelines with prep emails, SMS confirmation requests, YES/RESCHEDULE reply branching, and 2-hour no-reply staff escalations.",
        "Configured GHL pipelines, Conversation AI lead qualification, tagging logic, and opportunity automation across client sub-accounts.",
      ],
      skills: [
        "GoHighLevel",
        "GHL Workflows",
        "Conversation AI",
        "SMS & Email Automation",
        "Pipeline Design",
      ],
    },
    {
      role: "Python Engineer",
      company: "Freelance & Contract",
      period: "2023 - Present",
      type: "Contract",
      description: [
        "Engineered Python automation scripts, webhook processors, and API integrations bridging CRMs, AI models, and third-party SaaS platforms.",
        "Built data-processing pipelines and backend services for automated reporting, payload validation, and AI-assisted workflows.",
        "Extended no-code and low-code stacks (GoHighLevel, n8n) with custom Python services where native connectors hit rate or logic limits.",
      ],
      skills: [
        "Python",
        "API Integrations",
        "Webhooks",
        "Data Pipelines",
        "AI Tooling",
      ],
    },
    {
      role: "Freelance Full-Stack Developer & Automation Engineer",
      company: "Self-Employed",
      period: "Sept 2022 - Present",
      type: "Freelance",
      description: [
        "Architected and deployed 5+ production web applications using Next.js, React, TypeScript, and Tailwind CSS.",
        "Built client websites on WordPress with custom PHP themes and plugins for local service businesses.",
        "Engineered autonomous n8n AI workflows connecting Gemini, OpenAI, Google Workspace, Slack, Appwrite, and custom webhooks.",
        "Delivered edge deployments on Vercel with strong Core Web Vitals and structured SEO foundations.",
      ],
      skills: ["Next.js", "WordPress", "PHP", "TypeScript", "n8n", "Appwrite"],
    },
    {
      role: "Systems & Operations Support Engineer",
      company: "JMC Power Depot / Haitek Logistics Services",
      period: "Aug 2023 - Aug 2025",
      type: "Full-Time",
      description: [
        "Maintained internal logistics infrastructure and system integrity for inbound and outbound record operations.",
        "Resolved network, software, and hardware incidents to keep daily operations running smoothly.",
        "Streamlined manual reporting by structuring internal operational data.",
      ],
      skills: [
        "System Administration",
        "Logistics Data Ops",
        "Network Troubleshooting",
        "Process Optimization",
      ],
    },
    {
      role: "Embedded Systems & Hardware Programmer",
      company: "Freelance",
      period: "Dec 2024 - Present",
      type: "Freelance",
      description: [
        "Programmed Arduino and embedded microcontrollers to interface with hardware sensors and run automated routines.",
        "Diagnosed low-level hardware and software faults to ensure stable operation.",
      ],
      skills: ["C/C++", "Arduino", "Hardware Diagnostics", "Embedded Logic"],
    },
  ] as ExperienceItem[],
  certifications: [
    {
      name: "Microsoft Certified: Azure AI Fundamentals",
      issuer: "Microsoft",
      year: "2026",
      badgeColor: "#4f8ef7",
      pdfPath: "/Azure%20AI%20Fundamentals.pdf",
    },
    {
      name: "Junior Penetration Tester",
      issuer: "TryHackMe",
      year: "2026",
      badgeColor: "#4f8ef7",
      pdfPath: "/THM-AWXZ12HKVE.pdf",
    },
    {
      name: "Google Cybersecurity Certificate",
      issuer: "Google",
      year: "2024",
      badgeColor: "#4f8ef7",
      pdfPath: "/GoogleCybersecurityCertificate_Badge20240729-7-i1k3wx.pdf",
    },
    {
      name: "Electronics Processing and Servicing",
      issuer: "TESDA",
      year: "2026",
      badgeColor: "#4f8ef7",
      pdfPath: "/NC.pdf",
    },
  ] as CertificationItem[],
};
