import { useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight, FiCheckCircle, FiPlus, FiMinus } from "react-icons/fi";

import Button from "../../../components/common/Button";
import Container from "../../../components/common/Container";
import SectionHeading from "../../../components/common/SectionHeading";

import ComingSoon from "../ComingSoon";
import { getTechnology } from "./technologyData";
import "./Technologies.css";

const TechnologyDetail = ({ slug }) => {
  const [openFaq, setOpenFaq] = useState(0);
  const technology = getTechnology(slug);

  if (!technology) {
    return <ComingSoon />;
  }

  const toggleFaq = (index) => {
    setOpenFaq((current) => (current === index ? -1 : index));
  };

  return (
    <>
      {/* HERO */}
      <section className="techpage-hero">
        <Container>
          <div className="techpage-hero-grid">
            <div className="techpage-hero-content">
              <span className="techpage-tag">{technology.tag}</span>

              <h1>
                {technology.heroLine}
                <br />
                <span className="gradient-text">{technology.heroHighlight}</span>
              </h1>

              <p>{technology.heroDescription}</p>

              <div className="techpage-hero-actions">
                <Button to="/request-quote">
                  Discuss Your Project
                  <FiArrowUpRight />
                </Button>

                <Link to="/technologies" className="techpage-secondary-link">
                  All Technologies
                </Link>
              </div>
            </div>

            <div className="techpage-hero-panel">
              <div className="techpage-hero-panel-inner">
                <p className="techpage-panel-label">Why {technology.name}</p>
                <h3>{technology.panelTitle}</h3>
                <ul className="techpage-panel-list">
                  {technology.panelPoints.map((point) => (
                    <li key={point}>
                      <FiCheckCircle />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* INTRODUCTION */}
      <section className="section techpage-intro">
        <Container>
          <div className="techpage-intro-grid">
            <div className="techpage-intro-content">
              <SectionHeading
                subtitle={`${technology.name} Expertise`}
                title={technology.introTitle}
                description={technology.introDescription}
                centered={false}
              />

              {technology.introParagraphs.map((paragraph) => (
                <p className="techpage-intro-text" key={paragraph}>
                  {paragraph}
                </p>
              ))}

              <div className="techpage-related">
                <span className="techpage-related-label">
                  Related SERNITE Services
                </span>
                <div className="techpage-related-links">
                  {technology.relatedServices.map((service) => (
                    <Link to={service.to} key={service.to}>
                      {service.label} <FiArrowUpRight />
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="techpage-intro-highlight">
              <div className="techpage-highlight-icon">
                <FiCheckCircle />
              </div>
              <h3>{technology.highlightTitle}</h3>
              <p>{technology.highlightDescription}</p>
              <Link to="/services" className="techpage-inline-link">
                Explore All Services <FiArrowUpRight />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* CAPABILITIES */}
      <section className="section section-light">
        <Container>
          <SectionHeading
            subtitle="Our Capabilities"
            title={`What We Build With ${technology.name}`}
            description={`Practical ${technology.name} engineering covering architecture, implementation, optimization, and ongoing support.`}
          />

          <div className="techpage-expertise-grid">
            {technology.capabilities.map((item) => {
              const Icon = item.icon;

              return (
                <div className="techpage-expertise-card" key={item.title}>
                  <div className="techpage-expertise-icon">
                    <Icon />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <ul className="techpage-feature-list">
                    {item.features.map((feature) => (
                      <li key={feature}>
                        <FiCheckCircle />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* USE CASES */}
      <section className="section">
        <Container>
          <SectionHeading
            subtitle="Where It Fits"
            title={`Common ${technology.name} Use Cases`}
            description="Business problems and product types where this technology delivers practical value."
          />

          <div className="techpage-solutions-grid">
            {technology.useCases.map((item) => {
              const Icon = item.icon;

              return (
                <div className="techpage-solution-card" key={item.title}>
                  <div className="techpage-solution-icon">
                    <Icon />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ECOSYSTEM */}
      <section className="section section-light">
        <Container>
          <SectionHeading
            subtitle="Ecosystem & Tools"
            title={`Technologies Around ${technology.name}`}
            description="Complementary frameworks, services, and tooling we use to deliver complete, production-ready solutions."
          />

          <div className="techpage-tech-grid">
            {technology.ecosystem.map((tech) => {
              const Icon = tech.icon;

              return (
                <div className="techpage-tech-card" key={tech.name}>
                  <div className="techpage-tech-icon">
                    <Icon />
                  </div>
                  <h3>{tech.name}</h3>
                  <span>{tech.category}</span>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* WHY CHOOSE */}
      <section className="section">
        <Container>
          <SectionHeading
            subtitle="Why Choose SERNITE"
            title={`Why Choose SERNITE for ${technology.name}`}
            description="We combine hands-on engineering, clean architecture, and ongoing partnership on every engagement."
          />

          <div className="techpage-reasons-grid">
            {technology.reasons.map((reason) => {
              const Icon = reason.icon;

              return (
                <div className="techpage-reason-card" key={reason.title}>
                  <div className="techpage-reason-icon">
                    <Icon />
                  </div>
                  <h3>{reason.title}</h3>
                  <p>{reason.description}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="section section-light">
        <Container>
          <SectionHeading
            subtitle="FAQs"
            title={`${technology.name} FAQs`}
            description={`Common questions about how Sernite plans, builds, and supports ${technology.name} solutions.`}
          />

          <div className="techpage-faq-list">
            {technology.faqs.map((faq, index) => {
              const isOpen = openFaq === index;

              return (
                <div className={`techpage-faq-item ${isOpen ? "open" : ""}`} key={faq.question}>
                  <button
                    type="button"
                    className="techpage-faq-question"
                    onClick={() => toggleFaq(index)}
                    aria-expanded={isOpen}
                    aria-controls={`techpage-faq-answer-${index}`}
                    id={`techpage-faq-question-${index}`}
                  >
                    <span>{faq.question}</span>
                    {isOpen ? <FiMinus /> : <FiPlus />}
                  </button>

                  <div
                    id={`techpage-faq-answer-${index}`}
                    className="techpage-faq-answer"
                    role="region"
                    aria-labelledby={`techpage-faq-question-${index}`}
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
      <section className="section techpage-cta">
        <Container>
          <div className="techpage-cta-card">
            <div className="techpage-cta-content">
              <span className="techpage-cta-tag">LET&apos;S BUILD TOGETHER</span>
              <h2>{technology.ctaTitle}</h2>
              <p>{technology.ctaDescription}</p>
            </div>

            <div className="techpage-cta-actions">
              <Button to="/request-quote">
                Get a Free Quote
                <FiArrowUpRight />
              </Button>
              <Link to="/contact" className="techpage-cta-secondary">
                Contact Us
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
};

export default TechnologyDetail;
