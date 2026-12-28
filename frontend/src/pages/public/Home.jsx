import React from "react";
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
  FiShield,
  FiUsers,
  FiTrendingUp,
  FiHeadphones,
  FiLayers,
  FiServer,
  FiGitBranch
} from "react-icons/fi";

import Button from "../../components/common/Button";
import Container from "../../components/common/Container";
import SectionHeading from "../../components/common/SectionHeading";
import { homeTechnologyLinks } from "./technologies/technologyData";

import "./Home.css";

// SERVICES DATA
const services = [
  {
    icon: <FiCode />,
    title: "Web Development",
    description: "Modern and responsive websites designed to grow your business.",
    link: "/services/web-development"
  },
  {
    icon: <FiTerminal />,
    title: "Software Development",
    description: "Custom software solutions built to simplify business operations.",
    link: "/services/software-development"
  },
  {
    icon: <FiSmartphone />,
    title: "Mobile App Development",
    description: "Powerful mobile experiences for modern businesses.",
    link: "/services/mobile-app-development"
  },
  {
    icon: <FiSmartphone />,
    title: "Android App Development",
    description: "Feature-rich Android applications designed for your users.",
    link: "/services/android-development"
  },
  {
    icon: <FiMonitor />,
    title: "iOS App Development",
    description: "Seamless iOS applications with modern user experiences.",
    link: "/services/ios-development"
  },
  {
    icon: <FiCloud />,
    title: "Cloud Computing",
    description: "Scalable and reliable cloud solutions for modern businesses.",
    link: "/services/cloud-computing"
  },
  {
    icon: <FiCpu />,
    title: "AI & Machine Learning",
    description: "Intelligent solutions that automate tasks and support decisions.",
    link: "/services/ai-ml"
  },
  {
    icon: <FiPenTool />,
    title: "UI/UX Design",
    description: "User-friendly interfaces with engaging digital experiences.",
    link: "/services/ui-ux-design"
  },
  {
    icon: <FiShoppingCart />,
    title: "E-commerce Development",
    description: "Powerful online stores designed to improve customer experience.",
    link: "/services/ecommerce"
  },
  {
    icon: <FiDatabase />,
    title: "CRM & ERP Solutions",
    description: "Smart business systems to streamline everyday operations.",
    link: "/services/crm-erp"
  }
];

// WHY CHOOSE SERNITE DATA
const reasons = [
  {
    icon: <FiShield />,
    title: "Quality-Driven Development",
    description: "We focus on clean code, reliable solutions and quality development practices."
  },
  {
    icon: <FiUsers />,
    title: "Business-Focused Solutions",
    description: "We understand your business goals and build technology around your needs."
  },
  {
    icon: <FiTrendingUp />,
    title: "Scalable Technology",
    description: "Our solutions are designed to adapt as your business grows and evolves."
  },
  {
    icon: <FiHeadphones />,
    title: "Collaborative Support",
    description: "We believe in clear communication and collaboration throughout every project."
  }
];

// TECHNOLOGY STACK DATA
const technologies = [
  { name: "React.js", category: "Frontend", icon: <FiLayers /> },
  { name: "Node.js", category: "Backend", icon: <FiServer /> },
  { name: "Express.js", category: "Backend", icon: <FiCode /> },
  { name: "MongoDB", category: "Database", icon: <FiDatabase /> },
  { name: "JavaScript", category: "Frontend", icon: <FiCode /> },
  { name: "HTML5", category: "Frontend", icon: <FiMonitor /> },
  { name: "CSS3", category: "Frontend", icon: <FiPenTool /> },
  { name: "Java", category: "Programming", icon: <FiTerminal /> },
  { name: "Python", category: "Programming", icon: <FiCpu /> },
  { name: "AWS", category: "Cloud", icon: <FiCloud /> },
  { name: "Git", category: "Tools", icon: <FiGitBranch /> },
  { name: "GitHub", category: "Tools", icon: <FiCode /> }
].map((technology) => ({
  ...technology,
  link: homeTechnologyLinks[technology.name]
}));

const Home = () => {
  return (
    <>
      {/* HERO SECTION */}
      <section className="hero">
        <Container>
          <div className="hero-content">
            <span className="hero-tag">
              TECHNOLOGY THAT MOVES BUSINESS FORWARD
            </span>

            <h1>
              Building Digital
              <br />
              <span className="gradient-text">Experiences That</span>
              <br />
              Drive Growth.
            </h1>

            <p>
              We help startups and growing businesses
              transform their ideas into powerful digital
              solutions through innovative technology,
              thoughtful design and reliable development.
            </p>

            <div className="hero-actions">
              <Button to="/request-quote">
                Start Your Project
                <FiArrowUpRight />
              </Button>

              <Link to="/services" className="hero-secondary-link">
                Explore Our Services
              </Link>
            </div>

            <div className="hero-note">
              <span></span>
              Your Technology Partner for What's Next
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-visual-card">
              <div className="visual-top">
                <span className="visual-dot"></span>
                <span className="visual-dot"></span>
                <span className="visual-dot"></span>
                <span className="visual-label">
                  SERNITE / DIGITAL SOLUTIONS
                </span>
              </div>

              <div className="visual-content">
                <div className="visual-circle">
                  <FiCode />
                </div>

                <h3>Ideas Into Innovation</h3>
                <p>Designing. Developing. Delivering.</p>

                <div className="visual-progress">
                  <span></span>
                </div>

                <div className="visual-tags">
                  <span>Web</span>
                  <span>Mobile</span>
                  <span>Cloud</span>
                  <span>AI</span>
                </div>
              </div>
            </div>

            <div className="floating-card floating-card-one">
              <FiDatabase />
              <span>Smart Solutions</span>
            </div>

            <div className="floating-card floating-card-two">
              <FiCloud />
              <span>Built for Growth</span>
            </div>
          </div>
        </Container>
      </section>

      {/* INTRODUCTION SECTION */}
      <section className="section home-intro">
        <Container>
          <SectionHeading
            subtitle="Who We Are"
            title="Technology Built Around Your Business"
            description="Sernite combines technology, creativity and business understanding to develop solutions that solve real problems."
          />
        </Container>
      </section>

      {/* SERVICES SECTION */}
      <section className="section section-light">
        <Container>
          <SectionHeading
            subtitle="What We Do"
            title="Our Technology Services"
            description="From web applications to intelligent business solutions, we help turn your vision into reality."
          />

          <div className="home-services-grid">
            {services.map((service) => (
              <Link
                to={service.link}
                className="home-service-card"
                key={service.title}
              >
                <div className="home-service-icon">
                  {service.icon}
                </div>

                <h3>{service.title}</h3>
                <p>{service.description}</p>

                <span className="service-card-link">
                  Explore Service <FiArrowUpRight />
                </span>
              </Link>
            ))}
          </div>

          <div className="services-view-all">
            <Button to="/services">
              View All Services <FiArrowUpRight />
            </Button>
          </div>
        </Container>
      </section>

      {/* WHY CHOOSE SERNITE SECTION */}
      <section className="section why-choose-section">
        <Container>
          <SectionHeading
            subtitle="Why Choose Us"
            title="Your Success Is Our Priority"
            description="We combine technical expertise, thoughtful execution and a business-focused approach to deliver meaningful digital solutions."
          />

          <div className="why-choose-grid">
            {reasons.map((reason) => (
              <div className="why-choose-card" key={reason.title}>
                <div className="why-choose-icon">
                  {reason.icon}
                </div>

                <h3>{reason.title}</h3>
                <p>{reason.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* TECHNOLOGY STACK SECTION */}
      <section className="section technology-section">
        <Container>
          <SectionHeading
            subtitle="Our Expertise"
            title="Technologies We Work With"
            description="We use modern and reliable technologies to build scalable, secure and high-performing digital solutions."
          />

          <div className="technology-grid">
            {technologies.map((technology) => (
              <Link
                className="technology-card"
                to={technology.link}
                key={technology.name}
              >
                <div className="technology-icon">
                  {technology.icon}
                </div>

                <h3>{technology.name}</h3>
                <span>{technology.category}</span>
              </Link>
            ))}
          </div>

          <div className="technology-explore">
            <Link to="/technologies">
              Explore All Technologies <FiArrowUpRight />
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
};

export default Home;
