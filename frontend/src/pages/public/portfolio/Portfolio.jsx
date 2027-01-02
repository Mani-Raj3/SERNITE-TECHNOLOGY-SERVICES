import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiLayers,
  FiSearch,
  FiPenTool,
  FiCode,
  FiTool,
  FiCheckCircle
} from "react-icons/fi";

import Button from "../../../components/common/Button";
import Container from "../../../components/common/Container";
import SectionHeading from "../../../components/common/SectionHeading";
import apiClient from "../../../utils/apiClient";

import { caseStudies as staticCaseStudies, normalizeCaseStudy, portfolioCategories } from "./portfolioData";
import "./Portfolio.css";

const approachSteps = [
  {
    number: "01",
    icon: FiSearch,
    title: "Understand the Goal",
    description:
      "We begin with your users, business objectives, constraints, and existing systems."
  },
  {
    number: "02",
    icon: FiPenTool,
    title: "Design with Purpose",
    description:
      "We shape interfaces and architecture around clear workflows and measurable outcomes."
  },
  {
    number: "03",
    icon: FiCode,
    title: "Build & Integrate",
    description:
      "We develop in iterative milestones, connecting APIs, data, and third-party tools carefully."
  },
  {
    number: "04",
    icon: FiTool,
    title: "Launch & Improve",
    description:
      "We test, deploy, monitor, and refine the solution as your needs evolve."
  }
];

const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [caseStudies, setCaseStudies] = useState(() =>
    staticCaseStudies.map((item) => normalizeCaseStudy(item)).filter(Boolean)
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    const loadProjects = async () => {
      setLoading(true);
      setError("");
      try {
        const response = await apiClient.get("/projects");
        const apiProjects = Array.isArray(response?.data?.data) ? response.data.data : [];
        if (cancelled) return;

        if (apiProjects.length > 0) {
          setCaseStudies(apiProjects.map((item) => normalizeCaseStudy(item)).filter(Boolean));
        } else {
          // Keep existing static showcases when no published projects exist yet.
          setCaseStudies(staticCaseStudies.map((item) => normalizeCaseStudy(item)).filter(Boolean));
        }
      } catch (err) {
        if (cancelled) return;
        setCaseStudies(staticCaseStudies.map((item) => normalizeCaseStudy(item)).filter(Boolean));
        setError(err?.message || "Unable to load latest projects right now.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    loadProjects();
    return () => {
      cancelled = true;
    };
  }, []);

  const filteredStudies = useMemo(() => {
    if (activeCategory === "All") return caseStudies;
    return caseStudies.filter((study) => study.category === activeCategory);
  }, [activeCategory, caseStudies]);

  return (
    <>
      {/* HERO */}
      <section className="portfolio-hero">
        <Container>
          <div className="portfolio-hero-grid">
            <div className="portfolio-hero-content">
              <span className="portfolio-tag">PORTFOLIO &amp; CASE STUDIES</span>

              <h1>
                Showcasing How We
                <br />
                <span className="gradient-text">Build What Matters</span>
              </h1>

              <p>
                Explore representative SERNITE projects across web platforms,
                mobile apps, commerce, cloud, and AI—and see how we approach
                real business challenges from discovery to launch.
              </p>

              <div className="portfolio-hero-actions">
                <Button to="/request-quote">
                  Start a Similar Project
                  <FiArrowUpRight />
                </Button>

                <Link to="/services" className="portfolio-secondary-link">
                  Explore Our Services
                </Link>
              </div>
            </div>

            <div className="portfolio-hero-panel">
              <div className="portfolio-hero-panel-inner">
                <p className="portfolio-panel-label">What you will find</p>
                <h3>Work shaped around outcomes</h3>
                <ul className="portfolio-panel-list">
                  <li>
                    <FiCheckCircle />
                    <span>Six detailed capability-focused case studies</span>
                  </li>
                  <li>
                    <FiCheckCircle />
                    <span>Challenge, approach, features, and outcomes</span>
                  </li>
                  <li>
                    <FiCheckCircle />
                    <span>Technologies and related services for each project</span>
                  </li>
                  <li>
                    <FiCheckCircle />
                    <span>Filterable views across solution categories</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* INTRODUCTION */}
      <section className="section portfolio-intro">
        <Container>
          <div className="portfolio-intro-grid">
            <div className="portfolio-intro-content">
              <SectionHeading
                subtitle="Our Work"
                title="Practical Solutions Built for Real Workflows"
                description="Each case study walks through the problem, the decisions we made, and the capabilities delivered—so you can see how we work."
                centered={false}
              />

              <p className="portfolio-intro-text">
                We believe the most useful portfolio shows more than finished
                screens. It explains the thinking behind the architecture, the
                trade-offs made along the way, and how the final product supports
                the people who use it every day.
              </p>

              <p className="portfolio-intro-text">
                Browse by category below, or open any case study to explore its
                full challenge, approach, feature set, and outcomes.
              </p>
            </div>

            <div className="portfolio-intro-highlight">
              <div className="portfolio-highlight-icon">
                <FiLayers />
              </div>
              <h3>Capability-led showcases</h3>
              <p>
                These projects illustrate SERNITE's delivery approach and
                technical strengths. Client names and commercial figures are
                intentionally not disclosed.
              </p>
              <Link to="/technologies" className="portfolio-inline-link">
                Explore Our Technologies <FiArrowUpRight />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* CASE STUDIES */}
      <section className="section section-light">
        <Container>
          <SectionHeading
            subtitle="Case Studies"
            title="Featured Project Showcases"
            description="Select a category or open a case study to see the full story behind the solution."
          />

          <div className="portfolio-filter-bar" role="group" aria-label="Filter case studies by category">
            {portfolioCategories.map((category) => (
              <button
                type="button"
                className={`portfolio-filter-btn ${activeCategory === category ? "active" : ""}`}
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
                key={category}
              >
                {category}
              </button>
            ))}
          </div>

          {loading && <p className="portfolio-note" role="status">Loading projects...</p>}
          {!loading && error && <p className="portfolio-note" role="status">{error} Showing available showcases.</p>}

          <div className="portfolio-grid">
            {filteredStudies.map((study) => {
              const Icon = study.icon || FiLayers;

              return (
                <Link
                  to={`/portfolio/${study.slug}`}
                  className="portfolio-card"
                  key={study.slug || study.id || study.title}
                >
                  <div className={`portfolio-card-preview accent-${study.accent || "blue"}`}>
                    <div className="portfolio-preview-top">
                      <div className="portfolio-preview-icon">
                        <Icon />
                      </div>
                      <span className="portfolio-preview-tag">
                        {study.category}
                      </span>
                    </div>
                    <div className="portfolio-preview-bars" aria-hidden="true">
                      <span />
                      <span />
                      <span />
                    </div>
                  </div>

                  <div className="portfolio-card-body">
                    <h3>{study.title}</h3>
                    <p>{study.tagline || study.summary}</p>
                    <span className="portfolio-card-link">
                      Read Case Study <FiArrowUpRight />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          {!loading && filteredStudies.length === 0 && (
            <p className="portfolio-note" role="status">No case studies found for this category yet.</p>
          )}

          <p className="portfolio-note">
            Illustrative showcases of SERNITE capabilities and delivery
            approach; specific client identities and commercial metrics are not
            disclosed.
          </p>
        </Container>
      </section>

      {/* HOW WE WORK */}
      <section className="section">
        <Container>
          <SectionHeading
            subtitle="How We Work"
            title="Our Project Delivery Approach"
            description="A consistent, collaborative process that keeps scope clear and your team involved at every stage."
          />

          <div className="portfolio-process-grid">
            {approachSteps.map((step) => {
              const Icon = step.icon;
              return (
                <div className="portfolio-process-card" key={step.title}>
                  <div className="portfolio-process-top">
                    <div className="portfolio-process-icon"><Icon /></div>
                    <span className="portfolio-process-number">{step.number}</span>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="section portfolio-cta">
        <Container>
          <div className="portfolio-cta-card">
            <div className="portfolio-cta-content">
              <span className="portfolio-cta-tag">LET&apos;S BUILD YOUR NEXT PROJECT</span>
              <h2>Have a project in mind?</h2>
              <p>
                Tell us what you want to achieve and we&apos;ll help you plan a
                practical solution shaped around your goals.
              </p>
            </div>

            <div className="portfolio-cta-actions">
              <Button to="/request-quote">
                Get a Free Quote
                <FiArrowUpRight />
              </Button>
              <Link to="/contact" className="portfolio-cta-secondary">
                Contact Us
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
};

export default Portfolio;
