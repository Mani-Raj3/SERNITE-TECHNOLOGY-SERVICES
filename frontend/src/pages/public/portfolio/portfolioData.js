import {
  FiBarChart2,
  FiShoppingCart,
  FiDatabase,
  FiSmartphone,
  FiCloud,
  FiCpu,
  FiLayers,
  FiShield,
  FiZap,
  FiGitBranch,
  FiTrendingUp,
  FiUsers,
  FiPenTool,
  FiTool,
  FiMessageSquare,
  FiCheckCircle,
  FiCreditCard,
  FiActivity,
  FiLock,
  FiSearch
} from "react-icons/fi";

export const portfolioCategories = [
  "All",
  "Web & SaaS",
  "Mobile",
  "Cloud & AI",
  "Commerce & ERP"
];

export const caseStudies = [
  {
    slug: "saas-analytics-platform",
    title: "SaaS Analytics Platform",
    category: "Web & SaaS",
    tagline: "Turning operational data into clear, real-time decisions",
    icon: FiBarChart2,
    accent: "blue",
    summary:
      "A multi-tenant analytics application that brings reporting, dashboards, and account management into one responsive web platform.",
    services: [
      { label: "Web Development", to: "/services/web-development" },
      { label: "UI/UX Design", to: "/services/ui-ux-design" }
    ],
    technologies: ["React", "Node.js", "Express.js", "MongoDB", "AWS"],
    scope: [
      "Role-based multi-tenant accounts",
      "Interactive dashboard and filtering",
      "Automated scheduled reports",
      "Secure REST API layer"
    ],
    challenge:
      "Business teams were compiling reports from scattered spreadsheets and separate tools, which made it slow to spot trends and difficult to trust the numbers. The platform needed to support multiple client accounts with isolated data and clear permission boundaries.",
    approach: [
      {
        title: "Map the reporting workflow",
        description:
          "We reviewed the key metrics, user roles, and recurring questions teams needed answered before designing the data model."
      },
      {
        title: "Design for clarity",
        description:
          "We created dashboard layouts with progressive detail—summary views first, then filters and drill-downs—so users could act quickly."
      },
      {
        title: "Build a modular full-stack foundation",
        description:
          "We implemented React views, a Node.js/Express API with validation and role checks, and MongoDB collections shaped around reporting queries."
      },
      {
        title: "Validate and launch",
        description:
          "We tested with real workflows, tuned slow queries, and deployed with environment-specific configuration and monitoring."
      }
    ],
    features: [
      {
        icon: FiLayers,
        title: "Customizable Dashboards",
        description:
          "Role-aware views with charts, tables, saved filters, and export options."
      },
      {
        icon: FiShield,
        title: "Tenant & Role Isolation",
        description:
          "Account-level separation with permission checks enforced on every API endpoint."
      },
      {
        icon: FiZap,
        title: "Optimized Data Queries",
        description:
          "Indexed aggregations and caching keep reports responsive as data grows."
      },
      {
        icon: FiTool,
        title: "Scheduled Reporting",
        description:
          "Automated report generation and delivery reduces manual compilation."
      }
    ],
    outcomes: [
      "A single, consistent source of truth for recurring reports",
      "Faster access to insights through interactive self-service views",
      "Clean separation of accounts and permissions for multi-team use",
      "Maintainable full-stack architecture ready for new metrics and modules"
    ],
    ctaHeading: "Need a data-driven web platform?",
    ctaText:
      "Let's design a reporting or SaaS application around the decisions your team needs to make."
  },
  {
    slug: "multi-vendor-marketplace",
    title: "Multi-Vendor Commerce Marketplace",
    category: "Commerce & ERP",
    tagline: "One marketplace connecting multiple sellers and buyers",
    icon: FiShoppingCart,
    accent: "purple",
    summary:
      "An online marketplace where approved vendors manage their own catalogs and orders while a central admin team oversees quality, commissions, and settlements.",
    services: [
      { label: "E-commerce Development", to: "/services/ecommerce" },
      { label: "UI/UX Design", to: "/services/ui-ux-design" }
    ],
    technologies: ["React", "Node.js", "MongoDB", "Stripe / Payments", "AWS"],
    scope: [
      "Vendor onboarding and approval",
      "Vendor product and order dashboards",
      "Commission and payout tracking",
      "Admin moderation and reporting"
    ],
    challenge:
      "A growing network of independent sellers needed a shared storefront, but managing catalogs, orders, and payouts through manual messages was error-prone and slow. The marketplace had to give sellers autonomy without losing central control.",
    approach: [
      {
        title: "Define roles and rules",
        description:
          "We mapped buyer, vendor, and admin permissions along with product approval and commission logic."
      },
      {
        title: "Prototype the buying journey",
        description:
          "We designed product discovery, cart, and checkout flows alongside vendor management screens."
      },
      {
        title: "Implement marketplace operations",
        description:
          "We built catalog workflows, order splitting, payment handling, and status tracking across roles."
      },
      {
        title: "Test end-to-end transactions",
        description:
          "We validated multi-vendor orders, refunds, notifications, and admin reporting before launch."
      }
    ],
    features: [
      {
        icon: FiUsers,
        title: "Vendor Portals",
        description:
          "Self-service profile, product, inventory, and order management for each seller."
      },
      {
        icon: FiShoppingCart,
        title: "Unified Checkout",
        description:
          "A single buyer cart and checkout experience across multiple vendors."
      },
      {
        icon: FiCreditCard,
        title: "Commission & Payouts",
        description:
          "Configurable commission rules with settlement-ready transaction records."
      },
      {
        icon: FiShield,
        title: "Admin Governance",
        description:
          "Approval queues, moderation tools, and audit-ready order history."
      }
    ],
    outcomes: [
      "Sellers can publish and manage products without admin bottlenecks",
      "Buyers get a consistent catalog and checkout experience",
      "Commission calculations and payout records are tracked systematically",
      "Administrators retain clear oversight of quality and disputes"
    ],
    ctaHeading: "Planning a marketplace?",
    ctaText:
      "We can help you design vendor workflows, checkout, and integrations from the ground up."
  },
  {
    slug: "enterprise-crm-erp",
    title: "Enterprise CRM & ERP Rollout",
    category: "Commerce & ERP",
    tagline: "Connecting sales, inventory, and finance in one workflow",
    icon: FiDatabase,
    accent: "teal",
    summary:
      "A phased CRM and ERP implementation that replaces disconnected spreadsheets with unified customer, order, stock, and finance records.",
    services: [
      { label: "CRM & ERP Development", to: "/services/crm-erp" },
      { label: "Software Development", to: "/services/software-development" }
    ],
    technologies: ["React", "Node.js", "PostgreSQL", "Odoo / Integrations", "Docker"],
    scope: [
      "Customer and lead management",
      "Quotes, orders, and inventory sync",
      "Invoicing and finance views",
      "Role-based access and audit trails"
    ],
    challenge:
      "Sales, warehouse, and finance teams each maintained separate records, leading to duplicated customer entries, delayed order updates, and time-consuming month-end reconciliation.",
    approach: [
      {
        title: "Map cross-team processes",
        description:
          "We documented how inquiries became orders, how stock moved, and where handoffs were breaking down."
      },
      {
        title: "Design a shared data model",
        description:
          "We defined common customer, product, and order records with clear ownership and role permissions."
      },
      {
        title: "Deliver in phases",
        description:
          "We rolled out CRM and inventory first, then connected invoicing and reporting with minimal disruption."
      },
      {
        title: "Migrate, train, and support",
        description:
          "We cleaned and imported legacy data, validated records, and supported users through adoption."
      }
    ],
    features: [
      {
        icon: FiTrendingUp,
        title: "Unified Sales Pipeline",
        description:
          "Leads, quotes, and conversion history tied to each customer account."
      },
      {
        icon: FiLayers,
        title: "Connected Inventory",
        description:
          "Stock levels and order status synchronized with fulfillment workflows."
      },
      {
        icon: FiBarChart2,
        title: "Finance Visibility",
        description:
          "Invoices, payments, and summaries linked to real order records."
      },
      {
        icon: FiShield,
        title: "Governed Access",
        description:
          "Role-based permissions and audit trails across departments."
      }
    ],
    outcomes: [
      "One shared customer and order record across departments",
      "Fewer manual reconciliations and duplicated entries",
      "Clearer visibility from lead to invoice",
      "Phased adoption that kept daily operations running"
    ],
    ctaHeading: "Ready to connect your business systems?",
    ctaText:
      "Let's map your workflows and plan a CRM/ERP rollout that fits your team."
  },
  {
    slug: "telehealth-mobile-app",
    title: "Telehealth Mobile Application",
    category: "Mobile",
    tagline: "Accessible care scheduling and consultations on iOS and Android",
    icon: FiSmartphone,
    accent: "indigo",
    summary:
      "A patient-facing mobile experience for booking appointments, managing profiles, and joining virtual consultations with clear privacy-aware design.",
    services: [
      { label: "Mobile App Development", to: "/services/mobile-app-development" },
      { label: "UI/UX Design", to: "/services/ui-ux-design" }
    ],
    technologies: ["React Native / Native UX", "Node.js", "REST APIs", "Push Notifications", "AWS"],
    scope: [
      "Patient onboarding and profiles",
      "Appointment booking and reminders",
      "Secure consultation flows",
      "Cross-platform responsive UX"
    ],
    challenge:
      "Patients needed a simple, trustworthy way to schedule and manage appointments without navigating complex forms or confusing medical terminology, while staff needed reliable scheduling data.",
    approach: [
      {
        title: "Research patient journeys",
        description:
          "We mapped the steps from first booking to consultation and identified points where users commonly drop off."
      },
      {
        title: "Design for clarity and comfort",
        description:
          "We built accessible, touch-friendly screens with plain language and clear confirmations."
      },
      {
        title: "Build and integrate",
        description:
          "We implemented the app, connected scheduling APIs, authentication, and reminder notifications."
      },
      {
        title: "Test across devices",
        description:
          "We validated flows on real phones and tablets, checking reliability, privacy prompts, and error states."
      }
    ],
    features: [
      {
        icon: FiPenTool,
        title: "Guided Booking",
        description:
          "Step-by-step scheduling with clear availability and confirmation."
      },
      {
        icon: FiMessageSquare,
        title: "Appointment Reminders",
        description:
          "Timely notifications and easy rescheduling to reduce missed visits."
      },
      {
        icon: FiShield,
        title: "Privacy-Conscious Design",
        description:
          "Clear consent, secure authentication, and careful handling of personal data."
      },
      {
        icon: FiUsers,
        title: "Patient Profile",
        description:
          "Organized history, preferences, and upcoming consultations."
      }
    ],
    outcomes: [
      "A simpler path from booking to consultation",
      "Clearer communication and fewer scheduling surprises",
      "Consistent experience across mobile devices",
      "Scalable API foundation for future care features"
    ],
    ctaHeading: "Building a patient or customer mobile app?",
    ctaText:
      "Let's design a mobile experience that is intuitive, dependable, and built for real users."
  },
  {
    slug: "cloud-devops-modernization",
    title: "Cloud Migration & DevOps Modernization",
    category: "Cloud & AI",
    tagline: "From manual releases to repeatable, observable cloud delivery",
    icon: FiCloud,
    accent: "sky",
    summary:
      "A cloud migration and automation initiative that moves applications onto AWS with containerized deployments, CI/CD pipelines, and centralized monitoring.",
    services: [
      { label: "Cloud Computing", to: "/services/cloud-computing" },
      { label: "Software Development", to: "/services/software-development" }
    ],
    technologies: ["AWS", "Docker", "Terraform", "CI/CD", "CloudWatch", "Linux"],
    scope: [
      "AWS environment architecture",
      "Containerized application deployments",
      "Automated build and release pipelines",
      "Monitoring, backups, and IAM policies"
    ],
    challenge:
      "Applications ran on manually configured servers with ad-hoc deploys, making releases risky and troubleshooting slow. The team needed a dependable cloud foundation without interrupting active services.",
    approach: [
      {
        title: "Assess current workloads",
        description:
          "We inventoried servers, dependencies, traffic patterns, and backup needs to plan a staged move."
      },
      {
        title: "Build the cloud foundation",
        description:
          "We provisioned networks, IAM roles, managed databases, and monitoring using repeatable configuration."
      },
      {
        title: "Automate delivery",
        description:
          "We containerized services and introduced CI/CD pipelines with staging and rollback paths."
      },
      {
        title: "Migrate and optimize",
        description:
          "We moved workloads in phases, validated performance, and tuned resource sizing and alerts."
      }
    ],
    features: [
      {
        icon: FiCloud,
        title: "AWS Infrastructure",
        description:
          "Right-sized compute, storage, networking, and managed services."
      },
      {
        icon: FiGitBranch,
        title: "CI/CD Pipelines",
        description:
          "Automated testing and deployment with consistent environments."
      },
      {
        icon: FiActivity,
        title: "Centralized Observability",
        description:
          "Logs, metrics, and alerts that surface issues early."
      },
      {
        icon: FiLock,
        title: "Security & Recovery",
        description:
          "Least-privilege access, automated backups, and restore checks."
      }
    ],
    outcomes: [
      "Repeatable, lower-risk releases instead of manual deployments",
      "Better visibility into application health and resource usage",
      "Clearer security boundaries and tested recovery procedures",
      "Infrastructure that can scale with traffic and new services"
    ],
    ctaHeading: "Ready to modernize your infrastructure?",
    ctaText:
      "Let's plan a cloud migration and automation roadmap for your applications."
  },
  {
    slug: "ai-knowledge-assistant",
    title: "AI Knowledge Assistant",
    category: "Cloud & AI",
    tagline: "Grounded answers drawn from a company's own documentation",
    icon: FiCpu,
    accent: "violet",
    summary:
      "A retrieval-augmented AI assistant that helps teams find accurate answers from internal documentation while preserving access controls and transparency.",
    services: [
      { label: "AI & Machine Learning", to: "/services/ai-ml" },
      { label: "Software Development", to: "/services/software-development" }
    ],
    technologies: ["Python", "LLM APIs", "Vector Search", "Node.js", "React"],
    scope: [
      "Document ingestion and indexing",
      "Retrieval-augmented generation (RAG)",
      "Source-linked answers and citations",
      "Access-aware querying and evaluation"
    ],
    challenge:
      "Teams spent significant time searching fragmented documentation and asking repeated questions. A generic chatbot risked unreliable answers, so responses had to be grounded in approved content with sources shown.",
    approach: [
      {
        title: "Audit knowledge sources",
        description:
          "We identified trusted documents, access rules, and the most common questions users needed answered."
      },
      {
        title: "Build the retrieval pipeline",
        description:
          "We implemented ingestion, chunking, indexing, and search over approved content."
      },
      {
        title: "Add grounded generation",
        description:
          "We connected an LLM with source citations, guardrails, and clear fallback behavior when answers were uncertain."
      },
      {
        title: "Evaluate with real questions",
        description:
          "We tested accuracy, relevance, and response quality with representative user queries before rollout."
      }
    ],
    features: [
      {
        icon: FiSearch,
        title: "Grounded Retrieval",
        description:
          "Answers based on approved documents rather than unverified model memory."
      },
      {
        icon: FiCheckCircle,
        title: "Citations & Transparency",
        description:
          "Source links alongside responses so users can verify information."
      },
      {
        icon: FiShield,
        title: "Access Awareness",
        description:
          "Permission-aware retrieval and careful handling of sensitive content."
      },
      {
        icon: FiBarChart2,
        title: "Quality Evaluation",
        description:
          "Ongoing checks on relevance, accuracy, and unanswered questions."
      }
    ],
    outcomes: [
      "Faster answers grounded in the organization's own knowledge",
      "Clear source attribution that builds user trust",
      "Reduced repetition of routine documentation questions",
      "An evaluable foundation for expanding into new knowledge sources"
    ],
    ctaHeading: "Exploring practical AI for your team?",
    ctaText:
      "Let's identify a high-value use case and build a grounded, secure AI solution."
  }
];

export const getCaseStudy = (slug) =>
  caseStudies.find((study) => study.slug === slug);

export const portfolioIconMap = {
  "bar-chart-2": FiBarChart2,
  "shopping-cart": FiShoppingCart,
  database: FiDatabase,
  smartphone: FiSmartphone,
  cloud: FiCloud,
  cpu: FiCpu,
  layers: FiLayers,
  shield: FiShield,
  zap: FiZap,
  "git-branch": FiGitBranch,
  "trending-up": FiTrendingUp,
  users: FiUsers,
  "pen-tool": FiPenTool,
  tool: FiTool,
  "message-square": FiMessageSquare,
  "check-circle": FiCheckCircle,
  "credit-card": FiCreditCard,
  activity: FiActivity,
  lock: FiLock,
  search: FiSearch
};

const iconKeyByComponent = new Map([
  [FiBarChart2, "bar-chart-2"],
  [FiShoppingCart, "shopping-cart"],
  [FiDatabase, "database"],
  [FiSmartphone, "smartphone"],
  [FiCloud, "cloud"],
  [FiCpu, "cpu"],
  [FiLayers, "layers"],
  [FiShield, "shield"],
  [FiZap, "zap"],
  [FiGitBranch, "git-branch"],
  [FiTrendingUp, "trending-up"],
  [FiUsers, "users"],
  [FiPenTool, "pen-tool"],
  [FiTool, "tool"],
  [FiMessageSquare, "message-square"],
  [FiCheckCircle, "check-circle"],
  [FiCreditCard, "credit-card"],
  [FiActivity, "activity"],
  [FiLock, "lock"],
  [FiSearch, "search"]
]);

export const portfolioAccentByCategory = {
  "Web & SaaS": "blue",
  "Mobile": "indigo",
  "Cloud & AI": "violet",
  "Commerce & ERP": "teal"
};

const normalizeServiceLinks = (project, fallback) => {
  if (Array.isArray(project?.serviceLinks) && project.serviceLinks.length > 0) {
    const links = project.serviceLinks
      .map((item) => ({ label: item?.label || "", to: item?.to || "" }))
      .filter((item) => item.label && item.to);
    if (links.length > 0) return links;
  }
  if (Array.isArray(project?.services) && project.services.length > 0 && typeof project.services[0] === "object") {
    const links = project.services
      .map((item) => ({ label: item?.label || "", to: item?.to || "" }))
      .filter((item) => item.label && item.to);
    if (links.length > 0) return links;
  }
  if (Array.isArray(fallback?.services) && fallback.services.length > 0 && typeof fallback.services[0] === "object") {
    return fallback.services;
  }
  return [];
};

const normalizeFeatures = (features, fallbackFeatures = []) => {
  const source = Array.isArray(features) && features.length > 0 ? features : fallbackFeatures;
  return source.map((feature) => {
    const fallbackIconKey = feature?.icon ? iconKeyByComponent.get(feature.icon) : "check-circle";
    const iconKey = feature?.iconKey || fallbackIconKey || "check-circle";
    return {
      ...feature,
      iconKey,
      icon: portfolioIconMap[iconKey] || feature?.icon || FiCheckCircle,
      title: feature?.title || "",
      description: feature?.description || ""
    };
  });
};

export const normalizeCaseStudy = (project) => {
  if (!project || typeof project !== "object") return null;
  const fallback = getCaseStudy(project.slug);
  const category = project.category || fallback?.category || "Web & SaaS";
  const fallbackIconKey = fallback?.icon ? iconKeyByComponent.get(fallback.icon) : "layers";
  const iconKey = project.iconKey || fallbackIconKey || "layers";
  const serviceLinks = normalizeServiceLinks(project, fallback);

  return {
    ...fallback,
    ...project,
    title: project.title || fallback?.title || "Untitled case study",
    slug: project.slug || fallback?.slug || "",
    category,
    tagline: project.tagline || fallback?.tagline || project.summary || fallback?.summary || "",
    summary: project.summary || fallback?.summary || "",
    description: project.description || fallback?.description || project.summary || fallback?.summary || "",
    challenge: project.challenge || fallback?.challenge || project.description || fallback?.description || "",
    scope: Array.isArray(project.scope) && project.scope.length > 0 ? project.scope : (fallback?.scope || []),
    services: serviceLinks.length > 0 ? serviceLinks : (fallback?.services || []),
    technologies: Array.isArray(project.technologies) && project.technologies.length > 0 ? project.technologies : (fallback?.technologies || []),
    approach: Array.isArray(project.approach) && project.approach.length > 0 ? project.approach : (fallback?.approach || []),
    features: normalizeFeatures(project.features, fallback?.features || []),
    outcomes: Array.isArray(project.outcomes) && project.outcomes.length > 0 ? project.outcomes : (fallback?.outcomes || []),
    icon: portfolioIconMap[iconKey] || fallback?.icon || FiLayers,
    accent: project.accent || fallback?.accent || portfolioAccentByCategory[category] || "blue",
    ctaHeading: project.ctaHeading || fallback?.ctaHeading || "Have a project in mind?",
    ctaText: project.ctaText || fallback?.ctaText || "Tell us what you want to achieve and we'll help you plan a practical solution."
  };
};
