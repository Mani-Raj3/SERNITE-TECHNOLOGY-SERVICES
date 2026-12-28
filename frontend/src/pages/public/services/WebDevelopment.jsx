import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiCode,
  FiLayout,
  FiServer,
  FiLayers,
  FiDatabase,
  FiCloud,
  FiSmartphone,
  FiMonitor,
  FiShoppingCart,
  FiTrendingUp,
  FiShield,
  FiUsers,
  FiHeadphones,
  FiCheckCircle,
  FiSearch,
  FiPenTool,
  FiTool,
  FiGitBranch,
  FiPlus,
  FiMinus
} from "react-icons/fi";

import Button from "../../../components/common/Button";
import Container from "../../../components/common/Container";
import SectionHeading from "../../../components/common/SectionHeading";

import "./WebDevelopment.css";

const solutions = [
  {
    icon: <FiMonitor />,
    title: "Business Websites",
    description:
      "Professional, responsive websites that build trust, communicate your brand clearly, and convert visitors into customers."
  },
  {
    icon: <FiLayout />,
    title: "Web Applications",
    description:
      "Custom web applications designed to streamline workflows, improve efficiency, and support your business operations."
  },
  {
    icon: <FiShoppingCart />,
    title: "E-commerce Websites",
    description:
      "Scalable online stores with smooth shopping experiences that make it easy for customers to browse and buy."
  },
  {
    icon: <FiSmartphone />,
    title: "Landing Pages",
    description:
      "High-impact landing pages built to capture attention, communicate value, and drive meaningful actions."
  }
];

const frontendFeatures = [
  "Responsive layouts for desktop, tablet, and mobile",
  "Clean, modern UI aligned with your brand",
  "Fast-loading and user-friendly interfaces",
  "Accessible and intuitive user experiences"
];

const backendFeatures = [
  "Secure and scalable server-side architecture",
  "Custom APIs and third-party integrations",
  "Database design and efficient data handling",
  "Reliable performance for growing businesses"
];

const fullStackFeatures = [
  "End-to-end planning, design, and development",
  "Seamless frontend and backend integration",
  "Scalable solutions built for long-term growth",
  "One team handling the complete product lifecycle"
];

const technologies = [
  { name: "React.js", category: "Frontend", icon: <FiCode /> },
  { name: "JavaScript", category: "Language", icon: <FiCode /> },
  { name: "HTML5", category: "Markup", icon: <FiLayout /> },
  { name: "CSS3", category: "Styling", icon: <FiPenTool /> },
  { name: "Node.js", category: "Backend", icon: <FiServer /> },
  { name: "Express.js", category: "Backend", icon: <FiLayers /> },
  { name: "MongoDB", category: "Database", icon: <FiDatabase /> },
  { name: "REST APIs", category: "Integration", icon: <FiGitBranch /> },
  { name: "Cloud Services", category: "Deployment", icon: <FiCloud /> }
];

const processSteps = [
  {
    number: "01",
    icon: <FiSearch />,
    title: "Discover & Plan",
    description:
      "We learn about your business, goals, and users to define the right web solution and project roadmap."
  },
  {
    number: "02",
    icon: <FiPenTool />,
    title: "Design the Experience",
    description:
      "We craft a user-friendly structure and visual direction that aligns with your brand and business objectives."
  },
  {
    number: "03",
    icon: <FiCode />,
    title: "Build & Integrate",
    description:
      "We develop clean, scalable frontend and backend systems and integrate the features your website needs."
  },
  {
    number: "04",
    icon: <FiTool />,
    title: "Test & Launch",
    description:
      "We test performance, responsiveness, and usability before launch to ensure a smooth and reliable experience."
  }
];

const reasons = [
  {
    icon: <FiShield />,
    title: "Quality-Driven Development",
    description:
      "We build reliable, maintainable web solutions with clean code and attention to every detail."
  },
  {
    icon: <FiUsers />,
    title: "Business-Focused Approach",
    description:
      "We align every website and web app with your goals, audience, and real business needs."
  },
  {
    icon: <FiTrendingUp />,
    title: "Scalable & Future-Ready",
    description:
      "Our web solutions are designed to grow with your business and adapt as your needs evolve."
  },
  {
    icon: <FiHeadphones />,
    title: "Clear Communication",
    description:
      "We work collaboratively and keep you informed throughout the project from start to launch."
  }
];

const faqs = [
  {
    question: "What types of websites do you develop?",
    answer:
      "We develop business websites, web applications, e-commerce platforms, landing pages, and custom web solutions tailored to your specific goals and requirements."
  },
  {
    question: "Do you build responsive, mobile-friendly websites?",
    answer:
      "Yes. Every website we build is responsive and optimized to deliver a smooth experience across desktops, tablets, and mobile devices."
  },
  {
    question: "Can you handle both frontend and backend development?",
    answer:
      "Absolutely. We provide complete full-stack web development, including user interfaces, server-side logic, APIs, databases, and integrations."
  },
  {
    question: "How long does a web development project take?",
    answer:
      "The timeline depends on the project scope, features, and complexity. After understanding your requirements, we provide a clear plan and realistic timeline."
  },
  {
    question: "Do you provide support after the website is launched?",
    answer:
      "Yes. We can provide ongoing support and improvements after launch to help keep your website secure, updated, and performing well."
  }
];

const WebDevelopment = () => {
  const [openFaq, setOpenFaq] = useState(0);

  const toggleFaq = (index) => {
    setOpenFaq((current) => (current === index ? -1 : index));
  };

  return (
    <>
      {/* HERO */}
      <section className="webdev-hero">
        <Container>
          <div className="webdev-hero-grid">
            <div className="webdev-hero-content">
              <span className="webdev-tag">WEB DEVELOPMENT</span>

              <h1>
                Modern Websites That
                <br />
                <span className="gradient-text">Drive Business Growth</span>
              </h1>

              <p>
                Sernite builds fast, responsive, and scalable web solutions that
                help businesses create a strong digital presence and deliver
                exceptional user experiences.
              </p>

              <div className="webdev-hero-actions">
                <Button to="/request-quote">
                  Start Your Project
                  <FiArrowUpRight />
                </Button>

                <Link to="/contact" className="webdev-secondary-link">
                  Talk to Our Team
                </Link>
              </div>
            </div>

            <div className="webdev-hero-panel">
              <div className="webdev-hero-panel-inner">
                <p className="webdev-panel-label">What we build</p>
                <h3>Web solutions made for results</h3>
                <ul className="webdev-panel-list">
                  <li>
                    <FiCheckCircle />
                    <span>Business websites & web applications</span>
                  </li>
                  <li>
                    <FiCheckCircle />
                    <span>Responsive, user-friendly interfaces</span>
                  </li>
                  <li>
                    <FiCheckCircle />
                    <span>Secure backend and API integrations</span>
                  </li>
                  <li>
                    <FiCheckCircle />
                    <span>Scalable solutions for future growth</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* INTRODUCTION */}
      <section className="section webdev-intro">
        <Container>
          <div className="webdev-intro-grid">
            <div className="webdev-intro-content">
              <SectionHeading
                subtitle="Web Development Services"
                title="Web Solutions Tailored to Your Business"
                description="We create websites and web applications that combine great design, strong performance, and practical functionality."
                centered={false}
              />

              <p className="webdev-intro-text">
                Your website is often the first impression your business makes.
                At Sernite, we design and develop web experiences that look
                professional, work seamlessly, and help you achieve your goals.
              </p>

              <p className="webdev-intro-text">
                From simple business websites to powerful custom web applications,
                we focus on building solutions that are easy to manage, built to
                scale, and aligned with your users&apos; needs.
              </p>
            </div>

            <div className="webdev-intro-highlight">
              <div className="webdev-highlight-icon">
                <FiCode />
              </div>
              <h3>Built for performance and growth</h3>
              <p>
                We use modern technologies and clean development practices to
                deliver web products that are fast, secure, and ready for what&apos;s
                next.
              </p>
              <Link to="/services" className="webdev-inline-link">
                Explore All Services <FiArrowUpRight />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* WEB DEVELOPMENT SOLUTIONS */}
      <section className="section section-light">
        <Container>
          <SectionHeading
            subtitle="Our Solutions"
            title="Web Development Solutions We Offer"
            description="From business websites to custom web applications, we build solutions that fit your goals and deliver real value."
          />

          <div className="webdev-solutions-grid">
            {solutions.map((solution) => (
              <div className="webdev-solution-card" key={solution.title}>
                <div className="webdev-solution-icon">{solution.icon}</div>
                <h3>{solution.title}</h3>
                <p>{solution.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* FRONTEND / BACKEND / FULL STACK */}
      <section className="section">
        <Container>
          <SectionHeading
            subtitle="Our Expertise"
            title="Frontend, Backend & Full Stack Development"
            description="We cover every layer of web development to deliver complete, high-quality digital products."
          />

          <div className="webdev-expertise-grid">
            <div className="webdev-expertise-card">
              <div className="webdev-expertise-icon">
                <FiLayout />
              </div>
              <h3>Frontend Development</h3>
              <p>
                We create engaging, responsive interfaces that give users a
                smooth and enjoyable experience on every device.
              </p>
              <ul className="webdev-feature-list">
                {frontendFeatures.map((feature) => (
                  <li key={feature}>
                    <FiCheckCircle />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="webdev-expertise-card">
              <div className="webdev-expertise-icon">
                <FiServer />
              </div>
              <h3>Backend Development</h3>
              <p>
                We build the powerful systems behind your website to keep
                everything secure, reliable, and running efficiently.
              </p>
              <ul className="webdev-feature-list">
                {backendFeatures.map((feature) => (
                  <li key={feature}>
                    <FiCheckCircle />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="webdev-expertise-card">
              <div className="webdev-expertise-icon">
                <FiLayers />
              </div>
              <h3>Full Stack Development</h3>
              <p>
                We handle the complete web development process, delivering
                end-to-end solutions from concept to launch.
              </p>
              <ul className="webdev-feature-list">
                {fullStackFeatures.map((feature) => (
                  <li key={feature}>
                    <FiCheckCircle />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* TECHNOLOGIES */}
      <section className="section section-light">
        <Container>
          <SectionHeading
            subtitle="Technologies We Use"
            title="Modern Tools for Modern Web Solutions"
            description="We use trusted, modern technologies to build web products that are fast, secure, and scalable."
          />

          <div className="webdev-tech-grid">
            {technologies.map((tech) => (
              <div className="webdev-tech-card" key={tech.name}>
                <div className="webdev-tech-icon">{tech.icon}</div>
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
            title="Our Web Development Process"
            description="A clear and collaborative process that turns your ideas into reliable web solutions."
          />

          <div className="webdev-process-grid">
            {processSteps.map((step) => (
              <div className="webdev-process-card" key={step.title}>
                <div className="webdev-process-top">
                  <div className="webdev-process-icon">{step.icon}</div>
                  <span className="webdev-process-number">{step.number}</span>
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
            title="Why Choose SERNITE for Web Development"
            description="We combine technical expertise with a business-first mindset to deliver web solutions that make an impact."
          />

          <div className="webdev-reasons-grid">
            {reasons.map((reason) => (
              <div className="webdev-reason-card" key={reason.title}>
                <div className="webdev-reason-icon">{reason.icon}</div>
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
            title="Web Development FAQs"
            description="Common questions about our web development services and process."
          />

          <div className="webdev-faq-list">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;

              return (
                <div className={`webdev-faq-item ${isOpen ? "open" : ""}`} key={faq.question}>
                  <button
                    type="button"
                    className="webdev-faq-question"
                    onClick={() => toggleFaq(index)}
                    aria-expanded={isOpen}
                    aria-controls={`webdev-faq-answer-${index}`}
                    id={`webdev-faq-question-${index}`}
                  >
                    <span>{faq.question}</span>
                    {isOpen ? <FiMinus /> : <FiPlus />}
                  </button>

                  <div
                    id={`webdev-faq-answer-${index}`}
                    className="webdev-faq-answer"
                    role="region"
                    aria-labelledby={`webdev-faq-question-${index}`}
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
      <section className="section webdev-cta">
        <Container>
          <div className="webdev-cta-card">
            <div className="webdev-cta-content">
              <span className="webdev-cta-tag">LET&apos;S BUILD YOUR WEBSITE</span>
              <h2>Ready to build a website that grows your business?</h2>
              <p>
                Let&apos;s create a web solution that strengthens your online presence
                and helps you achieve your goals.
              </p>
            </div>

            <div className="webdev-cta-actions">
              <Button to="/request-quote">
                Get a Free Quote
                <FiArrowUpRight />
              </Button>
              <Link to="/contact" className="webdev-cta-secondary">
                Contact Us
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
};

export default WebDevelopment;

