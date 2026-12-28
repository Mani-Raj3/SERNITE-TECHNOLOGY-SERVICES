import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiSmartphone,
  FiTablet,
  FiCode,
  FiLayers,
  FiPenTool,
  FiServer,
  FiCheckCircle,
  FiTool,
  FiSearch,
  FiGitBranch,
  FiDatabase,
  FiCloud,
  FiBell,
  FiLock,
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

import "./IOSDevelopment.css";

const solutions = [
  {
    icon: <FiSmartphone />,
    title: "iPhone Applications",
    description:
      "Refined iPhone apps that feel at home on iOS and make everyday customer interactions effortless."
  },
  {
    icon: <FiTablet />,
    title: "iPad Applications",
    description:
      "Adaptive iPad experiences that use larger screens, multitasking, and split-view workflows effectively."
  },
  {
    icon: <FiLayers />,
    title: "Apple Ecosystem Apps",
    description:
      "Connected experiences across iPhone, iPad, Apple Watch, and Apple services with seamless continuity."
  },
  {
    icon: <FiTool />,
    title: "iOS App Modernization",
    description:
      "Updates, Swift migrations, UI refreshes, and performance improvements for existing iOS products."
  }
];

const expertise = [
  {
    icon: <FiCode />,
    title: "Custom iOS App Development",
    description:
      "We build iOS applications from the ground up around your goals, users, and business workflows—covering discovery, design, engineering, and App Store launch.",
    features: [
      "Tailored features and clear product planning",
      "Maintainable Swift architecture",
      "Iterative builds with your feedback",
      "App Store Connect release support"
    ]
  },
  {
    icon: <FiSmartphone />,
    title: "Native iOS Development",
    description:
      "Native apps crafted with Swift, SwiftUI, and UIKit in Xcode to deliver smooth performance, polished interactions, and full access to iOS capabilities.",
    features: [
      "Swift, SwiftUI, and UIKit development",
      "Optimized performance and responsiveness",
      "Access to camera, GPS, biometrics, and sensors",
      "Compatibility with current iOS releases"
    ]
  },
  {
    icon: <FiTablet />,
    title: "iPhone and iPad Applications",
    description:
      "Universal and device-specific apps designed to make the most of iPhone portability and iPad productivity, including split view and external keyboard support.",
    features: [
      "Adaptive layouts across screen sizes",
      "iPadOS multitasking and Split View support",
      "Consistent experience across Apple devices",
      "Orientation and accessibility considerations"
    ]
  },
  {
    icon: <FiLayers />,
    title: "Apple Ecosystem Integration",
    description:
      "We connect your app with Apple's services and frameworks so it works naturally within the ecosystem your users already rely on.",
    features: [
      "Sign in with Apple and Apple Pay",
      "Push notifications, widgets, and Siri shortcuts",
      "HealthKit, HomeKit, and Core Location where relevant",
      "iCloud and continuity-aware experiences"
    ]
  },
  {
    icon: <FiPenTool />,
    title: "iOS UI/UX Design",
    description:
      "Interfaces guided by Apple's Human Interface Guidelines—clean, intuitive, and tailored to how iOS users navigate and interact.",
    features: [
      "Human Interface Guidelines-aligned design",
      "Clear navigation and touch-friendly controls",
      "Interactive prototypes and design reviews",
      "Dark mode, typography, and accessibility support"
    ]
  },
  {
    icon: <FiServer />,
    title: "API and Backend Integration",
    description:
      "We connect your iOS app to secure APIs, databases, and cloud services, or build a dependable backend to power your product.",
    features: [
      "REST API and cloud service integration",
      "Secure authentication and token handling",
      "Data synchronization and offline resilience",
      "Payments, analytics, and third-party tooling"
    ]
  },
  {
    icon: <FiTool />,
    title: "App Testing and App Store Deployment",
    description:
      "We test on real Apple devices, prepare App Store assets, and guide your app through TestFlight and App Store review with attention to Apple's requirements.",
    features: [
      "Testing across iPhone and iPad devices and iOS versions",
      "Performance, privacy, and stability checks",
      "TestFlight beta distribution and feedback cycles",
      "App Store Connect submission and review support"
    ]
  }
];

const technologies = [
  { name: "Swift", category: "Primary Language", icon: <FiCode /> },
  { name: "SwiftUI", category: "UI Framework", icon: <FiPenTool /> },
  { name: "UIKit", category: "UI Framework", icon: <FiLayers /> },
  { name: "Xcode", category: "IDE", icon: <FiTool /> },
  { name: "APNs", category: "Push Notifications", icon: <FiBell /> },
  { name: "Core Data", category: "Local Storage", icon: <FiDatabase /> },
  { name: "CloudKit", category: "Apple Cloud", icon: <FiCloud /> },
  { name: "REST APIs", category: "Integration", icon: <FiGitBranch /> },
  { name: "App Store Connect", category: "Release", icon: <FiLock /> }
];

const processSteps = [
  {
    number: "01",
    icon: <FiSearch />,
    title: "Discover & Plan",
    description:
      "We define your target Apple devices, user needs, features, and App Store requirements before development starts."
  },
  {
    number: "02",
    icon: <FiPenTool />,
    title: "Design & Prototype",
    description:
      "We create iOS-native user flows and interactive prototypes aligned with Apple's design principles."
  },
  {
    number: "03",
    icon: <FiCode />,
    title: "Develop & Integrate",
    description:
      "We build in Swift, connect APIs and Apple services, and share regular builds for your review."
  },
  {
    number: "04",
    icon: <FiTool />,
    title: "Test & Release",
    description:
      "We validate on real devices, run TestFlight beta testing, and support your App Store submission and updates."
  }
];

const reasons = [
  {
    icon: <FiShield />,
    title: "Apple Platform Expertise",
    description:
      "We follow current iOS standards, privacy expectations, and App Store review guidelines."
  },
  {
    icon: <FiUsers />,
    title: "Polished Native Experience",
    description:
      "We design for the fluid interactions and usability standards Apple users expect."
  },
  {
    icon: <FiTrendingUp />,
    title: "Built to Evolve",
    description:
      "Clean Swift architecture makes it straightforward to add features and adopt new iOS versions."
  },
  {
    icon: <FiHeadphones />,
    title: "Launch & Support Partnership",
    description:
      "We assist with testing, release, and ongoing updates long after your app goes live."
  }
];

const faqs = [
  {
    question: "Do you build native iOS apps in Swift?",
    answer:
      "Yes. We develop native iOS applications using Swift, SwiftUI, and UIKit in Xcode, following Apple's current platform and design guidelines."
  },
  {
    question: "Can you build an app that works on both iPhone and iPad?",
    answer:
      "Yes. We design universal and device-specific iOS apps with adaptive layouts, iPadOS multitasking, Split View, and keyboard support where appropriate."
  },
  {
    question: "Can you integrate Apple Pay, Sign in with Apple, or push notifications?",
    answer:
      "Absolutely. We integrate Apple ecosystem features including Sign in with Apple, Apple Pay, APNs push notifications, widgets, and other Apple frameworks as needed."
  },
  {
    question: "Do you handle TestFlight and App Store submission?",
    answer:
      "Yes. We prepare release builds, support TestFlight beta testing, help with App Store Connect assets and metadata, and guide the app through review."
  },
  {
    question: "How do you address privacy and App Store guidelines?",
    answer:
      "We plan for privacy permissions, transparent data handling, and Apple's review requirements from the start, and validate compliance before submission."
  }
];

const IOSDevelopment = () => {
  const [openFaq, setOpenFaq] = useState(0);

  const toggleFaq = (index) => {
    setOpenFaq((current) => (current === index ? -1 : index));
  };

  return (
    <>
      {/* HERO */}
      <section className="iosdev-hero">
        <Container>
          <div className="iosdev-hero-grid">
            <div className="iosdev-hero-content">
              <span className="iosdev-tag">iOS DEVELOPMENT</span>

              <h1>
                Refined iOS Apps for
                <br />
                <span className="gradient-text">iPhone &amp; iPad Users</span>
              </h1>

              <p>
                Sernite designs and develops polished native iOS applications
                that deliver smooth performance, intuitive interactions, and
                meaningful value across Apple devices.
              </p>

              <div className="iosdev-hero-actions">
                <Button to="/request-quote">
                  Start Your iOS App
                  <FiArrowUpRight />
                </Button>

                <Link to="/contact" className="iosdev-secondary-link">
                  Talk to Our Team
                </Link>
              </div>
            </div>

            <div className="iosdev-hero-panel">
              <div className="iosdev-hero-panel-inner">
                <p className="iosdev-panel-label">What we build</p>
                <h3>iOS experiences built to feel native</h3>
                <ul className="iosdev-panel-list">
                  <li>
                    <FiCheckCircle />
                    <span>Custom and native Swift applications</span>
                  </li>
                  <li>
                    <FiCheckCircle />
                    <span>iPhone and iPad adaptive experiences</span>
                  </li>
                  <li>
                    <FiCheckCircle />
                    <span>Apple services and API integrations</span>
                  </li>
                  <li>
                    <FiCheckCircle />
                    <span>Device testing and App Store deployment</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* INTRODUCTION */}
      <section className="section iosdev-intro">
        <Container>
          <div className="iosdev-intro-grid">
            <div className="iosdev-intro-content">
              <SectionHeading
                subtitle="iOS Development Services"
                title="Building Apps That Feel at Home on Apple Devices"
                description="We combine Apple's design principles with solid engineering to create iOS apps that users enjoy and businesses can rely on."
                centered={false}
              />

              <p className="iosdev-intro-text">
                iOS users expect polish, speed, and thoughtful detail. At
                Sernite, we design and build apps that respect those
                expectations—from fluid navigation and clear typography to
                secure data handling and seamless Apple service integration.
              </p>

              <p className="iosdev-intro-text">
                Whether you are launching a new iPhone app, expanding to iPad,
                or improving an existing iOS product, we manage the journey from
                first prototype through testing, App Store review, and ongoing
                updates.
              </p>
            </div>

            <div className="iosdev-intro-highlight">
              <div className="iosdev-highlight-icon">
                <FiSmartphone />
              </div>
              <h3>Crafted for Apple's ecosystem</h3>
              <p>
                From SwiftUI interfaces to Apple Pay and push notifications, we
                build iOS products that work naturally with the services your
                users already trust.
              </p>
              <Link to="/services" className="iosdev-inline-link">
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
            title="iOS App Solutions We Deliver"
            description="Focused iOS applications for customers, internal teams, and connected Apple ecosystems."
          />

          <div className="iosdev-solutions-grid">
            {solutions.map((solution) => (
              <div className="iosdev-solution-card" key={solution.title}>
                <div className="iosdev-solution-icon">{solution.icon}</div>
                <h3>{solution.title}</h3>
                <p>{solution.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* iOS EXPERTISE */}
      <section className="section">
        <Container>
          <SectionHeading
            subtitle="Our Expertise"
            title="iOS Development Capabilities"
            description="End-to-end iOS services spanning custom builds, Apple integrations, design, and App Store delivery."
          />

          <div className="iosdev-expertise-grid">
            {expertise.map((item) => (
              <div className="iosdev-expertise-card" key={item.title}>
                <div className="iosdev-expertise-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <ul className="iosdev-feature-list">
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
            title="Modern iOS Development Stack"
            description="We use Apple's native tools and frameworks to build secure, maintainable, and future-ready iOS apps."
          />

          <div className="iosdev-tech-grid">
            {technologies.map((tech) => (
              <div className="iosdev-tech-card" key={tech.name}>
                <div className="iosdev-tech-icon">{tech.icon}</div>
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
            title="Our iOS Development Process"
            description="A clear process that takes your iOS app from idea to a well-tested App Store release."
          />

          <div className="iosdev-process-grid">
            {processSteps.map((step) => (
              <div className="iosdev-process-card" key={step.title}>
                <div className="iosdev-process-top">
                  <div className="iosdev-process-icon">{step.icon}</div>
                  <span className="iosdev-process-number">{step.number}</span>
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
            title="Why Choose SERNITE for iOS Development"
            description="We combine Apple-platform craftsmanship with practical planning and reliable long-term support."
          />

          <div className="iosdev-reasons-grid">
            {reasons.map((reason) => (
              <div className="iosdev-reason-card" key={reason.title}>
                <div className="iosdev-reason-icon">{reason.icon}</div>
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
            title="iOS Development FAQs"
            description="Common questions about building, integrating, testing, and publishing iOS apps with SERNITE."
          />

          <div className="iosdev-faq-list">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;

              return (
                <div className={`iosdev-faq-item ${isOpen ? "open" : ""}`} key={faq.question}>
                  <button
                    type="button"
                    className="iosdev-faq-question"
                    onClick={() => toggleFaq(index)}
                    aria-expanded={isOpen}
                    aria-controls={`iosdev-faq-answer-${index}`}
                    id={`iosdev-faq-question-${index}`}
                  >
                    <span>{faq.question}</span>
                    {isOpen ? <FiMinus /> : <FiPlus />}
                  </button>

                  <div
                    id={`iosdev-faq-answer-${index}`}
                    className="iosdev-faq-answer"
                    role="region"
                    aria-labelledby={`iosdev-faq-question-${index}`}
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
      <section className="section iosdev-cta">
        <Container>
          <div className="iosdev-cta-card">
            <div className="iosdev-cta-content">
              <span className="iosdev-cta-tag">LET&apos;S BUILD YOUR iOS APP</span>
              <h2>Ready to launch an app for iPhone and iPad?</h2>
              <p>
                Share your idea with us and we&apos;ll help you build a polished
                iOS experience your users will love.
              </p>
            </div>

            <div className="iosdev-cta-actions">
              <Button to="/request-quote">
                Get a Free Quote
                <FiArrowUpRight />
              </Button>
              <Link to="/contact" className="iosdev-cta-secondary">
                Contact Us
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
};

export default IOSDevelopment;
