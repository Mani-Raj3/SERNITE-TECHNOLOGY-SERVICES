
import React from "react";
import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiCode,
  FiSmartphone,
  FiCloud,
  FiDatabase
} from "react-icons/fi";

import Button from "../../components/common/Button";
import Container from "../../components/common/Container";
import SectionHeading from "../../components/common/SectionHeading";

import "./Home.css";

const services = [
  {
    icon: <FiCode />,
    title: "Web Development",
    description:
      "Modern and responsive websites designed to grow your business.",
    link: "/services/web-development"
  },
  {
    icon: <FiSmartphone />,
    title: "Mobile App Development",
    description:
      "Powerful mobile experiences for Android and iOS platforms.",
    link: "/services/mobile-app-development"
  },
  {
    icon: <FiCloud />,
    title: "Cloud Computing",
    description:
      "Scalable and reliable cloud solutions for modern businesses.",
    link: "/services/cloud-computing"
  },
  {
    icon: <FiDatabase />,
    title: "CRM & ERP Solutions",
    description:
      "Smart business systems to streamline everyday operations.",
    link: "/services/crm-erp"
  }
];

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

              <span className="gradient-text">
                Experiences That
              </span>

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

              <Button>
                <Link to="/request-quote">
                  Start Your Project
                  <FiArrowUpRight />
                </Link>
              </Button>

              <Link
                to="/services"
                className="hero-secondary-link"
              >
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

                <p>
                  Designing. Developing. Delivering.
                </p>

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
            <Button>
              <Link to="/services">
                View All Services <FiArrowUpRight />
              </Link>
            </Button>
          </div>

        </Container>

      </section>

    </>
  );
};

export default Home;
