import {
  FiArrowUpRight,
  FiBox,
  FiCode,
  FiServer,
  FiDatabase,
  FiLayers,
  FiCpu,
  FiCloud,
  FiGitBranch,
  FiPenTool,
  FiMonitor,
  FiSmartphone,
  FiShoppingCart,
  FiGrid,
  FiTerminal,
  FiTool,
  FiSearch,
  FiShield,
  FiTrendingUp,
  FiZap,
  FiUsers,
  FiHeadphones,
  FiActivity,
  FiLock,
  FiPackage,
  FiBarChart2
} from "react-icons/fi";

export const homeTechnologyLinks = {
  "React.js": "/technologies/react",
  "Node.js": "/technologies/nodejs-express",
  "Express.js": "/technologies/nodejs-express",
  MongoDB: "/technologies/mongodb",
  JavaScript: "/technologies/mern-stack",
  HTML5: "/technologies/react",
  CSS3: "/technologies/react",
  Java: "/technologies/python-java",
  Python: "/technologies/python-java",
  AWS: "/technologies/aws-cloud",
  Git: "/technologies/aws-cloud",
  GitHub: "/technologies/aws-cloud"
};

export const technologies = [
  {
    slug: "mern-stack",
    tag: "MERN STACK",
    name: "MERN Stack",
    category: "Full-Stack JavaScript",
    summary:
      "MongoDB, Express.js, React, and Node.js working together to build flexible, modern web applications with one consistent language.",
    heroLine: "Full-Stack Products on the",
    heroHighlight: "MERN Stack",
    heroDescription:
      "Sernite builds responsive, scalable web applications on MongoDB, Express.js, React, and Node.js—giving your team one unified JavaScript foundation from interface to database.",
    panelTitle: "One stack, end to end",
    panelPoints: [
      "React interfaces with clean component architecture",
      "Node.js and Express REST APIs and services",
      "Flexible MongoDB data models and queries",
      "Shared JavaScript across frontend and backend"
    ],
    introTitle: "A Cohesive Foundation for Modern Web Apps",
    introDescription:
      "Using a single language across the entire product reduces handoff friction, speeds up development, and makes it easier for teams to maintain and extend what we build.",
    introParagraphs: [
      "The MERN stack pairs React's component-driven UI with Node.js and Express for dependable server-side logic, while MongoDB stores data in flexible documents that adapt as your product evolves.",
      "We tailor each layer to your needs—adding authentication, role-based access, integrations, caching, and deployment pipelines so the stack supports real business workloads."
    ],
    highlightTitle: "JavaScript from UI to database",
    highlightDescription:
      "Fewer language boundaries mean faster iteration, easier debugging, and a cleaner path from prototype to production.",
    relatedServices: [
      { label: "Web Development", to: "/services/web-development" },
      { label: "Software Development", to: "/services/software-development" },
      { label: "Mobile App Development", to: "/services/mobile-app-development" }
    ],
    capabilities: [
      {
        icon: FiLayers,
        title: "React Frontend Architecture",
        description:
          "We build organized component trees, reusable UI patterns, and responsive layouts that stay easy to extend.",
        features: [
          "Reusable component libraries and routing",
          "State management and API data layers",
          "Responsive, accessible interfaces"
        ]
      },
      {
        icon: FiServer,
        title: "Express & Node.js APIs",
        description:
          "We design secure REST APIs with clear validation, error handling, logging, and service boundaries.",
        features: [
          "Modular routes and middleware",
          "Authentication and role-based access",
          "Consistent response and error formats"
        ]
      },
      {
        icon: FiDatabase,
        title: "MongoDB Data Modeling",
        description:
          "We structure documents, indexes, and relationships around how your application reads and writes data.",
        features: [
          "Schema design with Mongoose",
          "Query and index optimization",
          "Aggregation pipelines for reporting"
        ]
      },
      {
        icon: FiLock,
        title: "Authentication & Authorization",
        description:
          "We implement secure sign-in, token handling, password hashing, and permission rules for every user role.",
        features: [
          "JWT and session-based authentication",
          "Role and permission middleware",
          "Secure password and secret handling"
        ]
      },
      {
        icon: FiZap,
        title: "Performance & Real-Time Features",
        description:
          "We add caching, pagination, and real-time updates so the application remains fast as traffic and data grow.",
        features: [
          "Caching and query tuning",
          "WebSockets or live event updates",
          "Code splitting and asset optimization"
        ]
      },
      {
        icon: FiTool,
        title: "Testing & Deployment",
        description:
          "We automate builds, tests, and releases so your MERN application ships reliably and is easy to update.",
        features: [
          "Automated build and lint checks",
          "Environment configuration and CI/CD",
          "Monitoring and error tracking"
        ]
      }
    ],
    useCases: [
      {
        icon: FiGrid,
        title: "SaaS Applications",
        description:
          "Multi-user products with accounts, dashboards, subscriptions, and configurable workflows."
      },
      {
        icon: FiBarChart2,
        title: "Business Dashboards",
        description:
          "Live reporting interfaces that pull together data from multiple sources into clear views."
      },
      {
        icon: FiShoppingCart,
        title: "Online Marketplaces",
        description:
          "Catalog-driven platforms with search, user roles, order flows, and third-party integrations."
      },
      {
        icon: FiUsers,
        title: "Internal Business Tools",
        description:
          "Portals that replace spreadsheets with structured data, permissions, and automated tasks."
      }
    ],
    ecosystem: [
      { name: "React", category: "UI Library", icon: FiLayers },
      { name: "Node.js", category: "Runtime", icon: FiServer },
      { name: "Express.js", category: "Server Framework", icon: FiCode },
      { name: "MongoDB", category: "Database", icon: FiDatabase },
      { name: "JavaScript", category: "Core Language", icon: FiTerminal },
      { name: "Mongoose", category: "ODM", icon: FiBox },
      { name: "JWT & OAuth", category: "Authentication", icon: FiLock },
      { name: "Vite", category: "Build Tooling", icon: FiTool },
      { name: "Docker", category: "Packaging", icon: FiCloud }
    ],
    reasons: [
      {
        icon: FiCode,
        title: "One Language Across the Stack",
        description:
          "Shared JavaScript simplifies collaboration, code reuse, and long-term maintenance."
      },
      {
        icon: FiLayers,
        title: "Flexible Product Structure",
        description:
          "Component-based UI and document storage make it straightforward to add features incrementally."
      },
      {
        icon: FiShield,
        title: "Security Built In",
        description:
          "We apply validation, access control, and secure configuration from the first sprint."
      },
      {
        icon: FiHeadphones,
        title: "Production Partnership",
        description:
          "We support deployment, monitoring, and improvements after launch—not just initial delivery."
      }
    ],
    faqs: [
      {
        question: "When is the MERN stack a good choice?",
        answer:
          "MERN works well for dynamic web applications, dashboards, SaaS products, and APIs where flexible data structures and fast iteration are valuable."
      },
      {
        question: "Can you integrate MERN apps with our existing systems?",
        answer:
          "Yes. We connect MERN applications to external APIs, databases, payment providers, authentication services, and internal business software."
      },
      {
        question: "Do you use TypeScript with MERN?",
        answer:
          "Yes, when a project benefits from stronger type safety across frontend and backend we can build the same architecture with TypeScript."
      },
      {
        question: "Is MongoDB suitable for complex reporting?",
        answer:
          "Yes. We use aggregation pipelines, indexes, and—where relational reporting is a better fit—combine MongoDB with SQL or analytics tooling."
      },
      {
        question: "Can the backend also serve our mobile apps?",
        answer:
          "Absolutely. The same Node.js and Express API layer can support React web apps alongside iOS and Android clients."
      }
    ],
    ctaTitle: "Ready to build your next product on MERN?",
    ctaDescription:
      "Tell us what you are building and we'll design a full-stack architecture that fits your goals and grows with your business."
  },
  {
    slug: "react",
    tag: "REACT",
    name: "React",
    category: "Frontend Library",
    summary:
      "Component-driven interfaces built with React for fast, interactive, and maintainable web experiences.",
    heroLine: "Interactive Interfaces Built",
    heroHighlight: "With React",
    heroDescription:
      "Sernite uses React to create responsive, component-based web applications that feel fast, stay organized, and adapt easily as your product grows.",
    panelTitle: "Why we build with React",
    panelPoints: [
      "Reusable components and consistent UI patterns",
      "Fast, responsive interactions with efficient rendering",
      "Strong ecosystem for routing, state, and testing",
      "Flexible integration with APIs and design systems"
    ],
    introTitle: "Modern UI Engineering With Reusable Building Blocks",
    introDescription:
      "React lets us break complex interfaces into clear, testable components—so your product stays consistent and new screens can be added without rewriting existing ones.",
    introParagraphs: [
      "We build React applications with thoughtful state management, clean data-fetching layers, and accessible markup, whether you need a customer-facing website or a data-heavy dashboard.",
      "From a simple single-page application to a Next.js-powered platform with server rendering and SEO, we choose the setup that fits your performance and content needs."
    ],
    highlightTitle: "Interfaces that stay maintainable",
    highlightDescription:
      "Organized components, documented patterns, and clear handoff with your design system keep your frontend healthy over time.",
    relatedServices: [
      { label: "Web Development", to: "/services/web-development" },
      { label: "UI/UX Design", to: "/services/ui-ux-design" },
      { label: "E-commerce Development", to: "/services/ecommerce" }
    ],
    capabilities: [
      {
        icon: FiLayers,
        title: "Component Architecture",
        description:
          "We structure reusable UI components and layouts that reflect your design system and brand.",
        features: [
          "Composable layouts and shared primitives",
          "Consistent styling tokens and themes",
          "Documented component usage"
        ]
      },
      {
        icon: FiZap,
        title: "State & Data Management",
        description:
          "We manage client state, caching, and API data cleanly so interactions feel immediate and reliable.",
        features: [
          "Hooks, context, or Redux Toolkit",
          "Server-state caching and synchronization",
          "Loading, error, and empty states"
        ]
      },
      {
        icon: FiMonitor,
        title: "Routing & Responsive Layouts",
        description:
          "We build multi-view applications with clean navigation and layouts that work on every screen size.",
        features: [
          "Client-side and nested routing",
          "Mobile-first responsive components",
          "Accessible navigation patterns"
        ]
      },
      {
        icon: FiSearch,
        title: "Performance Optimization",
        description:
          "We keep interfaces fast through code splitting, memoization, lazy loading, and careful asset handling.",
        features: [
          "Route-level code splitting",
          "Image and bundle optimization",
          "Core Web Vitals improvements"
        ]
      },
      {
        icon: FiPenTool,
        title: "Design System Integration",
        description:
          "We translate Figma designs into accurate, accessible React components with consistent interaction states.",
        features: [
          "Pixel-accurate visual implementation",
          "Reusable tokens, typography, and spacing",
          "Accessibility and keyboard support"
        ]
      },
      {
        icon: FiTool,
        title: "Testing & Maintainability",
        description:
          "We add component tests, linting, and clear project structure so your frontend stays dependable through updates.",
        features: [
          "Component and integration testing",
          "ESLint and formatting standards",
          "Clean documentation and handoff"
        ]
      }
    ],
    useCases: [
      {
        icon: FiGrid,
        title: "SaaS Dashboards",
        description:
          "Data-rich interfaces with filters, charts, tables, and role-aware views."
      },
      {
        icon: FiShoppingCart,
        title: "E-commerce Storefronts",
        description:
          "Fast product discovery, cart interactions, and checkout flows."
      },
      {
        icon: FiUsers,
        title: "Customer Portals",
        description:
          "Self-service areas for accounts, documents, support, and order tracking."
      },
      {
        icon: FiMonitor,
        title: "Marketing Websites",
        description:
          "Polished, responsive websites with strong performance and SEO foundations."
      }
    ],
    ecosystem: [
      { name: "React", category: "UI Library", icon: FiLayers },
      { name: "Next.js", category: "React Framework", icon: FiMonitor },
      { name: "Vite", category: "Build Tool", icon: FiTool },
      { name: "React Router", category: "Routing", icon: FiGitBranch },
      { name: "Redux Toolkit", category: "State Management", icon: FiBox },
      { name: "React Query", category: "Server State", icon: FiZap },
      { name: "Storybook", category: "Component Docs", icon: FiPenTool },
      { name: "Vitest / Jest", category: "Testing", icon: FiShield },
      { name: "React Icons", category: "Iconography", icon: FiCode }
    ],
    reasons: [
      {
        icon: FiLayers,
        title: "Built to Reuse",
        description:
          "Component-driven code reduces duplication and speeds up new feature delivery."
      },
      {
        icon: FiZap,
        title: "Fast User Experience",
        description:
          "Efficient rendering and optimization keep interfaces responsive as data grows."
      },
      {
        icon: FiPenTool,
        title: "Design-Faithful Delivery",
        description:
          "We work closely with design specs so the finished interface matches the intended experience."
      },
      {
        icon: FiHeadphones,
        title: "Long-Term Maintainability",
        description:
          "Clear structure, tests, and documentation make future updates straightforward."
      }
    ],
    faqs: [
      {
        question: "Do you build both React and Next.js applications?",
        answer:
          "Yes. We choose React with Vite for highly interactive applications and Next.js when server rendering, routing conventions, or SEO are especially important."
      },
      {
        question: "Can you work with our existing React codebase?",
        answer:
          "Yes. We can audit, refactor, add features, improve performance, or align an existing React app with your design system."
      },
      {
        question: "How do you connect React to a backend?",
        answer:
          "We build clean API layers with caching, authentication, validation, and clear loading and error handling against REST or GraphQL services."
      },
      {
        question: "Do you implement accessibility in React interfaces?",
        answer:
          "Yes. We use semantic markup, keyboard-friendly controls, visible focus states, and accessible component patterns throughout."
      },
      {
        question: "Can React power a mobile app?",
        answer:
          "For mobile we typically recommend native iOS/Android or React Native where it fits. We can advise on the best approach for your product."
      }
    ],
    ctaTitle: "Ready to build a better React interface?",
    ctaDescription:
      "Let's turn your design and product goals into a fast, maintainable React application your users enjoy."
  },
  {
    slug: "nodejs-express",
    tag: "NODE.JS & EXPRESS",
    name: "Node.js & Express",
    category: "Backend & APIs",
    summary:
      "Fast, modular server-side applications and REST APIs built with Node.js and Express.js.",
    heroLine: "Dependable APIs Powered",
    heroHighlight: "By Node.js & Express",
    heroDescription:
      "Sernite designs and builds Node.js and Express backends that power web platforms, mobile apps, and business integrations with clean architecture and predictable performance.",
    panelTitle: "Backend services we build",
    panelPoints: [
      "REST APIs with validation and clear error handling",
      "Authentication, permissions, and security middleware",
      "Real-time communication and background jobs",
      "Service integrations and cloud-ready deployment"
    ],
    introTitle: "Server-Side Engineering That Keeps Products Moving",
    introDescription:
      "Node.js and Express give us a lightweight, flexible foundation for APIs and services—ideal for data-driven products that need rapid development without sacrificing structure.",
    introParagraphs: [
      "We organize Express applications into clear layers for routes, controllers, services, and data access, making it straightforward to test, document, and scale individual capabilities.",
      "Whether your backend supports a React website, an iOS and Android app, or an internal business platform, we design contracts and security controls that hold up in production."
    ],
    highlightTitle: "APIs designed for the long run",
    highlightDescription:
      "Consistent response formats, structured logging, and thoughtful service boundaries keep your backend understandable as features expand.",
    relatedServices: [
      { label: "Software Development", to: "/services/software-development" },
      { label: "Web Development", to: "/services/web-development" },
      { label: "Mobile App Development", to: "/services/mobile-app-development" }
    ],
    capabilities: [
      {
        icon: FiServer,
        title: "REST API Development",
        description:
          "We build well-structured endpoints with input validation, pagination, filtering, and consistent responses.",
        features: [
          "Modular routes and controllers",
          "Request validation and serialization",
          "API documentation and versioning"
        ]
      },
      {
        icon: FiLock,
        title: "Authentication & Security",
        description:
          "We protect APIs with secure authentication, role-based authorization, helmet headers, and rate limiting.",
        features: [
          "JWT, OAuth, and session strategies",
          "Role and permission checks",
          "Rate limiting, CORS, and secret management"
        ]
      },
      {
        icon: FiDatabase,
        title: "Database & ORM Integration",
        description:
          "We connect Node.js services to MongoDB or SQL databases with clean repositories and query optimization.",
        features: [
          "Mongoose or SQL query layers",
          "Indexing and aggregation support",
          "Migrations and data integrity checks"
        ]
      },
      {
        icon: FiZap,
        title: "Real-Time Communication",
        description:
          "We add WebSockets and event-driven updates for chat, notifications, live dashboards, and collaboration.",
        features: [
          "Socket.IO or WebSocket channels",
          "Authentication-aware connections",
          "Room and event management"
        ]
      },
      {
        icon: FiTool,
        title: "Background Jobs & Automation",
        description:
          "We offload emails, reports, imports, and scheduled tasks to reliable queues and cron workers.",
        features: [
          "Job queues and retry strategies",
          "Scheduled tasks and notifications",
          "Failure logging and alerting"
        ]
      },
      {
        icon: FiActivity,
        title: "Monitoring & Performance",
        description:
          "We instrument services with structured logs, health checks, and performance tuning for production reliability.",
        features: [
          "Structured logging and health endpoints",
          "Caching and query optimization",
          "Error tracking and alerting"
        ]
      }
    ],
    useCases: [
      {
        icon: FiSmartphone,
        title: "Mobile App Backends",
        description:
          "Shared APIs powering iOS and Android applications with push notifications and sync."
      },
      {
        icon: FiGrid,
        title: "SaaS Service Layers",
        description:
          "Multi-tenant APIs with account isolation, billing hooks, and role-based access."
      },
      {
        icon: FiGitBranch,
        title: "Integration Middleware",
        description:
          "Connectors and webhooks bridging payment, CRM, ERP, and third-party systems."
      },
      {
        icon: FiZap,
        title: "Real-Time Applications",
        description:
          "Live feeds, collaborative tools, and instant notification services."
      }
    ],
    ecosystem: [
      { name: "Node.js", category: "Runtime", icon: FiServer },
      { name: "Express.js", category: "Web Framework", icon: FiCode },
      { name: "Socket.IO", category: "Real-Time", icon: FiZap },
      { name: "JWT / Passport", category: "Auth", icon: FiLock },
      { name: "Mongoose", category: "MongoDB ODM", icon: FiDatabase },
      { name: "Redis", category: "Caching & Queues", icon: FiBox },
      { name: "Bull / Cron", category: "Background Jobs", icon: FiTool },
      { name: "Swagger", category: "API Docs", icon: FiPenTool },
      { name: "Docker", category: "Deployment", icon: FiCloud }
    ],
    reasons: [
      {
        icon: FiZap,
        title: "Fast & Efficient I/O",
        description:
          "Non-blocking architecture handles concurrent requests well for API-driven products."
      },
      {
        icon: FiLayers,
        title: "Clean, Modular Structure",
        description:
          "Layered services and documented endpoints keep the codebase easy to extend."
      },
      {
        icon: FiShield,
        title: "Security-First APIs",
        description:
          "Validation, authorization, and safe configuration are built into every service."
      },
      {
        icon: FiHeadphones,
        title: "Production Support",
        description:
          "We monitor, tune, and extend your backend as traffic and requirements evolve."
      }
    ],
    faqs: [
      {
        question: "What kinds of APIs do you build with Node.js and Express?",
        answer:
          "We build REST APIs for web and mobile clients, integration middleware, authentication services, real-time event APIs, and background job services."
      },
      {
        question: "Can Node.js handle large-scale applications?",
        answer:
          "Yes. With proper architecture, caching, indexing, horizontal scaling, and monitoring, Node.js supports high-traffic production systems effectively."
      },
      {
        question: "Do you document the APIs you deliver?",
        answer:
          "Yes. We provide clear endpoint documentation, request/response examples, and environment setup notes for your team."
      },
      {
        question: "Can you connect Express to SQL databases as well as MongoDB?",
        answer:
          "Yes. We work with MongoDB, PostgreSQL, and MySQL, selecting the database that best fits your data and reporting needs."
      },
      {
        question: "Do you support existing Node.js projects?",
        answer:
          "Yes. We can review and improve an existing backend, add endpoints, refactor legacy layers, and strengthen security and performance."
      }
    ],
    ctaTitle: "Need a reliable backend for your product?",
    ctaDescription:
      "Let's design Node.js and Express services that support your web, mobile, and business integration needs."
  },
  {
    slug: "mongodb",
    tag: "MONGODB",
    name: "MongoDB",
    category: "Document Database",
    summary:
      "Flexible document data modeling, high-performance queries, and managed MongoDB Atlas deployments.",
    heroLine: "Flexible Data Foundations",
    heroHighlight: "With MongoDB",
    heroDescription:
      "Sernite designs MongoDB schemas, indexes, and aggregation pipelines that keep your application fast, adaptable, and ready to scale.",
    panelTitle: "What we deliver with MongoDB",
    panelPoints: [
      "Document schemas shaped around real application queries",
      "Indexing and aggregation for fast insights",
      "MongoDB Atlas setup, backups, and monitoring",
      "Secure migrations from legacy data stores"
    ],
    introTitle: "Data Modeling That Matches How You Work",
    introDescription:
      "MongoDB's document model gives evolving products room to change without rigid migrations at every step—when modeled with discipline and clear query patterns.",
    introParagraphs: [
      "We design collections, embedded documents, references, and indexes based on your read and write patterns, avoiding common pitfalls like unbounded arrays or unindexed scans.",
      "From local development setups to managed MongoDB Atlas clusters with replication, backup, and access control, we handle the full database lifecycle."
    ],
    highlightTitle: "Fast queries, flexible schemas",
    highlightDescription:
      "Thoughtful document design and indexing turn MongoDB into a dependable foundation for catalogs, content, and event-heavy applications.",
    relatedServices: [
      { label: "Software Development", to: "/services/software-development" },
      { label: "E-commerce Development", to: "/services/ecommerce" },
      { label: "Cloud Computing", to: "/services/cloud-computing" }
    ],
    capabilities: [
      {
        icon: FiDatabase,
        title: "Document Schema Design",
        description:
          "We model collections and documents around access patterns, balancing embedding and referencing intentionally.",
        features: [
          "Query-driven data modeling",
          "Schema validation rules",
          "Versioning for evolving documents"
        ]
      },
      {
        icon: FiZap,
        title: "Indexing & Query Optimization",
        description:
          "We profile slow queries and add targeted indexes to keep reads and writes fast under load.",
        features: [
          "Single, compound, and text indexes",
          "Query plan analysis with explain()",
          "Pagination and projection optimization"
        ]
      },
      {
        icon: FiBarChart2,
        title: "Aggregation Pipelines",
        description:
          "We build pipelines for reporting, analytics, and derived views directly inside the database.",
        features: [
          "Multi-stage aggregations and facets",
          "Time-series and grouping queries",
          "Reporting-ready data shapes"
        ]
      },
      {
        icon: FiCloud,
        title: "Atlas & Cloud Operations",
        description:
          "We provision and manage MongoDB Atlas clusters with the right tier, regions, and scaling approach.",
        features: [
          "Cluster sizing and region selection",
          "Replica sets and high availability",
          "Monitoring, alerts, and cost control"
        ]
      },
      {
        icon: FiShield,
        title: "Security & Access Control",
        description:
          "We configure database users, least-privilege roles, network allowlists, and encryption in transit.",
        features: [
          "Role-based database users",
          "IP allowlists and private networking",
          "Audit logging and secret hygiene"
        ]
      },
      {
        icon: FiTool,
        title: "Backups & Migration",
        description:
          "We plan safe migrations and configure automated backups with tested restore procedures.",
        features: [
          "Data import and transformation",
          "Scheduled backups and point-in-time recovery",
          "Restore drills and cutover planning"
        ]
      }
    ],
    useCases: [
      {
        icon: FiShoppingCart,
        title: "Product Catalogs",
        description:
          "Variants, attributes, pricing rules, and rich content in flexible documents."
      },
      {
        icon: FiGrid,
        title: "Content & CMS Platforms",
        description:
          "Structured and unstructured content that changes frequently without schema lock-in."
      },
      {
        icon: FiActivity,
        title: "Event & Log Storage",
        description:
          "High-volume activity streams, audit trails, and operational analytics."
      },
      {
        icon: FiUsers,
        title: "Customer Profiles",
        description:
          "Unified records with preferences, activity history, and integrated third-party data."
      }
    ],
    ecosystem: [
      { name: "MongoDB", category: "Database", icon: FiDatabase },
      { name: "Mongoose", category: "ODM", icon: FiBox },
      { name: "MongoDB Atlas", category: "Managed Cloud", icon: FiCloud },
      { name: "Aggregation Framework", category: "Analytics", icon: FiBarChart2 },
      { name: "Compass", category: "Data Explorer", icon: FiSearch },
      { name: "Change Streams", category: "Real-Time", icon: FiZap },
      { name: "Node.js", category: "Application Layer", icon: FiServer },
      { name: "Redis", category: "Caching", icon: FiLayers },
      { name: "Backup & Restore", category: "Resilience", icon: FiShield }
    ],
    reasons: [
      {
        icon: FiLayers,
        title: "Adaptable Structure",
        description:
          "Document storage accommodates changing product requirements without heavy schema redesigns."
      },
      {
        icon: FiZap,
        title: "Performance by Design",
        description:
          "We model queries and indexes deliberately so speed holds up as collections grow."
      },
      {
        icon: FiShield,
        title: "Governed & Recoverable",
        description:
          "Access control, backups, and monitoring protect the data your business relies on."
      },
      {
        icon: FiHeadphones,
        title: "Database Partnership",
        description:
          "We assist with tuning, migrations, and operational reviews beyond launch."
      }
    ],
    faqs: [
      {
        question: "When is MongoDB better than a relational database?",
        answer:
          "MongoDB is a strong fit for evolving schemas, nested hierarchical data, catalogs, content, and event data. For highly relational financial or reporting workloads, we may recommend SQL or a hybrid approach."
      },
      {
        question: "Do you manage MongoDB Atlas setup and security?",
        answer:
          "Yes. We configure clusters, regions, users, roles, network access, backups, and monitoring according to your requirements."
      },
      {
        question: "Can you migrate data into MongoDB?",
        answer:
          "Yes. We map source data, transform documents, validate counts and integrity, and plan a low-risk cutover."
      },
      {
        question: "How do you keep MongoDB queries fast?",
        answer:
          "We design around query patterns, create appropriate indexes, review execution plans, and use pagination and projections to limit unnecessary work."
      },
      {
        question: "Can MongoDB work with our existing backend?",
        answer:
          "Yes. We can connect and optimize MongoDB for Node.js, Python, Java, or other application stacks."
      }
    ],
    ctaTitle: "Need help designing or optimizing MongoDB?",
    ctaDescription:
      "Let's build a document data layer that is fast, secure, and ready for your product's next stage."
  },
  {
    slug: "python-java",
    tag: "PYTHON & JAVA",
    name: "Python & Java",
    category: "Backend & Enterprise Languages",
    summary:
      "Versatile Python and Java engineering for APIs, data platforms, automation, and enterprise systems.",
    heroLine: "Proven Languages for",
    heroHighlight: "Serious Backends",
    heroDescription:
      "Sernite builds with Python and Java to deliver everything from AI and data pipelines to robust enterprise services and high-volume business applications.",
    panelTitle: "Two language strengths",
    panelPoints: [
      "Python for APIs, automation, data, and AI workflows",
      "Java and Spring Boot for enterprise-grade services",
      "Microservices, messaging, and system integrations",
      "Performance tuning, testing, and maintainable code"
    ],
    introTitle: "Choosing the Right Tool for Each Workload",
    introDescription:
      "Python excels at rapid development, data work, and AI integration; Java brings strong typing, mature enterprise frameworks, and long-term stability to complex systems.",
    introParagraphs: [
      "Our Python work spans Django and FastAPI services, data processing pipelines, task automation, and integration with machine learning libraries and LLM tooling.",
      "Our Java work covers Spring Boot applications, REST services, enterprise integrations, and JVM tuning for organizations that value structure, reliability, and established tooling."
    ],
    highlightTitle: "Pragmatic language choices",
    highlightDescription:
      "We match the language and framework to your team, performance requirements, and existing ecosystem rather than forcing a single option.",
    relatedServices: [
      { label: "AI & Machine Learning", to: "/services/ai-ml" },
      { label: "Software Development", to: "/services/software-development" },
      { label: "CRM & ERP Development", to: "/services/crm-erp" }
    ],
    capabilities: [
      {
        icon: FiCode,
        title: "Python API Development",
        description:
          "We build clean REST services with FastAPI or Django, complete with validation, authentication, and documentation.",
        features: [
          "FastAPI and Django REST Frameworks",
          "Pydantic validation and typed models",
          "Automated tests and OpenAPI docs"
        ]
      },
      {
        icon: FiCpu,
        title: "Python Data & AI Workflows",
        description:
          "We create data pipelines, model-serving endpoints, and automation scripts that connect AI to real business systems.",
        features: [
          "Pandas and data transformation pipelines",
          "ML model inference and LLM integrations",
          "Scheduled jobs and workflow orchestration"
        ]
      },
      {
        icon: FiBox,
        title: "Java & Spring Boot Services",
        description:
          "We develop structured, enterprise-ready Java applications with dependency injection and clear module boundaries.",
        features: [
          "Spring Boot REST services",
          "JPA/Hibernate data access",
          "Configuration and profile management"
        ]
      },
      {
        icon: FiGitBranch,
        title: "Enterprise Integration",
        description:
          "We connect Java and Python services to message queues, ERP/CRM platforms, databases, and third-party APIs.",
        features: [
          "Message brokers and event consumers",
          "SOAP/REST and file-based integrations",
          "Retry, idempotency, and error handling"
        ]
      },
      {
        icon: FiZap,
        title: "Performance & Scalability",
        description:
          "We profile bottlenecks, optimize queries and JVM settings, and design services that scale horizontally.",
        features: [
          "JVM memory and GC tuning",
          "Async processing and caching",
          "Load testing and capacity planning"
        ]
      },
      {
        icon: FiShield,
        title: "Testing, Security & Deployment",
        description:
          "We apply automated testing, dependency checks, and containerized deployment for dependable releases.",
        features: [
          "Unit and integration test suites",
          "Secure secrets and dependency scanning",
          "Docker and CI/CD pipelines"
        ]
      }
    ],
    useCases: [
      {
        icon: FiCpu,
        title: "AI & Data Platforms",
        description:
          "Python pipelines, model APIs, and analytics services built for production use."
      },
      {
        icon: FiLayers,
        title: "Enterprise Backends",
        description:
          "Java services with strong structure, transaction handling, and integration depth."
      },
      {
        icon: FiTool,
        title: "Process Automation",
        description:
          "Scripts and services that eliminate repetitive manual operations across systems."
      },
      {
        icon: FiGitBranch,
        title: "System Modernization",
        description:
          "Incremental refactoring and API layers around legacy business applications."
      }
    ],
    ecosystem: [
      { name: "Python", category: "Language", icon: FiCode },
      { name: "FastAPI / Django", category: "Python Frameworks", icon: FiServer },
      { name: "Pandas", category: "Data Processing", icon: FiBarChart2 },
      { name: "Java", category: "Language", icon: FiTerminal },
      { name: "Spring Boot", category: "Java Framework", icon: FiBox },
      { name: "Maven / Gradle", category: "Build Tools", icon: FiTool },
      { name: "PostgreSQL", category: "Relational DB", icon: FiDatabase },
      { name: "RabbitMQ / Kafka", category: "Messaging", icon: FiGitBranch },
      { name: "Docker", category: "Deployment", icon: FiCloud }
    ],
    reasons: [
      {
        icon: FiLayers,
        title: "Right Language per Problem",
        description:
          "We select Python or Java based on workload, team fit, and long-term maintainability."
      },
      {
        icon: FiShield,
        title: "Enterprise-Grade Discipline",
        description:
          "Typed models, testing, and structured architecture keep critical systems dependable."
      },
      {
        icon: FiCpu,
        title: "AI-Ready Engineering",
        description:
          "Python expertise lets us connect data and AI capabilities directly to business workflows."
      },
      {
        icon: FiHeadphones,
        title: "Support Beyond Delivery",
        description:
          "We assist with tuning, upgrades, documentation, and ongoing feature development."
      }
    ],
    faqs: [
      {
        question: "Do you develop in both Python and Java?",
        answer:
          "Yes. We use Python for API services, automation, data, and AI workflows, and Java with Spring Boot for structured enterprise and high-volume backend systems."
      },
      {
        question: "Which is better for my project, Python or Java?",
        answer:
          "It depends on your existing systems, performance needs, team skills, and integrations. We assess these during discovery and recommend the most practical option."
      },
      {
        question: "Can Python and Java services work together?",
        answer:
          "Yes. We integrate them through REST APIs, message queues, or shared data stores so each service uses the best language for its role."
      },
      {
        question: "Do you support AI integration in Python applications?",
        answer:
          "Yes. We build Python services that call LLM APIs, serve ML models, process documents, and connect AI outputs to your business systems."
      },
      {
        question: "Can you maintain or modernize an existing Java or Python codebase?",
        answer:
          "Yes. We audit existing applications, improve tests and security, refactor key modules, and add new features without disrupting active workflows."
      }
    ],
    ctaTitle: "Need Python or Java engineering support?",
    ctaDescription:
      "Tell us about your system and we'll help you build or modernize a backend that fits your business."
  },
  {
    slug: "aws-cloud",
    tag: "AWS & CLOUD",
    name: "AWS & Cloud / DevOps",
    category: "Cloud & Infrastructure",
    summary:
      "Amazon Web Services infrastructure, containerized deployments, CI/CD automation, and reliable cloud operations.",
    heroLine: "Cloud Infrastructure Built",
    heroHighlight: "On AWS & DevOps",
    heroDescription:
      "Sernite provisions, secures, and automates AWS cloud environments so your applications stay available, scalable, and efficient as demand changes.",
    panelTitle: "Cloud capabilities we deliver",
    panelPoints: [
      "AWS compute, storage, networking, and managed services",
      "Docker and Kubernetes-ready deployments",
      "Automated CI/CD pipelines and infrastructure as code",
      "Monitoring, backups, IAM, and cost optimization"
    ],
    introTitle: "Infrastructure That Supports Reliable Delivery",
    introDescription:
      "Cloud and DevOps practices remove manual release steps and make your systems easier to scale, secure, and recover when things go wrong.",
    introParagraphs: [
      "We set up AWS environments with well-defined networks, least-privilege IAM roles, automated deployments, health checks, and observability from the beginning.",
      "Whether you are launching a new application, migrating from traditional hosting, or improving an existing cloud setup, we focus on dependable operations and predictable costs."
    ],
    highlightTitle: "Automated, observable, secure",
    highlightDescription:
      "Repeatable infrastructure and deployment workflows reduce manual errors and give your team confidence to release more often.",
    relatedServices: [
      { label: "Cloud Computing", to: "/services/cloud-computing" },
      { label: "Software Development", to: "/services/software-development" },
      { label: "Web Development", to: "/services/web-development" }
    ],
    capabilities: [
      {
        icon: FiCloud,
        title: "AWS Architecture & Provisioning",
        description:
          "We design and configure AWS environments using the right mix of compute, managed services, networking, and storage.",
        features: [
          "EC2, S3, RDS, and Lambda setups",
          "VPC, subnets, load balancers, and DNS",
          "Auto-scaling and availability planning"
        ]
      },
      {
        icon: FiTool,
        title: "CI/CD & Release Automation",
        description:
          "We build pipelines that test, build, and deploy your applications consistently across environments.",
        features: [
          "Automated build and test stages",
          "Staging and production deployment flows",
          "Rollback strategies and release logs"
        ]
      },
      {
        icon: FiBox,
        title: "Containers & Orchestration",
        description:
          "We package applications with Docker and run them on ECS, EKS, or Kubernetes-ready infrastructure.",
        features: [
          "Docker images and Compose setups",
          "Container registry and secret injection",
          "Health checks and rolling updates"
        ]
      },
      {
        icon: FiLock,
        title: "IAM & Cloud Security",
        description:
          "We apply least-privilege roles, network segmentation, encryption, and secure secrets management.",
        features: [
          "IAM policies and role separation",
          "Security groups and private subnets",
          "Secrets, encryption, and audit logging"
        ]
      },
      {
        icon: FiActivity,
        title: "Monitoring & Reliability",
        description:
          "We configure metrics, logs, alerts, backups, and recovery procedures so issues are caught early.",
        features: [
          "CloudWatch dashboards and alarms",
          "Centralized logs and error alerts",
          "Backup schedules and restore testing"
        ]
      },
      {
        icon: FiTrendingUp,
        title: "Cost & Performance Optimization",
        description:
          "We review resource usage and tune instance sizes, storage tiers, and scaling rules to keep spend sensible.",
        features: [
          "Right-sizing compute and databases",
          "Storage lifecycle and CDN policies",
          "Usage reporting and budget alerts"
        ]
      }
    ],
    useCases: [
      {
        icon: FiMonitor,
        title: "Web Application Hosting",
        description:
          "Scalable hosting for websites, APIs, and customer portals with automated releases."
      },
      {
        icon: FiPackage,
        title: "Cloud Migrations",
        description:
          "Moving existing servers and workloads to AWS with phased cutover and validation."
      },
      {
        icon: FiZap,
        title: "DevOps Enablement",
        description:
          "Pipelines, infrastructure as code, and environments that help teams ship faster safely."
      },
      {
        icon: FiShield,
        title: "Resilient Operations",
        description:
          "Backups, monitoring, and recovery plans for business-critical applications."
      }
    ],
    ecosystem: [
      { name: "AWS", category: "Cloud Provider", icon: FiCloud },
      { name: "EC2 & S3", category: "Compute & Storage", icon: FiServer },
      { name: "RDS & Lambda", category: "Managed Services", icon: FiDatabase },
      { name: "Docker", category: "Containers", icon: FiBox },
      { name: "Kubernetes / ECS", category: "Orchestration", icon: FiLayers },
      { name: "Terraform", category: "Infrastructure as Code", icon: FiTool },
      { name: "CloudWatch", category: "Observability", icon: FiActivity },
      { name: "IAM", category: "Access Control", icon: FiLock },
      { name: "Linux & Nginx", category: "Systems & Proxy", icon: FiTerminal }
    ],
    reasons: [
      {
        icon: FiCloud,
        title: "Cloud Platform Experience",
        description:
          "We configure AWS foundations that balance performance, resilience, and cost."
      },
      {
        icon: FiTool,
        title: "Automation First",
        description:
          "Repeatable pipelines and infrastructure reduce manual work and deployment risk."
      },
      {
        icon: FiShield,
        title: "Security & Recovery Built In",
        description:
          "IAM, encryption, backups, and alerts are part of the setup—not an afterthought."
      },
      {
        icon: FiHeadphones,
        title: "Ongoing Cloud Support",
        description:
          "We stay available for monitoring, optimization, scaling, and incident response."
      }
    ],
    faqs: [
      {
        question: "Do you work only with AWS?",
        answer:
          "AWS is our primary cloud focus, and we also support deployments on Microsoft Azure and Google Cloud Platform where those fit your business better."
      },
      {
        question: "Can you set up CI/CD for our existing application?",
        answer:
          "Yes. We add build, test, and deployment pipelines around your current codebase with environment-specific configuration and rollback options."
      },
      {
        question: "How do you secure AWS environments?",
        answer:
          "We use least-privilege IAM roles, private networking, security groups, encryption, secrets management, and audit logging."
      },
      {
        question: "Do you help control cloud costs?",
        answer:
          "Yes. We right-size resources, configure auto-scaling and storage lifecycle policies, and set up usage alerts and periodic cost reviews."
      },
      {
        question: "Can you migrate our current hosting to AWS?",
        answer:
          "Yes. We assess your workloads, plan a phased migration, validate data and performance, and support cutover and post-launch monitoring."
      }
    ],
    ctaTitle: "Ready to strengthen your cloud foundation?",
    ctaDescription:
      "Let's build an AWS and DevOps setup that keeps your applications reliable, secure, and easy to scale."
  }
];

export const getTechnology = (slug) =>
  technologies.find((technology) => technology.slug === slug);

export { FiArrowUpRight };
