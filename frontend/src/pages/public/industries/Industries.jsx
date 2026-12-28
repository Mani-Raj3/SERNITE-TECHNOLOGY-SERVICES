import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiCheckCircle,
  FiSearch,
  FiPenTool,
  FiCode,
  FiTool,
  FiLayers
} from "react-icons/fi";

import Button from "../../../components/common/Button";
import Container from "../../../components/common/Container";
import SectionHeading from "../../../components/common/SectionHeading";

import { industries } from "./industryData";
import "./Industries.css";

const approachSteps = [
  {
    number: "01",
    icon: FiSearch,
    title: "Learn Your Domain",
    description:
      "We study your workflows, users, constraints, and existing systems before recommending a technical direction."
  },
  {
    number: "02",
    icon: FiPenTool,
    title: "Shape the Experience",
    description:
      "We design interfaces around the tasks your customers and teams perform most often."
  },
  {
    number: "03",
    icon: FiCode,
    title: "Build With Guardrails",
    description:
      "We implement secure, maintainable solutions that respect permission, compliance, and performance needs."
  },
  {
    number: "04",
    icon: FiTool,
    title: "Integrate & Support",
    description:
      "We connect the tools your business already relies on and stay available to improve the product after launch."
  }
];

const Industries = () => {
  const [activeSlug, setActiveSlug] = useState(industries[0].slug);
  const showcaseRef = useRef(null);
  const activeIndustry =
    industries.find((industry) => industry.slug === activeSlug) ||
    industries[0];
  const ActiveIcon = activeIndustry.icon;

  const selectIndustry = (slug, scroll = false) => {
    setActiveSlug(slug);
    if (scroll) {
      showcaseRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      {/* HERO */}
      <section className="industries-hero">
        <Container>
          <div className="industries-hero-grid">
            <div className="industries-hero-content">
              <span className="industries-tag">INDUSTRIES WE SERVE</span>

              <h1>
                Industry-Focused
                <br />
                <span className="gradient-text">Digital Solutions</span>
              </h1>

              <p>
                Different industries face different operational realities.
                SERNITE tailors web, mobile, cloud, and AI engineering to the
                workflows, users, and constraints that define your sector.
              </p>

              <div className="industries-hero-actions">
                <Button to="/request-quote">
                  Discuss Your Industry Needs
                  <FiArrowUpRight />
                </Button>

                <Link to="/services" className="industries-secondary-link">
                  Explore Our Services
                </Link>
              </div>
            </div>

            <div className="industries-hero-panel">
              <div className="industries-hero-panel-inner">
                <p className="industries-panel-label">Sectors we support</p>
                <h3>Practical technology for real operations</h3>
                <ul className="industries-panel-list">
                  <li>
                    <FiCheckCircle />
                    <span>Healthcare, fintech, retail, and education</span>
                  </li>
                  <li>
                    <FiCheckCircle />
                    <span>Logistics, supply chain, and real estate</span>
                  </li>
                  <li>
                    <FiCheckCircle />
                    <span>Sector-specific challenges, solutions, and services</span>
                  </li>
                  <li>
                    <FiCheckCircle />
                    <span>Connected case studies and proven delivery approach</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* INTRODUCTION */}
      <section className="section industries-intro">
        <Container>
          <div className="industries-intro-grid">
            <div className="industries-intro-content">
              <SectionHeading
                subtitle="Built Around Your Sector"
                title="One Engineering Partner, Many Industry Contexts"
                description="We do not force every business into the same template. Each engagement starts with the way your industry actually operates."
                centered={false}
              />

              <p className="industries-intro-text">
                A healthcare scheduling flow, a financial dashboard, and a
                multi-vendor marketplace each carry distinct requirements for
                access control, data structure, and user experience. Understanding
                those differences is what turns a working application into a
                useful one.
              </p>

              <p className="industries-intro-text">
                Select an industry below to see the challenges we address, the
                solutions we build, and the SERNITE services that fit best.
              </p>
            </div>

            <div className="industries-intro-highlight">
              <div className="industries-highlight-icon">
                <FiLayers />
              </div>
              <h3>Adaptability by design</h3>
              <p>
                Our full-stack capabilities let us combine web, mobile, cloud,
                data, and AI into the right mix for your sector—without bolting
                on unnecessary complexity.
              </p>
              <Link to="/technologies" className="industries-inline-link">
                Explore Our Technologies <FiArrowUpRight />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* INTERACTIVE INDUSTRY SHOWCASE */}
      <section className="section section-light" ref={showcaseRef}>
        <Container>
          <SectionHeading
            subtitle="Industry Showcase"
            title="Explore Solutions by Industry"
            description="Choose a sector to view its specific challenges, recommended services, and related work."
          />

          <div
            className="industries-tab-list"
            role="group"
            aria-label="Select an industry"
          >
            {industries.map((industry) => {
              const Icon = industry.icon;

              return (
                <button
                  type="button"
                  className={`industries-tab-btn ${activeSlug === industry.slug ? "active" : ""}`}
                  onClick={() => selectIndustry(industry.slug)}
                  aria-pressed={activeSlug === industry.slug}
                  key={industry.slug}
                >
                  <Icon />
                  {industry.name}
                </button>
              );
            })}
          </div>

          <div
            className="industries-showcase-panel"
            role="region"
            aria-label={`${activeIndustry.name} solutions`}
          >
            <div
              className={`industries-showcase-header industries-accent-${activeIndustry.accent}`}
            >
              <div className="industries-showcase-icon">
                <ActiveIcon />
              </div>
              <div>
                <h3>{activeIndustry.name}</h3>
                <p>{activeIndustry.tagline}</p>
              </div>
            </div>

            <div className="industries-showcase-body">
              <p className="industries-showcase-lead">
                {activeIndustry.summary}
              </p>

              <div className="industries-showcase-columns">
                <div>
                  <h4 className="industries-block-title">
                    Common Challenges
                  </h4>
                  <ul className="industries-challenge-list">
                    {activeIndustry.challenges.map((challenge) => (
                      <li key={challenge}>
                        <FiCheckCircle />
                        <span>{challenge}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="industries-block-title">
                    How SERNITE Helps
                  </h4>
                  <div className="industries-solution-grid">
                    {activeIndustry.solutions.map((solution) => {
                      const Icon = solution.icon;

                      return (
                        <div
                          className="industries-solution-card"
                          key={solution.title}
                        >
                          <div className="industries-solution-icon">
                            <Icon />
                          </div>
                          <h4>{solution.title}</h4>
                          <p>{solution.description}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="industries-showcase-footer">
                <div className="industries-footer-row">
                  <span className="industries-footer-label">
                    Relevant Services
                  </span>
                  <div className="industries-service-links">
                    {activeIndustry.services.map((service) => (
                      <Link to={service.to} key={service.to}>
                        {service.label} <FiArrowUpRight />
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="industries-footer-row">
                  <span className="industries-footer-label">
                    Typical Stack
                  </span>
                  <div className="industries-tech-tags">
                    {activeIndustry.technologies.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                </div>

                <div className="industries-footer-row">
                  <span className="industries-footer-label">
                    Related Case Study
                  </span>
                  <Link
                    to={activeIndustry.relatedCaseStudy.to}
                    className="industries-case-link"
                  >
                    {activeIndustry.relatedCaseStudy.label}
                    <FiArrowUpRight />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ALL INDUSTRIES OVERVIEW */}
      <section className="section">
        <Container>
          <SectionHeading
            subtitle="Sector Overview"
            title="Industries We Partner With"
            description="A quick view of every sector we support. Select any industry to jump to its detailed showcase."
          />

          <div className="industries-overview-grid">
            {industries.map((industry) => {
              const Icon = industry.icon;

              return (
                <div className="industries-overview-card" key={industry.slug}>
                  <div
                    className={`industries-overview-icon industries-accent-${industry.accent}`}
                  >
                    <Icon />
                  </div>
                  <h3>{industry.name}</h3>
                  <p>{industry.tagline}</p>
                  <button
                    type="button"
                    className="industries-overview-action"
                    onClick={() => selectIndustry(industry.slug, true)}
                  >
                    View {industry.name} Showcase <FiArrowUpRight />
                  </button>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* HOW WE WORK */}
      <section className="section section-light">
        <Container>
          <SectionHeading
            subtitle="Our Approach"
            title="How We Adapt to Your Industry"
            description="A consistent, collaborative process grounded in the specifics of your business."
          />

          <div className="industries-process-grid">
            {approachSteps.map((step) => (
              <div className="industries-process-card" key={step.title}>
                <div className="industries-process-top">
                  <div className="industries-process-icon">{step.icon}</div>
                  <span className="industries-process-number">
                    {step.number}
                  </span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="section industries-cta">
        <Container>
          <div className="industries-cta-card">
            <div className="industries-cta-content">
              <span className="industries-cta-tag">LET&apos;S BUILD FOR YOUR SECTOR</span>
              <h2>Have a project specific to your industry?</h2>
              <p>
                Tell us about your workflows and goals, and we&apos;ll propose
                a solution shaped around the realities of your business.
              </p>
            </div>

            <div className="industries-cta-actions">
              <Button to="/request-quote">
                Get a Free Quote
                <FiArrowUpRight />
              </Button>
              <Link to="/contact" className="industries-cta-secondary">
                Contact Us
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
};

export default Industries;
