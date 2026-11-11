export const personalInfo = {
  name: "TAMIL ARASAN",
  role: "FULL STACK DEVELOPER",
  titleHeadline: "BUILDING DIGITAL EXPERIENCES",
  subRole: "Enterprise Systems • Industrial Digitalization • AI Engineering",
  tagline: "Architecting resilient digital systems, from mission-critical industrial shop-floor operations to local autonomous AI pipelines.",
  bio: "Full Stack Developer and IT professional with hands-on experience driving digital transformation across enterprise manufacturing operations at Indotech Transformer Limited. Specialized in high-performance web systems (React, Node.js, Supabase, PostgreSQL), shop-floor digitalization, and local AI agent architectures (Ollama, Llama 3.2, RAG, n8n).",
  location: "Chennai, Tamil Nadu, India",
  timezone: "Asia/Kolkata (IST • UTC+5:30)",
  email: "tamil636919@gmail.com",
  secondaryEmail: "tamil636@gmail.com",
  phone: "+91 6369199759",
  linkedin: "https://linkedin.com/in/tamil-arasan-9b2418258",
  github: "https://github.com/Tamilarasan117-dev",
  resumePath: "/assets/docs/Tamil_Arasan_Improved_Resume.pdf",
  status: "OPEN TO WORK / ENTERPRISE & AI",
  availability: "Full-Time Engineering Roles & High-Impact Contracts",
  education: {
    degree: "B.Tech. in Information Technology",
    institution: "Kings Engineering College, Chennai",
    affiliation: "Affiliated to Anna University",
    cgpa: "8.5 CGPA Distinction",
    graduation: "Class of 2024"
  }
};

// Verified statistics only based strictly on resume and real deployed work
export const verifiedStats = [
  { 
    id: "systems",
    value: "4+", 
    label: "Enterprise Systems Deployed", 
    detail: "DMS, EPMS, CAPEX Tracker & Shop-Floor Kiosks in active industrial use",
    verified: true
  },
  { 
    id: "cgpa",
    value: "8.5", 
    label: "Academic Distinction CGPA", 
    detail: "B.Tech Information Technology, Kings Engineering College (Anna Univ)",
    verified: true
  },
  { 
    id: "projects-tracked",
    value: "35+", 
    label: "Manufacturing Projects Governed", 
    detail: "Synchronized concurrent transformer production lifecycles in EPMS",
    verified: true
  },
  { 
    id: "visibility",
    value: "100%", 
    label: "Shop-Floor Process Visibility", 
    detail: "Replaced manual paper passes and fragmented spreadsheets with digital tracking",
    verified: true
  }
];

export const projects = [
  {
    id: "dms",
    index: "01",
    title: "Dispatch Management System (DMS)",
    subtitle: "High-Voltage Transformer Logistics & Factory Gate Digitalization",
    status: "Production Deployed (Enterprise)",
    client: "Indotech Transformer Limited",
    year: "2024",
    image: "/assets/images/26606.jpg",
    accentColor: "#e50914",
    github: "https://github.com/Tamilarasan117-dev",
    liveDemo: null,
    overview: "An enterprise-grade dispatch control suite engineered for high-voltage industrial transformer manufacturing. Digitalized the entire operational lifecycle from production completion, accessory packaging, crane loading verification, gate security checks, to real-time dispatch authorization.",
    problem: "Transformer shipments involved heavy manual paperwork, loose clipboard checks at factory gates, and manual phone coordination between production planners, QA inspectors, and transport security, risking shipment delays and documentation discrepancies.",
    solution: "Architected a reactive web application powered by React, Vite, Supabase, and PostgreSQL. Implemented strict database-level Row Level Security (RLS) guaranteeing role-based authorization for loaders, dispatch managers, and gate security. Enabled live operational tracking, instant packing list generation, and digital vehicle allocation logs.",
    technologies: ["React", "Vite", "Supabase", "PostgreSQL", "Row-Level Security (RLS)", "Tailwind CSS", "REST API"],
    mainFeatures: [
      "End-to-end digital dispatch workflow from work orders to gate exit",
      "Real-time operational status tracking for packed, loaded, and cleared items",
      "Granular PostgreSQL Row Level Security (RLS) policies isolating operational roles",
      "Automated packing list generation and digital vehicle allocation verification",
      "Audit trail logging with immutable timestamps for gate security compliance"
    ],
    architecture: [
      "Frontend: React with optimistic UI updates and instant status badges.",
      "Backend: Supabase PostgreSQL relational schemas with automated audit triggers.",
      "Security: Granular PostgreSQL RLS policies segregating loaders, managers, and gate security.",
      "Workflow: Multi-phase state machine (Draft → Packed → Loaded → Gate Cleared → Dispatched)."
    ]
  },
  {
    id: "epms",
    index: "02",
    title: "Enterprise Project Management System (EPMS)",
    subtitle: "Industrial Milestone Scheduling & Engineering Governance",
    status: "Production Deployed (Enterprise)",
    client: "Indotech Transformer Limited",
    year: "2024",
    image: "/assets/images/26647.jpg",
    accentColor: "#ff283b",
    github: "https://github.com/Tamilarasan117-dev",
    liveDemo: null,
    overview: "A comprehensive project tracking and engineering orchestration platform built to supervise complex industrial transformer orders spanning design validation, raw material procurement, core assembly, coil winding, tanking, testing, and shipping.",
    problem: "Multi-phase transformer builds require tight synchronization across mechanical, electrical, and production departments. Traditional static spreadsheets lacked real-time milestone dependency tracking, resulting in reactive firefighting when sub-assemblies encountered delays.",
    solution: "Designed and engineered an interactive project governance portal featuring Gantt-style progress timelines, milestone dependencies, task allocation matrices, and early-warning bottleneck notifications with robust Node.js backend validation.",
    technologies: ["React", "Node.js", "PostgreSQL", "Supabase", "Gantt Timeline Engine", "Tailwind CSS"],
    mainFeatures: [
      "Project dashboard tracking 35+ concurrent transformer manufacturing orders",
      "Interactive Gantt-style timelines displaying critical path milestone dependencies",
      "Task assignment matrices and automated planned vs. actual progress indicators",
      "Role-based permission management for Engineering Leads, Production, and Executives",
      "Backend data integrity validation preventing circular task dependencies"
    ],
    architecture: [
      "Dynamic Gantt Timeline: Custom interactive milestone timeline with progress indicators.",
      "Backend Validation: Node.js and PostgreSQL constraints guaranteeing dependency integrity.",
      "Role-Based Access: Dedicated portals for Engineering Leads, Production Managers, and Executives.",
      "Real-Time Sync: Instant status updates across distributed factory departments."
    ]
  },
  {
    id: "capex",
    index: "03",
    title: "CAPEX Tracker",
    subtitle: "Capital Expenditure & Asset Modernization Governance",
    status: "Active Enterprise Solution",
    client: "Indotech Transformer Limited",
    year: "2024",
    image: "/assets/images/26443.jpg",
    accentColor: "#f43f5e",
    github: "https://github.com/Tamilarasan117-dev",
    liveDemo: null,
    overview: "A centralized capital expenditure tracking platform that governs equipment purchases, modernization initiatives, and facility upgrades. Replaces fragmented email threads and manual ledger entries with structured purchase requisition (PR), purchase order (PO), delivery milestone, and invoice reconciliation workflows.",
    problem: "Capital equipment acquisitions in heavy manufacturing involve high financial stakes and lengthy multi-signature approvals. Tracking requisition status against approved annual budgets was fraught with manual delays, spreadsheet discrepancies, and opacity.",
    solution: "Engineered an audit-grade financial governance application that tracks requisitions from initial proposal through multi-tier authorization, purchase order creation, vendor fulfillment, and invoice settlement with clear analytics.",
    technologies: ["React", "Node.js", "PostgreSQL", "Supabase", "Financial Analytics", "Audit Logs"],
    mainFeatures: [
      "Centralized monitoring of capital asset requisitions, project budgets, and POs",
      "Structured multi-tier approval routing based on expenditure thresholds",
      "Invoice and vendor delivery reconciliation with budget variance calculation",
      "Comprehensive audit trail tracking every authorization step and comment",
      "Visual financial breakdown comparing allocated budget vs. committed funds"
    ],
    architecture: [
      "Approval State Machine: Multi-tier dynamic routing based on capital expenditure thresholds.",
      "Financial Ledger: Strict double-entry integrity with immutable transaction logs in PostgreSQL.",
      "Analytics Dashboard: Visual budget allocation, committed funds, and actual variance tracking.",
      "Document Vault: Secure attachment of vendor quotations and compliance certificates."
    ]
  },
  {
    id: "kiosk",
    index: "04",
    title: "Workstation Kiosk System",
    subtitle: "Shop-Floor Machine Monitoring & Downtime Telemetry",
    status: "Production Deployed (Shop-Floor)",
    client: "Indotech Transformer Limited",
    year: "2024",
    image: "/assets/images/26661.jpg",
    accentColor: "#fb7185",
    github: "https://github.com/Tamilarasan117-dev",
    liveDemo: null,
    overview: "A purpose-built touchscreen interface deployed on factory shop-floor kiosks to monitor machine operational states, capture cycle pauses, and empower machine operators with direct access to work instructions without leaving their stations.",
    problem: "Operators on heavy machinery had no digital means to register unexpected mechanical pauses, tool changes, or material shortages, leading to hidden downtime and unreliable end-of-shift production tallies.",
    solution: "Contributed to the implementation and deployment of an ultra-high-contrast, touch-optimized kiosk application featuring oversized tactile controls, instantaneous status switching (Active, Paused, Tooling, Maintenance), and resilient local state buffering.",
    technologies: ["React", "Touch UI", "Industrial LAN", "RS-485 Concepts", "Edge Kiosk Architecture"],
    mainFeatures: [
      "Touchscreen-optimized interface designed for high-contrast viewing and gloved operation",
      "Instantaneous machine state registration (Active, Paused, Tooling, Maintenance)",
      "Identification and tracking of application issues in pause/resume workflows",
      "Assisted deployment, configuration, and rollout across factory workstation machines",
      "User training and stakeholder coordination between production and IT engineering teams"
    ],
    architecture: [
      "Ergonomic Touch UI: Engineered for high-contrast viewing under factory lighting and gloved operation.",
      "Resilient Edge Sync: Local offline buffering with background sync over factory LAN.",
      "Telemetry Ingestion: Captures machine state transitions with microsecond accuracy.",
      "Operator Feedback: Clear audio-visual confirmations for state acknowledgments."
    ]
  },
  {
    id: "ai-agent",
    index: "05",
    title: "Personal AI Agent using Ollama",
    subtitle: "Zero-Cloud Private RAG Pipeline & Autonomous Tool Calling",
    status: "R&D Prototype / Operational",
    client: "Personal AI Engineering Lab",
    year: "2024",
    image: "/assets/images/tamil_portrait.jpg",
    accentColor: "#e50914",
    github: "https://github.com/Tamilarasan117-dev",
    liveDemo: "https://github.com/Tamilarasan117-dev",
    overview: "A locally-hosted cognitive AI assistant prototype that enables confidential enterprise document intelligence without sending proprietary data to external cloud APIs. Integrates Ollama, Llama 3.2, and embedding-based vector search for instant semantic document QA.",
    problem: "Industrial enterprises face strict confidentiality barriers preventing the use of public LLMs for internal technical manuals, schematics, and operational logs, while needing natural language query capabilities.",
    solution: "Engineered a local Python orchestration layer utilizing Ollama and Llama 3.2. Built a vector pipeline with nomic-embed-text for contextual retrieval and implemented schema-driven function calling for deterministic math, calendar checks, and file queries.",
    technologies: ["Python", "Ollama", "Llama 3.2", "nomic-embed-text", "RAG Fundamentals", "Vector Search", "Function Calling"],
    mainFeatures: [
      "100% offline, privacy-first local LLM inference powered by Ollama and Llama 3.2",
      "Semantic document retrieval pipeline using nomic-embed-text vector embeddings",
      "Deterministic tool calling for mathematical computations, calendar/time, and file reading",
      "Persistent conversation context and sliding-window memory management",
      "Zero telemetry and zero external API dependencies for mission-critical privacy"
    ],
    architecture: [
      "Vector Pipeline: Document chunking, embedding generation, and cosine-similarity retrieval.",
      "Tool Calling: JSON schema contracts executing deterministic Python functions.",
      "Context Memory: Sliding-window conversation buffer preserving thread continuity.",
      "Hardware Acceleration: Optimized for low-latency local GPU/CPU inference."
    ]
  },
  {
    id: "n8n-automation",
    index: "06",
    title: "n8n AI Workflow Automation",
    subtitle: "Self-Hosted Multi-Agent Orchestration & Enterprise Event Automation",
    status: "Operational Workflow Suite",
    client: "Automations & IT Lab",
    year: "2024",
    image: "/assets/images/26606.jpg",
    accentColor: "#ff334b",
    github: "https://github.com/Tamilarasan117-dev",
    liveDemo: "https://github.com/Tamilarasan117-dev",
    overview: "An automated workflow orchestration suite built on self-hosted n8n, integrating local AI models, database triggers, webhook listeners, and multi-channel alerting to eliminate repetitive developer and operational tasks.",
    problem: "Handling asynchronous alerts, scheduled database cleanups, document parsing, and cross-platform notification routing manually consumed hours of operational bandwidth each week.",
    solution: "Architected multi-step autonomous workflows in n8n connected to Supabase webhooks, local Ollama endpoints, and communication channels. Created automated error triage, PDF metadata extraction, and real-time operational summary pipelines.",
    technologies: ["n8n", "Webhooks", "Ollama LLM", "PostgreSQL", "Node.js", "Docker", "REST Integrations"],
    mainFeatures: [
      "Self-hosted event-driven automation engine with secure webhook triggers",
      "Automated document processing and AI-assisted summary generation via Ollama",
      "Database change notifications dispatched to team communication channels",
      "Scheduled health-check monitoring and automated alert escalation workflows",
      "Zero-code to custom JavaScript node transformations for complex payloads"
    ],
    architecture: [
      "Event Ingestion: Webhooks and scheduled cron triggers catching system events.",
      "AI Pipeline Node: Direct streaming to local Ollama endpoints for instant classification.",
      "Database Sync: Bidirectional sync with PostgreSQL for logging and status tracking.",
      "Notification Dispatch: Instant formatting and routing to operational channels."
    ]
  }
];

export const skillCategories = [
  {
    id: "frontend",
    title: "Frontend & Creative Engineering",
    icon: "Layout",
    description: "Architecting responsive, high-performance user interfaces, animated typography, and 3D WebGL scenes.",
    skills: [
      { name: "React 18 & Vite", level: "Advanced", desc: "Hooks, Context, Optimistic UI, Performance" },
      { name: "JavaScript (ES6+) & TypeScript", level: "Advanced", desc: "Async/Await, Types, Generics, Event loop" },
      { name: "Three.js & React Three Fiber", level: "Intermediate", desc: "Lightweight 3D background, shaders, camera math" },
      { name: "Tailwind CSS & PostCSS", level: "Advanced", desc: "Dark mode, custom themes, responsive layouts" },
      { name: "GSAP & ScrollTrigger", level: "Proficient", desc: "Timeline orchestration, scrub reveals, pin sections" },
      { name: "Framer Motion & Lenis", level: "Advanced", desc: "Layout transitions, momentum scrolling" }
    ]
  },
  {
    id: "backend",
    title: "Backend, Databases & Security",
    icon: "Database",
    description: "Engineering scalable APIs, relational data schemas, and rigorous database-level security policies.",
    skills: [
      { name: "Supabase & PostgreSQL", level: "Advanced", desc: "Relational modeling, indexing, automated triggers" },
      { name: "Row Level Security (RLS)", level: "Advanced", desc: "Multi-role data segregation, granular policies" },
      { name: "Node.js & Express REST APIs", level: "Proficient", desc: "Controllers, middleware, schema validation" },
      { name: "Database Design & Normalization", level: "Advanced", desc: "1NF to 3NF, constraints, foreign keys" },
      { name: "SQL Query Optimization", level: "Proficient", desc: "Query planning, execution explain, join tuning" },
      { name: "Role-Based Access Control (RBAC)", level: "Advanced", desc: "Enterprise permission matrices and tokens" }
    ]
  },
  {
    id: "ai",
    title: "AI Engineering & Automation",
    icon: "Cpu",
    description: "Building zero-cloud offline LLM pipelines, semantic RAG systems, and autonomous workflow tooling.",
    skills: [
      { name: "Python 3 & AsyncIO", level: "Proficient", desc: "Scripting, data handling, API integrations" },
      { name: "Ollama & Llama 3.2", level: "Proficient", desc: "Local model hosting, prompt engineering, context" },
      { name: "RAG & Vector Embeddings", level: "Proficient", desc: "nomic-embed-text, document chunking, cosine retrieval" },
      { name: "Autonomous Tool Calling", level: "Proficient", desc: "Structured JSON schema function dispatch" },
      { name: "n8n Workflow Automation", level: "Proficient", desc: "Webhook orchestration, multi-step agent triggers" },
      { name: "AI Dev Tools (Cursor, Claude, Copilot)", level: "Advanced", desc: "Accelerated architecture and clean code delivery" }
    ]
  },
  {
    id: "industrial",
    title: "Industrial Digitalization & IT",
    icon: "Factory",
    description: "Bridging physical factory floor machinery, operator touch terminals, and enterprise IT networks.",
    skills: [
      { name: "Shop-Floor Kiosk Systems", level: "Advanced", desc: "Touch UI, high contrast, machine pause/resume tracking" },
      { name: "Operational Workflow Mapping", level: "Advanced", desc: "Digitizing gate passes, dispatch, and PR/PO lifecycles" },
      { name: "LAN / WAN Fundamentals", level: "Proficient", desc: "Industrial network segmentation, IP addressing, DNS" },
      { name: "RS-485 & Industrial Connectivity", level: "Foundational", desc: "Serial communication concepts, hardware interfaces" },
      { name: "Network Troubleshooting", level: "Proficient", desc: "Packet diagnostics, connectivity tracing, firewall rules" },
      { name: "User Training & Production Rollout", level: "Advanced", desc: "Change management, operator support, SOP documentation" }
    ]
  }
];

export const developmentInterests = [
  {
    title: "Mission-Critical Full-Stack Systems",
    desc: "Designing resilient web architectures that solve high-stakes operational problems with zero data loss and sub-second response times."
  },
  {
    title: "Private Local AI & Autonomous Agents",
    desc: "Deploying local LLMs (Ollama, Llama 3.2) with strict privacy guarantees, enterprise RAG, and deterministic tool execution."
  },
  {
    title: "Industrial IoT & Shop-Floor Digitalization",
    desc: "Connecting heavy manufacturing equipment and shop-floor operators with modern digital workflows and telemetry dashboards."
  },
  {
    title: "High-End Visual & 3D Interactive Web",
    desc: "Crafting editorial, cinematic interfaces with Three.js, GSAP, and smooth physics that elevate digital storytelling."
  }
];

export const educationData = {
  degree: "B.Tech. in Information Technology",
  institution: "Kings Engineering College, Chennai",
  affiliation: "Affiliated to Anna University",
  duration: "2020 — 2024",
  grade: "8.5 CGPA Distinction",
  highlights: [
    "Graduated with 8.5 CGPA with consistent distinction across core computing coursework.",
    "Completed an educational delegation visit to the prestigious ISRO Satellite Centre (URSC, Bengaluru), studying aerospace telemetry and mission-critical systems.",
    "Actively organized and participated in National Level Technical Symposiums representing the Department of IT.",
    "Completed rigorous coursework in Data Structures, Algorithms, Operating Systems, Database Management Systems, and Computer Networks."
  ],
  gallery: [
    {
      title: "ISRO Satellite Centre Delegation",
      subtitle: "URSC Bengaluru — Spacecraft & Satellite Launch Systems",
      src: "/assets/images/isro_ursc_visit.jpg",
      tag: "ISRO URSC BENGALURU"
    },
    {
      title: "Kalvithanthai Auditorium Gathering",
      subtitle: "Kings Engineering College Academic Assembly",
      src: "/assets/images/auditorium_kalvithanthai.jpg",
      tag: "CAMPUS LEADERSHIP"
    },
    {
      title: "IT Engineering Department Cohort",
      subtitle: "Kings Engineering College Campus",
      src: "/assets/images/college_campus_1.jpg",
      tag: "CLASS OF 2024"
    },
    {
      title: "Academic Presentation Assembly",
      subtitle: "Campus Amphitheatre & Technical Discussion",
      src: "/assets/images/college_campus_stairs.jpg",
      tag: "TECHNICAL SYMPOSIUM"
    }
  ]
};

export const experienceTimeline = [
  {
    role: "Software Developer – Digital Transformation & IT Systems",
    company: "Indotech Transformer Limited",
    location: "Kancheepuram / Chennai, India",
    period: "2024 — Present",
    type: "Full-Time Industrial Software Engineering",
    description: "Spearheading digital transformation initiatives, architecting full-stack enterprise web applications, and eliminating legacy paper-based workflows across heavy transformer manufacturing.",
    achievements: [
      "Engineered the Dispatch Management System (DMS), replacing manual gate paper passes with a digital workflow secured by PostgreSQL Row Level Security (RLS).",
      "Contributed to the Enterprise Project Management System (EPMS) featuring real-time Gantt tracking across 35+ concurrent industrial projects.",
      "Developed the CAPEX Tracker for monitoring capital expenditure requisitions, multi-tier approval matrices, and purchase orders.",
      "Deployed shop-floor workstation kiosks enabling machine operators to capture real-time machine run, pause, and maintenance states.",
      "Integrated AI-assisted development tools (Cursor, Claude, Copilot) to accelerate delivery cycles and enforce clean architecture."
    ],
    tech: ["React", "TypeScript", "Vite", "Supabase", "PostgreSQL", "Node.js", "Industrial Kiosks", "LAN/WAN"]
  },
  {
    role: "B.Tech. in Information Technology (Distinction)",
    company: "Kings Engineering College (Anna University)",
    location: "Chennai, Tamil Nadu, India",
    period: "2020 — 2024",
    type: "Undergraduate Degree — 8.5 CGPA",
    description: "Completed comprehensive computer science and IT curriculum with focused specialization on data structures, algorithms, database systems, web engineering, and software architecture.",
    achievements: [
      "Graduated with an 8.5 CGPA distinction with academic honors across all core IT domains.",
      "Selected for educational delegation to ISRO Satellite Centre (URSC, Bengaluru), studying satellite ground stations and telemetry infrastructure.",
      "Represented Kings Engineering College in National Level Technical Symposiums and code competitions.",
      "Built full-stack web applications and algorithm prototypes in Java, Python, and SQL."
    ],
    tech: ["Data Structures", "Algorithms", "Java", "Python", "SQL", "Database Systems", "Computer Networks"]
  }
];

export const marqueeTexts = [
  "BUILDING DIGITAL EXPERIENCES",
  "FULL STACK DEVELOPER",
  "ENTERPRISE DISPATCH MANAGEMENT",
  "INDOTECH TRANSFORMER LIMITED",
  "LOCAL AI AGENTS WITH OLLAMA",
  "N8N WORKFLOW AUTOMATION",
  "SUPABASE & POSTGRESQL RLS",
  "THREE.JS & GSAP ANIMATIONS",
  "8.5 CGPA DISTINCTION",
  "ZERO-LATENCY CODE"
];


// Backward-compatible aliases for terminal and marquee modules
export const marqueeQuotes = marqueeTexts;
export const stats = verifiedStats;
export const skillsData = {
  frontend: skillCategories[0],
  backend: skillCategories[1],
  aiAutomation: skillCategories[2],
  industrial: skillCategories[3]
};
