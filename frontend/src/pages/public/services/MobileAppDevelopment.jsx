import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiSmartphone,
  FiLayers,
  FiCode,
  FiMonitor,
  FiPenTool,
  FiServer,
  FiCloud,
  FiDatabase,
  FiBell,
  FiCheckCircle,
  FiSearch,
  FiTool,
  FiGitBranch,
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

import "./MobileAppDevelopment.css";

const solutions = [
  {
    icon: <FiSmartphone />,
    title: "Customer-Facing Apps",
    description:
      "Engaging mobile experiences that make it easy for customers to discover, order, book, and connect with your business."
  },
  {
    icon: <FiLayers />,
    title: "Enterprise Mobility",
    description:
      "Internal mobile tools that help teams manage tasks, field operations, and data from anywhere."
  },
  {
    icon: <FiBell />,
    title: "On-Demand Apps",
    description:
      "Real-time booking, delivery, and service apps with smooth user journeys and reliable updates."
  },
  {
    icon: <FiCloud />,
    title: "App Modernization",
    description:
      "Upgrades, feature additions, and performance improvements for existing mobile products."
  }
];

const expertise = [
  {
    icon: <FiLayers />,
    title: "Cross-Platform App Development",
    description:
      "Reach both iOS and Android users efficiently with shared code, consistent design, and a faster path from idea to launch.",
    features: [
      "Single codebase for iOS and Android",
      "Consistent look and feel across devices",
      "Faster development and easier updates",
      "Cost-effective approach for startups and growing teams"
    ]
  },
  {
    icon: <FiCode />,
    title: "Native Mobile App Development",
    description:
      "Platform-specific applications built for maximum performance, deep device access, and a truly native user experience.",
    features: [
      "Optimized performance and responsiveness",
      "Full access to device features and sensors",
      "Platform-native interface patterns",
      "Ideal for complex, high-performance applications"
    ]
  },
  {
    icon: <FiSmartphone />,
    title: "iOS App Solutions",
    description:
      "Polished iPhone and iPad applications designed for Apple's ecosystem, with careful attention to usability and App Store readiness.",
    features: [
      "Swift-based iOS development",
      "Adaptive layouts for iPhone and iPad",
      "App Store preparation and submission support",
      "Smooth integration with Apple services"
    ]
  },
  {
    icon: <FiMonitor />,
    title: "Android App Solutions",
    description:
      "Reliable Android applications that perform well across a wide range of devices, screen sizes, and Android versions.",
    features: [
      "Kotlin and Java Android development",
      "Optimized for diverse Android devices",
      "Play Store release and update support",
      "Flexible integrations with device capabilities"
    ]
  },
  {
    icon: <FiPenTool />,
    title: "Mobile App UI/UX Design",
    description:
      "Intuitive, thumb-friendly interfaces and clear user journeys that make your app easy to adopt and enjoyable to use every day.",
    features: [
      "User journey mapping and wireframing",
      "Interactive, brand-aligned mobile interfaces",
      "Accessible and touch-friendly navigation",
      "Prototyping and usability-focused refinement"
    ]
  },
  {
    icon: <FiServer />,
    title: "API and Backend Integration",
    description:
      "Secure backend services and API connections that keep your app synchronized with your data, systems, and third-party tools.",
    features: [
      "REST API design and integration",
      "Authentication, roles, and secure data handling",
      "Push notifications and real-time updates",
      "Cloud hosting, analytics, and monitoring support"
    ]
  }
];

const technologies = [
  { name: "Flutter", category: "Cross-Platform", icon: <FiLayers /> },
  { name: "React Native", category: "Cross-Platform", icon: <FiCode /> },
  { name: "Swift", category: "iOS", icon: <FiSmartphone /> },
  { name: "Kotlin", category: "Android", icon: <FiMonitor /> },
  { name: "Node.js", category: "Backend", icon: <FiServer /> },
  { name: "Firebase", category: "Backend & Push", icon: <FiBell /> },
  { name: "MongoDB", category: "Database", icon: <FiDatabase /> },
  { name: "REST APIs", category: "Integration", icon: <FiGitBranch /> },
  { name: "Cloud Services", category: "Deployment", icon: <FiCloud /> }
];

const processSteps = [
  {
    number: "01",
    icon: <FiSearch />,
    title: "Discover & Define",
    description:
      "We clarify your goals, target users, and must-have features to shape a focused mobile product strategy."
  },
  {
    number: "02",
    icon: <FiPenTool />,
    title: "Design & Prototype",
    description:
      "We map user flows and create interactive mobile screens so you can experience the app before development begins."
  },
  {
    number: "03",
    icon: <FiCode />,
    title: "Build & Integrate",
    description:
      "We develop the app, connect APIs and backend services, and test across devices for smooth, dependable performance."
  },
  {
    number: "04",
    icon: <FiTool />,
    title: "Launch & Evolve",
    description:
      "We support store submission, monitor release performance, and help you add features as your audience grows."
  }
];

const reasons = [
  {
    icon: <FiUsers />,
    title: "User-First Mobile Design",
    description:
      "We design around real mobile behavior so your app feels natural, intuitive, and easy to use."
  },
  {
    icon: <FiShield />,
    title: "Reliable & Secure Builds",
    description:
      "We follow clean development practices, secure data handling, and thorough device testing."
  },
  {
    icon: <FiTrendingUp />,
    title: "Scalable Architecture",
    description:
      "Our apps are built to handle more users, new features, and future platform updates with confidence."
  },
  {
    icon: <FiHeadphones />,
    title: "Support Beyond Launch",
    description:
      "We stay with you after release for updates, store requirements, performance tuning, and new features."
  }
];

const faqs = [
  {
    question: "Should I build a cross-platform or native mobile app?",
    answer:
      "It depends on your goals, features, and timeline. Cross-platform development is often faster and more cost-effective for reaching both iOS and Android, while native development is ideal when you need maximum performance or deep device-specific capabilities. We help you choose the right approach."
  },
  {
    question: "Do you develop apps for both iOS and Android?",
    answer:
      "Yes. We build iOS and Android apps using native technologies or cross-platform frameworks, depending on what best fits your product and business requirements."
  },
  {
    question: "Can you connect the mobile app to our existing backend or systems?",
    answer:
      "Absolutely. We integrate apps with existing APIs, databases, authentication systems, payment gateways, and third-party services, or build a secure backend when needed."
  },
  {
    question: "Do you help publish the app to the App Store and Google Play?",
    answer:
      "Yes. We support build preparation, store listing setup, testing requirements, and submission for both Apple App Store and Google Play."
  },
  {
    question: "Do you provide updates and support after launch?",
    answer:
      "Yes. We offer post-launch support for bug fixes, OS and store compatibility updates, performance improvements, and new feature releases."
  }
];

const MobileAppDevelopment = () => {
  const [openFaq, setOpenFaq] = useState(0);

  const toggleFaq = (index) => {
    setOpenFaq((current) => (current === index ? -1 : index));
  };

  return (
    <>
      {/* HERO */}
      <section className="mapdev-hero">
        <Container>
          <div className="mapdev-hero-grid">
            <div className="mapdev-hero-content">
              <span className="mapdev-tag">MOBILE APP DEVELOPMENT</span>

              <h1>
                Mobile Apps That Keep
                <br />
                <span className="gradient-text">Your Business in Hand</span>
              </h1>

              <p>
                Sernite designs and builds intuitive iOS and Android applications
                that help businesses engage customers, streamline operations, and
                deliver great experiences on the go.
              </p>

              <div className="mapdev-hero-actions">
                <Button to="/request-quote">
                  Start Your App
                  <FiArrowUpRight />
                </Button>

                <Link to="/contact" className="mapdev-secondary-link">
                  Talk to Our Team
                </Link>
              </div>
            </div>

            <div className="mapdev-hero-panel">
              <div className="mapdev-hero-panel-inner">
                <p className="mapdev-panel-label">What we build</p>
                <h3>Mobile experiences people enjoy using</h3>
                <ul className="mapdev-panel-list">
                  <li>
                    <FiCheckCircle />
                    <span>Cross-platform and native mobile apps</span>
                  </li>
                  <li>
                    <FiCheckCircle />
                    <span>iOS and Android solutions</span>
                  </li>
                  <li>
                    <FiCheckCircle />
                    <span>User-focused mobile UI/UX design</span>
                  </li>
                  <li>
                    <FiCheckCircle />
                    <span>Secure API and backend integration</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* INTRODUCTION */}
      <section className="section mapdev-intro">
        <Container>
          <div className="mapdev-intro-grid">
            <div className="mapdev-intro-content">
              <SectionHeading
                subtitle="Mobile App Development Services"
                title="Turning Ideas Into Mobile Products People Use"
                description="We build practical, polished mobile applications that connect your business with customers and teams wherever they are."
                centered={false}
              />

              <p className="mapdev-intro-text">
                A great mobile app does more than look good—it solves a real
                problem in a few simple taps. At Sernite, we combine thoughtful
                design with dependable engineering to create apps that feel
                natural on every screen.
              </p>

              <p className="mapdev-intro-text">
                Whether you are launching a new customer app, digitizing internal
                workflows, or improving an existing product, we guide you from
                concept and design through development, store launch, and beyond.
              </p>
            </div>

            <div className="mapdev-intro-highlight">
              <div className="mapdev-highlight-icon">
                <FiSmartphone />
              </div>
              <h3>Designed for real devices and real users</h3>
              <p>
                We test across screen sizes and platforms to deliver mobile apps
                that are fast, dependable, and ready for everyday use.
              </p>
              <Link to="/services" className="mapdev-inline-link">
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
            title="Mobile App Solutions We Deliver"
            description="From customer engagement apps to enterprise mobility, we build mobile products that fit the way you work."
          />

          <div className="mapdev-solutions-grid">
            {solutions.map((solution) => (
              <div className="mapdev-solution-card" key={solution.title}>
                <div className="mapdev-solution-icon">{solution.icon}</div>
                <h3>{solution.title}</h3>
                <p>{solution.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* MOBILE DEVELOPMENT EXPERTISE */}
      <section className="section">
        <Container>
          <SectionHeading
            subtitle="Our Expertise"
            title="Mobile App Development Capabilities"
            description="Complete mobile development services covering platforms, design, and the systems behind your app."
          />

          <div className="mapdev-expertise-grid">
            {expertise.map((item) => (
              <div className="mapdev-expertise-card" key={item.title}>
                <div className="mapdev-expertise-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <ul className="mapdev-feature-list">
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
            title="Modern Mobile & App Technologies"
            description="We use proven mobile frameworks, languages, and cloud services to build apps that perform reliably."
          />

          <div className="mapdev-tech-grid">
            {technologies.map((tech) => (
              <div className="mapdev-tech-card" key={tech.name}>
                <div className="mapdev-tech-icon">{tech.icon}</div>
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
            title="Our Mobile App Development Process"
            description="A clear, collaborative path from your app idea to a polished release on iOS and Android."
          />

          <div className="mapdev-process-grid">
            {processSteps.map((step) => (
              <div className="mapdev-process-card" key={step.title}>
                <div className="mapdev-process-top">
                  <div className="mapdev-process-icon">{step.icon}</div>
                  <span className="mapdev-process-number">{step.number}</span>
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
            title="Why Choose SERNITE for Mobile App Development"
            description="We combine mobile expertise, practical planning, and ongoing partnership to help your app succeed."
          />

          <div className="mapdev-reasons-grid">
            {reasons.map((reason) => (
              <div className="mapdev-reason-card" key={reason.title}>
                <div className="mapdev-reason-icon">{reason.icon}</div>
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
            title="Mobile App Development FAQs"
            description="Common questions about building, launching, and maintaining a mobile app with SERNITE."
          />

          <div className="mapdev-faq-list">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;

              return (
                <div className={`mapdev-faq-item ${isOpen ? "open" : ""}`} key={faq.question}>
                  <button
                    type="button"
                    className="mapdev-faq-question"
                    onClick={() => toggleFaq(index)}
                    aria-expanded={isOpen}
                    aria-controls={`mapdev-faq-answer-${index}`}
                    id={`mapdev-faq-question-${index}`}
                  >
                    <span>{faq.question}</span>
                    {isOpen ? <FiMinus /> : <FiPlus />}
                  </button>

                  <div
                    id={`mapdev-faq-answer-${index}`}
                    className="mapdev-faq-answer"
                    role="region"
                    aria-labelledby={`mapdev-faq-question-${index}`}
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
      <section className="section mapdev-cta">
        <Container>
          <div className="mapdev-cta-card">
            <div className="mapdev-cta-content">
              <span className="mapdev-cta-tag">LET&apos;S BUILD YOUR APP</span>
              <h2>Ready to bring your mobile app idea to life?</h2>
              <p>
                Share your vision with us and we&apos;ll help you build a mobile
                experience your customers and teams will love.
              </p>
            </div>

            <div className="mapdev-cta-actions">
              <Button to="/request-quote">
                Get a Free Quote
                <FiArrowUpRight />
              </Button>
              <Link to="/contact" className="mapdev-cta-secondary">
                Contact Us
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
};

export default MobileAppDevelopment;
