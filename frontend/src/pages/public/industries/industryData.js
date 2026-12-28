import {
  FiHeart,
  FiCreditCard,
  FiShoppingBag,
  FiBookOpen,
  FiTruck,
  FiHome,
  FiLayers,
  FiShield,
  FiZap,
  FiBarChart2,
  FiUsers,
  FiCode,
  FiSmartphone,
  FiDatabase,
  FiLock,
  FiGitBranch,
  FiCpu
} from "react-icons/fi";

export const industries = [
  {
    slug: "healthcare-telehealth",
    name: "Healthcare & Telehealth",
    icon: FiHeart,
    accent: "blue",
    tagline: "Patient-centered digital experiences with dependable workflows",
    summary:
      "We build appointment, consultation, and patient-management platforms that simplify access to care while respecting privacy and operational limits.",
    challenges: [
      "Fragmented scheduling and patient records across separate tools",
      "Complex privacy and access requirements for sensitive information",
      "Interfaces that must be simple for patients and staff alike"
    ],
    solutions: [
      {
        icon: FiSmartphone,
        title: "Patient & Telehealth Apps",
        description:
          "Cross-platform mobile experiences for booking, profiles, reminders, and virtual consultations."
      },
      {
        icon: FiShield,
        title: "Privacy-Conscious Architecture",
        description:
          "Role-based access, secure authentication, and careful handling of sensitive records."
      },
      {
        icon: FiGitBranch,
        title: "System Integration",
        description:
          "API connections to scheduling, billing, notification, and internal clinical systems."
      }
    ],
    services: [
      { label: "Mobile App Development", to: "/services/mobile-app-development" },
      { label: "Web Development", to: "/services/web-development" },
      { label: "UI/UX Design", to: "/services/ui-ux-design" }
    ],
    technologies: ["React", "Node.js", "REST APIs", "MongoDB", "AWS"],
    relatedCaseStudy: {
      label: "Telehealth Mobile Application",
      to: "/portfolio/telehealth-mobile-app"
    }
  },
  {
    slug: "fintech-financial-services",
    name: "Fintech & Financial Services",
    icon: FiCreditCard,
    accent: "teal",
    tagline: "Secure, auditable platforms for financial operations",
    summary:
      "We develop portals, dashboards, and integration services that help financial teams manage data, transactions, and reporting with confidence.",
    challenges: [
      "High expectations for security, auditability, and reliability",
      "Manual reconciliation across banking, payment, and accounting systems",
      "Dashboards that must turn complex data into clear decisions"
    ],
    solutions: [
      {
        icon: FiLock,
        title: "Secure API & Access Control",
        description:
          "Validated APIs, least-privilege roles, and structured logging across sensitive workflows."
      },
      {
        icon: FiBarChart2,
        title: "Financial Dashboards",
        description:
          "Role-aware reporting views with filters, summaries, and export-ready data."
      },
      {
        icon: FiGitBranch,
        title: "Payment & Ledger Integrations",
        description:
          "Connectors for payment gateways, accounting platforms, and internal finance systems."
      }
    ],
    services: [
      { label: "Software Development", to: "/services/software-development" },
      { label: "Web Development", to: "/services/web-development" },
      { label: "Cloud Computing", to: "/services/cloud-computing" }
    ],
    technologies: ["React", "Node.js", "PostgreSQL", "AWS", "Docker"],
    relatedCaseStudy: {
      label: "SaaS Analytics Platform",
      to: "/portfolio/saas-analytics-platform"
    }
  },
  {
    slug: "ecommerce-retail",
    name: "E-commerce & Retail",
    icon: FiShoppingBag,
    accent: "purple",
    tagline: "Storefronts and commerce operations built to convert and scale",
    summary:
      "From custom storefronts to multi-vendor marketplaces and inventory integration, we build commerce systems that support both customers and operators.",
    challenges: [
      "Slow product discovery and drop-offs during checkout",
      "Inventory, orders, and catalogs spread across disconnected tools",
      "Vendor and fulfillment workflows that do not scale with demand"
    ],
    solutions: [
      {
        icon: FiShoppingBag,
        title: "Custom Storefronts",
        description:
          "Fast, responsive shopping experiences with search, catalog filters, and reliable checkout."
      },
      {
        icon: FiUsers,
        title: "Multi-Vendor & Admin Portals",
        description:
          "Self-service vendor management alongside central moderation, commission, and reporting tools."
      },
      {
        icon: FiDatabase,
        title: "Inventory & ERP Sync",
        description:
          "Connected stock, order, and invoicing workflows that reduce manual reconciliation."
      }
    ],
    services: [
      { label: "E-commerce Development", to: "/services/ecommerce" },
      { label: "CRM & ERP Development", to: "/services/crm-erp" },
      { label: "UI/UX Design", to: "/services/ui-ux-design" }
    ],
    technologies: ["React", "Node.js", "MongoDB", "Payment APIs", "AWS"],
    relatedCaseStudy: {
      label: "Multi-Vendor Commerce Marketplace",
      to: "/portfolio/multi-vendor-marketplace"
    }
  },
  {
    slug: "education-edtech",
    name: "Education & EdTech",
    icon: FiBookOpen,
    accent: "sky",
    tagline: "Accessible learning platforms for students, educators, and teams",
    summary:
      "We create course portals, student dashboards, and knowledge tools that make learning and administration clearer for every participant.",
    challenges: [
      "Course materials and progress scattered across multiple systems",
      "Limited self-service visibility for learners and instructors",
      "Content and knowledge bases that are difficult to search effectively"
    ],
    solutions: [
      {
        icon: FiLayers,
        title: "Learning Portals",
        description:
          "Structured course areas, progress views, and role-based dashboards for students and staff."
      },
      {
        icon: FiCpu,
        title: "Knowledge & AI Assistants",
        description:
          "Grounded question-answering tools built on approved educational content with citations."
      },
      {
        icon: FiZap,
        title: "Performance & Accessibility",
        description:
          "Fast, mobile-friendly interfaces designed to work across devices and connectivity levels."
      }
    ],
    services: [
      { label: "Web Development", to: "/services/web-development" },
      { label: "AI & Machine Learning", to: "/services/ai-ml" },
      { label: "UI/UX Design", to: "/services/ui-ux-design" }
    ],
    technologies: ["React", "Node.js", "MongoDB", "Python", "AWS"],
    relatedCaseStudy: {
      label: "AI Knowledge Assistant",
      to: "/portfolio/ai-knowledge-assistant"
    }
  },
  {
    slug: "logistics-supply-chain",
    name: "Logistics & Supply Chain",
    icon: FiTruck,
    accent: "indigo",
    tagline: "Operational visibility from warehouse to delivery",
    summary:
      "We connect orders, stock, field teams, and reporting into practical platforms that keep daily operations moving and management informed.",
    challenges: [
      "Manual updates between warehouses, dispatch, and customer teams",
      "Limited real-time visibility into order and stock status",
      "Field teams working without dependable mobile tools"
    ],
    solutions: [
      {
        icon: FiDatabase,
        title: "Inventory & Order Tracking",
        description:
          "Unified records that connect stock levels, order status, and fulfillment steps."
      },
      {
        icon: FiSmartphone,
        title: "Field & Mobile Tools",
        description:
          "Touch-friendly mobile workflows for updates, scanning, and task completion on the go."
      },
      {
        icon: FiBarChart2,
        title: "Operational Reporting",
        description:
          "Dashboards that surface delays, bottlenecks, and performance trends clearly."
      }
    ],
    services: [
      { label: "CRM & ERP Development", to: "/services/crm-erp" },
      { label: "Mobile App Development", to: "/services/mobile-app-development" },
      { label: "Software Development", to: "/services/software-development" }
    ],
    technologies: ["React", "Node.js", "PostgreSQL", "REST APIs", "Docker"],
    relatedCaseStudy: {
      label: "Enterprise CRM & ERP Rollout",
      to: "/portfolio/enterprise-crm-erp"
    }
  },
  {
    slug: "real-estate-property",
    name: "Real Estate & Property",
    icon: FiHome,
    accent: "violet",
    tagline: "Digital platforms for listings, inquiries, and client management",
    summary:
      "We build property portals, CRM workflows, and analytics views that help agencies and property teams manage listings and client relationships.",
    challenges: [
      "Listings and inquiries tracked through spreadsheets and messaging apps",
      "Slow, outdated property search experiences on mobile devices",
      "Weak visibility into lead status, viewings, and conversions"
    ],
    solutions: [
      {
        icon: FiCode,
        title: "Property Portals",
        description:
          "Responsive listing websites with search, filters, maps, and inquiry capture."
      },
      {
        icon: FiUsers,
        title: "Agent CRM Workflows",
        description:
          "Lead pipelines, viewing schedules, and client records organized in one system."
      },
      {
        icon: FiBarChart2,
        title: "Portfolio Insights",
        description:
          "Reporting views across listings, inquiries, and conversion activity."
      }
    ],
    services: [
      { label: "Web Development", to: "/services/web-development" },
      { label: "CRM & ERP Development", to: "/services/crm-erp" },
      { label: "E-commerce Development", to: "/services/ecommerce" }
    ],
    technologies: ["React", "Node.js", "MongoDB", "AWS", "REST APIs"],
    relatedCaseStudy: {
      label: "SaaS Analytics Platform",
      to: "/portfolio/saas-analytics-platform"
    }
  }
];
