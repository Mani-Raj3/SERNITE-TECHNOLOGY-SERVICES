import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiCode,
  FiSmartphone,
  FiCloud,
  FiDatabase,
  FiMonitor,
  FiCpu,
  FiPenTool,
  FiShoppingCart,
  FiTerminal,
  FiLayers,
  FiServer,
  FiGitBranch,
  FiCheckCircle,
  FiSearch,
  FiLayout,
  FiTool,
  FiTrendingUp,
  FiShield,
  FiUsers,
  FiHeadphones,
  FiPlus,
  FiMinus
} from "react-icons/fi";

import Button from "../../components/common/Button";
import Container from "../../components/common/Container";
import SectionHeading from "../../components/common/SectionHeading";

import "./Services.css";

const services = [
  {
    icon: <FiCode />,
    title: "Web Development",
    description:
      "Modern, responsive websites and web applications built to strengthen your online presence and support business growth.",
    link: "/services/web-development"
  },
  {
    icon: <FiTerminal />,
    title: "Software Development",
    description:
      "Custom software solutions designed to streamline operations, solve real business challenges, and scale with your needs.",
    link: "/services/software-development"
  },
  {
    icon: <FiSmartphone />,
    title: "Mobile App Development",
    description:
      "User-friendly mobile applications that deliver smooth experiences and help your business connect with customers on the go.",
    link: "/services/mobile-app-development"
  },
  {
    icon: <FiSmartphone />,
    title: "Android Development",
    description:
      "Feature-rich Android applications built for performance, reliability, and a seamless experience across Android devices.",
    link: "/services/android-development"
  },
  {
    icon: <FiMonitor />,
    title: "iOS Development",
    description:
      "High-quality iOS applications crafted with intuitive design and strong performance for Apple device users.",
    link: "/services/ios-development"
  },
  {
    icon: <FiCloud />,
    title: "Cloud Computing",
    description:
      "Scalable cloud solutions that improve flexibility, security, and efficiency for modern digital products and businesses.",
    link: "/services/cloud-computing"
  },
  {
    icon: <FiCpu />,
    title: "AI & Machine Learning",
    description:
      "Intelligent solutions that automate processes, uncover insights, and help businesses make smarter data-driven decisions.",
    link: "/services/ai-ml"
  },
  {
    icon: <FiPenTool />,
    title: "UI/UX Design",
    description:
      "Thoughtful, user-centered design that creates engaging interfaces and meaningful digital experiences for your audience.",
    link: "/services/ui-ux-design"
  },
  {
    icon: <FiShoppingCart />,
    title: "E-commerce",
    description:
      "Powerful e-commerce solutions designed to deliver smooth shopping experiences and help your business sell online effectively.",
    link: "/services/ecommerce"
  },
  {
    icon: <FiDatabase />,
    title: "CRM & ERP",
    description:
      "Smart business systems that simplify workflows, improve visibility, and help teams manage operations more efficiently.",
    link: "/services/crm-erp"
  }
];

const capabilities = [
  {
    icon: <FiLayout />,
    title: "Frontend Development",
    description: "Responsive, accessible interfaces built with modern web technologies."
  },
  {
    icon: <FiServer />,
    title: "Backend & APIs",
    description: "Secure, scalable server-side systems and reliable API integrations."
  },
  {
    icon: <FiSmartphone />,
    title: "Mobile Solutions",
    description: "Cross-platform and native mobile experiences for modern users."
  },
  {
    icon: <FiCloud />,
    title: "Cloud & Deployment",
    description: "Cloud-ready solutions designed for performance, flexibility, and growth."
  },
  {
    icon: <FiPenTool />,
    title: "UI/UX Strategy",
    description: "User-focused design that balances business goals and usability."
  },
  {
    icon: <FiDatabase />,
    title: "Business Systems",
    description: "CRM, ERP, and custom tools that improve everyday operations."
  }
];

const processSteps = [
  {
    number: "01",
    icon: <FiSearch />,
    title: "Discover & Plan",
    description:
      "We understand your goals, users, and requirements to define the right solution and roadmap."
  },
  {
    number: "02",
    icon: <FiLayout />,
    title: "Design & Architect",
    description:
      "We plan the user experience and technical structure to create a strong foundation for development."
  },
  {
    number: "03",
    icon: <FiCode />,
    title: "Develop & Integrate",
    description:
      "We build with clean, scalable practices and integrate the features your business needs."
  },
  {
    number: "04",
    icon: <FiTool />,
    title: "Test & Launch",
    description:
      "We test performance and usability, then launch with confidence and support for what comes next."
  }
];

const reasons = [
  {
    icon: <FiShield />,
    title: "Quality-Driven Delivery",
    description:
      "We focus on clean execution, reliable solutions, and development practices you can trust."
  },
  {
    icon: <FiUsers />,
    title: "Business-Focused Approach",
    description:
      "We build around your goals and users, ensuring technology supports real business outcomes."
  },
  {
    icon: <FiTrendingUp />,
    title: "Scalable Solutions",
    description:
      "Our solutions are designed to grow with your business and adapt to future needs."
  },
  {
    icon: <FiHeadphones />,
    title: "Collaborative Partnership",
    description:
      "We communicate clearly and work closely with you throughout every stage of the project."
  }
];

const faqs = [
  {
    question: "What services does SERNITE provide?",
    answer:
      "SERNITE offers end-to-end digital services including web development, software development, mobile app development, Android and iOS development, cloud computing, AI & machine learning, UI/UX design, e-commerce, and CRM & ERP solutions."
  },
  {
    question: "Do you work with startups and growing businesses?",
    answer:
      "Yes. We work with startups and growing businesses to transform ideas into practical, scalable digital products. Our approach is tailored to your goals, timeline, and stage of growth."
  },
  {
    question: "Can you build a custom solution for my business needs?",
    answer:
      "Absolutely. We design and develop custom solutions based on your specific requirements, whether you need a business website, a web application, a mobile app, or an internal system."
  },
  {
    question: "How do we get started with a project?",
    answer:
      "You can start by contacting us or requesting a quote. We’ll discuss your goals, understand your requirements, and recommend the right next steps to move your project forward."
  }
];

const Services = () => {
  const [openFaq, setOpenFaq] = useState(0);

  const toggleFaq = (index) => {
    setOpenFaq((current) => (current === index ? -1 : index));
  };

  return (
    <>
      {/* SERVICES HERO */}
      <section className="services-hero">
        <Container>
          <div className="services-hero-content">
            <span className="services-tag">OUR SERVICES</span>

            <h1>
              Digital Services Built
              <br />
              <span className="gradient-text">For Real Business Growth</span>
            </h1>

            <p>
              From strategy and design to development and deployment, Sernite
              delivers technology solutions that help businesses innovate, scale,
              and succeed in a digital world.
            </p>

            <div className="services-hero-actions">
              <Button to="/request-quote">
                Request a Quote
                <FiArrowUpRight />
              </Button>

              <Link to="/contact" className="services-secondary-link">
                Talk to Our Team
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* INTRODUCTION */}
      <section className="section services-intro">
        <Container>
          <div className="services-intro-grid">
            <div className="services-intro-content">
              <SectionHeading
                subtitle="What We Offer"
                title="Complete Technology Services Under One Roof"
                description="We provide practical, modern, and scalable digital solutions tailored to your business goals."
                centered={false}
              />

              <p className="services-intro-text">
                Whether you need a powerful website, a custom software platform, a
                mobile application, or a smart business system, our team is ready to
                help. We focus on building solutions that are not only visually
                strong but also reliable, secure, and easy to use.
              </p>

              <p className="services-intro-text">
                Every service we offer is designed to solve real problems and create
                meaningful value—so your business can move faster, serve customers
                better, and grow with confidence.
              </p>
            </div>

            <div className="services-intro-card">
              <p className="services-intro-card-label">How we help</p>
              <h3>Solutions designed around your goals</h3>
              <ul className="services-intro-list">
                <li>
                  <FiCheckCircle />
                  <span>Custom solutions for your business needs</span>
                </li>
                <li>
                  <FiCheckCircle />
                  <span>Modern technologies and clean development</span>
                </li>
                <li>
                  <FiCheckCircle />
                  <span>Responsive experiences across all devices</span>
                </li>
                <li>
                  <FiCheckCircle />
                  <span>Support from idea to launch and beyond</span>
                </li>
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* SERVICES GRID */}
      <section className="section section-light">
        <Container>
          <SectionHeading
            subtitle="Our Services"
            title="Explore What We Can Build for You"
            description="Discover our full range of technology services designed to help your business build, innovate, and scale."
          />

          <div className="services-grid">
            {services.map((service) => (
              <Link
                to={service.link}
                className="service-card"
                key={service.title}
              >
                <div className="service-card-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <span className="service-card-link">
                  Learn More <FiArrowUpRight />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* CAPABILITIES */}
      <section className="section">
        <Container>
          <SectionHeading
            subtitle="Capabilities"
            title="Technology & Development Capabilities"
            description="We combine the right tools, skills, and technologies to deliver high-quality digital solutions."
          />

          <div className="capabilities-grid">
            {capabilities.map((item) => (
              <div className="capability-card" key={item.title}>
                <div className="capability-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>

          <div className="capabilities-note">
            <div className="capabilities-note-icon">
              <FiLayers />
            </div>
            <p>
              Our team works with modern technologies including React, Node.js,
              Express, MongoDB, cloud platforms, and more to build solutions that
              are ready for the future.
            </p>
            <div className="capabilities-tools" aria-label="Key technologies">
              <span><FiCode /> React</span>
              <span><FiServer /> Node.js</span>
              <span><FiDatabase /> MongoDB</span>
              <span><FiCloud /> Cloud</span>
              <span><FiGitBranch /> Git</span>
            </div>
          </div>
        </Container>
      </section>

      {/* PROCESS */}
      <section className="section section-light">
        <Container>
          <SectionHeading
            subtitle="Our Process"
            title="A Simple, Transparent Development Process"
            description="We follow a clear process to turn your ideas into dependable digital products."
          />

          <div className="process-grid">
            {processSteps.map((step) => (
              <div className="process-card" key={step.title}>
                <div className="process-top">
                  <div className="process-icon">{step.icon}</div>
                  <span className="process-number">{step.number}</span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* WHY CHOOSE */}
      <section className="section">
        <Container>
          <SectionHeading
            subtitle="Why Choose SERNITE"
            title="A Reliable Partner for Your Digital Journey"
            description="We bring the right mix of expertise, communication, and commitment to deliver solutions that make a difference."
          />

          <div className="services-reasons-grid">
            {reasons.map((reason) => (
              <div className="services-reason-card" key={reason.title}>
                <div className="services-reason-icon">{reason.icon}</div>
                <h3>{reason.title}</h3>
                <p>{reason.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="section section-light">
        <Container>
          <SectionHeading
            subtitle="FAQs"
            title="Frequently Asked Questions"
            description="Find quick answers to common questions about our services and how we work."
          />

          <div className="faq-list">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;

              return (
                <div className={`faq-item ${isOpen ? "open" : ""}`} key={faq.question}>
                  <button
                    type="button"
                    className="faq-question"
                    onClick={() => toggleFaq(index)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                    id={`faq-question-${index}`}
                  >
                    <span>{faq.question}</span>
                    {isOpen ? <FiMinus /> : <FiPlus />}
                  </button>

                  <div
                    id={`faq-answer-${index}`}
                    className="faq-answer"
                    role="region"
                    aria-labelledby={`faq-question-${index}`}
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
      <section className="section services-cta">
        <Container>
          <div className="services-cta-card">
            <div className="services-cta-content">
              <span className="services-cta-tag">LET'S WORK TOGETHER</span>
              <h2>Have a project in mind? Let’s build it together.</h2>
              <p>
                Tell us about your goals and we’ll help you choose the right
                solution to bring your idea to life.
              </p>
            </div>

            <div className="services-cta-actions">
              <Button to="/request-quote">
                Get a Free Quote
                <FiArrowUpRight />
              </Button>
              <Link to="/contact" className="services-cta-secondary">
                Contact Us
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
};

export default Services;
