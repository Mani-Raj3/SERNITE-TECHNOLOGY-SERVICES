import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiCheckCircle,
  FiSearch,
  FiPlus,
  FiMinus,
  FiHelpCircle,
  FiLayers
} from "react-icons/fi";

import Button from "../../../components/common/Button";
import Container from "../../../components/common/Container";
import SectionHeading from "../../../components/common/SectionHeading";

import { faqCategories, faqs } from "./faqData";
import "./FAQs.css";

const FAQs = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [openId, setOpenId] = useState(faqs[0].id);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredFaqs = faqs.filter((faq) => {
    const matchesCategory =
      activeCategory === "All" || faq.category === activeCategory;
    const matchesSearch =
      !normalizedQuery ||
      faq.question.toLowerCase().includes(normalizedQuery) ||
      faq.answer.toLowerCase().includes(normalizedQuery) ||
      faq.category.toLowerCase().includes(normalizedQuery);

    return matchesCategory && matchesSearch;
  });

  const isFiltered = activeCategory !== "All" || normalizedQuery.length > 0;

  const toggleFaq = (id) => {
    setOpenId((current) => (current === id ? null : id));
  };

  const clearFilters = () => {
    setActiveCategory("All");
    setSearchQuery("");
    setOpenId(faqs[0].id);
  };

  return (
    <>
      {/* HERO */}
      <section className="faqs-hero">
        <Container>
          <div className="faqs-hero-grid">
            <div className="faqs-hero-content">
              <span className="faqs-tag">FREQUENTLY ASKED QUESTIONS</span>

              <h1>
                Clear Answers,
                <br />
                <span className="gradient-text">Straightforward Guidance</span>
              </h1>

              <p>
                Find answers about SERNITE&apos;s services, process, quotes, and
                careers. Search by keyword or browse by category to get to the
                details you need.
              </p>

              <div className="faqs-hero-actions">
                <a
                  href="#faq-directory"
                  className="btn btn-primary"
                  onClick={(event) => {
                    event.preventDefault();
                    document
                      .getElementById("faq-directory")
                      ?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                >
                  Browse Questions <FiArrowUpRight />
                </a>

                <Link to="/contact" className="faqs-secondary-link">
                  Ask Us Directly
                </Link>
              </div>
            </div>

            <div className="faqs-hero-panel">
              <div className="faqs-hero-panel-inner">
                <p className="faqs-panel-label">Quick topics</p>
                <h3>What you can find here</h3>
                <ul className="faqs-panel-list">
                  <li>
                    <FiCheckCircle />
                    <span>Services, MERN stack, and custom development</span>
                  </li>
                  <li>
                    <FiCheckCircle />
                    <span>How quotes, scoping, and delivery work</span>
                  </li>
                  <li>
                    <FiCheckCircle />
                    <span>Form submission behavior and contact details</span>
                  </li>
                  <li>
                    <FiCheckCircle />
                    <span>Open roles and general applications</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* INTRODUCTION */}
      <section className="section faqs-intro">
        <Container>
          <div className="faqs-intro-grid">
            <div className="faqs-intro-content">
              <SectionHeading
                subtitle="Help Center"
                title="Answers Organized Around Your Questions"
                description="Use the search box to find a topic quickly, or filter by category to read through related questions."
                centered={false}
              />

              <p className="faqs-intro-text">
                We have gathered the questions clients and candidates ask most
                often when getting started with SERNITE. Click any question to
                expand its answer; click it again to close.
              </p>
            </div>

            <div className="faqs-intro-highlight">
              <div className="faqs-highlight-icon">
                <FiLayers />
              </div>
              <h3>Explore more about SERNITE</h3>
              <p>
                Learn about our services, see how we work across industries, or
                read answers specific to individual services.
              </p>
              <Link to="/services" className="faqs-inline-link">
                View Our Services <FiArrowUpRight />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* FAQ DIRECTORY */}
      <section className="section section-light" id="faq-directory">
        <Container>
          <SectionHeading
            subtitle="Question Directory"
            title="Frequently Asked Questions"
            description="Search by keyword or choose a category. Select a question to reveal the answer."
          />

          <div className="faqs-controls">
            <div className="faqs-search-wrap">
              <FiSearch aria-hidden="true" />
              <input
                type="search"
                className="faqs-search-input"
                placeholder="Search questions, answers, or topics..."
                aria-label="Search frequently asked questions"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
              />
            </div>

            <div
              className="faqs-category-list"
              role="group"
              aria-label="Filter questions by category"
            >
              {faqCategories.map((category) => {
                const count =
                  category === "All"
                    ? faqs.length
                    : faqs.filter((faq) => faq.category === category).length;

                return (
                  <button
                    type="button"
                    className={`faqs-category-btn ${activeCategory === category ? "active" : ""}`}
                    onClick={() => setActiveCategory(category)}
                    aria-pressed={activeCategory === category}
                    key={category}
                  >
                    {category}
                    <span className="faqs-category-count">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="faqs-results-bar">
            <span>
              Showing {filteredFaqs.length} of {faqs.length} questions
              {activeCategory === "All" ? "" : ` in ${activeCategory}`}
              {normalizedQuery ? ` matching "${searchQuery.trim()}"` : ""}
            </span>

            {isFiltered && (
              <button
                type="button"
                className="faqs-clear-btn"
                onClick={clearFilters}
              >
                Clear filters <FiMinus />
              </button>
            )}
          </div>

          {filteredFaqs.length > 0 ? (
            <div className="faqs-accordion">
              {filteredFaqs.map((faq) => {
                const isOpen = openId === faq.id;

                return (
                  <div
                    className={`faqs-faq-item ${isOpen ? "open" : ""}`}
                    key={faq.id}
                  >
                    <span className="faqs-faq-meta">{faq.category}</span>

                    <button
                      type="button"
                      className="faqs-faq-question"
                      onClick={() => toggleFaq(faq.id)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${faq.id}`}
                      id={`faq-question-${faq.id}`}
                    >
                      <span>{faq.question}</span>
                      {isOpen ? <FiMinus /> : <FiPlus />}
                    </button>

                    <div
                      id={`faq-answer-${faq.id}`}
                      className="faqs-faq-answer"
                      role="region"
                      aria-labelledby={`faq-question-${faq.id}`}
                    >
                      <p>{faq.answer}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="faqs-empty">
              <div className="faqs-empty-icon">
                <FiHelpCircle />
              </div>
              <h3>No matching questions found</h3>
              <p>
                Try a different keyword or reset the filters. If your question
                is not covered here, send it to the SERNITE team directly.
              </p>
              <div className="faqs-empty-actions">
                <Button onClick={clearFilters}>Show All Questions</Button>
                <Button to="/contact" variant="outline">
                  Contact Us <FiArrowUpRight />
                </Button>
              </div>
            </div>
          )}

          <div className="faqs-help-banner">
            <div>
              <h3>Still need a hand?</h3>
              <p>
                Reach out with a general question, or share your project
                requirements for a tailored proposal.
              </p>
            </div>
            <div className="faqs-help-actions">
              <Link to="/contact">
                Contact Us <FiArrowUpRight />
              </Link>
              <Link to="/request-quote" className="secondary">
                Request a Quote <FiArrowUpRight />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="section faqs-cta">
        <Container>
          <div className="faqs-cta-card">
            <div className="faqs-cta-content">
              <span className="faqs-cta-tag">READY TO GET STARTED?</span>
              <h2>Have a project in mind?</h2>
              <p>
                Tell us what you are building and we&apos;ll help you plan the
                right technical path forward.
              </p>
            </div>

            <div className="faqs-cta-actions">
              <Button to="/request-quote">
                Get a Free Quote
                <FiArrowUpRight />
              </Button>
              <Link to="/contact" className="faqs-cta-secondary">
                Contact Us
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
};

export default FAQs;
