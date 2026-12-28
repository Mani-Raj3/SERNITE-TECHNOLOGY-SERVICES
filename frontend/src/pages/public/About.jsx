import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiTarget,
  FiEye,
  FiHeart,
  FiShield,
  FiUsers,
  FiTrendingUp,
  FiHeadphones,
  FiCheckCircle
} from "react-icons/fi";

import Button from "../../components/common/Button";
import Container from "../../components/common/Container";
import SectionHeading from "../../components/common/SectionHeading";

import "./About.css";

const values = [
  {
    icon: <FiHeart />,
    title: "Client-Centered",
    description:
      "We listen closely, understand goals, and build solutions that create real business value."
  },
  {
    icon: <FiShield />,
    title: "Quality & Trust",
    description:
      "We focus on reliable delivery, clean execution, and transparent communication at every step."
  },
  {
    icon: <FiUsers />,
    title: "Collaboration",
    description:
      "We work as a technology partner with our clients, turning ideas into successful digital products."
  },
  {
    icon: <FiTrendingUp />,
    title: "Growth Mindset",
    description:
      "We build scalable solutions that help businesses adapt, innovate, and grow with confidence."
  }
];

const reasons = [
  {
    icon: <FiShield />,
    title: "Quality-Driven Development",
    description:
      "We follow practical, maintainable development practices to deliver dependable solutions."
  },
  {
    icon: <FiUsers />,
    title: "Business-Focused Solutions",
    description:
      "Every project is shaped around your goals, users, and the outcomes that matter most."
  },
  {
    icon: <FiTrendingUp />,
    title: "Scalable Technology",
    description:
      "Our solutions are designed to support growth today and adapt to what comes next."
  },
  {
    icon: <FiHeadphones />,
    title: "Collaborative Support",
    description:
      "We keep communication clear and work closely with you throughout the project journey."
  }
];

const highlights = [
  "Modern web, software, and mobile solutions",
  "Business-focused planning and execution",
  "Responsive, user-friendly digital experiences",
  "Reliable partner for startups and growing teams"
];

const About = () => {
  return (
    <>
      {/* ABOUT HERO */}
      <section className="about-hero">
        <Container>
          <div className="about-hero-content">
            <span className="about-tag">ABOUT SERNITE</span>

            <h1>
              Building Technology
              <br />
              <span className="gradient-text">That Powers Growth</span>
            </h1>

            <p>
              Sernite Technology Services is a digital solutions partner helping
              startups and growing businesses turn ideas into reliable,
              user-friendly, and scalable products.
            </p>

            <div className="about-hero-actions">
              <Button to="/request-quote">
                Start Your Project
                <FiArrowUpRight />
              </Button>

              <Link to="/contact" className="about-secondary-link">
                Talk to Our Team
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* COMPANY INTRODUCTION */}
      <section className="section about-intro">
        <Container>
          <div className="about-intro-grid">
            <div className="about-intro-content">
              <SectionHeading
                subtitle="Who We Are"
                title="A Technology Partner Built for Modern Businesses"
                description="We combine strategy, design, and development to deliver digital solutions that solve real business challenges."
                centered={false}
              />

              <p className="about-intro-text">
                At Sernite, we believe technology should make business simpler,
                smarter, and more connected. From websites and custom software to
                mobile apps and cloud-ready solutions, we help businesses build a
                strong digital foundation.
              </p>

              <p className="about-intro-text">
                Our approach is practical and collaborative. We focus on
                understanding your goals, crafting the right solution, and
                delivering experiences that are easy to use, built to perform, and
                ready to grow with your business.
              </p>
            </div>

            <div className="about-intro-card">
              <div className="about-intro-card-inner">
                <p className="about-intro-card-label">What we deliver</p>
                <h3>Digital solutions with purpose</h3>

                <ul className="about-highlights">
                  {highlights.map((item) => (
                    <li key={item}>
                      <FiCheckCircle />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* MISSION & VISION */}
      <section className="section section-light">
        <Container>
          <SectionHeading
            subtitle="Our Direction"
            title="Mission & Vision"
            description="Our work is guided by a clear purpose and a vision for meaningful digital growth."
          />

          <div className="mission-vision-grid">
            <div className="mission-vision-card">
              <div className="mission-vision-icon">
                <FiTarget />
              </div>
              <h3>Our Mission</h3>
              <p>
                To empower businesses with innovative, reliable, and user-focused
                technology solutions that improve operations, strengthen digital
                presence, and support long-term success.
              </p>
            </div>

            <div className="mission-vision-card">
              <div className="mission-vision-icon">
                <FiEye />
              </div>
              <h3>Our Vision</h3>
              <p>
                To become a trusted technology partner for businesses worldwide by
                delivering thoughtful digital experiences and scalable solutions
                that create lasting impact.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* CORE VALUES */}
      <section className="section">
        <Container>
          <SectionHeading
            subtitle="Core Values"
            title="The Principles That Guide Us"
            description="Our values shape how we work, how we collaborate, and how we deliver for every client."
          />

          <div className="values-grid">
            {values.map((value) => (
              <div className="value-card" key={value.title}>
                <div className="value-icon">{value.icon}</div>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* WHY CHOOSE US */}
      <section className="section section-light">
        <Container>
          <SectionHeading
            subtitle="Why Choose Us"
            title="Why Businesses Choose Sernite"
            description="We bring together technical expertise, clear communication, and a business-first mindset to deliver solutions you can trust."
          />

          <div className="about-reasons-grid">
            {reasons.map((reason) => (
              <div className="about-reason-card" key={reason.title}>
                <div className="about-reason-icon">{reason.icon}</div>
                <h3>{reason.title}</h3>
                <p>{reason.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="section about-cta">
        <Container>
          <div className="about-cta-card">
            <div className="about-cta-content">
              <span className="about-cta-tag">LET'S BUILD TOGETHER</span>
              <h2>Ready to turn your idea into a powerful digital solution?</h2>
              <p>
                Partner with Sernite to build technology that supports your goals
                and helps your business move forward.
              </p>
            </div>

            <div className="about-cta-actions">
              <Button to="/request-quote">
                Request a Quote
                <FiArrowUpRight />
              </Button>
              <Link to="/contact" className="about-cta-secondary">
                Contact Us
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
};

export default About;
