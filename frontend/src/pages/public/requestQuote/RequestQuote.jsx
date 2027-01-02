import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiAlertCircle,
  FiCheckCircle,
  FiCheckSquare,
  FiSquare,
  FiFileText,
  FiMail,
  FiLayers,
  FiClock,
  FiDollarSign
} from "react-icons/fi";

import Button from "../../../components/common/Button";
import Container from "../../../components/common/Container";
import SectionHeading from "../../../components/common/SectionHeading";
import apiClient from "../../../utils/apiClient";

import {
  budgetRanges,
  projectTypes,
  quoteProcess,
  quoteServices,
  quoteTips,
  timelines
} from "./quoteData";
import "./RequestQuote.css";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  company: "",
  projectType: "",
  services: [],
  budget: "",
  timeline: "",
  requirements: ""
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[+\d][\d\s()-]{6,20}$/;

const validateForm = (values) => {
  const nextErrors = {};

  if (values.name.trim().length < 2) {
    nextErrors.name = "Please enter your full name.";
  }

  if (!emailPattern.test(values.email.trim())) {
    nextErrors.email = "Please enter a valid email address.";
  }

  if (values.phone.trim() && !phonePattern.test(values.phone.trim())) {
    nextErrors.phone = "Please enter a valid phone number.";
  }

  if (!values.projectType) {
    nextErrors.projectType = "Please select a project type.";
  }

  if (values.services.length === 0) {
    nextErrors.services = "Please select at least one service.";
  }

  if (values.requirements.trim().length < 30) {
    nextErrors.requirements =
      "Please describe your project requirements in at least 30 characters.";
  }

  return nextErrors;
};

const RequestQuote = () => {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success
  const [submitError, setSubmitError] = useState("");
  const [submitted, setSubmitted] = useState(null);
  const formRef = useRef(null);
  const successRef = useRef(null);

  const clearFieldError = (fieldName) => {
    setErrors((current) => (current[fieldName] ? { ...current, [fieldName]: "" } : current));
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((current) => ({ ...current, [name]: value }));
    clearFieldError(name);
    if (submitError) setSubmitError("");
  };

  const toggleService = (service) => {
    setForm((current) => {
      const isSelected = current.services.includes(service);
      return {
        ...current,
        services: isSelected
          ? current.services.filter((item) => item !== service)
          : [...current.services, service]
      };
    });
    clearFieldError("services");
    if (submitError) setSubmitError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === "submitting") return;

    const validationErrors = validateForm(form);
    setErrors(validationErrors);
    setSubmitError("");

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setStatus("submitting");

    try {
      const payload = {
        name: form.name.trim(),
        email: form.email.trim().toLowerCase(),
        phone: form.phone.trim(),
        company: form.company.trim(),
        projectType: form.projectType,
        services: form.services,
        budget: form.budget,
        timeline: form.timeline,
        requirements: form.requirements.trim()
      };

      const response = await apiClient.post("/quotes", payload);

      if (response?.status === 201 || response?.data?.success) {
        setSubmitted({ ...payload });
        setForm(initialForm);
        setErrors({});
        setSubmitError("");
        setStatus("success");
        setTimeout(() => {
          successRef.current?.focus();
        }, 0);
        return;
      }

      setStatus("idle");
      setSubmitError("Something went wrong. Please try again shortly.");
    } catch (error) {
      const nextFieldErrors = {};
      if (Array.isArray(error?.fieldErrors)) {
        error.fieldErrors.forEach((item) => {
          if (item?.field && item?.message && !nextFieldErrors[item.field]) {
            nextFieldErrors[item.field] = item.message;
          }
        });
      }

      if (Object.keys(nextFieldErrors).length > 0) {
        setErrors((current) => ({ ...current, ...nextFieldErrors }));
      }

      setSubmitError(error?.message || "Something went wrong. Please try again shortly.");
      setStatus("idle");
    }
  };

  const startAnotherQuote = () => {
    setSubmitted(null);
    setErrors({});
    setSubmitError("");
    setStatus("idle");
  };

  return (
    <>
      {/* HERO */}
      <section className="quote-hero">
        <Container>
          <div className="quote-hero-grid">
            <div className="quote-hero-content">
              <span className="quote-tag">REQUEST A QUOTE</span>

              <h1>
                Tell Us About
                <br />
                <span className="gradient-text">Your Project</span>
              </h1>

              <p>
                Share your goals, selected services, and requirements. We&apos;ll
                review the details and suggest a practical approach and estimate
                for your project.
              </p>

              <div className="quote-hero-actions">
                <a
                  href="#quote-form"
                  className="btn btn-primary"
                  onClick={(event) => {
                    event.preventDefault();
                    formRef.current?.scrollIntoView({
                      behavior: "smooth",
                      block: "start"
                    });
                  }}
                >
                  Start a Quote Request <FiArrowUpRight />
                </a>

                <Link to="/contact" className="quote-secondary-link">
                  Contact Us Instead
                </Link>
              </div>
            </div>

            <div className="quote-hero-panel">
              <div className="quote-hero-panel-inner">
                <p className="quote-panel-label">What we review</p>
                <h3>Details that shape an accurate quote</h3>
                <ul className="quote-panel-list">
                  <li>
                    <FiCheckCircle />
                    <span>Project goals, type, and core requirements</span>
                  </li>
                  <li>
                    <FiCheckCircle />
                    <span>Services needed across web, mobile, cloud, data, or AI</span>
                  </li>
                  <li>
                    <FiCheckCircle />
                    <span>Budget range and target delivery timeline</span>
                  </li>
                  <li>
                    <FiCheckCircle />
                    <span>Integrations and existing systems to consider</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* INTRODUCTION */}
      <section className="section quote-intro">
        <Container>
          <div className="quote-intro-grid">
            <div className="quote-intro-content">
              <SectionHeading
                subtitle="Project Scoping"
                title="A Clear Starting Point for Your Estimate"
                description="The more context you share, the better we can align the technical approach with your goals."
                centered={false}
              />

              <p className="quote-intro-text">
                A quote is not a one-size-fits-all number. We look at the
                features you need, the services involved, integrations, and the
                timeline you are working toward before proposing a scope.
              </p>

              <p className="quote-intro-text">
                Use the form below to submit your requirements. All validation
                runs in your browser, and you can also reach us directly at
                contact@sernite.com.
              </p>
            </div>

            <div className="quote-intro-highlight">
              <div className="quote-highlight-icon">
                <FiLayers />
              </div>
              <h3>Not sure what you need?</h3>
              <p>
                Browse our services and technologies first, then come back with
                a shortlist—or send a general enquiry and we&apos;ll help you
                narrow it down.
              </p>
              <Link to="/services" className="quote-inline-link">
                Explore Our Services <FiArrowUpRight />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* QUOTE FORM */}
      <section className="section section-light" ref={formRef}>
        <Container>
          <div className="quote-layout">
            <div className="quote-aside">
              <SectionHeading
                subtitle="Quote Request Form"
                title="Share Your Requirements"
                description="Fields marked with * are required. Select every service that may be part of your project."
                centered={false}
              />

              <ul>
                <li>
                  <FiFileText />
                  <span>
                    Describe what the product or system should achieve, including
                    key users and workflows.
                  </span>
                </li>
                <li>
                  <FiCheckCircle />
                  <span>
                    Choose one or more SERNITE services—combining services is
                    welcome.
                  </span>
                </li>
                <li>
                  <FiMail />
                  <span>
                    Email us directly at contact@sernite.com if you prefer to
                    send documents or links.
                  </span>
                </li>
              </ul>

              <div className="quote-tips-box">
                <h3>Tips for a helpful request</h3>
                <ul>
                  {quoteTips.map((tip) => (
                    <li key={tip}>
                      <FiCheckCircle /> {tip}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="quote-form-card">
              {submitted ? (
                <div className="quote-success" role="status" aria-live="polite" tabIndex={-1} ref={successRef}>
                  <div className="quote-success-icon">
                    <FiCheckCircle />
                  </div>
                  <h3>Quote request received</h3>
                                    <p>
                    Thanks, {submitted.name}. Your quote request has been received by SERNITE.
                    Our team will review your requirements and get back to you soon.
                  </p>
                  <ul>
                    <li>
                      <strong>Project type:</strong> {submitted.projectType}
                    </li>
                    <li>
                      <strong>Services:</strong> {submitted.services.join(", ")}
                    </li>
                    <li>
                      <strong>Email:</strong> {submitted.email}
                    </li>
                    {submitted.budget && (
                      <li>
                        <strong>Budget range:</strong> {submitted.budget}
                      </li>
                    )}
                    {submitted.timeline && (
                      <li>
                        <strong>Timeline:</strong> {submitted.timeline}
                      </li>
                    )}
                  </ul>
                  <Button type="button" onClick={startAnotherQuote}>
                    Submit Another Request
                  </Button>
                </div>
              ) : (
                <>
                  <h3>Project Quote Form</h3>
                  <p className="quote-form-subtitle">
                    Complete the fields below. All validation happens in your
                    browser before confirmation.
                  </p>

                  <form onSubmit={handleSubmit} noValidate>
                    {submitError && (
                      <div className="quote-form-error" role="alert" aria-live="assertive">
                        <FiAlertCircle aria-hidden="true" />
                        <span>{submitError}</span>
                      </div>
                    )}
                    <div className="quote-form-grid">
                      <div className="quote-field">
                        <label htmlFor="quote-name">Full Name *</label>
                        <input
                          id="quote-name"
                          name="name"
                          type="text"
                          placeholder="Your full name"
                          value={form.name}
                          onChange={handleChange}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={
                            errors.name ? "quote-name-error" : undefined
                          }
                          className={errors.name ? "quote-input-error" : ""}
                        />
                        {errors.name && (
                          <span className="quote-field-error" id="quote-name-error">
                            {errors.name}
                          </span>
                        )}
                      </div>

                      <div className="quote-field">
                        <label htmlFor="quote-email">Email Address *</label>
                        <input
                          id="quote-email"
                          name="email"
                          type="email"
                          placeholder="you@example.com"
                          value={form.email}
                          onChange={handleChange}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={
                            errors.email ? "quote-email-error" : undefined
                          }
                          className={errors.email ? "quote-input-error" : ""}
                        />
                        {errors.email && (
                          <span className="quote-field-error" id="quote-email-error">
                            {errors.email}
                          </span>
                        )}
                      </div>

                      <div className="quote-field">
                        <label htmlFor="quote-phone">
                          Phone Number (optional)
                        </label>
                        <input
                          id="quote-phone"
                          name="phone"
                          type="tel"
                          placeholder="+1 555 123 4567"
                          value={form.phone}
                          onChange={handleChange}
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={
                            errors.phone ? "quote-phone-error" : undefined
                          }
                          className={errors.phone ? "quote-input-error" : ""}
                        />
                        {errors.phone && (
                          <span className="quote-field-error" id="quote-phone-error">
                            {errors.phone}
                          </span>
                        )}
                      </div>

                      <div className="quote-field">
                        <label htmlFor="quote-company">
                          Company / Organization (optional)
                        </label>
                        <input
                          id="quote-company"
                          name="company"
                          type="text"
                          placeholder="Your company name"
                          value={form.company}
                          onChange={handleChange}
                        />
                      </div>

                      <div className="quote-field">
                        <label htmlFor="quote-project-type">
                          Project Type *
                        </label>
                        <select
                          id="quote-project-type"
                          name="projectType"
                          value={form.projectType}
                          onChange={handleChange}
                          aria-invalid={Boolean(errors.projectType)}
                          aria-describedby={
                            errors.projectType
                              ? "quote-project-type-error"
                              : undefined
                          }
                          className={
                            errors.projectType ? "quote-input-error" : ""
                          }
                        >
                          <option value="">Select a project type</option>
                          {projectTypes.map((type) => (
                            <option value={type} key={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                        {errors.projectType && (
                          <span
                            className="quote-field-error"
                            id="quote-project-type-error"
                          >
                            {errors.projectType}
                          </span>
                        )}
                      </div>

                      <div className="quote-field">
                        <label htmlFor="quote-budget">
                          <FiDollarSign /> Estimated Budget (optional)
                        </label>
                        <select
                          id="quote-budget"
                          name="budget"
                          value={form.budget}
                          onChange={handleChange}
                        >
                          <option value="">Select a budget range</option>
                          {budgetRanges.map((range) => (
                            <option value={range} key={range}>
                              {range}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="quote-field full">
                        <label htmlFor="quote-timeline">
                          <FiClock /> Preferred Timeline (optional)
                        </label>
                        <select
                          id="quote-timeline"
                          name="timeline"
                          value={form.timeline}
                          onChange={handleChange}
                        >
                          <option value="">Select a timeline</option>
                          {timelines.map((timeline) => (
                            <option value={timeline} key={timeline}>
                              {timeline}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div
                        className={`quote-field full ${errors.services ? "quote-service-chips-error" : ""}`}
                        role="group"
                        aria-label="Services needed"
                        aria-invalid={Boolean(errors.services)}
                        aria-describedby={
                          errors.services ? "quote-services-error" : undefined
                        }
                      >
                        <label>Services Needed *</label>
                        <div className="quote-service-options">
                          {quoteServices.map((service) => {
                            const isSelected = form.services.includes(service);
                            const Icon = isSelected
                              ? FiCheckSquare
                              : FiSquare;

                            return (
                              <label
                                className={`quote-service-chip ${isSelected ? "selected" : ""}`}
                                key={service}
                              >
                                <input
                                  type="checkbox"
                                  name="services"
                                  value={service}
                                  checked={isSelected}
                                  onChange={() => toggleService(service)}
                                />
                                <Icon aria-hidden="true" />
                                {service}
                              </label>
                            );
                          })}
                        </div>
                        {errors.services && (
                          <span
                            className="quote-field-error"
                            id="quote-services-error"
                          >
                            {errors.services}
                          </span>
                        )}
                      </div>

                      <div className="quote-field full">
                        <label htmlFor="quote-requirements">
                          Project Requirements *
                        </label>
                        <textarea
                          id="quote-requirements"
                          name="requirements"
                          placeholder="Describe your goals, key features, users, integrations, and any constraints..."
                          value={form.requirements}
                          onChange={handleChange}
                          aria-invalid={Boolean(errors.requirements)}
                          aria-describedby={
                            errors.requirements
                              ? "quote-requirements-error"
                              : undefined
                          }
                          className={
                            errors.requirements ? "quote-input-error" : ""
                          }
                        />
                        {errors.requirements && (
                          <span
                            className="quote-field-error"
                            id="quote-requirements-error"
                          >
                            {errors.requirements}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="quote-form-actions">
                      <Button type="submit" variant="primary" disabled={status === "submitting"}>
                        {status === "submitting" ? "Sending..." : "Send Quote Request"} <FiArrowUpRight />
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        disabled={status === "submitting"}
                        onClick={() => {
                          setForm(initialForm);
                          setErrors({});
                          setSubmitError("");
                          setStatus("idle");
                        }}
                      >
                        Clear Form
                      </Button>
                    </div>

                    <p className="quote-form-note">
                      Your information is used only to review your quote request. For immediate
                      contact, email contact@sernite.com.
                    </p>
                  </form>
                </>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* PROCESS */}
      <section className="section">
        <Container>
          <SectionHeading
            subtitle="Next Steps"
            title="How We Turn Your Request Into a Proposal"
            description="A straightforward process from requirements to a clear estimate."
          />

          <div className="quote-steps-grid">
            {quoteProcess.map((step) => (
              <div className="quote-step-card" key={step.title}>
                <span className="quote-step-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="section quote-cta">
        <Container>
          <div className="quote-cta-card">
            <div className="quote-cta-content">
              <span className="quote-cta-tag">HAVE A QUESTION FIRST?</span>
              <h2>Prefer a quick conversation?</h2>
              <p>
                Send a general enquiry or explore our answers to common
                questions before sharing full project details.
              </p>
            </div>

            <div className="quote-cta-actions">
              <Button to="/contact">
                Contact Us
                <FiArrowUpRight />
              </Button>
              <Link to="/faqs" className="quote-cta-secondary">
                Browse FAQs
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
};

export default RequestQuote;
