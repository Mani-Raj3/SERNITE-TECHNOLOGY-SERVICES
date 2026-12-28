import {
  FiCode,
  FiServer,
  FiSmartphone,
  FiPenTool,
  FiCloud,
  FiUsers,
  FiBookOpen,
  FiHeart,
  FiGitBranch,
  FiAward
} from "react-icons/fi";

export const careerDepartments = [
  "All",
  "Engineering",
  "Design",
  "Cloud & DevOps"
];

export const benefits = [
  {
    icon: FiBookOpen,
    title: "Continuous Learning",
    description:
      "Room to deepen your craft across modern web, mobile, cloud, and AI technologies through real project work."
  },
  {
    icon: FiGitBranch,
    title: "Meaningful Projects",
    description:
      "Work on full-stack products from discovery through launch, with visible ownership of what you build."
  },
  {
    icon: FiUsers,
    title: "Collaborative Team",
    description:
      "Clear communication, thoughtful code reviews, and partners who value practical engineering over shortcuts."
  },
  {
    icon: FiAward,
    title: "Quality & Craft",
    description:
      "Documentation, accessibility, testing, and maintainable architecture are treated as first-class priorities."
  },
  {
    icon: FiHeart,
    title: "Sustainable Pace",
    description:
      "Predictable delivery rhythms and respect for focused work so teams can do their best work consistently."
  },
  {
    icon: FiCloud,
    title: "Flexible Ways to Work",
    description:
      "Remote-friendly collaboration supported by clear written communication and shared tooling."
  }
];

export const openRoles = [
  {
    id: "frontend-engineer",
    title: "Frontend Engineer",
    department: "Engineering",
    type: "Full-time",
    location: "Remote / Hybrid",
    icon: FiCode,
    summary:
      "Build responsive, accessible React interfaces and reusable component systems for client products.",
    responsibilities: [
      "Develop clean, responsive React interfaces from design specifications",
      "Build reusable components and maintain shared styling patterns",
      "Collaborate with backend engineers on API integration and performance"
    ],
    requirements: [
      "Strong JavaScript and React experience",
      "Solid CSS, responsive layout, and accessibility fundamentals",
      "Comfort with component testing, version control, and code review"
    ]
  },
  {
    id: "backend-engineer",
    title: "Backend Engineer (Node.js)",
    department: "Engineering",
    type: "Full-time",
    location: "Remote / Hybrid",
    icon: FiServer,
    summary:
      "Design secure REST APIs, data models, and service integrations that power web and mobile products.",
    responsibilities: [
      "Build and document Node.js and Express APIs",
      "Model MongoDB or relational data with attention to query performance",
      "Implement authentication, authorization, validation, and error handling"
    ],
    requirements: [
      "Experience with Node.js, Express, and REST API design",
      "Understanding of databases, indexing, and secure authentication",
      "Practical habits around testing, logging, and structured code"
    ]
  },
  {
    id: "mobile-engineer",
    title: "Mobile App Developer",
    department: "Engineering",
    type: "Full-time",
    location: "Remote / Hybrid",
    icon: FiSmartphone,
    summary:
      "Create intuitive Android and iOS experiences backed by reliable APIs and thoughtful interaction design.",
    responsibilities: [
      "Develop cross-platform or native mobile screens and workflows",
      "Integrate REST APIs, notifications, and offline-friendly states",
      "Test across devices for performance, usability, and reliability"
    ],
    requirements: [
      "Experience with React Native, Flutter, or native Android/iOS development",
      "Understanding of mobile UX patterns and app lifecycle behaviors",
      "Comfort collaborating with designers and backend engineers"
    ]
  },
  {
    id: "ui-ux-designer",
    title: "UI/UX Designer",
    department: "Design",
    type: "Full-time",
    location: "Remote / Hybrid",
    icon: FiPenTool,
    summary:
      "Turn complex business workflows into clear, accessible interfaces and documented design systems.",
    responsibilities: [
      "Research user journeys and translate requirements into wireframes and prototypes",
      "Design responsive interfaces, interaction states, and reusable components",
      "Prepare clear design handoff and collaborate through implementation"
    ],
    requirements: [
      "A portfolio showing web or mobile product design work",
      "Strong sense of layout, typography, hierarchy, and accessibility",
      "Proficiency with modern design and prototyping tools"
    ]
  },
  {
    id: "cloud-devops-engineer",
    title: "Cloud & DevOps Engineer",
    department: "Cloud & DevOps",
    type: "Full-time",
    location: "Remote / Hybrid",
    icon: FiCloud,
    summary:
      "Build AWS foundations, CI/CD pipelines, and observability that keep applications secure and dependable.",
    responsibilities: [
      "Provision and secure AWS environments and network boundaries",
      "Automate build, test, and deployment pipelines with safe rollbacks",
      "Configure monitoring, backups, alerts, and cost-saving policies"
    ],
    requirements: [
      "Hands-on AWS experience with compute, networking, and managed services",
      "Familiarity with Docker, CI/CD, Linux, and infrastructure as code",
      "Understanding of least-privilege IAM and operational reliability"
    ]
  }
];

export const hiringSteps = [
  {
    number: "01",
    title: "Send Your Application",
    description:
      "Share your background, portfolio or resume, and the role you are interested in."
  },
  {
    number: "02",
    title: "Intro Conversation",
    description:
      "We discuss your experience, working style, and what you are looking for next."
  },
  {
    number: "03",
    title: "Practical Discussion",
    description:
      "Walk through a relevant problem or past project to see how you approach real work."
  },
  {
    number: "04",
    title: "Offer & Onboarding",
    description:
      "Agree on scope and expectations, then join a team with clear documentation and support."
  }
];
