import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiCode,
  FiLayers,
  FiServer,
  FiMonitor,
  FiUsers,
  FiShield,
  FiTrendingUp,
  FiHeadphones,
  FiCheckCircle,
  FiSearch,
  FiPenTool,
  FiTerminal,
  FiTool,
  FiDatabase,
  FiCloud,
  FiGitBranch,
  FiRefreshCw,
  FiBriefcase,
  FiPlus,
  FiMinus
} from "react-icons/fi";

import Button from "../../../components/common/Button";
import Container from "../../../components/common/Container";
import SectionHeading from "../../../components/common/SectionHeading";

import "./SoftwareDevelopment.css";

const solutions = [
  {
    icon: <FiCode />,
    title: "Custom Business Software",
    description:
      "Purpose-built software shaped around your workflows, processes, and business goals."
  },
  {
    icon: <FiLayers />,
    title: "System Integration",
    description:
      "Connect the tools and data your teams rely on for smoother, more efficient operations."
  },
  {
    icon: <FiDatabase />,
    title: "Data & Workflow Tools",
    description:
      "Practical internal systems that make information easier to manage, track, and use."
  },
  {
    icon: <FiRefreshCw />,
    title: "Software Maintenance",
    description:
      "Ongoing updates, improvements, and support to keep your software dependable and current."
  }
];

const expertise = [
  {
    icon: <FiCode />,
    title: "Custom Software Development",
    description:
      "We design and build tailor-made software from the ground up to solve your specific business challenges rather than forcing your team to adapt to generic tools.",
    features: [
      "Requirements discovery and tailored solution planning",
      "Clean, modular architecture built for future growth",
      "Custom modules, workflows, and integrations",
      "Built to match your team's processes and goals"
    ]
  },
  {
    icon: <FiBriefcase />,
    title: "Enterprise Software Solutions",
    description:
      "We develop robust systems that support growing teams, complex operations, and multi-department collaboration with reliability and security in mind.",
    features: [
      "Role-based access and structured user management",
      "Scalable architecture for growing data and teams",
      "Secure APIs and third-party system integrations",
      "Reporting and visibility across business operations"
    ]
  },
  {
    icon: <FiMonitor />,
    title: "Desktop Application Development",
    description:
      "We build dependable desktop applications for teams that need powerful, responsive tools that work reliably in local or offline environments.",
    features: [
      "Intuitive, user-friendly desktop interfaces",
      "Strong performance for data-heavy tasks",
      "Reliable local storage and system integrations",
      "Cross-platform options and straightforward deployment"
    ]
  },
  {
    icon: <FiRefreshCw />,
    title: "Software Modernization and Maintenance",
    description:
      "We help extend the life of existing systems by updating outdated technology, improving performance, and providing ongoing maintenance and support.",
    features: [
      "Modernizing legacy systems and outdated stacks",
      "Bug fixes, security updates, and performance tuning",
      "Feature enhancements aligned with new business needs",
      "Long-term maintenance and technical support"
    ]
  }
];

const technologies = [
  { name: "Node.js", category: "Backend", icon: <FiServer /> },
  { name: "React.js", category: "Frontend", icon: <FiCode /> },
  { name: "Python", category: "Backend", icon: <FiTerminal /> },
  { name: "Java", category: "Enterprise", icon: <FiLayers /> },
  { name: ".NET", category: "Desktop & Web", icon: <FiMonitor /> },
  { name: "PostgreSQL", category: "Database", icon: <FiDatabase /> },
  { name: "MongoDB", category: "Database", icon: <FiDatabase /> },
  { name: "REST APIs", category: "Integration", icon: <FiGitBranch /> },
  { name: "Cloud & Docker", category: "Deployment", icon: <FiCloud /> }
];

const processSteps = [
  {
    number: "01",
    icon: <FiSearch />,
    title: "Discover & Analyze",
    description:
      "We study your business processes, pain points, and goals to define the right software solution and scope."
  },
  {
    number: "02",
    icon: <FiPenTool />,
    title: "Design & Architect",
    description:
      "We plan the system structure, user experience, and data model to create a reliable foundation."
  },
  {
    number: "03",
    icon: <FiCode />,
    title: "Develop & Integrate",
    description:
      "We build the solution with clean practices, test key functionality, and integrate it with your existing tools."
  },
  {
    number: "04",
    icon: <FiTool />,
    title: "Deploy & Support",
    description:
      "We launch the software, train your team, and provide ongoing maintenance and improvements as you grow."
  }
];

const reasons = [
  {
    icon: <FiShield />,
    title: "Quality-Driven Engineering",
    description:
      "We build maintainable, reliable software with clean code and careful attention to detail."
  },
  {
    icon: <FiUsers />,
    title: "Business-Focused Solutions",
    description:
      "We align every feature with your real workflows, users, and business outcomes."
  },
  {
    icon: <FiTrendingUp />,
    title: "Built to Scale",
    description:
      "Our software is designed to adapt as your team, data, and requirements evolve."
  },
  {
    icon: <FiHeadphones />,
    title: "Long-Term Partnership",
    description:
      "From discovery to post-launch support, we communicate clearly and stay invested in your success."
  }
];

const faqs = [
  {
    question: "What types of software do you develop?",
    answer:
      "We develop custom business software, enterprise systems, desktop applications, internal workflow tools, and integrations. Each solution is tailored to your specific processes and goals."
  },
  {
    question: "Can you modernize or maintain our existing software?",
    answer:
      "Yes. We assess existing systems, modernize outdated technology, fix issues, improve performance, and provide ongoing maintenance and feature enhancements."
  },
  {
    question: "Do you build desktop applications as well as web software?",
    answer:
      "Yes. We build desktop applications for businesses that need reliable, high-performance tools, including local data handling and system integrations."
  },
  {
    question: "How do you keep custom software secure and scalable?",
    answer:
      "We use structured architecture, role-based access, secure APIs, and clean development practices so your software can grow safely with your business."
  },
  {
    question: "How do we start a software development project?",
    answer:
      "Start by contacting us or requesting a quote. We'll discuss your goals, understand your workflows, and recommend a clear plan and timeline."
  }
];

const SoftwareDevelopment = () => {
  const [openFaq, setOpenFaq] = useState(0);

  const toggleFaq = (index) => {
    setOpenFaq((current) => (current === index ? -1 : index));
  };

  return (
    <>
      {/* HERO */}
      <section className="swdev-hero">
        <Container>
          <div className="swdev-hero-grid">
            <div className="swdev-hero-content">
              <span className="swdev-tag">SOFTWARE DEVELOPMENT</span>

              <h1>
                Custom Software That
                <br />
                <span className="gradient-text">Simplifies &amp; Scales Business</span>
              </h1>

              <p>
                Sernite designs and develops dependable software solutions that
                streamline operations, solve complex challenges, and help your
                business work more efficiently.
              </p>

              <div className="swdev-hero-actions">
                <Button to="/request-quote">
                  Start Your Project
                  <FiArrowUpRight />
                </Button>

                <Link to="/contact" className="swdev-secondary-link">
                  Talk to Our Team
                </Link>
              </div>
            </div>

            <div className="swdev-hero-panel">
              <div className="swdev-hero-panel-inner">
                <p className="swdev-panel-label">What we build</p>
                <h3>Software built around your business</h3>
                <ul className="swdev-panel-list">
                  <li>
                    <FiCheckCircle />
                    <span>Custom business and enterprise software</span>
                  </li>
                  <li>
                    <FiCheckCircle />
                    <span>Reliable desktop applications</span>
                  </li>
                  <li>
                    <FiCheckCircle />
                    <span>System modernization and integrations</span>
                  </li>
                  <li>
                    <FiCheckCircle />
                    <span>Ongoing maintenance and support</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* INTRODUCTION */}
      <section className="section swdev-intro">
        <Container>
          <div className="swdev-intro-grid">
            <div className="swdev-intro-content">
              <SectionHeading
                subtitle="Software Development Services"
                title="Software Engineered for the Way You Work"
                description="We build practical, dependable software that improves efficiency, connects your systems, and supports long-term growth."
                centered={false}
              />

              <p className="swdev-intro-text">
                Off-the-shelf tools rarely fit every business perfectly. At
                Sernite, we take the time to understand your workflows and build
                software that removes friction, improves visibility, and helps
                your teams focus on what matters most.
              </p>

              <p className="swdev-intro-text">
                From a first custom application to modernizing an established
                system, our approach is collaborative, transparent, and focused
                on delivering solutions you can rely on every day.
              </p>
            </div>

            <div className="swdev-intro-highlight">
              <div className="swdev-highlight-icon">
                <FiCode />
              </div>
              <h3>Built for reliability and growth</h3>
              <p>
                We combine clean architecture, modern technologies, and ongoing
                support to deliver software that stays valuable as your business
                evolves.
              </p>
              <Link to="/services" className="swdev-inline-link">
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
            title="Software Solutions We Deliver"
            description="Practical systems designed to simplify work, connect data, and improve day-to-day operations."
          />

          <div className="swdev-solutions-grid">
            {solutions.map((solution) => (
              <div className="swdev-solution-card" key={solution.title}>
                <div className="swdev-solution-icon">{solution.icon}</div>
                <h3>{solution.title}</h3>
                <p>{solution.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CUSTOM / ENTERPRISE / DESKTOP / MODERNIZATION */}
      <section className="section">
        <Container>
          <SectionHeading
            subtitle="Our Expertise"
            title="Software Development Capabilities"
            description="From custom applications to enterprise systems and modernization, we cover the full software lifecycle."
          />

          <div className="swdev-expertise-grid">
            {expertise.map((item) => (
              <div className="swdev-expertise-card" key={item.title}>
                <div className="swdev-expertise-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <ul className="swdev-feature-list">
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
            title="Modern Tools for Reliable Software"
            description="We choose proven, maintainable technologies that match your project requirements and long-term goals."
          />

          <div className="swdev-tech-grid">
            {technologies.map((tech) => (
              <div className="swdev-tech-card" key={tech.name}>
                <div className="swdev-tech-icon">{tech.icon}</div>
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
            title="Our Software Development Process"
            description="A clear and collaborative process that takes your idea from discovery to dependable delivery."
          />

          <div className="swdev-process-grid">
            {processSteps.map((step) => (
              <div className="swdev-process-card" key={step.title}>
                <div className="swdev-process-top">
                  <div className="swdev-process-icon">{step.icon}</div>
                  <span className="swdev-process-number">{step.number}</span>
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
            title="Why Choose SERNITE for Software Development"
            description="We combine engineering discipline with a business-first mindset to build software that makes a real difference."
          />

          <div className="swdev-reasons-grid">
            {reasons.map((reason) => (
              <div className="swdev-reason-card" key={reason.title}>
                <div className="swdev-reason-icon">{reason.icon}</div>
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
            title="Software Development FAQs"
            description="Common questions about our software development services and process."
          />

          <div className="swdev-faq-list">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;

              return (
                <div className={`swdev-faq-item ${isOpen ? "open" : ""}`} key={faq.question}>
                  <button
                    type="button"
                    className="swdev-faq-question"
                    onClick={() => toggleFaq(index)}
                    aria-expanded={isOpen}
                    aria-controls={`swdev-faq-answer-${index}`}
                    id={`swdev-faq-question-${index}`}
                  >
                    <span>{faq.question}</span>
                    {isOpen ? <FiMinus /> : <FiPlus />}
                  </button>

                  <div
                    id={`swdev-faq-answer-${index}`}
                    className="swdev-faq-answer"
                    role="region"
                    aria-labelledby={`swdev-faq-question-${index}`}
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
      <section className="section swdev-cta">
        <Container>
          <div className="swdev-cta-card">
            <div className="swdev-cta-content">
              <span className="swdev-cta-tag">LET&apos;S BUILD YOUR SOFTWARE</span>
              <h2>Ready to build software that works for your business?</h2>
              <p>
                Tell us about your goals and challenges, and we&apos;ll help you
                design a solution that moves your business forward.
              </p>
            </div>

            <div className="swdev-cta-actions">
              <Button to="/request-quote">
                Get a Free Quote
                <FiArrowUpRight />
              </Button>
              <Link to="/contact" className="swdev-cta-secondary">
                Contact Us
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
};

export default SoftwareDevelopment;
