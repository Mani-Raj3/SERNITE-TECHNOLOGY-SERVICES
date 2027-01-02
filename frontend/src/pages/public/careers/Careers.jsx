import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiAlertCircle,
  FiCheckCircle,
  FiLayers,
  FiMail,
  FiFileText
} from "react-icons/fi";

import Button from "../../../components/common/Button";
import Container from "../../../components/common/Container";
import SectionHeading from "../../../components/common/SectionHeading";
import apiClient from "../../../utils/apiClient";

import {
  benefits,
  careerDepartments,
  hiringSteps,
  openRoles
} from "./careerData";
import "./Careers.css";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  role: "",
  portfolio: "",
  message: "",
  resumeName: ""
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[+\d][\d\s()-]{6,20}$/;
const urlPattern = /^https?:\/\/.+/i;
const allowedResumeExtensions = [".pdf", ".doc", ".docx"];
const maxResumeBytes = 5 * 1024 * 1024;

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

  if (!values.role) {
    nextErrors.role = "Please select the role you are applying for.";
  }

  if (values.portfolio.trim() && !urlPattern.test(values.portfolio.trim())) {
    nextErrors.portfolio =
      "Please enter a valid URL starting with http:// or https://.";
  }

  if (values.message.trim().length < 20) {
    nextErrors.message =
      "Please share a short note about your experience (at least 20 characters).";
  }

  return nextErrors;
};

const Careers = () => {
  const [activeDepartment, setActiveDepartment] = useState("All");
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [resumeFile, setResumeFile] = useState(null);
  const [resumeError, setResumeError] = useState("");
  const [status, setStatus] = useState("idle"); // idle | submitting | success
  const [submitError, setSubmitError] = useState("");
  const [submitted, setSubmitted] = useState(null);
  const formRef = useRef(null);
  const nameInputRef = useRef(null);
  const resumeInputRef = useRef(null);
  const successRef = useRef(null);

  const filteredRoles =
    activeDepartment === "All"
      ? openRoles
      : openRoles.filter((role) => role.department === activeDepartment);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((current) => ({ ...current, [name]: value }));
    if (errors[name]) {
      setErrors((current) => ({ ...current, [name]: "" }));
    }
    if (submitError) setSubmitError("");
  };

  const handleResumeChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) {
      setResumeFile(null);
      setForm((current) => ({ ...current, resumeName: "" }));
      setResumeError("");
      return;
    }

    const hasValidExtension = allowedResumeExtensions.some((extension) =>
      file.name.toLowerCase().endsWith(extension)
    );
    const hasValidType =
      !file.type ||
      [
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      ].includes(file.type);

    if (!hasValidExtension || !hasValidType) {
      setResumeFile(null);
      setForm((current) => ({ ...current, resumeName: "" }));
      setResumeError("Please choose a PDF, DOC, or DOCX resume file.");
      event.target.value = "";
      return;
    }

    if (file.size > maxResumeBytes) {
      setResumeFile(null);
      setForm((current) => ({ ...current, resumeName: "" }));
      setResumeError("Resume file must be 5 MB or smaller.");
      event.target.value = "";
      return;
    }

    setResumeFile(file);
    setForm((current) => ({ ...current, resumeName: file.name }));
    setResumeError("");
    if (submitError) setSubmitError("");
  };

  const applyForRole = (roleTitle) => {
    setSubmitted(null);
    setStatus("idle");
    setSubmitError("");
    setForm((current) => ({ ...current, role: roleTitle }));
    setErrors((current) => ({ ...current, role: "" }));
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    nameInputRef.current?.focus({ preventScroll: true });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === "submitting") return;

    const validationErrors = validateForm(form);
    setErrors(validationErrors);
    setSubmitError("");

    if (Object.keys(validationErrors).length > 0 || resumeError) {
      return;
    }

    setStatus("submitting");

    try {
      const payload = new FormData();
      payload.append("name", form.name.trim());
      payload.append("email", form.email.trim().toLowerCase());
      payload.append("phone", form.phone.trim());
      payload.append("role", form.role);
      payload.append("portfolio", form.portfolio.trim());
      payload.append("message", form.message.trim());
      if (resumeFile) {
        payload.append("resume", resumeFile);
      }

      const response = await apiClient.post("/careers/applications", payload);

      if (response?.status === 201 || response?.data?.success) {
        setSubmitted({
          name: form.name.trim(),
          role: form.role,
          email: form.email.trim().toLowerCase(),
          resumeName: form.resumeName
        });
        setForm(initialForm);
        setResumeFile(null);
        setErrors({});
        setResumeError("");
        setSubmitError("");
        setStatus("success");
        if (resumeInputRef.current) resumeInputRef.current.value = "";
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

  const startAnotherApplication = () => {
    setSubmitted(null);
    setErrors({});
    setResumeError("");
    setSubmitError("");
    setStatus("idle");
  };

  return (
    <>
      {/* HERO */}
      <section className="careers-hero">
        <Container>
          <div className="careers-hero-grid">
            <div className="careers-hero-content">
              <span className="careers-tag">CAREERS AT SERNITE</span>

              <h1>
                Build Meaningful Software
                <br />
                <span className="gradient-text">With a Collaborative Team</span>
              </h1>

              <p>
                Join SERNITE to work on real web, mobile, cloud, and AI products
                where clean engineering, clear communication, and long-term
                quality matter.
              </p>

              <div className="careers-hero-actions">
                <a
                  href="#open-roles"
                  className="btn btn-primary"
                  onClick={(event) => {
                    event.preventDefault();
                    document
                      .getElementById("open-roles")
                      ?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                >
                  View Open Roles <FiArrowUpRight />
                </a>

                <Link to="/about" className="careers-secondary-link">
                  Learn About SERNITE
                </Link>
              </div>
            </div>

            <div className="careers-hero-panel">
              <div className="careers-hero-panel-inner">
                <p className="careers-panel-label">Why join us</p>
                <h3>Grow through real delivery work</h3>
                <ul className="careers-panel-list">
                  <li>
                    <FiCheckCircle />
                    <span>Own features from design discussions to launch</span>
                  </li>
                  <li>
                    <FiCheckCircle />
                    <span>Work across modern JavaScript, cloud, and AI tooling</span>
                  </li>
                  <li>
                    <FiCheckCircle />
                    <span>Clear reviews, documentation, and shared standards</span>
                  </li>
                  <li>
                    <FiCheckCircle />
                    <span>Remote-friendly, collaborative delivery culture</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* INTRODUCTION */}
      <section className="section careers-intro">
        <Container>
          <div className="careers-intro-grid">
            <div className="careers-intro-content">
              <SectionHeading
                subtitle="Life at SERNITE"
                title="Work That Values Craft and Clarity"
                description="We build dependable digital products with teams that communicate openly and take pride in what they ship."
                centered={false}
              />

              <p className="careers-intro-text">
                Our work spans custom web platforms, mobile applications,
                commerce systems, cloud modernization, and practical AI. That
                variety gives engineers and designers the chance to solve
                different problems while growing within one supportive team.
              </p>

              <p className="careers-intro-text">
                Explore the benefits and open roles below, then send an
                application through the form on this page.
              </p>
            </div>

            <div className="careers-intro-highlight">
              <div className="careers-highlight-icon">
                <FiLayers />
              </div>
              <h3>How we work</h3>
              <p>
                We favor small, well-defined milestones, documented decisions,
                and reviews that help everyone improve—not just catch mistakes.
              </p>
              <Link to="/services" className="careers-inline-link">
                See What We Build <FiArrowUpRight />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* BENEFITS */}
      <section className="section section-light">
        <Container>
          <SectionHeading
            subtitle="Career Benefits"
            title="What You Get at SERNITE"
            description="An environment designed to help you do strong work and keep growing."
          />

          <div className="careers-benefits-grid">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <div className="careers-solution-card" key={benefit.title}>
                  <div className="careers-solution-icon">
                    <Icon />
                  </div>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* OPEN ROLES */}
      <section className="section" id="open-roles">
        <Container>
          <SectionHeading
            subtitle="Open Positions"
            title="Find Your Role at SERNITE"
            description="Browse current opportunities and apply directly for the role that fits your experience."
          />

          <div
            className="careers-filter-bar"
            role="group"
            aria-label="Filter open roles by department"
          >
            {careerDepartments.map((department) => (
              <button
                type="button"
                className={`careers-filter-btn ${activeDepartment === department ? "active" : ""}`}
                onClick={() => setActiveDepartment(department)}
                aria-pressed={activeDepartment === department}
                key={department}
              >
                {department}
              </button>
            ))}
          </div>

          <div className="careers-roles-grid">
            {filteredRoles.map((role) => {
              const Icon = role.icon;

              return (
                <div className="careers-role-card" key={role.id}>
                  <div className="careers-role-top">
                    <div className="careers-role-icon">
                      <Icon />
                    </div>
                    <div>
                      <h3>{role.title}</h3>
                      <div className="careers-role-meta">
                        <span>{role.department}</span>
                        <span>{role.type}</span>
                        <span>{role.location}</span>
                      </div>
                    </div>
                  </div>

                  <p>{role.summary}</p>

                  <div className="careers-role-details">
                    <div>
                      <h4>What You Will Do</h4>
                      <ul>
                        {role.responsibilities.map((item) => (
                          <li key={item}>
                            <FiCheckCircle />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4>What We Look For</h4>
                      <ul>
                        {role.requirements.map((item) => (
                          <li key={item}>
                            <FiCheckCircle />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="careers-apply-btn"
                    onClick={() => applyForRole(role.title)}
                  >
                    Apply for This Role <FiArrowUpRight />
                  </button>
                </div>
              );
            })}
          </div>

          <p className="careers-roles-note">
            Showing {filteredRoles.length} open role
            {filteredRoles.length === 1 ? "" : "s"}
            {activeDepartment === "All"
              ? ""
              : ` in ${activeDepartment}`}
            . Don&apos;t see your role? Use the general application option below.
          </p>
        </Container>
      </section>

      {/* HIRING PROCESS */}
      <section className="section section-light">
        <Container>
          <SectionHeading
            subtitle="Our Process"
            title="How Hiring Works at SERNITE"
            description="A transparent, respectful process focused on real work and mutual fit."
          />

          <div className="careers-process-grid">
            {hiringSteps.map((step) => (
              <div className="careers-process-card" key={step.title}>
                <div className="careers-process-top">
                  <div className="careers-process-icon">
                    <FiCheckCircle />
                  </div>
                  <span className="careers-process-number">{step.number}</span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* APPLICATION FORM */}
      <section className="section" ref={formRef}>
        <Container>
          <div className="careers-application-grid">
            <div className="careers-application-info">
              <SectionHeading
                subtitle="Apply Now"
                title="Send Us Your Application"
                description="Tell us about yourself and the role you are interested in. Fields marked with * are required."
                centered={false}
              />

              <ul>
                <li>
                  <FiMail />
                  <span>
                    Use the form to share your details, portfolio, and a short
                    introduction.
                  </span>
                </li>
                <li>
                  <FiFileText />
                  <span>
                    Attaching a resume is optional; a PDF, DOC, or DOCX file up
                    to 5 MB is accepted.
                  </span>
                </li>
                <li>
                  <FiCheckCircle />
                  <span>
                    Applications are checked locally in the browser for correct
                    formatting before confirmation.
                  </span>
                </li>
              </ul>
            </div>

            <div className="careers-form-card">
              {submitted ? (
                <div className="careers-success" role="status" aria-live="polite" tabIndex={-1} ref={successRef}>
                  <div className="careers-success-icon">
                    <FiCheckCircle />
                  </div>
                  <h3>Application received</h3>
                  <p>
                    Thanks, {submitted.name}. Your application has been received by SERNITE.
                    Our team will review your details and get back to you if there is a match.
                  </p>
                  <ul>
                    <li>
                      <strong>Role:</strong> {submitted.role}
                    </li>
                    <li>
                      <strong>Email:</strong> {submitted.email}
                    </li>
                    {submitted.resumeName && (
                      <li>
                        <strong>Selected resume:</strong> {submitted.resumeName}
                      </li>
                    )}
                  </ul>
                  <Button type="button" onClick={startAnotherApplication}>
                    Submit Another Application
                  </Button>
                </div>
              ) : (
                <>
                  <h3>Career Application Form</h3>
                  <p className="careers-form-subtitle">
                    Complete the fields below. All validation runs in your
                    browser before confirmation.
                  </p>

                  <form onSubmit={handleSubmit} noValidate>
                    {submitError && (
                      <div className="careers-form-error" role="alert" aria-live="assertive">
                        <FiAlertCircle aria-hidden="true" />
                        <span>{submitError}</span>
                      </div>
                    )}
                    <div className="careers-form-grid">
                      <div className="careers-field">
                        <label htmlFor="careers-name">Full Name *</label>
                        <input
                          ref={nameInputRef}
                          id="careers-name"
                          name="name"
                          type="text"
                          placeholder="Your full name"
                          value={form.name}
                          onChange={handleChange}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? "careers-name-error" : undefined}
                          className={errors.name ? "careers-input-error" : ""}
                        />
                        {errors.name && (
                          <span className="careers-field-error" id="careers-name-error">
                            {errors.name}
                          </span>
                        )}
                      </div>

                      <div className="careers-field">
                        <label htmlFor="careers-email">Email Address *</label>
                        <input
                          id="careers-email"
                          name="email"
                          type="email"
                          placeholder="you@example.com"
                          value={form.email}
                          onChange={handleChange}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? "careers-email-error" : undefined}
                          className={errors.email ? "careers-input-error" : ""}
                        />
                        {errors.email && (
                          <span className="careers-field-error" id="careers-email-error">
                            {errors.email}
                          </span>
                        )}
                      </div>

                      <div className="careers-field">
                        <label htmlFor="careers-phone">Phone Number (optional)</label>
                        <input
                          id="careers-phone"
                          name="phone"
                          type="tel"
                          placeholder="+1 555 123 4567"
                          value={form.phone}
                          onChange={handleChange}
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={errors.phone ? "careers-phone-error" : undefined}
                          className={errors.phone ? "careers-input-error" : ""}
                        />
                        {errors.phone && (
                          <span className="careers-field-error" id="careers-phone-error">
                            {errors.phone}
                          </span>
                        )}
                      </div>

                      <div className="careers-field">
                        <label htmlFor="careers-role">Role *</label>
                        <select
                          id="careers-role"
                          name="role"
                          value={form.role}
                          onChange={handleChange}
                          aria-invalid={Boolean(errors.role)}
                          aria-describedby={errors.role ? "careers-role-error" : undefined}
                          className={errors.role ? "careers-input-error" : ""}
                        >
                          <option value="">Select a role</option>
                          {openRoles.map((role) => (
                            <option value={role.title} key={role.id}>
                              {role.title}
                            </option>
                          ))}
                          <option value="General Application">
                            General Application
                          </option>
                        </select>
                        {errors.role && (
                          <span className="careers-field-error" id="careers-role-error">
                            {errors.role}
                          </span>
                        )}
                      </div>

                      <div className="careers-field full">
                        <label htmlFor="careers-portfolio">
                          Portfolio, GitHub, or LinkedIn URL (optional)
                        </label>
                        <input
                          id="careers-portfolio"
                          name="portfolio"
                          type="url"
                          placeholder="https://..."
                          value={form.portfolio}
                          onChange={handleChange}
                          aria-invalid={Boolean(errors.portfolio)}
                          aria-describedby={
                            errors.portfolio ? "careers-portfolio-error" : undefined
                          }
                          className={errors.portfolio ? "careers-input-error" : ""}
                        />
                        {errors.portfolio && (
                          <span className="careers-field-error" id="careers-portfolio-error">
                            {errors.portfolio}
                          </span>
                        )}
                      </div>

                      <div className="careers-field full">
                        <label htmlFor="careers-resume">
                          Resume (optional: PDF, DOC, DOCX up to 5 MB)
                        </label>
                        <input
                          ref={resumeInputRef}
                          id="careers-resume"
                          name="resume"
                          type="file"
                          accept=".pdf,.doc,.docx"
                          onChange={handleResumeChange}
                          aria-invalid={Boolean(resumeError)}
                          aria-describedby={
                            resumeError ? "careers-resume-error" : undefined
                          }
                        />
                        {resumeError ? (
                          <span className="careers-field-error" id="careers-resume-error">
                            {resumeError}
                          </span>
                        ) : (
                          <span className="careers-file-hint">
                            {form.resumeName
                              ? `Selected: ${form.resumeName}`
                              : "No file selected"}
                          </span>
                        )}
                      </div>

                      <div className="careers-field full">
                        <label htmlFor="careers-message">
                          Tell Us About Your Experience *
                        </label>
                        <textarea
                          id="careers-message"
                          name="message"
                          placeholder="Share your relevant experience, projects, and why this role interests you..."
                          value={form.message}
                          onChange={handleChange}
                          aria-invalid={Boolean(errors.message)}
                          aria-describedby={
                            errors.message ? "careers-message-error" : undefined
                          }
                          className={errors.message ? "careers-input-error" : ""}
                        />
                        {errors.message && (
                          <span className="careers-field-error" id="careers-message-error">
                            {errors.message}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="careers-form-actions">
                      <Button type="submit" variant="primary" disabled={status === "submitting"}>
                        {status === "submitting" ? "Submitting..." : "Submit Application"} <FiArrowUpRight />
                      </Button>
                      <Button type="button" variant="outline" disabled={status === "submitting"} onClick={() => {
                        setForm(initialForm);
                        setResumeFile(null);
                        setErrors({});
                        setResumeError("");
                        setSubmitError("");
                        setStatus("idle");
                        if (resumeInputRef.current) resumeInputRef.current.value = "";
                      }}>
                        Clear Form
                      </Button>
                    </div>

                    <p className="careers-form-note">
                      Your information is used only to review your application. Resume uploads are optional and must be PDF, DOC, or DOCX (max 5 MB).
                    </p>
                  </form>
                </>
              )}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
};

export default Careers;
