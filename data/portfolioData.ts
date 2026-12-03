export type AutomationCategory = "AI/LLM" | "CRM & Ops";

export interface WebProject {
  id: string;
  title: string;
  category: string;
  description: string;
  liveUrl: string;
  githubUrl?: string;
  techStack: string[];
  highlights: string[];
  image?: string;
  metrics?: Array<{ value: string; label: string }>;
}

export interface AutomationWorkflow {
  id: string;
  title: string;
  category: AutomationCategory;
  description: string;
  trigger: string;
  flowNodes: string[];
  metricBadge: string;
  samplePayload: string;
  screenshot?: string;
  video?: string;
  workflowFile?: string;
  githubUrl?: string;
}

export const BOOKING_URL = "https://cal.com/franzlysert/callwfranz";
export const PRIMARY_CTA_LABEL = "Book a discovery call";

export const WEB_PROJECTS: WebProject[] = [
  {
    id: "takers-daily",
    title: "Takers Daily",
    category: "Coffee Shop E-Commerce",
    description:
      "Specialty coffee storefront built to showcase signature drinks, simplify mobile menu browsing, and guide customers through a fast ordering and checkout flow.",
    liveUrl: "https://takers-daily.vercel.app/",
    githubUrl: "https://github.com/8kshj1jh44/TakersDaily",
    techStack: ["Next.js", "Tailwind CSS", "TypeScript", "E-Commerce"],
    image: "/projects/takers-daily.webp",
    highlights: [
      "Signature drinks and filterable menu catalog",
      "Fast mobile ordering and cart flow",
      "Sub-second page loads with edge rendering",
    ],
    metrics: [
      { value: "0.9s", label: "Avg. page load" },
      { value: "98", label: "Lighthouse score" },
      { value: "+32%", label: "Cart completion" },
    ],
  },
  {
    id: "discover-oroq",
    title: "Discover Oroq",
    category: "Tourism & Local Discovery",
    description:
      "Curated regional discovery platform connecting visitors to local attractions, cultural landmarks, and destination guides across Oroquieta City.",
    liveUrl: "https://discover-oroq.vercel.app/",
    githubUrl: "https://github.com/8kshj1jh44/TouristSpotsOroq",
    techStack: ["Next.js", "Tailwind CSS", "TypeScript", "Location Feeds"],
    image: "/projects/discover-oroq.webp",
    highlights: [
      "Structured destination and landmark guides",
      "Interactive location discovery cards",
      "Responsive media galleries optimized for mobile",
    ],
    metrics: [
      { value: "+48%", label: "Spot page visits" },
      { value: "96", label: "Lighthouse score" },
      { value: "1.3s", label: "Avg. page load" },
    ],
  },
  {
    id: "care-appliance",
    title: "Care Appliance",
    category: "WordPress Service Business",
    description:
      "Custom WordPress site for Care Appliance Aircon Trading, a direct dealer, installer, and service center in Oroquieta City showcasing window and split-type aircons with direct call and Messenger repair booking.",
    liveUrl: "https://careappliance.gt.tc/",
    techStack: [
      "WordPress",
      "PHP",
      "Custom Theme",
      "Custom Plugins",
      "Responsive Design",
      "SEO",
    ],
    image: "/projects/care-appliance.jpg",
    highlights: [
      "Branded aircon catalog with transparent pricing",
      "Direct phone and Facebook Messenger inquiry flow",
      "Local installer and service-center trust sections",
    ],
  },
  {
    id: "identify-snakes-ph",
    title: "Identify Snakes in PH",
    category: "WordPress Educational Guide",
    description:
      "An educational WordPress field guide to Philippine snake species, designed around a clear visual identification flow from landing page to individual species profiles.",
    liveUrl: "https://identifysnakesinph.freedev.app/",
    githubUrl: "https://github.com/8kshj1jh44/Snake-Website-",
    techStack: [
      "WordPress",
      "PHP",
      "Custom Theme",
      "Custom Plugins",
      "Responsive Design",
      "SEO",
    ],
    image: "/projects/identify-snakes-ph.jpg",
    highlights: [
      "Guided species identification flow",
      "Accessible, beginner-friendly reference layout",
      "High-impact imagery and structured SEO taxonomy",
    ],
  },
];

export const AUTOMATION_WORKFLOWS: AutomationWorkflow[] = [
  {
    id: "ghl-speed-to-lead",
    title: "GHL Speed-to-Lead: Quiz to Booking",
    screenshot: "/n8n/GHL - Speed to Lead.png",
    video: "/n8n/GHL - Speed to Lead.mp4",
    category: "CRM & Ops",
    description:
      "GoHighLevel workflow that fires the instant a lead submits a quiz: tags and prioritizes the opportunity, qualifies their concern via Conversation AI, and texts a personalized SMS within a second to book straight from the thread.",
    trigger: "Quiz Submitted (GHL)",
    flowNodes: [
      "Quiz Submitted Trigger",
      "Update Opportunity",
      "Add Priority Tags",
      "Conversation AI Qualification",
      "Qualified -> SMS + Book",
      "Price Inquiry -> Follow-up SMS",
      "Internal Team Alert",
    ],
    metricBadge: "First touch in < 1s",
    samplePayload:
      '{\n  "contact_name": "Maya Torres",\n  "quiz": "Med Spa Skin Assessment",\n  "skin_primary_concern": "Acne & Active Breakouts",\n  "tags": ["speed-to-lead", "high-priority"],\n  "first_sms": "Hi Maya, this is the clinic assistant. Based on your quiz, the acne program is the best fit. Would Tuesday at 10:30 work?",\n  "reply": "Yes, book it",\n  "appointment": { "status": "confirmed", "slot": "Tue 10:30" }\n}',
  },
  {
    id: "ghl-high-value-consultation",
    title: "GHL High-Value Consultation: Confirm & Rebook",
    screenshot: "/n8n/GHL - High Value Consultation.png",
    video: "/n8n/GHL - High Value Consultation.mp4",
    category: "CRM & Ops",
    description:
      "GoHighLevel no-show prevention pipeline for booked consultations. Updates the opportunity stage, sends a prep email, asks for SMS confirmation, branches on YES or RESCHEDULE, and escalates to staff after a 2-hour no-reply timeout.",
    trigger: "Appointment Status (GHL)",
    flowNodes: [
      "Appointment Booked Trigger",
      "Update Pipeline Stage",
      "Send Prep Email",
      "SMS Confirmation Request",
      "Wait for Reply (2h Timeout)",
      "YES -> Confirmed",
      "RESCHEDULE -> Rebook Link",
      "No Reply -> Staff Escalation",
    ],
    metricBadge: "Cuts consultation no-shows",
    samplePayload:
      '{\n  "appointment": { "date": "Tue 10:30", "type": "Consultation", "status": "booked" },\n  "prep_email_subject": "Quick prep for your consultation",\n  "confirmation_sms": "Reply YES to confirm, or RESCHEDULE for a new time.",\n  "reply": "YES",\n  "outcome": "confirmed",\n  "followup_sms": "You are confirmed. See you Tuesday at 10:30."\n}',
  },
  {
    id: "dental-chatbot-booking",
    title: "AI Dental Booking Chatbot",
    screenshot: "/n8n/Dental Chatbot.png",
    video: "/n8n/dental-chatbot-film.mp4",
    workflowFile: "/n8n/Dental Chatbot Remade.json",
    githubUrl: "https://github.com/8kshj1jh44/Dental-Chatbot-n8n",
    category: "AI/LLM",
    description:
      "Gemini-powered virtual receptionist built in n8n that gathers patient details, checks live Google Calendar availability, reserves the slot, logs the booking to Google Sheets, and notifies the dentist by email.",
    trigger: "Chat Message Received",
    flowNodes: [
      "Chat Trigger",
      "AI Agent (Gemini)",
      "Parse Booking JSON",
      "Check Calendar Availability",
      "Create Calendar Event",
      "Append to Google Sheets",
      "Email Dentist",
    ],
    metricBadge: "24/7 instant booking",
    samplePayload:
      '{\n  "first_name": "Maria",\n  "last_name": "Santos",\n  "age": 32,\n  "procedure": "Teeth Cleaning",\n  "appointment_date": "2026-09-10",\n  "appointment_time": "10:00 AM",\n  "contact_number": "09171234567",\n  "available": true,\n  "start": { "dateTime": "2026-09-10T10:00:00+08:00" },\n  "status": "confirmed"\n}',
  },
  {
    id: "inbox-ai-triage",
    title: "Automated Customer Inbox AI Triage",
    screenshot: "/n8n/Automated Customer Inbox AI Triage Workflow.png",
    video: "/n8n/inbox-triage-film.mp4",
    workflowFile: "/n8n/Automated Customer Inbox AI Triage Workflow.json",
    category: "AI/LLM",
    description:
      "Validates and deduplicates incoming customer emails via webhook, classifies them with a Gemini AI Agent (Billing, Scheduling, Support, Refund), drafts a response with a confidence score, and escalates sensitive or low-confidence tickets to Sheets and Slack.",
    trigger: "Webhook / New Email",
    flowNodes: [
      "Webhook Trigger",
      "Validate & Dedupe (Code)",
      "AI Triage Agent (Gemini)",
      "Parse Triage JSON",
      "Confidence & Category Check",
      "Log to Google Sheets",
      "Slack Escalation Alert",
    ],
    metricBadge: "Auto-triages every ticket",
    samplePayload:
      '{\n  "message_id": "msg_8f3k2a",\n  "sender": "maria@brightdental.com",\n  "subject": "Refund for duplicate charge",\n  "category": "Refund Request",\n  "confidence": 95,\n  "human_review_needed": true,\n  "draft_response": "Hi Maria, thanks for flagging this. We are reviewing the duplicate charge now."\n}',
  },
  {
    id: "client-onboarding",
    title: "Client Onboarding System",
    screenshot: "/n8n/Client Onboarding.png",
    video: "/n8n/client-onboarding-film.mp4",
    workflowFile: "/n8n/Client Onboarding System.json",
    githubUrl: "https://github.com/8kshj1jh44/n8n-Projects",
    category: "CRM & Ops",
    description:
      "Zero-touch agency onboarding triggered on new-client signup: creates a structured Google Drive hub and brand-kit subfolder, logs the project in Google Sheets, emails the welcome pack with the Drive link, and posts a Slack kickoff alert.",
    trigger: "Webhook / New Client",
    flowNodes: [
      "Webhook Trigger",
      "Create Drive Hub Folder",
      "Create Brand Kit Subfolder",
      "Append to Project Tracker",
      "Welcome Email (Gmail)",
      "Slack Team Alert",
    ],
    metricBadge: "Zero-touch kickoff",
    samplePayload:
      '{\n  "client_name": "Elena Cruz",\n  "company": "Northstar Dental Group",\n  "email": "elena@northstardental.com",\n  "tier": "Growth",\n  "drive_hub_id": "1AbCdEfGhIjKlMnOpQrStUvWxYz",\n  "status": "Onboarding Sent"\n}',
  },
  {
    id: "dental-aftercare-reviews",
    title: "Daily Aftercare & Review Emails",
    screenshot: "/n8n/Dental - Daily Aftercare & Reviews.png",
    video: "/n8n/daily-aftercare-film.mp4",
    workflowFile: "/n8n/Dental - Daily Aftercare & Reviews.json",
    githubUrl: "https://github.com/8kshj1jh44/Dental-Chatbot-n8n",
    category: "CRM & Ops",
    description:
      "Scheduled daily sweep of the clinic's Google Calendar that branches by procedure, automatically sending post-extraction aftercare instructions, review requests after cleanings, or a thank-you note without manual follow-up.",
    trigger: "Daily Cron (18:00)",
    flowNodes: [
      "Schedule Trigger",
      "Fetch Today's Events",
      "Route by Procedure",
      "Send Aftercare Email",
      "Send Review Request",
      "Send Thank-You Email",
    ],
    metricBadge: "3 automated patient flows",
    samplePayload:
      '{\n  "summary": "Maria Santos - Teeth Cleaning",\n  "start": { "dateTime": "2026-09-10T10:00:00+08:00" },\n  "branch": "review_request"\n}',
  },
  {
    id: "content-auto-sync",
    title: "Automated Content Ingestion & AI Summarizer",
    screenshot: "/n8n/ABS-CBN Automated Content Ingestion.png",
    video: "/n8n/content-ingestion-film.mp4",
    workflowFile:
      "/n8n/ABS-CBN Automated Content Ingestion & AI Summarizer.json",
    githubUrl: "https://github.com/8kshj1jh44/n8n-Projects",
    category: "AI/LLM",
    description:
      "Polls RSS and news feeds on a schedule, generates clean editorial summaries via OpenAI, and publishes structured drafts directly to the CMS.",
    trigger: "Cron Schedule / Webhook",
    flowNodes: [
      "Schedule Trigger",
      "Fetch RSS Feed",
      "OpenAI Summarizer",
      "CMS Auto-Publish",
    ],
    metricBadge: "Saves 8 hrs/week",
    samplePayload:
      '{\n  "task": "summarize_draft",\n  "tokens": 420,\n  "status": "published"\n}',
  },
];

export const AUTOMATION_FILTERS: Array<"All" | AutomationCategory> = [
  "All",
  "CRM & Ops",
  "AI/LLM",
];

export const SOCIAL_LINKS = {
  github: "https://github.com/8kshj1jh44",
  linkedin: "https://www.linkedin.com/in/franz-lyster-tagalogon-2b7283217/",
  upwork: "https://www.upwork.com/freelancers/~01b4e057e37d32e9fd",
  onlinejobs: "https://v2.onlinejobs.ph/jobseekers/info/1556853",
  facebook: "https://www.facebook.com/tagalogonXD/",
  email: "mailto:franzlyster@gmail.com",
};

export interface Service {
  id: string;
  title: string;
  tagline: string;
  idealFor: string;
  description: string;
  deliverables: string[];
}

export const PROJECT_TYPES = [
  "GHL Automation",
  "n8n / AI Workflow",
  "Custom Python Software",
  "Web App (Next.js / WordPress)",
  "Software Development Retainer",
] as const;

export const SERVICES: Service[] = [
  {
    id: "automation",
    title: "GoHighLevel & AI Automation",
    tagline: "Core specialty",
    idealFor: "Agencies, med spas, clinics, and service teams",
    description:
      "End-to-end GoHighLevel pipelines, n8n AI agents, and custom Python integrations that respond to every inquiry in seconds, qualify leads over SMS or chat, cut appointment no-shows, and remove repetitive admin.",
    deliverables: [
      "GHL speed-to-lead and quiz-to-booking funnels",
      "Consultation confirmation, rebook, and no-show recovery flows",
      "Conversation AI qualification, tagging, and pipeline logic",
      "n8n AI agents, custom Python APIs, and CRM/Workspace sync",
    ],
  },
  {
    id: "web",
    title: "Software & Web Development",
    tagline: "Conversion-focused builds",
    idealFor: "Founders, storefronts, and local service businesses",
    description:
      "Custom software, fast mobile-first websites, and e-commerce storefronts engineered for clean Core Web Vitals, technical SEO, and measurable lead capture in Next.js, Python-backed services, or custom WordPress.",
    deliverables: [
      "Custom Next.js and React web apps",
      "Python APIs, scripts, and backend integrations",
      "Custom WordPress themes and PHP plugins",
      "E-commerce storefronts and lead funnels",
      "Technical SEO, schema markup, and analytics",
    ],
  },
  {
    id: "fullstack",
    title: "Dedicated Build Retainer",
    tagline: "Ongoing partner",
    idealFor: "Growing agencies needing reliable execution",
    description:
      "Continuous GHL sub-account builds, n8n and Python automation iterations, and web engineering on a predictable monthly cadence without hiring a full-time engineer.",
    deliverables: [
      "Weekly feature and workflow shipping",
      "Proactive monitoring and maintenance",
      "Priority Slack and email response",
      "Monthly optimization review",
    ],
  },
];

export interface ProcessStep {
  title: string;
  description: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    title: "Discover",
    description:
      "A 20-minute call to map your bottleneck, existing tools, and target outcome before any commitment.",
  },
  {
    title: "Scope & Architecture",
    description:
      "You get a fixed-scope proposal with clear deliverables, milestone dates, and exact workflow architecture.",
  },
  {
    title: "Build & Test",
    description:
      "I build inside your stack with regular progress Looms and test every edge case against real payloads.",
  },
  {
    title: "Launch & Support",
    description:
      "Clean handover with documentation, post-launch revisions included, and optional ongoing maintenance.",
  },
];

export interface ProofStat {
  value: string;
  label: string;
}

export const PROOF_STATS: ProofStat[] = [
  { value: "7+", label: "Production automations" },
  { value: "5+", label: "Live sites shipped" },
  { value: "100%", label: "Client job success" },
  { value: "< 24h", label: "Avg. response time" },
];

export interface Faq {
  question: string;
  answer: string;
}

export const FAQS: Faq[] = [
  {
    question: "How long does a typical GHL automation or website build take?",
    answer:
      "Most GoHighLevel workflows, n8n AI pipelines, and conversion websites ship in 1 to 3 weeks depending on scope. You receive an exact milestone timeline right after the discovery call.",
  },
  {
    question: "How do pricing and payment work?",
    answer:
      "Every engagement is scoped to your exact workflow or site requirements rather than rigid templates. After the free discovery call, I send a fixed-price quote with defined deliverables and split payment across agreed milestones.",
  },
  {
    question: "Can you work inside our existing GoHighLevel sub-account or tool stack?",
    answer:
      "Yes. I build directly inside your GoHighLevel account and connect to the tools you already rely on, including Google Workspace, Slack, Cal.com, Stripe, webhooks, and custom CRMs. When native triggers are not enough, I write custom Python and API middleware to bridge the gap.",
  },
  {
    question: "What do I need to prepare before the discovery call?",
    answer:
      "Nothing formal. Just bring a brief idea of the manual process slowing your team down or the website outcome you want, and I will map the fastest technical path on the call.",
  },
  {
    question: "Are revisions and post-launch support included?",
    answer:
      "Yes. Every project includes revision rounds within scope plus post-launch stability checks. Ongoing maintenance and monthly build retainers are available if you want continuous iteration.",
  },
  {
    question: "Do you work with international clients and agencies?",
    answer:
      "Yes. I work remotely with agencies, clinics, founders, and local service businesses worldwide, both directly and through Upwork or OnlineJobs.ph.",
  },
];

export const CTA_BANNER = {
  heading: "Ready to stop losing leads to slow follow-up?",
  body: "Book a free 20-minute discovery call. We will review your funnel, CRM, or site goals and map out a fixed-scope plan with realistic delivery dates.",
  primaryLabel: PRIMARY_CTA_LABEL,
  primaryHref: BOOKING_URL,
  secondaryLabel: "Email Franz directly",
  secondaryHref: "mailto:franzlyster@gmail.com",
  guarantees: [
    "Free 20-min discovery call",
    "Fixed-scope milestones",
    "Post-launch support",
  ],
};

export type TestimonialNiche = "Automation" | "Web Development";

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  initials: string;
  niche: TestimonialNiche;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    niche: "Automation",
    quote:
      "The speed-to-lead automation saves us hours every week. Franz understood the whole funnel and built exactly what the team needed.",
    name: "Kimmy D.",
    role: "Sales Manager",
    initials: "KD",
  },
  {
    niche: "Automation",
    quote:
      "He automated our entire client onboarding: Drive folders, project tracking, welcome emails, and Slack alerts. It runs itself now.",
    name: "Juliet E.",
    role: "Operations Lead, Agency",
    initials: "JE",
  },
  {
    niche: "Web Development",
    quote:
      "The storefront loaded fast, looked sharp, and handled checkout without friction. Franz shipped a site our customers actively compliment.",
    name: "Alex R.",
    role: "Founder, Takers Daily",
    initials: "AR",
  },
  {
    niche: "Web Development",
    quote:
      "He turned a rough brief into a polished, responsive site in days. Communication was clear and the finished build exceeded expectations.",
    name: "Kenneth H.",
    role: "Owner, Oroq Coco Store",
    initials: "KH",
  },
];
