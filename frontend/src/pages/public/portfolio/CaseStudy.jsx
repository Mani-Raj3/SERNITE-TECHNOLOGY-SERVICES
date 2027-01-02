import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  FiArrowUpRight,
  FiCheckCircle,
  FiSearch,
  FiPenTool,
  FiCode,
  FiTool,
  FiLayers,
  FiShield
} from "react-icons/fi";

import Button from "../../../components/common/Button";
import Container from "../../../components/common/Container";
import SectionHeading from "../../../components/common/SectionHeading";
import apiClient from "../../../utils/apiClient";

import ComingSoon from "../ComingSoon";
import { caseStudies as staticCaseStudies, getCaseStudy, normalizeCaseStudy } from "./portfolioData";
import "./Portfolio.css";

const approachIcons = [FiSearch, FiPenTool, FiCode, FiTool];

const CaseStudy = ({ slug: slugProp }) => {
  const params = useParams();
  const slug = slugProp || params.slug || "";
  const fallbackStudy = useMemo(() => {
    const found = getCaseStudy(slug);
    return found ? normalizeCaseStudy(found) : null;
  }, [slug]);

  const [study, setStudy] = useState(fallbackStudy);
  const [allStudies, setAllStudies] = useState(() =>
    staticCaseStudies.map((item) => normalizeCaseStudy(item)).filter(Boolean)
  );
  const [loading, setLoading] = useState(!fallbackStudy);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      setLoading(true);
      setNotFound(false);
      try {
        const [detailRes, listRes] = await Promise.allSettled([
          apiClient.get(`/projects/${encodeURIComponent(slug)}`),
          apiClient.get("/projects")
        ]);

        if (cancelled) return;

        if (listRes.status === "fulfilled") {
          const list = Array.isArray(listRes.value?.data?.data) ? listRes.value.data.data : [];
          if (list.length > 0) {
            setAllStudies(list.map((item) => normalizeCaseStudy(item)).filter(Boolean));
          }
        }

        if (detailRes.status === "fulfilled") {
          const apiProject = detailRes.value?.data?.data;
          if (apiProject) {
            setStudy(normalizeCaseStudy(apiProject));
            setLoading(false);
            return;
          }
        }

        if (fallbackStudy) {
          setStudy(fallbackStudy);
          setNotFound(false);
        } else {
          setStudy(null);
          setNotFound(true);
        }
      } catch (_error) {
        if (cancelled) return;
        if (fallbackStudy) {
          setStudy(fallbackStudy);
          setNotFound(false);
        } else {
          setStudy(null);
          setNotFound(true);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    if (slug) {
      load();
    } else {
      setStudy(null);
      setNotFound(true);
      setLoading(false);
    }

    return () => {
      cancelled = true;
    };
  }, [slug, fallbackStudy]);

  if (loading && !study) {
    return (
      <section className="section">
        <Container>
          <p className="portfolio-note" role="status">Loading case study...</p>
        </Container>
      </section>
    );
  }

  if ((notFound && !study) || !study) {
    return <ComingSoon />;
  }

  const currentIndex = allStudies.findIndex((item) => item.slug === slug);
  const previousStudy = currentIndex > 0 ? allStudies[currentIndex - 1] : null;
  const nextStudy = currentIndex >= 0 && currentIndex < allStudies.length - 1 ? allStudies[currentIndex + 1] : null;
  const moreStudies = allStudies.filter((item) => item.slug !== slug).slice(0, 3);
  const HeroIcon = study.icon || FiLayers;

  return (
    <>
      {/* HERO */}
      <section className="portfolio-study-hero">
        <Container>
          <div className="portfolio-hero-grid">
            <div className="portfolio-hero-content">
              <span className="portfolio-tag">{String(study.category || "Case Study").toUpperCase()} CASE STUDY</span>

              <h1>{study.title}</h1>

              <p>{study.tagline || study.summary}</p>

              <div className="portfolio-study-tags">
                {(study.technologies || []).map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <div className="portfolio-hero-actions">
                <Button to="/request-quote">
                  Discuss a Similar Project
                  <FiArrowUpRight />
                </Button>

                <Link to="/portfolio" className="portfolio-secondary-link">
                  Back to Portfolio
                </Link>
              </div>
            </div>

            <div className="portfolio-hero-panel">
              <div className="portfolio-hero-panel-inner">
                <p className="portfolio-panel-label">Project snapshot</p>
                <div
                  className={`portfolio-card-preview accent-${study.accent || "blue"}`}
                  style={{ minHeight: 120, marginBottom: 20, borderRadius: 14 }}
                >
                  <div className="portfolio-preview-top">
                    <div className="portfolio-preview-icon">
                      <HeroIcon />
                    </div>
                    <span className="portfolio-preview-tag">
                      {study.category}
                    </span>
                  </div>
                </div>
                <p className="portfolio-study-summary">{study.summary}</p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* OVERVIEW & SCOPE */}
      <section className="section portfolio-intro">
        <Container>
          <div className="portfolio-intro-grid">
            <div className="portfolio-intro-content">
              <SectionHeading
                subtitle="Project Overview"
                title="What the Project Set Out to Solve"
                description={study.summary}
                centered={false}
              />

              <p className="portfolio-intro-text">{study.challenge || study.description}</p>

              <ul className="portfolio-study-scope">
                {(study.scope || []).map((item) => (
                  <li key={item}>
                    <FiCheckCircle />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="portfolio-intro-highlight">
              <div className="portfolio-highlight-icon">
                <FiLayers />
              </div>
              <h3>Services involved</h3>
              <div className="portfolio-study-related-links">
                {(study.services || []).map((service) => (
                  <Link to={service.to} key={`${service.to}-${service.label}`}>
                    {service.label} <FiArrowUpRight />
                  </Link>
                ))}
              </div>
              <p>
                Explore the SERNITE services applied in this showcase, or reach
                out to discuss a similar solution for your business.
              </p>
              <Link to="/services" className="portfolio-inline-link">
                Explore All Services <FiArrowUpRight />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* APPROACH */}
      <section className="section section-light">
        <Container>
          <SectionHeading
            subtitle="Our Approach"
            title="How We Delivered It"
            description="The practical steps we followed from discovery through launch."
          />

          <div className="portfolio-process-grid">
            {(study.approach || []).map((step, index) => {
              const Icon = approachIcons[index] || FiTool;

              return (
                <div className="portfolio-process-card" key={step.title || index}>
                  <div className="portfolio-process-top">
                    <div className="portfolio-process-icon">
                      <Icon />
                    </div>
                    <span className="portfolio-process-number">
                      0{index + 1}
                    </span>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* SOLUTION & FEATURES */}
      <section className="section">
        <Container>
          <SectionHeading
            subtitle="Solution & Features"
            title="Capabilities Delivered"
            description="The core functionality designed to make the product dependable and useful in everyday workflows."
          />

          <div className="portfolio-expertise-grid">
            {(study.features || []).map((feature) => {
              const Icon = feature.icon || FiCheckCircle;

              return (
                <div className="portfolio-expertise-card" key={feature.title}>
                  <div className="portfolio-expertise-icon">
                    <Icon />
                  </div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* OUTCOMES */}
      <section className="section section-light">
        <Container>
          <SectionHeading
            subtitle="Outcomes"
            title="What the Solution Achieves"
            description="Practical results and structural benefits reflected in the final implementation."
          />

          <ul className="portfolio-outcomes-list">
            {(study.outcomes || []).map((outcome) => (
              <li key={outcome}>
                <FiCheckCircle />
                <span>{outcome}</span>
              </li>
            ))}
          </ul>

          <div className="portfolio-study-related">
            <span className="portfolio-study-related-label">
              Related Services
            </span>
            <div className="portfolio-study-related-links">
              {(study.services || []).map((service) => (
                <Link to={service.to} key={`${service.to}-${service.label}-related`}>
                  {service.label} <FiArrowUpRight />
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* TECHNOLOGIES */}
      <section className="section">
        <Container>
          <SectionHeading
            subtitle="Technologies"
            title="Technology Stack Used"
            description="Tools and platforms selected for this solution."
          />

          <div className="portfolio-tech-grid">
            {(study.technologies || []).map((tech) => (
              <div className="portfolio-tech-card" key={tech}>
                <div className="portfolio-tech-icon">
                  <FiShield />
                </div>
                <h3>{tech}</h3>
              </div>
            ))}
          </div>

          <div className="portfolio-study-nav">
            {previousStudy ? (
              <Link to={`/portfolio/${previousStudy.slug}`}>
                <FiArrowUpRight /> Previous: {previousStudy.title}
              </Link>
            ) : (
              <Link to="/portfolio">All Case Studies</Link>
            )}
            {nextStudy ? (
              <Link to={`/portfolio/${nextStudy.slug}`}>
                Next: {nextStudy.title} <FiArrowUpRight />
              </Link>
            ) : (
              <Link to="/portfolio">All Case Studies</Link>
            )}
          </div>
        </Container>
      </section>

      {/* MORE CASE STUDIES */}
      <section className="section section-light">
        <Container>
          <SectionHeading
            subtitle="More Work"
            title="Explore More Case Studies"
            description="See how SERNITE approaches other solution areas."
          />

          <div className="portfolio-more-grid">
            {moreStudies.map((item) => {
              const Icon = item.icon || FiLayers;

              return (
                <Link
                  to={`/portfolio/${item.slug}`}
                  className="portfolio-card"
                  key={item.slug}
                >
                  <div className={`portfolio-card-preview accent-${item.accent || "blue"}`}>
                    <div className="portfolio-preview-top">
                      <div className="portfolio-preview-icon">
                        <Icon />
                      </div>
                      <span className="portfolio-preview-tag">
                        {item.category}
                      </span>
                    </div>
                  </div>
                  <div className="portfolio-card-body">
                    <h3>{item.title}</h3>
                    <p>{item.tagline || item.summary}</p>
                    <span className="portfolio-card-link">
                      Read Case Study <FiArrowUpRight />
                    </span>
                  </div>
                </Link>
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
              <span className="portfolio-cta-tag">LET&apos;S BUILD TOGETHER</span>
              <h2>{study.ctaHeading || "Have a project in mind?"}</h2>
              <p>{study.ctaText || "Tell us what you want to achieve and we'll help you plan a practical solution."}</p>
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

export default CaseStudy;
