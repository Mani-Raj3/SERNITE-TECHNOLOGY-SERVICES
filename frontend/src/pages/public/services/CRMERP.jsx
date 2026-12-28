import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiDatabase,
  FiLayers,
  FiUsers,
  FiTrendingUp,
  FiPackage,
  FiCreditCard,
  FiUserCheck,
  FiZap,
  FiGitBranch,
  FiServer,
  FiCode,
  FiCheckCircle,
  FiSearch,
  FiTool,
  FiShield,
  FiHeadphones,
  FiPlus,
  FiMinus
} from "react-icons/fi";

import Button from "../../../components/common/Button";
import Container from "../../../components/common/Container";
import SectionHeading from "../../../components/common/SectionHeading";

import "./CRMERP.css";

const solutions = [
  {
    icon: <FiDatabase />,
    title: "Tailored CRM Systems",
    description:
      "Keep customer records, conversations, and sales opportunities organized in one dependable place."
  },
  {
    icon: <FiLayers />,
    title: "Unified ERP Platforms",
    description:
      "Connect inventory, finance, purchasing, and operations so teams work from the same source of truth."
  },
  {
    icon: <FiZap />,
    title: "Workflow Automation",
    description:
      "Replace manual handoffs and spreadsheets with rule-based approvals, alerts, and synchronized data."
  },
  {
    icon: <FiGitBranch />,
    title: "Connected Integrations",
    description:
      "Link your CRM, ERP, accounting, e-commerce, and communication tools through reliable APIs."
  }
];

const expertise = [
  {
    icon: <FiDatabase />,
    title: "Custom CRM Development",
    description:
      "We build CRM applications shaped around your sales process, customer data, and reporting needs—instead of forcing your team into rigid, generic tools.",
    features: [
      "Custom modules, fields, and permission roles",
      "Customer timelines, notes, and document history",
      "Task reminders, notifications, and approval flows",
      "Dashboards and exportable reporting"
    ]
  },
  {
    icon: <FiLayers />,
    title: "Enterprise Resource Planning (ERP) Solutions",
    description:
      "We design and implement ERP systems that bring core business functions together, improving visibility and reducing duplicated data across departments.",
    features: [
      "Unified data model across departments",
      "Configurable modules for growing operations",
      "Role-based access and audit trails",
      "Scalable architecture with cloud or on-premise options"
    ]
  },
  {
    icon: <FiUsers />,
    title: "Customer Relationship Management",
    description:
      "We help your teams manage contacts, accounts, interactions, and service history so every customer conversation is informed and consistent.",
    features: [
      "Centralized contact and company records",
      "Communication logging and activity tracking",
      "Customer segmentation and support history",
      "Data import, deduplication, and hygiene rules"
    ]
  },
  {
    icon: <FiTrendingUp />,
    title: "Sales and Lead Management",
    description:
      "We build clear pipelines from first inquiry to closed deal, giving sales teams the structure and forecasts they need to follow up effectively.",
    features: [
      "Lead capture, scoring, and assignment rules",
      "Visual deal pipelines and stage tracking",
      "Quotes, proposals, and conversion reporting",
      "Follow-up reminders and forecast views"
    ]
  },
  {
    icon: <FiPackage />,
    title: "Inventory and Supply Chain Management",
    description:
      "We connect stock levels, purchase orders, suppliers, and fulfillment so your teams can plan accurately and avoid shortages or overstock.",
    features: [
      "SKU, warehouse, and stock movement tracking",
      "Purchase orders, receipts, and supplier records",
      "Reorder alerts and stock valuation",
      "Low-stock reporting and channel synchronization"
    ]
  },
  {
    icon: <FiCreditCard />,
    title: "Finance and Accounting Management",
    description:
      "We implement finance workflows that keep invoices, expenses, payments, and ledgers organized with dependable reporting for decision-makers.",
    features: [
      "Invoicing, receivables, and payment tracking",
      "Expense recording and approval workflows",
      "General ledger and budget summaries",
      "Financial reports and accounting tool integrations"
    ]
  },
  {
    icon: <FiUserCheck />,
    title: "HR and Employee Management",
    description:
      "We build employee directories and HR workflows that simplify onboarding, attendance, leave requests, and internal records.",
    features: [
      "Employee profiles, documents, and role assignments",
      "Attendance, leave, and onboarding workflows",
      "Payroll data preparation and exports",
      "Manager approvals and self-service views"
    ]
  },
  {
    icon: <FiZap />,
    title: "Business Process Automation",
    description:
      "We identify repetitive tasks across departments and replace them with automated rules, notifications, and connected approval chains.",
    features: [
      "Rule-based task routing and escalations",
      "Automated alerts, emails, and status updates",
      "Cross-department data synchronization",
      "Scheduled jobs, audit logs, and error handling"
    ]
  },
  {
    icon: <FiGitBranch />,
    title: "Third-Party API and Software Integration",
    description:
      "We connect your CRM and ERP with the tools you already use—payment providers, e-commerce stores, accounting software, email, and analytics platforms.",
    features: [
      "REST API and webhook integrations",
      "Two-way data synchronization and mapping",
      "Authentication, rate-limit, and retry handling",
      "Integration monitoring and documentation"
    ]
  }
];

const technologies = [
  { name: "Odoo", category: "ERP Platform", icon: <FiLayers /> },
  { name: "Salesforce", category: "CRM Platform", icon: <FiUsers /> },
  { name: "Microsoft Dynamics", category: "Business Apps", icon: <FiDatabase /> },
  { name: "HubSpot", category: "CRM & Marketing", icon: <FiTrendingUp /> },
  { name: "React", category: "Web Interface", icon: <FiCode /> },
  { name: "Node.js & Express", category: "Backend Services", icon: <FiServer /> },
  { name: "PostgreSQL / MongoDB", category: "Data Storage", icon: <FiDatabase /> },
  { name: "REST APIs & Webhooks", category: "Integrations", icon: <FiGitBranch /> },
  { name: "Cloud & Role-Based IAM", category: "Hosting & Security", icon: <FiShield /> }
];

const processSteps = [
  {
    number: "01",
    icon: <FiSearch />,
    title: "Discover & Map",
    description:
      "We review your departments, data, and existing tools to map workflows and define a practical CRM/ERP roadmap."
  },
  {
    number: "02",
    icon: <FiLayers />,
    title: "Design & Configure",
    description:
      "We design the data model, modules, permissions, and dashboards around how your teams actually work."
  },
  {
    number: "03",
    icon: <FiCode />,
    title: "Develop & Integrate",
    description:
      "We build custom features, migrate data, and connect third-party systems with secure APIs and validation."
  },
  {
    number: "04",
    icon: <FiTool />,
    title: "Train, Launch & Support",
    description:
      "We test with your team, roll out in phases, provide training, and continue refining workflows after launch."
  }
];

const reasons = [
  {
    icon: <FiUsers />,
    title: "Built Around Your Workflows",
    description:
      "We adapt the system to your business processes rather than asking your teams to change how they work."
  },
  {
    icon: <FiShield />,
    title: "Secure & Governed Data",
    description:
      "Role-based permissions, audit trails, and careful migration protect sensitive customer and business records."
  },
  {
    icon: <FiLayers />,
    title: "One Connected View",
    description:
      "We break down data silos so sales, inventory, finance, and HR share reliable, synchronized information."
  },
  {
    icon: <FiHeadphones />,
    title: "Long-Term Partnership",
    description:
      "We support phased rollouts, user adoption, new modules, and integrations as your business evolves."
  }
];

const faqs = [
  {
    question: "Should we choose a custom CRM/ERP or an existing platform?",
    answer:
      "It depends on your workflows, integrations, and budget. We evaluate platforms such as Odoo, Salesforce, HubSpot, and Microsoft Dynamics, and recommend customization or a tailored build only where it delivers clear value."
  },
  {
    question: "Can you migrate data from our spreadsheets or legacy system?",
    answer:
      "Yes. We clean, map, validate, and import existing customer, product, inventory, and financial data, with checks to keep records accurate during cutover."
  },
  {
    question: "Can the CRM and ERP connect to our existing software?",
    answer:
      "Yes. We build API and webhook integrations with e-commerce stores, payment gateways, accounting tools, email platforms, and other business applications."
  },
  {
    question: "How do you handle user permissions and sensitive data?",
    answer:
      "We configure role-based access, field-level visibility where needed, audit logging, and secure authentication so employees only see the information relevant to their role."
  },
  {
    question: "How long does a CRM or ERP implementation take?",
    answer:
      "Timelines depend on the number of modules, data migration complexity, and integrations required. We usually recommend a phased rollout so your team can adopt and validate core workflows early."
  }
];

const CRMERP = () => {
  const [openFaq, setOpenFaq] = useState(0);

  const toggleFaq = (index) => {
    setOpenFaq((current) => (current === index ? -1 : index));
  };

  return (
    <>
      {/* HERO */}
      <section className="crmerp-hero">
        <Container>
          <div className="crmerp-hero-grid">
            <div className="crmerp-hero-content">
              <span className="crmerp-tag">CRM &amp; ERP DEVELOPMENT</span>

              <h1>
                Connected Systems
                <br />
                <span className="gradient-text">For Smarter Operations</span>
              </h1>

              <p>
                Sernite builds tailored CRM and ERP solutions that bring
                customers, sales, inventory, finance, and teams together—so your
                business runs with clarity instead of disconnected tools.
              </p>

              <div className="crmerp-hero-actions">
                <Button to="/request-quote">
                  Plan Your CRM &amp; ERP
                  <FiArrowUpRight />
                </Button>

                <Link to="/contact" className="crmerp-secondary-link">
                  Talk to Our Team
                </Link>
              </div>
            </div>

            <div className="crmerp-hero-panel">
              <div className="crmerp-hero-panel-inner">
                <p className="crmerp-panel-label">What we deliver</p>
                <h3>One reliable view of your business</h3>
                <ul className="crmerp-panel-list">
                  <li>
                    <FiCheckCircle />
                    <span>Custom CRM and unified ERP platforms</span>
                  </li>
                  <li>
                    <FiCheckCircle />
                    <span>Sales, inventory, finance, and HR modules</span>
                  </li>
                  <li>
                    <FiCheckCircle />
                    <span>Automated workflows and role-based access</span>
                  </li>
                  <li>
                    <FiCheckCircle />
                    <span>API integrations and phased implementation</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* INTRODUCTION */}
      <section className="section crmerp-intro">
        <Container>
          <div className="crmerp-intro-grid">
            <div className="crmerp-intro-content">
              <SectionHeading
                subtitle="CRM & ERP Development Services"
                title="Business Software That Works the Way You Do"
                description="We design and implement connected systems that reduce manual work, improve visibility, and help every department make better decisions."
                centered={false}
              />

              <p className="crmerp-intro-text">
                When customer data, orders, stock, and finances live in separate
                tools, teams waste time reconciling information. A well-designed
                CRM and ERP gives everyone a shared, dependable view of what is
                happening across the business.
              </p>

              <p className="crmerp-intro-text">
                From configuring a proven platform to building custom modules
                and integrations, Sernite guides your team through discovery,
                data migration, rollout, and ongoing improvement.
              </p>
            </div>

            <div className="crmerp-intro-highlight">
              <div className="crmerp-highlight-icon">
                <FiDatabase />
              </div>
              <h3>Built for clarity and control</h3>
              <p>
                We combine thoughtful data structure, automation, and
                role-based governance so your systems stay accurate, secure,
                and genuinely useful to the people using them.
              </p>
              <Link to="/services" className="crmerp-inline-link">
                Explore All Services <FiArrowUpRight />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* SOLUTIONS OVERVIEW */}
      <section className="section section-light">
        <Container>
          <SectionHeading
            subtitle="Our Solutions"
            title="CRM & ERP Solutions We Deliver"
            description="Practical business systems that connect teams, data, and day-to-day operations."
          />

          <div className="crmerp-solutions-grid">
            {solutions.map((solution) => (
              <div className="crmerp-solution-card" key={solution.title}>
                <div className="crmerp-solution-icon">{solution.icon}</div>
                <h3>{solution.title}</h3>
                <p>{solution.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CRM & ERP EXPERTISE */}
      <section className="section">
        <Container>
          <SectionHeading
            subtitle="Our Expertise"
            title="CRM & ERP Development Capabilities"
            description="End-to-end modules covering customer relationships, operations, finance, people, automation, and integrations."
          />

          <div className="crmerp-expertise-grid">
            {expertise.map((item) => (
              <div className="crmerp-expertise-card" key={item.title}>
                <div className="crmerp-expertise-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <ul className="crmerp-feature-list">
                  {item.features.map((feature) => (
                    <li key={feature}>
                      <FiCheckCircle />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* TECHNOLOGIES */}
      <section className="section section-light">
        <Container>
          <SectionHeading
            subtitle="Technologies We Use"
            title="Platforms & Technologies We Work With"
            description="We choose reliable platforms, databases, and integration tools that fit your existing environment and long-term plans."
          />

          <div className="crmerp-tech-grid">
            {technologies.map((tech) => (
              <div className="crmerp-tech-card" key={tech.name}>
                <div className="crmerp-tech-icon">{tech.icon}</div>
                <h3>{tech.name}</h3>
                <span>{tech.category}</span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* PROCESS */}
      <section className="section">
        <Container>
          <SectionHeading
            subtitle="Our Process"
            title="Our CRM & ERP Implementation Process"
            description="A structured, phased approach that protects your data and keeps your teams productive during the transition."
          />

          <div className="crmerp-process-grid">
            {processSteps.map((step) => (
              <div className="crmerp-process-card" key={step.title}>
                <div className="crmerp-process-top">
                  <div className="crmerp-process-icon">{step.icon}</div>
                  <span className="crmerp-process-number">{step.number}</span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* WHY CHOOSE */}
      <section className="section section-light">
        <Container>
          <SectionHeading
            subtitle="Why Choose SERNITE"
            title="Why Choose SERNITE for CRM & ERP Development"
            description="We combine business process understanding with reliable engineering and hands-on implementation support."
          />

          <div className="crmerp-reasons-grid">
            {reasons.map((reason) => (
              <div className="crmerp-reason-card" key={reason.title}>
                <div className="crmerp-reason-icon">{reason.icon}</div>
                <h3>{reason.title}</h3>
                <p>{reason.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="section">
        <Container>
          <SectionHeading
            subtitle="FAQs"
            title="CRM & ERP Development FAQs"
            description="Common questions about platforms, migration, integrations, permissions, and rollout timelines."
          />

          <div className="crmerp-faq-list">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;

              return (
                <div className={`crmerp-faq-item ${isOpen ? "open" : ""}`} key={faq.question}>
                  <button
                    type="button"
                    className="crmerp-faq-question"
                    onClick={() => toggleFaq(index)}
                    aria-expanded={isOpen}
                    aria-controls={`crmerp-faq-answer-${index}`}
                    id={`crmerp-faq-question-${index}`}
                  >
                    <span>{faq.question}</span>
                    {isOpen ? <FiMinus /> : <FiPlus />}
                  </button>

                  <div
                    id={`crmerp-faq-answer-${index}`}
                    className="crmerp-faq-answer"
                    role="region"
                    aria-labelledby={`crmerp-faq-question-${index}`}
                  >
                    <p>{faq.answer}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="section crmerp-cta">
        <Container>
          <div className="crmerp-cta-card">
            <div className="crmerp-cta-content">
              <span className="crmerp-cta-tag">LET&apos;S CONNECT YOUR OPERATIONS</span>
              <h2>Ready to simplify your business with CRM &amp; ERP?</h2>
              <p>
                Share your workflows and goals with us, and we&apos;ll help you
                build a connected system that supports your entire team.
              </p>
            </div>

            <div className="crmerp-cta-actions">
              <Button to="/request-quote">
                Get a Free Quote
                <FiArrowUpRight />
              </Button>
              <Link to="/contact" className="crmerp-cta-secondary">
                Contact Us
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
};

export default CRMERP;
