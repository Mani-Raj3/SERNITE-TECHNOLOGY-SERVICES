import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiSmartphone,
  FiCode,
  FiLayers,
  FiBriefcase,
  FiPenTool,
  FiServer,
  FiCheckCircle,
  FiTool,
  FiSearch,
  FiGitBranch,
  FiDatabase,
  FiCloud,
  FiBell,
  FiTrendingUp,
  FiShield,
  FiUsers,
  FiHeadphones,
  FiPlus,
  FiMinus
} from "react-icons/fi";

import Button from "../../../components/common/Button";
import Container from "../../../components/common/Container";
import SectionHeading from "../../../components/common/SectionHeading";

import "./AndroidDevelopment.css";

const solutions = [
  {
    icon: <FiSmartphone />,
    title: "Consumer Android Apps",
    description:
      "Polished apps that help you reach Android users with smooth journeys, useful features, and reliable performance."
  },
  {
    icon: <FiBriefcase />,
    title: "Field & Operations Apps",
    description:
      "Mobile tools for teams working on the move, with offline support, data capture, and real-time updates."
  },
  {
    icon: <FiLayers />,
    title: "Android E-commerce Apps",
    description:
      "Shopping apps with easy browsing, secure checkout, order tracking, and push notifications."
  },
  {
    icon: <FiTool />,
    title: "App Upgrades",
    description:
      "Modernization, new features, and performance improvements for existing Android applications."
  }
];

const expertise = [
  {
    icon: <FiCode />,
    title: "Custom Android App Development",
    description:
      "We build Android applications around your exact business requirements, from first concept and feature planning to a polished Google Play release.",
    features: [
      "Tailored features aligned to your goals",
      "Scalable architecture for future enhancements",
      "Clean, maintainable Kotlin or Java code",
      "Google Play release and update support"
    ]
  },
  {
    icon: <FiSmartphone />,
    title: "Native Android Development",
    description:
      "Native Android apps built with Android Studio and modern Android APIs for responsive performance and full access to device capabilities.",
    features: [
      "Kotlin and Java native development",
      "Jetpack components and Material Design",
      "Access to camera, GPS, sensors, and storage",
      "Optimized behavior across Android versions"
    ]
  },
  {
    icon: <FiBriefcase />,
    title: "Enterprise Android Applications",
    description:
      "Secure, dependable apps for internal teams and business operations, including role-based access, offline workflows, and device-friendly management.",
    features: [
      "Role-based access and secure authentication",
      "Offline data capture and background sync",
      "Integration with internal business systems",
      "Support for field sales, logistics, and service teams"
    ]
  },
  {
    icon: <FiPenTool />,
    title: "Android App UI/UX Design",
    description:
      "Material-style, intuitive interfaces designed for Android navigation patterns and comfortable use across phones and tablets.",
    features: [
      "Material Design-aligned visual systems",
      "Adaptive layouts for phones and tablets",
      "Clear, touch-friendly navigation flows",
      "Interactive prototypes and usability reviews"
    ]
  },
  {
    icon: <FiServer />,
    title: "API and Backend Integration",
    description:
      "We connect your Android app to secure APIs, databases, and third-party services so data stays accurate and synchronized.",
    features: [
      "REST API integration and data synchronization",
      "Push notifications via Firebase Cloud Messaging",
      "Payments, maps, and analytics integrations",
      "Secure token handling and data protection"
    ]
  },
  {
    icon: <FiTool />,
    title: "Android App Testing and Optimization",
    description:
      "We test across Android versions, screen sizes, and device types to improve stability, speed, and battery efficiency before and after launch.",
    features: [
      "Testing across multiple devices and Android API levels",
      "Performance, memory, and battery optimization",
      "Crash monitoring and issue resolution",
      "Play Console readiness and release checks"
    ]
  }
];

const technologies = [
  { name: "Kotlin", category: "Primary Language", icon: <FiCode /> },
  { name: "Java", category: "Language", icon: <FiCode /> },
  { name: "Android Studio", category: "IDE", icon: <FiSmartphone /> },
  { name: "Jetpack Compose", category: "UI Toolkit", icon: <FiPenTool /> },
  { name: "Material Design", category: "Design System", icon: <FiLayers /> },
  { name: "Firebase", category: "Push & Analytics", icon: <FiBell /> },
  { name: "REST APIs", category: "Integration", icon: <FiGitBranch /> },
  { name: "SQLite / Room", category: "Local Storage", icon: <FiDatabase /> },
  { name: "Google Cloud", category: "Backend & Hosting", icon: <FiCloud /> }
];

const processSteps = [
  {
    number: "01",
    icon: <FiSearch />,
    title: "Discover & Scope",
    description:
      "We understand your Android users, device requirements, and business goals to define a clear feature roadmap."
  },
  {
    number: "02",
    icon: <FiPenTool />,
    title: "Design & Prototype",
    description:
      "We create Android-friendly user flows and interactive screens that reflect your brand and platform conventions."
  },
  {
    number: "03",
    icon: <FiCode />,
    title: "Develop & Integrate",
    description:
      "We build the app using modern Android practices, connect APIs and services, and iterate with your feedback."
  },
  {
    number: "04",
    icon: <FiTool />,
    title: "Test & Publish",
    description:
      "We test across devices, resolve issues, and support your Google Play launch with ongoing updates and optimization."
  }
];

const reasons = [
  {
    icon: <FiShield />,
    title: "Android Expertise",
    description:
      "We follow modern Android development practices and keep apps compatible with evolving platform standards."
  },
  {
    icon: <FiUsers />,
    title: "Device-Aware Design",
    description:
      "We account for Android's wide range of devices and screen sizes so your app works smoothly for more users."
  },
  {
    icon: <FiTrendingUp />,
    title: "Performance Focused",
    description:
      "We optimize responsiveness, battery usage, and stability to deliver a dependable everyday experience."
  },
  {
    icon: <FiHeadphones />,
    title: "Support After Launch",
    description:
      "We assist with Play Store updates, OS compatibility, new features, and long-term technical support."
  }
];

const faqs = [
  {
    question: "Do you build native Android apps with Kotlin?",
    answer:
      "Yes. We build native Android applications using Kotlin and Java with Android Studio, Jetpack components, and Material Design guidelines."
  },
  {
    question: "Can my Android app work offline?",
    answer:
      "Yes. We can implement local storage, offline data capture, and background synchronization—useful for field teams and areas with unreliable connectivity."
  },
  {
    question: "How do you handle Android device fragmentation?",
    answer:
      "We test across multiple Android versions, screen sizes, and device types, and use adaptive layouts and compatible APIs so the app performs reliably across devices."
  },
  {
    question: "Can you integrate Google services and third-party APIs?",
    answer:
      "Absolutely. We integrate Google Maps, Firebase notifications, payment gateways, analytics, and your existing backend or enterprise systems."
  },
  {
    question: "Do you help publish the app on Google Play?",
    answer:
      "Yes. We support store listing preparation, release builds, testing requirements, Play Console submission, and subsequent updates."
  }
];

const AndroidDevelopment = () => {
  const [openFaq, setOpenFaq] = useState(0);

  const toggleFaq = (index) => {
    setOpenFaq((current) => (current === index ? -1 : index));
  };

  return (
    <>
      {/* HERO */}
      <section className="anddev-hero">
        <Container>
          <div className="anddev-hero-grid">
            <div className="anddev-hero-content">
              <span className="anddev-tag">ANDROID DEVELOPMENT</span>

              <h1>
                Android Apps Built for
                <br />
                <span className="gradient-text">Performance at Scale</span>
              </h1>

              <p>
                Sernite develops reliable, feature-rich Android applications
                that deliver smooth experiences across devices and help your
                business serve customers and teams better.
              </p>

              <div className="anddev-hero-actions">
                <Button to="/request-quote">
                  Start Your Android App
                  <FiArrowUpRight />
                </Button>

                <Link to="/contact" className="anddev-secondary-link">
                  Talk to Our Team
                </Link>
              </div>
            </div>

            <div className="anddev-hero-panel">
              <div className="anddev-hero-panel-inner">
                <p className="anddev-panel-label">What we build</p>
                <h3>Android solutions made to perform</h3>
                <ul className="anddev-panel-list">
                  <li>
                    <FiCheckCircle />
                    <span>Custom and native Android applications</span>
                  </li>
                  <li>
                    <FiCheckCircle />
                    <span>Enterprise and field-operations apps</span>
                  </li>
                  <li>
                    <FiCheckCircle />
                    <span>Material-style UI/UX and API integrations</span>
                  </li>
                  <li>
                    <FiCheckCircle />
                    <span>Device testing, optimization, and Play Store support</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* INTRODUCTION */}
      <section className="section anddev-intro">
        <Container>
          <div className="anddev-intro-grid">
            <div className="anddev-intro-content">
              <SectionHeading
                subtitle="Android Development Services"
                title="Building for the World's Most Widely Used Mobile Platform"
                description="We create Android applications that combine thoughtful design, dependable engineering, and real-world usability."
                centered={false}
              />

              <p className="anddev-intro-text">
                Android powers a remarkable range of phones, tablets, and
                business devices. Building well for it means more than writing
                code—it means designing for different screen sizes, OS versions,
                and usage conditions without compromising speed or reliability.
              </p>

              <p className="anddev-intro-text">
                At Sernite, we handle the full Android journey: strategy, design,
                development, integration, testing, and Google Play release—with
                continuous support to keep your app improving after launch.
              </p>
            </div>

            <div className="anddev-intro-highlight">
              <div className="anddev-highlight-icon">
                <FiSmartphone />
              </div>
              <h3>Engineered for every Android screen</h3>
              <p>
                From phones to tablets and field devices, we build Android apps
                that adapt gracefully and stay responsive under real-world use.
              </p>
              <Link to="/services" className="anddev-inline-link">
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
            title="Android App Solutions We Deliver"
            description="Practical Android applications designed for customers, teams, and growing business operations."
          />

          <div className="anddev-solutions-grid">
            {solutions.map((solution) => (
              <div className="anddev-solution-card" key={solution.title}>
                <div className="anddev-solution-icon">{solution.icon}</div>
                <h3>{solution.title}</h3>
                <p>{solution.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ANDROID EXPERTISE */}
      <section className="section">
        <Container>
          <SectionHeading
            subtitle="Our Expertise"
            title="Android Development Capabilities"
            description="From custom builds to enterprise mobility and optimization, we cover every stage of Android app delivery."
          />

          <div className="anddev-expertise-grid">
            {expertise.map((item) => (
              <div className="anddev-expertise-card" key={item.title}>
                <div className="anddev-expertise-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <ul className="anddev-feature-list">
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
            title="Modern Android Development Stack"
            description="We use current Android tools and services to build apps that are maintainable, secure, and ready for future releases."
          />

          <div className="anddev-tech-grid">
            {technologies.map((tech) => (
              <div className="anddev-tech-card" key={tech.name}>
                <div className="anddev-tech-icon">{tech.icon}</div>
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
            title="Our Android Development Process"
            description="A structured, transparent process that takes your Android app from concept to a reliable Google Play release."
          />

          <div className="anddev-process-grid">
            {processSteps.map((step) => (
              <div className="anddev-process-card" key={step.title}>
                <div className="anddev-process-top">
                  <div className="anddev-process-icon">{step.icon}</div>
                  <span className="anddev-process-number">{step.number}</span>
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
            title="Why Choose SERNITE for Android Development"
            description="We bring Android-specific expertise, practical planning, and long-term support to every project."
          />

          <div className="anddev-reasons-grid">
            {reasons.map((reason) => (
              <div className="anddev-reason-card" key={reason.title}>
                <div className="anddev-reason-icon">{reason.icon}</div>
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
            title="Android Development FAQs"
            description="Common questions about building, integrating, testing, and publishing Android apps with SERNITE."
          />

          <div className="anddev-faq-list">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;

              return (
                <div className={`anddev-faq-item ${isOpen ? "open" : ""}`} key={faq.question}>
                  <button
                    type="button"
                    className="anddev-faq-question"
                    onClick={() => toggleFaq(index)}
                    aria-expanded={isOpen}
                    aria-controls={`anddev-faq-answer-${index}`}
                    id={`anddev-faq-question-${index}`}
                  >
                    <span>{faq.question}</span>
                    {isOpen ? <FiMinus /> : <FiPlus />}
                  </button>

                  <div
                    id={`anddev-faq-answer-${index}`}
                    className="anddev-faq-answer"
                    role="region"
                    aria-labelledby={`anddev-faq-question-${index}`}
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
      <section className="section anddev-cta">
        <Container>
          <div className="anddev-cta-card">
            <div className="anddev-cta-content">
              <span className="anddev-cta-tag">LET&apos;S BUILD YOUR ANDROID APP</span>
              <h2>Ready to launch an Android app that performs?</h2>
              <p>
                Tell us what you want to build, and we&apos;ll help you create an
                Android experience your users can count on.
              </p>
            </div>

            <div className="anddev-cta-actions">
              <Button to="/request-quote">
                Get a Free Quote
                <FiArrowUpRight />
              </Button>
              <Link to="/contact" className="anddev-cta-secondary">
                Contact Us
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
};

export default AndroidDevelopment;
