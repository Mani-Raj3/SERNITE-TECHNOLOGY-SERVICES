import {
  FiLayers,
  FiServer,
  FiCloud,
  FiCpu,
  FiDatabase,
  FiCode,
  FiPenTool,
  FiBox
} from "react-icons/fi";

export const blogCategories = [
  "All",
  "Web & Frontend",
  "Backend & Architecture",
  "Cloud & DevOps",
  "AI & Product"
];

export const blogPosts = [
  {
    slug: "choosing-the-right-stack-for-a-modern-web-app",
    title: "How to Choose the Right Tech Stack for a Modern Web App",
    category: "Web & Frontend",
    date: "December 12, 2026",
    readTime: "6 min read",
    icon: FiLayers,
    accent: "blue",
    excerpt:
      "A practical framework for matching frontend, backend, and database choices to your product goals, team, and growth plans.",
    tags: ["MERN Stack", "React", "Architecture", "Planning"],
    intro:
      "Technology decisions are easier to make when you start with the product instead of the hype. The best stack is the one your team can build reliably, maintain confidently, and extend without constant rewrites.",
    sections: [
      {
        heading: "Start With the Product, Not the Trend",
        paragraphs: [
          "Before comparing frameworks, write down what the application actually needs to do: who uses it, how often data changes, which systems it must connect to, and how quickly you expect requirements to evolve.",
          "A content-heavy marketing site has very different needs from a multi-tenant dashboard or a real-time collaboration tool. Clarifying those constraints first prevents over-engineering and avoids choosing tools that fight your use case."
        ]
      },
      {
        heading: "Evaluate the Full Stack as One System",
        paragraphs: [
          "Frontend, API, database, and deployment should support each other. A React interface paired with a clean Node.js and Express API and a well-modeled MongoDB database gives many teams one consistent language across the product.",
          "Where reporting, transactions, or complex relationships dominate, a relational database or a hybrid data approach may be the stronger choice. The goal is coherence across layers, not uniformity for its own sake."
        ],
        bullets: [
          "Frontend: component model, performance, and design-system fit",
          "Backend: API clarity, validation, security, and integration needs",
          "Database: data shape, query patterns, and reporting requirements",
          "Infrastructure: deployment automation, monitoring, and cost"
        ]
      },
      {
        heading: "Account for Your Team and Long-Term Maintenance",
        paragraphs: [
          "A technically impressive stack that nobody on your team can support becomes a liability. Consider hiring, documentation, testing ergonomics, and how easily a new developer can contribute in their first few weeks.",
          "At SERNITE, we favor readable architecture, documented patterns, and proven tooling so your product stays adaptable long after the initial launch."
        ]
      }
    ],
    takeaways: [
      "Define product requirements and constraints before shortlisting technologies",
      "Choose a coherent full-stack architecture rather than isolated popular tools",
      "Weight team familiarity, maintainability, and deployment simplicity heavily",
      "Revisit the stack deliberately as scale and business needs change"
    ],
    relatedSlugs: [
      "react-component-architecture-that-scales",
      "mongodb-data-modeling-lessons-for-growing-apps",
      "why-mern-remains-a-practical-choice-for-saas"
    ],
    ctaHeading: "Need help choosing a stack?",
    ctaText:
      "Share your product goals with SERNITE and we'll recommend a practical architecture for your next build."
  },
  {
    slug: "react-component-architecture-that-scales",
    title: "React Component Architecture That Scales With Your Product",
    category: "Web & Frontend",
    date: "December 5, 2026",
    readTime: "5 min read",
    icon: FiCode,
    accent: "purple",
    excerpt:
      "How clear component boundaries, shared design tokens, and disciplined state management keep React applications maintainable.",
    tags: ["React", "UI Architecture", "Design Systems", "Frontend"],
    intro:
      "Most React applications do not become hard to maintain because of React itself. They become difficult to change when responsibilities blur, styles drift, and state is placed wherever it is most convenient.",
    sections: [
      {
        heading: "Separate Layout, Feature, and Primitive Components",
        paragraphs: [
          "A useful structure distinguishes small reusable primitives (buttons, inputs, badges), layout wrappers (containers, grids, sections), and feature components that understand your domain. Each layer has a clear job.",
          "When a component tries to fetch data, manage complex business rules, and render layout all at once, it becomes fragile. Splitting concerns early keeps screens composable as features expand."
        ],
        bullets: [
          "Primitives: visual and interaction building blocks with minimal business logic",
          "Layouts: spacing, grids, and responsive structure",
          "Features: domain-specific views composed from primitives and layouts",
          "Data layers: hooks or services responsible for API communication"
        ]
      },
      {
        heading: "Treat Design Tokens as Shared Infrastructure",
        paragraphs: [
          "Consistent colors, spacing, typography, and breakpoints are easier to maintain when defined once as CSS variables and reused across pages. This reduces visual drift and makes responsive behavior predictable.",
          "Documenting component variants alongside tokens gives designers and developers a common vocabulary, shortening the path from design to implementation."
        ]
      },
      {
        heading: "Keep State Close to Where It Is Needed",
        paragraphs: [
          "Not every value belongs in global state. Local component state is ideal for transient UI behavior, while server data benefits from dedicated caching and synchronization. Reach for shared stores only when multiple distant features genuinely need the same state.",
          "Pair that discipline with loading, empty, and error states for every data-driven view so the interface stays trustworthy under real network conditions."
        ]
      }
    ],
    takeaways: [
      "Give every component layer a single, clear responsibility",
      "Centralize design tokens and document reusable UI patterns",
      "Place state at the right scope instead of defaulting to global stores",
      "Design loading, empty, and error states alongside the happy path"
    ],
    relatedSlugs: [
      "choosing-the-right-stack-for-a-modern-web-app",
      "building-secure-nodejs-express-apis",
      "accessibility-checks-every-frontend-team-should-make"
    ],
    ctaHeading: "Planning a React application?",
    ctaText:
      "Let's build a component architecture that stays clean as your product grows."
  },
  {
    slug: "building-secure-nodejs-express-apis",
    title: "Building Secure Node.js & Express APIs From Day One",
    category: "Backend & Architecture",
    date: "November 28, 2026",
    readTime: "7 min read",
    icon: FiServer,
    accent: "teal",
    excerpt:
      "A practical checklist for validation, authentication, authorization, logging, and error handling in production API services.",
    tags: ["Node.js", "Express.js", "API Security", "Backend"],
    intro:
      "Security is much easier to build into an API from the start than to retrofit after launch. A few consistent habits in routing, middleware, and data access prevent the majority of common production issues.",
    sections: [
      {
        heading: "Validate Every Input at the Boundary",
        paragraphs: [
          "Never trust request bodies, query strings, params, or headers. Define explicit schemas for each endpoint and reject unexpected or malformed data before it reaches business logic.",
          "Validation does more than block attacks—it also produces clearer errors for clients and makes API behavior easier to document and test."
        ]
      },
      {
        heading: "Separate Authentication From Authorization",
        paragraphs: [
          "Authentication confirms who is calling; authorization decides what they are allowed to do. Both need to be enforced consistently on the server, not only hidden in the user interface.",
          "Role and permission checks belong in reusable middleware or policy helpers so new endpoints inherit the same protection by default."
        ],
        bullets: [
          "Hash passwords with a modern, purpose-built algorithm",
          "Use short-lived tokens or well-managed sessions with safe storage",
          "Enforce tenant and role boundaries on every data query",
          "Apply rate limiting, CORS rules, and security headers"
        ]
      },
      {
        heading: "Make Errors Predictable and Observable",
        paragraphs: [
          "A centralized error handler prevents stack traces from leaking to clients while returning consistent error shapes that frontend teams can rely on. Structured logs and health endpoints make incidents easier to diagnose.",
          "Combine those basics with environment-based configuration and secret management so credentials never live in source control."
        ]
      }
    ],
    takeaways: [
      "Validate all incoming data at the API boundary",
      "Enforce authentication and authorization server-side on every route",
      "Return consistent errors and log structured diagnostic context",
      "Keep secrets out of code and apply rate limits plus security headers"
    ],
    relatedSlugs: [
      "mongodb-data-modeling-lessons-for-growing-apps",
      "choosing-the-right-stack-for-a-modern-web-app",
      "a-practical-guide-to-aws-deployment-for-small-teams"
    ],
    ctaHeading: "Need a dependable backend?",
    ctaText:
      "SERNITE designs secure, well-documented APIs for web, mobile, and business integrations."
  },
  {
    slug: "mongodb-data-modeling-lessons-for-growing-apps",
    title: "MongoDB Data Modeling Lessons for Growing Applications",
    category: "Backend & Architecture",
    date: "November 20, 2026",
    readTime: "6 min read",
    icon: FiDatabase,
    accent: "sky",
    excerpt:
      "Why query patterns should drive document design, and how indexes, validation, and aggregation keep MongoDB fast.",
    tags: ["MongoDB", "Data Modeling", "Performance", "Database"],
    intro:
      "MongoDB's flexible documents are a strength, but flexibility is not a substitute for design. Applications stay fast when collections are shaped around the questions users actually ask.",
    sections: [
      {
        heading: "Model Around Read and Write Patterns",
        paragraphs: [
          "Start by listing the common queries: which screens load frequently, what filters users apply, and which fields are updated together. Embedding related data works well when it is usually read as one unit; referencing is cleaner when entities change independently or grow without bound.",
          "Avoid unbounded arrays inside documents. A record that starts with a dozen items can eventually grow into a multi-megabyte document that slows every read of that entity."
        ]
      },
      {
        heading: "Index With Intention",
        paragraphs: [
          "Every index improves certain reads while adding cost to writes. Create compound indexes that match real filter and sort combinations, then review query plans to confirm that queries use them as expected.",
          "Pagination, projections, and careful use of aggregation stages reduce the amount of work the database performs on every request."
        ],
        bullets: [
          "Design compound indexes in the order of equality, sort, and range filters",
          "Use explain() to verify index usage on slow queries",
          "Apply schema validation for critical fields even in a flexible model",
          "Configure backups and monitor cluster health from the beginning"
        ]
      },
      {
        heading: "Know When a Different Database Fits Better",
        paragraphs: [
          "Document storage is an excellent fit for catalogs, content, profiles, and event data. For transactional systems with complex joins or strict reporting models, a relational database—or a deliberate mix of both—may serve you better.",
          "The right decision comes from understanding the workload, not from treating one database as the answer to every problem."
        ]
      }
    ],
    takeaways: [
      "Base document structure on actual query and update patterns",
      "Use targeted indexes and verify them with query plans",
      "Set validation rules and backup policies early",
      "Choose MongoDB or SQL based on workload fit, not habit"
    ],
    relatedSlugs: [
      "building-secure-nodejs-express-apis",
      "choosing-the-right-stack-for-a-modern-web-app",
      "why-mern-remains-a-practical-choice-for-saas"
    ],
    ctaHeading: "Need help with your data layer?",
    ctaText:
      "Let's review your data model and query patterns to keep your application fast as it grows."
  },
  {
    slug: "a-practical-guide-to-aws-deployment-for-small-teams",
    title: "A Practical Guide to AWS Deployment for Small Teams",
    category: "Cloud & DevOps",
    date: "November 12, 2026",
    readTime: "7 min read",
    icon: FiCloud,
    accent: "indigo",
    excerpt:
      "A calm, phased approach to provisioning AWS infrastructure, automating releases, and staying reliable without overbuilding.",
    tags: ["AWS", "DevOps", "CI/CD", "Deployment"],
    intro:
      "Cloud infrastructure does not need to be complicated to be dependable. Small teams benefit most from a clear foundation, automated releases, and observability they can actually act on.",
    sections: [
      {
        heading: "Start With a Simple, Repeatable Foundation",
        paragraphs: [
          "Define your network layout, least-privilege IAM roles, managed database or storage services, and environment separation before deploying application code. Repeatable configuration makes it possible to recreate environments and reduces hidden manual steps.",
          "Resist adding orchestration or distributed complexity before your workload needs it. Managed services can cover most early-stage requirements with less operational overhead."
        ]
      },
      {
        heading: "Automate the Path From Commit to Release",
        paragraphs: [
          "A basic CI/CD pipeline that runs linting, tests, builds, and deploys removes whole categories of human error. Keep staging close to production, use environment variables for configuration, and make rollbacks a documented, practiced step.",
          "Containerizing applications with Docker gives your team consistent runtime behavior across developer machines, staging, and production."
        ],
        bullets: [
          "Run automated checks on every pull request",
          "Deploy to staging before production with explicit approval",
          "Separate secrets from code using managed secret stores",
          "Keep a tested rollback path for every release"
        ]
      },
      {
        heading: "Make Health and Cost Visible",
        paragraphs: [
          "Logs, metrics, uptime checks, and alerts turn silent failures into actionable signals. Set up backups and periodically test restores—an untested backup is not a recovery plan.",
          "Review resource sizing and usage regularly so infrastructure grows intentionally with traffic rather than quietly inflating monthly spend."
        ]
      }
    ],
    takeaways: [
      "Begin with simple, repeatable AWS foundations and least-privilege access",
      "Automate build, test, and deployment with a clear rollback path",
      "Configure monitoring, backups, and tested restore procedures",
      "Review cloud costs and resource sizing on a regular cadence"
    ],
    relatedSlugs: [
      "building-secure-nodejs-express-apis",
      "why-mern-remains-a-practical-choice-for-saas",
      "practical-ai-features-that-improve-business-workflows"
    ],
    ctaHeading: "Ready to simplify your cloud setup?",
    ctaText:
      "SERNITE helps teams provision, secure, and automate AWS environments that stay easy to operate."
  },
  {
    slug: "practical-ai-features-that-improve-business-workflows",
    title: "Practical AI Features That Improve Business Workflows",
    category: "AI & Product",
    date: "November 4, 2026",
    readTime: "6 min read",
    icon: FiCpu,
    accent: "violet",
    excerpt:
      "Where AI genuinely helps day-to-day operations—and how to ground, evaluate, and secure it before rollout.",
    tags: ["AI", "Automation", "RAG", "Product Strategy"],
    intro:
      "The most valuable AI features are rarely the flashiest ones. They remove repetitive effort, surface answers from trusted information, and fit naturally into workflows people already understand.",
    sections: [
      {
        heading: "Pick a Narrow, High-Value Problem",
        paragraphs: [
          "Start with a task that is frequent, well-defined, and easy to evaluate: summarizing internal documentation, classifying incoming requests, drafting first-pass responses, or extracting structured data from forms.",
          "Clear success criteria make it possible to decide whether the feature actually helps rather than relying on impressions."
        ]
      },
      {
        heading: "Ground Answers in Trusted Sources",
        paragraphs: [
          "For knowledge-heavy use cases, retrieval-augmented generation (RAG) connects a language model to approved documents and returns source links alongside answers. This reduces unsupported responses and lets users verify the information themselves.",
          "Access control still matters: retrieval should respect the same permissions as the underlying documents so sensitive content is never surfaced to the wrong user."
        ],
        bullets: [
          "Use approved, maintained content as the knowledge source",
          "Show citations and clear fallbacks when confidence is low",
          "Keep humans in the loop for high-impact decisions",
          "Log and review real queries to improve quality over time"
        ]
      },
      {
        heading: "Evaluate Before and After Launch",
        paragraphs: [
          "Build a small set of representative test questions and review accuracy, relevance, and tone before exposing a feature to users. After launch, monitor unanswered questions, user feedback, and error patterns.",
          "Treat AI as a product capability that needs the same engineering discipline as any other service: validation, observability, security, and iteration."
        ]
      }
    ],
    takeaways: [
      "Target specific, repetitive workflows with clear evaluation criteria",
      "Ground AI responses in approved content with visible citations",
      "Respect document permissions and keep human oversight where needed",
      "Measure quality continuously with real user questions and feedback"
    ],
    relatedSlugs: [
      "why-mern-remains-a-practical-choice-for-saas",
      "a-practical-guide-to-aws-deployment-for-small-teams",
      "accessibility-checks-every-frontend-team-should-make"
    ],
    ctaHeading: "Exploring AI for your business?",
    ctaText:
      "Let's identify a practical use case and build a secure, evaluable AI feature for your team."
  },
  {
    slug: "accessibility-checks-every-frontend-team-should-make",
    title: "Accessibility Checks Every Frontend Team Should Make",
    category: "Web & Frontend",
    date: "October 26, 2026",
    readTime: "5 min read",
    icon: FiPenTool,
    accent: "blue",
    excerpt:
      "Simple, repeatable checks for semantic markup, keyboard navigation, contrast, and form feedback that improve the web for everyone.",
    tags: ["Accessibility", "Frontend", "UX", "Quality"],
    intro:
      "Accessibility is part of building a reliable interface, not an optional final polish step. Many improvements are straightforward habits that benefit every user, including people navigating by keyboard or screen reader.",
    sections: [
      {
        heading: "Use Semantic HTML First",
        paragraphs: [
          "Native elements such as buttons, links, headings, lists, and labels carry built-in meaning and behavior. Replacing them with generic containers forces you to recreate keyboard focus, roles, and announcements manually.",
          "A clear heading hierarchy also helps both assistive technology and everyday readers scan a page quickly."
        ]
      },
      {
        heading: "Test Keyboard Navigation and Focus",
        paragraphs: [
          "Unplug the mouse and try completing the primary tasks on your site using Tab, Shift+Tab, Enter, and Escape. Interactive elements should be reachable in a logical order, and focus should remain visible at every step.",
          "Dropdowns, modals, and custom controls deserve extra attention: focus should move into them predictably and return to the trigger when closed."
        ],
        bullets: [
          "Keep visible focus indicators on all interactive elements",
          "Label every input and associate error messages with its field",
          "Provide text alternatives for meaningful icons and images",
          "Check color contrast for text, buttons, and focus states"
        ]
      },
      {
        heading: "Make State Changes Clear",
        paragraphs: [
          "Loading, empty, validation, and error states should be communicated with text—not color alone. Buttons that submit forms should indicate busy states, and confirmations should be announced clearly.",
          "Adding a short accessibility pass to your definition of done keeps these habits consistent across every release."
        ]
      }
    ],
    takeaways: [
      "Prefer semantic HTML elements over custom div-based controls",
      "Verify full keyboard navigation and visible focus on every release",
      "Label inputs and communicate states with text, not color alone",
      "Check contrast and meaningful text alternatives for visuals"
    ],
    relatedSlugs: [
      "react-component-architecture-that-scales",
      "choosing-the-right-stack-for-a-modern-web-app",
      "why-mern-remains-a-practical-choice-for-saas"
    ],
    ctaHeading: "Want a more inclusive interface?",
    ctaText:
      "SERNITE builds accessible, responsive websites and applications as part of our standard delivery process."
  },
  {
    slug: "why-mern-remains-a-practical-choice-for-saas",
    title: "Why MERN Remains a Practical Choice for SaaS Products",
    category: "Backend & Architecture",
    date: "October 18, 2026",
    readTime: "5 min read",
    icon: FiBox,
    accent: "purple",
    excerpt:
      "A balanced look at where MongoDB, Express, React, and Node.js shine—and what to plan for as a SaaS product matures.",
    tags: ["MERN Stack", "SaaS", "Full-Stack", "Architecture"],
    intro:
      "MERN continues to be a practical default for many SaaS teams because it reduces friction across the full product, from interactive React interfaces to Node.js APIs and flexible document storage.",
    sections: [
      {
        heading: "Where MERN Works Especially Well",
        paragraphs: [
          "Sharing JavaScript across frontend and backend simplifies collaboration and lets teams reuse validation logic, types, and utilities. React's component model supports rich dashboards, while Express keeps API structure straightforward and explicit.",
          "MongoDB's document model accommodates evolving product requirements, making it well suited to early-stage SaaS applications where features and data shapes change frequently."
        ]
      },
      {
        heading: "What to Plan for as You Scale",
        paragraphs: [
          "Growth brings new demands: tenant isolation, query tuning, caching, background jobs, automated testing, and clear deployment pipelines. These are not weaknesses of MERN—they are normal product scaling concerns that should be designed in from the start.",
          "As reporting or transactional complexity increases, you can introduce relational storage, search indexes, or analytics services alongside MongoDB without rewriting the entire platform."
        ],
        bullets: [
          "Design tenant boundaries and role permissions early",
          "Plan indexing and caching alongside core features",
          "Add automated tests and CI/CD before the codebase grows unwieldy",
          "Keep service layers modular so components can evolve independently"
        ]
      },
      {
        heading: "Make the Decision on Merit",
        paragraphs: [
          "MERN is not the only good option, but it remains a dependable one when matched to the right problem. The real advantage comes from disciplined architecture, thoughtful data modeling, and a team that can maintain what it builds.",
          "SERNITE helps businesses evaluate MERN against their requirements and implement it with production-ready structure from day one."
        ]
      }
    ],
    takeaways: [
      "One language across the stack reduces handoff and maintenance friction",
      "React and Express support interactive, API-driven SaaS products well",
      "Plan tenant isolation, indexing, and automation early",
      "Extend the architecture with specialized tools as requirements grow"
    ],
    relatedSlugs: [
      "choosing-the-right-stack-for-a-modern-web-app",
      "mongodb-data-modeling-lessons-for-growing-apps",
      "building-secure-nodejs-express-apis"
    ],
    ctaHeading: "Considering MERN for your SaaS product?",
    ctaText:
      "Let's discuss your requirements and design a full-stack architecture that fits your roadmap."
  }
];

export const getBlogPost = (slug) =>
  blogPosts.find((post) => post.slug === slug);

export const blogIconMap = {
  layers: FiLayers,
  server: FiServer,
  cloud: FiCloud,
  cpu: FiCpu,
  database: FiDatabase,
  code: FiCode,
  "pen-tool": FiPenTool,
  box: FiBox
};

const iconKeyByComponent = new Map([
  [FiLayers, "layers"],
  [FiServer, "server"],
  [FiCloud, "cloud"],
  [FiCpu, "cpu"],
  [FiDatabase, "database"],
  [FiCode, "code"],
  [FiPenTool, "pen-tool"],
  [FiBox, "box"]
]);

export const blogAccentByCategory = {
  "Web & Frontend": "blue",
  "Backend & Architecture": "teal",
  "Cloud & DevOps": "indigo",
  "AI & Product": "violet"
};

export const formatBlogDate = (value) => {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric"
  });
};

export const normalizeBlogPost = (post) => {
  if (!post || typeof post !== "object") return null;

  const fallback = getBlogPost(post.slug);
  const category = post.category || fallback?.category || "Web & Frontend";
  const fallbackIconKey = fallback?.icon ? iconKeyByComponent.get(fallback.icon) : "layers";
  const iconKey = post.iconKey || fallbackIconKey || "layers";
  const readTimeMinutes = Number(post.readTimeMinutes);

  return {
    ...fallback,
    ...post,
    title: post.title || fallback?.title || "Untitled article",
    slug: post.slug || fallback?.slug || "",
    category,
    excerpt: post.excerpt || fallback?.excerpt || "",
    content: post.content || fallback?.content || "",
    intro: post.intro || fallback?.intro || post.excerpt || fallback?.excerpt || "",
    sections:
      Array.isArray(post.sections) && post.sections.length > 0
        ? post.sections
        : fallback?.sections || [],
    takeaways:
      Array.isArray(post.takeaways) && post.takeaways.length > 0
        ? post.takeaways
        : fallback?.takeaways || [],
    relatedSlugs:
      Array.isArray(post.relatedSlugs) && post.relatedSlugs.length > 0
        ? post.relatedSlugs
        : fallback?.relatedSlugs || [],
    ctaHeading:
      post.ctaHeading || fallback?.ctaHeading || "Need help with your project?",
    ctaText:
      post.ctaText ||
      fallback?.ctaText ||
      "Share your goals with SERNITE and we will recommend a practical next step.",
    tags:
      Array.isArray(post.tags) && post.tags.length > 0 ? post.tags : fallback?.tags || [],
    authorName: post.authorName || fallback?.authorName || "SERNITE Team",
    icon: blogIconMap[iconKey] || fallback?.icon || FiLayers,
    accent: post.accent || fallback?.accent || blogAccentByCategory[category] || "blue",
    date:
      formatBlogDate(post.publishedAt || post.createdAt) || fallback?.date || "",
    readTime:
      Number.isFinite(readTimeMinutes) && readTimeMinutes > 0
        ? `${readTimeMinutes} min read`
        : fallback?.readTime || "5 min read"
  };
};
