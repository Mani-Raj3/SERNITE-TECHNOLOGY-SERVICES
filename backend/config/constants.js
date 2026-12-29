// Canonical values kept in sync with frontend/src/pages/public data modules.

export const USER_ROLES = ["user", "editor", "admin"];
export const DEFAULT_USER_ROLE = "user";

export const MIN_PASSWORD_LENGTH = 8;
export const MAX_PASSWORD_LENGTH = 72;
export const BCRYPT_SALT_ROUNDS = 12;
export const AUTH_COOKIE_NAME = "serniteToken";

export const ENQUIRY_TYPES = [
  "General Enquiry",
  "Project / Service Enquiry",
  "Partnership",
  "Support",
  "Careers",
  "Other"
];

export const PROJECT_TYPES = [
  "New Product / Website",
  "Redesign or Modernization",
  "System Integration",
  "Support & Maintenance",
  "Other"
];

export const QUOTE_SERVICES = [
  "Web Development",
  "Software Development",
  "Mobile App Development",
  "Android Development",
  "iOS Development",
  "Cloud Computing",
  "AI & Machine Learning",
  "UI/UX Design",
  "E-commerce",
  "CRM & ERP"
];

export const BUDGET_RANGES = [
  "Under $5,000",
  "$5,000 - $15,000",
  "$15,000 - $50,000",
  "$50,000+",
  "Not sure yet"
];

export const TIMELINES = [
  "As soon as possible",
  "1 - 3 months",
  "3 - 6 months",
  "Flexible / Exploring"
];

export const CAREER_ROLES = [
  "Frontend Engineer",
  "Backend Engineer (Node.js)",
  "Mobile App Developer",
  "UI/UX Designer",
  "Cloud & DevOps Engineer",
  "General Application"
];

export const BLOG_CATEGORIES = [
  "Web & Frontend",
  "Backend & Architecture",
  "Cloud & DevOps",
  "AI & Product"
];

export const PORTFOLIO_CATEGORIES = [
  "Web & SaaS",
  "Commerce & ERP",
  "Mobile",
  "Cloud & AI"
];

export const CONTENT_STATUSES = ["draft", "published", "archived"];
export const CONTACT_STATUSES = ["new", "in-progress", "resolved", "archived"];
export const QUOTE_STATUSES = [
  "new",
  "reviewing",
  "quoted",
  "accepted",
  "declined",
  "archived"
];
export const CAREER_STATUSES = [
  "new",
  "screening",
  "interview",
  "offer",
  "rejected",
  "archived"
];
export const TESTIMONIAL_STATUSES = ["pending", "published", "archived"];

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const PHONE_PATTERN = /^[+\d][\d\s()-]{6,20}$/;
export const URL_PATTERN = /^https?:\/\/.+/i;

export const RESUME_EXTENSIONS = [".pdf", ".doc", ".docx"];
export const RESUME_MIME_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
];
export const MAX_RESUME_BYTES = 5 * 1024 * 1024;
