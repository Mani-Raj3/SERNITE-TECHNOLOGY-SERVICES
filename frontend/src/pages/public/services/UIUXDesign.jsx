import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiPenTool,
  FiLayout,
  FiSearch,
  FiEdit,
  FiMonitor,
  FiSmartphone,
  FiGrid,
  FiLayers,
  FiCheckCircle,
  FiUsers,
  FiSliders,
  FiShield,
  FiTrendingUp,
  FiPlus,
  FiMinus
} from "react-icons/fi";

import Button from "../../../components/common/Button";
import Container from "../../../components/common/Container";
import SectionHeading from "../../../components/common/SectionHeading";

import "./UIUXDesign.css";

const solutions = [
  {
    icon: <FiLayout />,
    title: "Interface Design",
    description:
      "Clean, consistent visual interfaces that make products easy to understand and pleasant to use."
  },
  {
    icon: <FiSearch />,
    title: "User-Centered Strategy",
    description:
      "Research-led decisions grounded in what your users actually need, do, and expect."
  },
  {
    icon: <FiEdit />,
    title: "Clickable Prototypes",
    description:
      "Interactive prototypes that let you test flows and align your team before development begins."
  },
  {
    icon: <FiGrid />,
    title: "Scalable Design Systems",
    description:
      "Reusable components and design rules that keep every screen consistent as your product grows."
  }
];

const expertise = [
  {
    icon: <FiPenTool />,
    title: "UI Design Services",
    description:
      "We craft visually clear interfaces with thoughtful typography, spacing, color, and hierarchy—designed to strengthen your brand and guide users effortlessly.",
    features: [
      "Brand-aligned visual direction and styling",
      "Responsive interface layouts for every screen",
      "Accessible color contrast and typography",
      "Polished states, icons, and micro-interactions"
    ]
  },
  {
    icon: <FiSearch />,
    title: "UX Research and Strategy",
    description:
      "We start by understanding your audience, business goals, and current friction points so every design decision has a clear purpose.",
    features: [
      "Stakeholder interviews and user personas",
      "User journey mapping and task analysis",
      "Competitive and heuristic reviews",
      "Information architecture and content structure"
    ]
  },
  {
    icon: <FiEdit />,
    title: "Wireframing and Prototyping",
    description:
      "We turn ideas into low-fidelity wireframes and interactive prototypes so you can validate structure and flows before writing code.",
    features: [
      "Low- and high-fidelity screen layouts",
      "Clickable end-to-end user flows",
      "Early feedback cycles with your team",
      "Developer-ready annotations and handoff"
    ]
  },
  {
    icon: <FiMonitor />,
    title: "Website UI/UX Design",
    description:
      "We design websites that communicate your message clearly, build trust, and guide visitors toward meaningful actions on every device.",
    features: [
      "Landing page and full website design",
      "Conversion-focused layouts and calls to action",
      "Responsive desktop, tablet, and mobile views",
      "SEO-aware content hierarchy"
    ]
  },
  {
    icon: <FiSmartphone />,
    title: "Mobile App UI/UX Design",
    description:
      "We design touch-friendly mobile experiences with clear navigation, comfortable gestures, and consistent platform conventions for iOS and Android.",
    features: [
      "Thumb-friendly navigation and flows",
      "iOS and Android platform-aligned patterns",
      "Onboarding, empty, and error states",
      "Interactive mobile prototypes for testing"
    ]
  },
  {
    icon: <FiGrid />,
    title: "Dashboard and SaaS Product Design",
    description:
      "We make complex data and workflows understandable through well-organized dashboards, clear visual hierarchy, and efficient task flows.",
    features: [
      "Data visualization and dashboard layouts",
      "Complex workflow simplification",
      "Filtering, reporting, and navigation patterns",
      "Role-aware views for different user types"
    ]
  },
  {
    icon: <FiLayers />,
    title: "Design Systems and Component Libraries",
    description:
      "We build reusable design tokens, components, and documentation that keep products consistent and speed up future development.",
    features: [
      "Color, typography, and spacing tokens",
      "Reusable UI component libraries",
      "Interaction and state guidelines",
      "Documentation for designers and developers"
    ]
  },
  {
    icon: <FiSliders />,
    title: "Usability Testing and Design Optimization",
    description:
      "We put designs in front of real users, measure where they struggle, and refine the experience based on evidence rather than assumptions.",
    features: [
      "Moderated and unmoderated usability sessions",
      "Task success and friction analysis",
      "Accessibility and consistency audits",
      "Iterative refinements backed by findings"
    ]
  }
];

const technologies = [
  { name: "Figma", category: "UI Design & Prototyping", icon: <FiPenTool /> },
  { name: "Adobe XD", category: "Design & Prototyping", icon: <FiLayout /> },
  { name: "Sketch", category: "Interface Design", icon: <FiEdit /> },
  { name: "Framer", category: "Interactive Prototypes", icon: <FiLayers /> },
  { name: "Maze", category: "Usability Testing", icon: <FiSearch /> },
  { name: "Hotjar", category: "Behavior Insights", icon: <FiUsers /> },
  { name: "Storybook", category: "Component Libraries", icon: <FiGrid /> },
  { name: "Design Tokens", category: "System Consistency", icon: <FiSliders /> },
  { name: "Accessibility Tools", category: "WCAG Checks", icon: <FiShield /> }
];

const processSteps = [
  {
    number: "01",
    icon: <FiSearch />,
    title: "Research & Discover",
    description:
      "We learn about your users, business goals, and existing experience to define the right design direction."
  },
  {
    number: "02",
    icon: <FiEdit />,
    title: "Structure & Wireframe",
    description:
      "We map journeys and information architecture, then create wireframes that establish clear, logical flows."
  },
  {
    number: "03",
    icon: <FiPenTool />,
    title: "Design & Prototype",
    description:
      "We craft visual designs and clickable prototypes, refining them through your feedback and usability checks."
  },
  {
    number: "04",
    icon: <FiLayers />,
    title: "Handoff & Optimize",
    description:
      "We deliver organized assets and design specs for development, then support refinements after launch."
  }
];

const reasons = [
  {
    icon: <FiUsers />,
    title: "User-Centered Thinking",
    description:
      "We design around real user behavior and goals, not just visual trends, so products are genuinely useful."
  },
  {
    icon: <FiShield />,
    title: "Accessible by Default",
    description:
      "We consider contrast, readability, keyboard flow, and inclusive patterns throughout the design process."
  },
  {
    icon: <FiLayers />,
    title: "Design Built for Development",
    description:
      "Our organized files, components, and specs make implementation smoother and keep the final product faithful."
  },
  {
    icon: <FiTrendingUp />,
    title: "Measurable Experience",
    description:
      "We validate decisions with prototypes and usability feedback to improve clarity, confidence, and conversion."
  }
];

const faqs = [
  {
    question: "What does your UI/UX design service include?",
    answer:
      "We cover research and strategy, information architecture, wireframes, interactive prototypes, visual UI design, design systems, usability testing, and developer handoff."
  },
  {
    question: "Do you design for both web and mobile products?",
    answer:
      "Yes. We design responsive websites, web applications, SaaS dashboards, and iOS/Android mobile app interfaces tailored to each platform's strengths."
  },
  {
    question: "Can you work with our existing brand guidelines?",
    answer:
      "Absolutely. We can build on your existing brand identity or help refine and extend it into a consistent digital design system."
  },
  {
    question: "Do you provide clickable prototypes before development?",
    answer:
      "Yes. Interactive prototypes are a core part of our process so you can review flows, gather feedback, and validate the experience before code is written."
  },
  {
    question: "Will the designs be ready for our development team?",
    answer:
      "Yes. We deliver organized design files, components, spacing and typography specifications, and asset exports that make developer handoff clear and efficient."
  }
];

const UIUXDesign = () => {
  const [openFaq, setOpenFaq] = useState(0);

  const toggleFaq = (index) => {
    setOpenFaq((current) => (current === index ? -1 : index));
  };

  return (
    <>
      {/* HERO */}
      <section className="uiux-hero">
        <Container>
          <div className="uiux-hero-grid">
            <div className="uiux-hero-content">
              <span className="uiux-tag">UI/UX DESIGN</span>

              <h1>
                Designing Experiences
                <br />
                <span className="gradient-text">People Love to Use</span>
              </h1>

              <p>
                Sernite creates thoughtful, user-centered interfaces and digital
                products that feel intuitive, look polished, and help your
                business achieve meaningful results.
              </p>

              <div className="uiux-hero-actions">
                <Button to="/request-quote">
                  Start a Design Project
                  <FiArrowUpRight />
                </Button>

                <Link to="/contact" className="uiux-secondary-link">
                  Talk to Our Team
                </Link>
              </div>
            </div>

            {/* Pure-CSS visual preview canvas (no external dependencies) */}
            <div className="uiux-hero-panel" aria-hidden="true">
              <div className="uiux-canvas-bar">
                <span className="uiux-canvas-dots">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="uiux-canvas-title">Design Preview</span>
              </div>

              <div className="uiux-canvas-body">
                <div className="uiux-canvas-nav">
                  <div className="uiux-canvas-line short" />
                  <div className="uiux-canvas-line tiny" />
                </div>

                <div className="uiux-canvas-hero">
                  <div className="uiux-canvas-line medium" />
                  <div className="uiux-canvas-line long" />
                  <div className="uiux-canvas-button" />
                </div>

                <div className="uiux-canvas-cards">
                  <div className="uiux-canvas-card" />
                  <div className="uiux-canvas-card" />
                </div>

                <div className="uiux-canvas-palette">
                  <span className="uiux-swatch primary" />
                  <span className="uiux-swatch secondary" />
                  <span className="uiux-swatch light" />
                  <span className="uiux-swatch pale" />
                  <span className="uiux-canvas-palette-label">Brand System</span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* INTRODUCTION */}
      <section className="section uiux-intro">
        <Container>
          <div className="uiux-intro-grid">
            <div className="uiux-intro-content">
              <SectionHeading
                subtitle="UI/UX Design Services"
                title="Where Clear Strategy Meets Beautiful Design"
                description="We combine research, structure, and visual craft to create digital experiences that are easy to use and hard to forget."
                centered={false}
              />

              <p className="uiux-intro-text">
                Good design removes friction. It helps people find what they
                need, understand what matters, and feel confident taking the
                next step. At Sernite, every design choice is backed by user
                insight and aligned with your business goals.
              </p>

              <p className="uiux-intro-text">
                From first wireframe to a complete design system and developer
                handoff, we partner with you to shape products that look
                consistent, feel intuitive, and work beautifully on every
                screen.
              </p>
            </div>

            <div className="uiux-intro-highlight">
              <div className="uiux-highlight-icon">
                <FiPenTool />
              </div>
              <h3>Designed with purpose</h3>
              <p>
                We balance aesthetics, usability, and accessibility so your
                product not only stands out but also performs for the people
                who use it every day.
              </p>
              <Link to="/services" className="uiux-inline-link">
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
            title="Design Solutions for Every Digital Product"
            description="From early concepts to polished design systems, we shape experiences across web and mobile."
          />

          <div className="uiux-solutions-grid">
            {solutions.map((solution) => (
              <div className="uiux-solution-card" key={solution.title}>
                <div className="uiux-solution-icon">{solution.icon}</div>
                <h3>{solution.title}</h3>
                <p>{solution.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* DESIGN EXPERTISE */}
      <section className="section">
        <Container>
          <SectionHeading
            subtitle="Our Expertise"
            title="UI/UX Design Capabilities"
            description="Research, design, prototyping, systems, and testing—everything needed to build a confident digital experience."
          />

          <div className="uiux-expertise-grid">
            {expertise.map((item) => (
              <div className="uiux-expertise-card" key={item.title}>
                <div className="uiux-expertise-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <ul className="uiux-feature-list">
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

      {/* TOOLS */}
      <section className="section section-light">
        <Container>
          <SectionHeading
            subtitle="Tools & Technologies"
            title="Tools and Technologies We Use"
            description="We use industry-standard design, prototyping, testing, and handoff tools to deliver clear, production-ready work."
          />

          <div className="uiux-tech-grid">
            {technologies.map((tech) => (
              <div className="uiux-tech-card" key={tech.name}>
                <div className="uiux-tech-icon">{tech.icon}</div>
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
            title="Our UI/UX Design Process"
            description="A collaborative, iterative process that aligns your team and validates decisions before development."
          />

          <div className="uiux-process-grid">
            {processSteps.map((step) => (
              <div className="uiux-process-card" key={step.title}>
                <div className="uiux-process-top">
                  <div className="uiux-process-icon">{step.icon}</div>
                  <span className="uiux-process-number">{step.number}</span>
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
            title="Why Choose SERNITE for UI/UX Design"
            description="We pair design craft with practical development insight to create experiences that work in the real world."
          />

          <div className="uiux-reasons-grid">
            {reasons.map((reason) => (
              <div className="uiux-reason-card" key={reason.title}>
                <div className="uiux-reason-icon">{reason.icon}</div>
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
            title="UI/UX Design FAQs"
            description="Common questions about our design process, deliverables, and collaboration."
          />

          <div className="uiux-faq-list">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;

              return (
                <div className={`uiux-faq-item ${isOpen ? "open" : ""}`} key={faq.question}>
                  <button
                    type="button"
                    className="uiux-faq-question"
                    onClick={() => toggleFaq(index)}
                    aria-expanded={isOpen}
                    aria-controls={`uiux-faq-answer-${index}`}
                    id={`uiux-faq-question-${index}`}
                  >
                    <span>{faq.question}</span>
                    {isOpen ? <FiMinus /> : <FiPlus />}
                  </button>

                  <div
                    id={`uiux-faq-answer-${index}`}
                    className="uiux-faq-answer"
                    role="region"
                    aria-labelledby={`uiux-faq-question-${index}`}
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
      <section className="section uiux-cta">
        <Container>
          <div className="uiux-cta-card">
            <div className="uiux-cta-content">
              <span className="uiux-cta-tag">LET&apos;S DESIGN TOGETHER</span>
              <h2>Ready to elevate your digital experience?</h2>
              <p>
                Let&apos;s turn your ideas into clear, engaging designs that
                your users appreciate and your business can build on.
              </p>
            </div>

            <div className="uiux-cta-actions">
              <Button to="/request-quote">
                Get a Free Quote
                <FiArrowUpRight />
              </Button>
              <Link to="/contact" className="uiux-cta-secondary">
                Contact Us
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
};

export default UIUXDesign;
