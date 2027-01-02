import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiAlertCircle,
  FiCheckCircle,
  FiMail,
  FiPhone,
  FiMapPin,
  FiClock,
  FiLayers
} from "react-icons/fi";

import Button from "../../../components/common/Button";
import Container from "../../../components/common/Container";
import SectionHeading from "../../../components/common/SectionHeading";
import apiClient from "../../../utils/apiClient";

import "./Contact.css";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  company: "",
  enquiryType: "",
  message: ""
};

const enquiryTypes = [
  "General Enquiry",
  "Project / Service Enquiry",
  "Partnership",
  "Support",
  "Careers",
  "Other"
];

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

  if (!values.enquiryType) {
    nextErrors.enquiryType = "Please select an enquiry type.";
  }

  if (values.message.trim().length < 20) {
    nextErrors.message =
      "Please describe your enquiry in at least 20 characters.";
  }

  return nextErrors;
};

const nextSteps = [
  {
    number: "01",
    title: "We Receive Your Enquiry",
    description:
      "Your message is reviewed by the SERNITE team and routed to the right specialist."
  },
  {
    number: "02",
    title: "We Clarify the Details",
    description:
      "We may follow up by email to understand your goals, scope, and timing before recommending next steps."
  },
  {
    number: "03",
    title: "We Propose a Way Forward",
    description:
      "You receive a clear response with suggested services, a quote, or an invitation to discuss further."
  }
];

const Contact = () => {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success
  const [submitError, setSubmitError] = useState("");
  const [submitted, setSubmitted] = useState(null);
  const formRef = useRef(null);
  const successRef = useRef(null);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((current) => ({ ...current, [name]: value }));
    if (errors[name]) {
      setErrors((current) => ({ ...current, [name]: "" }));
    }
    if (submitError) {
      setSubmitError("");
    }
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
        enquiryType: form.enquiryType,
        message: form.message.trim()
      };

      const response = await apiClient.post("/contact", payload);

      if (response?.status === 201 || response?.data?.success) {
        setSubmitted({ ...form, ...payload });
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

  const startAnotherEnquiry = () => {
    setSubmitted(null);
    setErrors({});
    setSubmitError("");
    setStatus("idle");
  };

  return (
    <>
      {/* HERO */}
      <section className="contact-hero">
        <Container>
          <div className="contact-hero-grid">
            <div className="contact-hero-content">
              <span className="contact-tag">CONTACT SERNITE</span>

              <h1>
                Let&apos;s Talk About
                <br />
                <span className="gradient-text">Your Next Project</span>
              </h1>

              <p>
                Have a question, an idea, or a project in mind? Reach out to the
                SERNITE team and we&apos;ll help you find the right starting
                point.
              </p>

              <div className="contact-hero-actions">
                <Button to="/request-quote">
                  Request a Quote
                  <FiArrowUpRight />
                </Button>

                <a
                  href="#contact-form"
                  className="contact-secondary-link"
                  onClick={(event) => {
                    event.preventDefault();
                    formRef.current?.scrollIntoView({
                      behavior: "smooth",
                      block: "start"
                    });
                  }}
                >
                  Send an Enquiry
                </a>
              </div>
            </div>

            <div className="contact-hero-panel">
              <div className="contact-hero-panel-inner">
                <p className="contact-panel-label">Ways to connect</p>
                <h3>Start the conversation</h3>
                <ul className="contact-panel-list">
                  <li>
                    <FiCheckCircle />
                    <span>General questions about SERNITE and our services</span>
                  </li>
                  <li>
                    <FiCheckCircle />
                    <span>Project discussions and technology guidance</span>
                  </li>
                  <li>
                    <FiCheckCircle />
                    <span>Partnership, support, and careers enquiries</span>
                  </li>
                  <li>
                    <FiCheckCircle />
                    <span>Direct email at contact@sernite.com</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* INTRODUCTION */}
      <section className="section contact-intro">
        <Container>
          <div className="contact-intro-grid">
            <div className="contact-intro-content">
              <SectionHeading
                subtitle="Get in Touch"
                title="Clear Communication From the First Message"
                description="Tell us what you need and we'll respond with practical guidance—no pressure and no unnecessary jargon."
                centered={false}
              />

              <p className="contact-intro-text">
                Whether you are exploring a new web platform, modernizing an
                existing system, or simply want to understand how SERNITE works,
                we are happy to hear from you.
              </p>

              <p className="contact-intro-text">
                For a detailed project estimate, you can also use our dedicated
                Request a Quote page to share scope, services, and requirements.
              </p>
            </div>

            <div className="contact-intro-highlight">
              <div className="contact-highlight-icon">
                <FiLayers />
              </div>
              <h3>Prefer to browse first?</h3>
              <p>
                Learn about our services, explore our technologies, or read
                answers to common questions before getting in touch.
              </p>
              <div className="contact-quick-links">
                <Link to="/services">
                  Services <FiArrowUpRight />
                </Link>
                <Link to="/technologies">
                  Technologies <FiArrowUpRight />
                </Link>
                <Link to="/faqs">
                  FAQs <FiArrowUpRight />
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* CONTACT INFORMATION */}
      <section className="section section-light">
        <Container>
          <SectionHeading
            subtitle="Contact Information"
            title="Reach SERNITE Directly"
            description="Use the email below or send an enquiry through the form on this page."
          />

          <div className="contact-info-grid">
            <div className="contact-info-card">
              <div className="contact-info-icon">
                <FiMail />
              </div>
              <h3>Email Us</h3>
              <p>
                For general enquiries, project questions, and partnership
                discussions.
              </p>
              <a href="mailto:contact@sernite.com">
                contact@sernite.com <FiArrowUpRight />
              </a>
            </div>

            <div className="contact-info-card">
              <div className="contact-info-icon">
                <FiPhone />
              </div>
              <h3>Phone</h3>
              <p>
                Phone contact details are not published yet. Please use email or
                the enquiry form and we will follow up.
              </p>
              <span className="contact-info-pending">
                Contact details to be confirmed
              </span>
            </div>

            <div className="contact-info-card">
              <div className="contact-info-icon">
                <FiMapPin />
              </div>
              <h3>Office Location</h3>
              <p>
                We collaborate with clients remotely. A company address will be
                published here once confirmed.
              </p>
              <span className="contact-info-pending">
                Company address to be confirmed
              </span>
            </div>
          </div>
        </Container>
      </section>

      {/* ENQUIRY FORM */}
      <section className="section" ref={formRef}>
        <Container>
          <div className="contact-form-layout">
            <div>
              <SectionHeading
                subtitle="Enquiry Form"
                title="Send Us a Message"
                description="Fields marked with * are required. All validation runs in your browser."
                centered={false}
              />

              <ul className="contact-form-notes">
                <li>
                  <FiClock />
                  <span>
                    We review enquiries and respond by email once we understand
                    your request.
                  </span>
                </li>
                <li>
                  <FiCheckCircle />
                  <span>
                    For detailed pricing and scoping, use the Request a Quote
                    form instead.
                  </span>
                </li>
                <li>
                  <FiMail />
                  <span>
                    You can also email us directly at contact@sernite.com.
                  </span>
                </li>
              </ul>
            </div>

            <div className="contact-form-card">
              {submitted ? (
                <div className="contact-success" role="status">
                  <div className="contact-success-icon">
                    <FiCheckCircle />
                  </div>
                  <h3>Enquiry details validated</h3>
                  <p>
                    Thanks, {submitted.name}. Your enquiry passed frontend
                    validation. This website does not send or store messages
                    yet—backend submission will be connected in a later phase.
                    You can also email contact@sernite.com directly.
                  </p>
                  <ul>
                    <li>
                      <strong>Enquiry type:</strong> {submitted.enquiryType}
                    </li>
                    <li>
                      <strong>Email:</strong> {submitted.email}
                    </li>
                    {submitted.company && (
                      <li>
                        <strong>Company:</strong> {submitted.company}
                      </li>
                    )}
                  </ul>
                  <Button onClick={startAnotherEnquiry}>
                    Send Another Enquiry
                  </Button>
                </div>
              ) : (
                <>
                  <h3>Contact Form</h3>
                  <p className="contact-form-subtitle">
                    Share a few details about your enquiry below.
                  </p>

                  <form onSubmit={handleSubmit} noValidate>
                    {submitError && (
                      <div className="contact-form-error" role="alert" aria-live="assertive">
                        <FiAlertCircle aria-hidden="true" />
                        <span>{submitError}</span>
                      </div>
                    )}
                    <div className="contact-form-grid">
                      <div className="contact-field">
                        <label htmlFor="contact-name">Full Name *</label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          placeholder="Your full name"
                          value={form.name}
                          onChange={handleChange}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={
                            errors.name ? "contact-name-error" : undefined
                          }
                          className={errors.name ? "contact-input-error" : ""}
                        />
                        {errors.name && (
                          <span className="contact-field-error" id="contact-name-error">
                            {errors.name}
                          </span>
                        )}
                      </div>

                      <div className="contact-field">
                        <label htmlFor="contact-email">Email Address *</label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          placeholder="you@example.com"
                          value={form.email}
                          onChange={handleChange}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={
                            errors.email ? "contact-email-error" : undefined
                          }
                          className={errors.email ? "contact-input-error" : ""}
                        />
                        {errors.email && (
                          <span className="contact-field-error" id="contact-email-error">
                            {errors.email}
                          </span>
                        )}
                      </div>

                      <div className="contact-field">
                        <label htmlFor="contact-phone">
                          Phone Number (optional)
                        </label>
                        <input
                          id="contact-phone"
                          name="phone"
                          type="tel"
                          placeholder="+1 555 123 4567"
                          value={form.phone}
                          onChange={handleChange}
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={
                            errors.phone ? "contact-phone-error" : undefined
                          }
                          className={errors.phone ? "contact-input-error" : ""}
                        />
                        {errors.phone && (
                          <span className="contact-field-error" id="contact-phone-error">
                            {errors.phone}
                          </span>
                        )}
                      </div>

                      <div className="contact-field">
                        <label htmlFor="contact-company">
                          Company / Organization (optional)
                        </label>
                        <input
                          id="contact-company"
                          name="company"
                          type="text"
                          placeholder="Your company name"
                          value={form.company}
                          onChange={handleChange}
                        />
                      </div>

                      <div className="contact-field full">
                        <label htmlFor="contact-enquiry-type">
                          Enquiry Type *
                        </label>
                        <select
                          id="contact-enquiry-type"
                          name="enquiryType"
                          value={form.enquiryType}
                          onChange={handleChange}
                          aria-invalid={Boolean(errors.enquiryType)}
                          aria-describedby={
                            errors.enquiryType
                              ? "contact-enquiry-type-error"
                              : undefined
                          }
                          className={
                            errors.enquiryType ? "contact-input-error" : ""
                          }
                        >
                          <option value="">Select an enquiry type</option>
                          {enquiryTypes.map((type) => (
                            <option value={type} key={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                        {errors.enquiryType && (
                          <span
                            className="contact-field-error"
                            id="contact-enquiry-type-error"
                          >
                            {errors.enquiryType}
                          </span>
                        )}
                      </div>

                      <div className="contact-field full">
                        <label htmlFor="contact-message">Your Message *</label>
                        <textarea
                          id="contact-message"
                          name="message"
                          placeholder="Tell us about your enquiry, goals, or questions..."
                          value={form.message}
                          onChange={handleChange}
                          aria-invalid={Boolean(errors.message)}
                          aria-describedby={
                            errors.message ? "contact-message-error" : undefined
                          }
                          className={errors.message ? "contact-input-error" : ""}
                        />
                        {errors.message && (
                          <span
                            className="contact-field-error"
                            id="contact-message-error"
                          >
                            {errors.message}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="contact-form-actions">
                      <Button type="submit" variant="primary" disabled={status === "submitting"}>
                        {status === "submitting" ? "Sending..." : "Send Enquiry"} <FiArrowUpRight />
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

                    <p className="contact-form-note">
                      Your information is used only to respond to your enquiry. For immediate
                      contact, email contact@sernite.com.
                    </p>
                  </form>
                </>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* WHAT HAPPENS NEXT */}
      <section className="section section-light">
        <Container>
          <SectionHeading
            subtitle="What Happens Next"
            title="A Simple, Transparent Follow-Up"
            description="Here is what to expect after you reach out to SERNITE."
          />

          <div className="contact-steps-grid">
            {nextSteps.map((step) => (
              <div className="contact-step-card" key={step.title}>
                <span className="contact-step-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="section contact-cta">
        <Container>
          <div className="contact-cta-card">
            <div className="contact-cta-content">
              <span className="contact-cta-tag">READY WHEN YOU ARE</span>
              <h2>Have a project ready to scope?</h2>
              <p>
                Share your requirements through our quote form and we&apos;ll
                help you plan a practical solution.
              </p>
            </div>

            <div className="contact-cta-actions">
              <Button to="/request-quote">
                Request a Quote
                <FiArrowUpRight />
              </Button>
              <Link to="/services" className="contact-cta-secondary">
                Explore Services
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
};

export default Contact;
