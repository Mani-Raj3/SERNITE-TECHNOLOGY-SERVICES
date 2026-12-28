import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiCpu,
  FiCode,
  FiMessageSquare,
  FiBarChart2,
  FiEye,
  FiLayers,
  FiServer,
  FiDatabase,
  FiCheckCircle,
  FiSearch,
  FiTool,
  FiShield,
  FiTrendingUp,
  FiUsers,
  FiHeadphones,
  FiPlus,
  FiMinus
} from "react-icons/fi";

import Button from "../../../components/common/Button";
import Container from "../../../components/common/Container";
import SectionHeading from "../../../components/common/SectionHeading";

import "./AIMachineLearning.css";

const solutions = [
  {
    icon: <FiCpu />,
    title: "AI-Powered Automation",
    description:
      "Reduce repetitive work with intelligent workflows that classify, route, and process information accurately."
  },
  {
    icon: <FiMessageSquare />,
    title: "Conversational Experiences",
    description:
      "Context-aware assistants and chatbots that support customers and teams around the clock."
  },
  {
    icon: <FiBarChart2 />,
    title: "Data-Driven Insights",
    description:
      "Turn business data into forecasts, patterns, and practical recommendations for better decisions."
  },
  {
    icon: <FiLayers />,
    title: "Applied Generative AI",
    description:
      "Bring large language models into real products with grounded retrieval, safe guardrails, and clear value."
  }
];

const expertise = [
  {
    icon: <FiCpu />,
    title: "Artificial Intelligence Solutions",
    description:
      "We identify where AI creates genuine business value and build practical systems—from intelligent document processing to smart recommendation and decision-support tools.",
    features: [
      "Use-case discovery and feasibility assessment",
      "Practical AI architecture aligned with your data",
      "Human-in-the-loop workflows where accuracy matters",
      "Integration with existing products and processes"
    ]
  },
  {
    icon: <FiCode />,
    title: "Machine Learning Development",
    description:
      "We develop custom ML models for classification, regression, clustering, ranking, and anomaly detection using clean data pipelines and measurable evaluation.",
    features: [
      "Feature engineering and data preparation",
      "Model selection, training, and evaluation",
      "Performance metrics tied to business outcomes",
      "Iterative improvement with real-world feedback"
    ]
  },
  {
    icon: <FiLayers />,
    title: "Generative AI and LLM Integration",
    description:
      "We integrate large language models into applications with retrieval-augmented generation (RAG), structured outputs, tool use, and guardrails for reliable, grounded answers.",
    features: [
      "RAG pipelines over your documents and knowledge",
      "LLM API integration and model selection",
      "Prompt design, orchestration, and evaluation",
      "Privacy, safety, and hallucination mitigation"
    ]
  },
  {
    icon: <FiMessageSquare />,
    title: "AI Chatbots and Virtual Assistants",
    description:
      "We build conversational assistants that understand context, answer accurately from your content, and hand off smoothly to your team when needed.",
    features: [
      "Website, mobile, and internal tool assistants",
      "Knowledge-base grounding and intent handling",
      "Multi-turn context and escalation to humans",
      "Conversation logging and quality monitoring"
    ]
  },
  {
    icon: <FiBarChart2 />,
    title: "Predictive Analytics and Data Intelligence",
    description:
      "We transform historical and live data into forecasts, anomaly alerts, and dashboards that help your team act earlier and plan with confidence.",
    features: [
      "Demand, churn, and risk forecasting",
      "Anomaly and fraud pattern detection",
      "Data pipelines and analytics-ready storage",
      "Clear reporting and decision-support views"
    ]
  },
  {
    icon: <FiEye />,
    title: "Computer Vision and Natural Language Processing",
    description:
      "We apply vision and language models to real operational tasks such as image inspection, OCR, document extraction, classification, and semantic search.",
    features: [
      "Object detection, image classification, and OCR",
      "Document parsing and information extraction",
      "Sentiment analysis, tagging, and semantic search",
      "Domain-specific model adaptation and validation"
    ]
  },
  {
    icon: <FiServer />,
    title: "AI Model Training and Deployment",
    description:
      "We take models from experiment to production with reproducible training, API serving, monitoring, and MLOps practices that keep them reliable over time.",
    features: [
      "Reproducible training pipelines and versioning",
      "Model serving via secure APIs and cloud services",
      "Drift, accuracy, and latency monitoring",
      "Retraining workflows and lifecycle management"
    ]
  }
];

const technologies = [
  { name: "Python", category: "Core Language", icon: <FiCode /> },
  { name: "PyTorch", category: "Deep Learning", icon: <FiCpu /> },
  { name: "TensorFlow", category: "Deep Learning", icon: <FiCpu /> },
  { name: "scikit-learn", category: "Classic ML", icon: <FiBarChart2 /> },
  { name: "LLM APIs", category: "Generative AI", icon: <FiLayers /> },
  { name: "Vector Databases", category: "Retrieval / RAG", icon: <FiDatabase /> },
  { name: "Pandas & SQL", category: "Data Processing", icon: <FiDatabase /> },
  { name: "MLflow", category: "Experiment Tracking", icon: <FiTool /> },
  { name: "Cloud AI Services", category: "Deployment", icon: <FiServer /> }
];

const processSteps = [
  {
    number: "01",
    icon: <FiSearch />,
    title: "Discover & Validate",
    description:
      "We review your data, workflows, and goals to identify high-value AI use cases and define measurable success criteria."
  },
  {
    number: "02",
    icon: <FiDatabase />,
    title: "Prepare & Prototype",
    description:
      "We clean and structure data, then build a focused prototype to test feasibility and real-world accuracy quickly."
  },
  {
    number: "03",
    icon: <FiCpu />,
    title: "Train & Integrate",
    description:
      "We refine the model or AI workflow, add guardrails, and integrate it securely with your applications and systems."
  },
  {
    number: "04",
    icon: <FiTool />,
    title: "Deploy & Monitor",
    description:
      "We launch into production, monitor accuracy and usage, and retrain or improve the solution as your data evolves."
  }
];

const reasons = [
  {
    icon: <FiTrendingUp />,
    title: "Business-First AI",
    description:
      "We focus on solving concrete business problems with measurable value rather than adding AI for its own sake."
  },
  {
    icon: <FiShield />,
    title: "Responsible & Secure",
    description:
      "We plan for data privacy, access control, transparency, and guardrails from the beginning."
  },
  {
    icon: <FiUsers />,
    title: "Practical Collaboration",
    description:
      "We work closely with your team to validate outputs, refine workflows, and make adoption straightforward."
  },
  {
    icon: <FiHeadphones />,
    title: "Production Mindset",
    description:
      "We build for reliability after launch with monitoring, evaluation, and ongoing model improvement."
  }
];

const faqs = [
  {
    question: "What kind of AI solutions can SERNITE build?",
    answer:
      "We build practical AI systems including LLM-powered assistants, RAG knowledge tools, custom machine learning models, predictive analytics, document processing, computer vision, and workflow automation."
  },
  {
    question: "Do you integrate with existing AI models and APIs?",
    answer:
      "Yes. We work with leading LLM APIs and open-source models, choosing the right option based on accuracy, cost, latency, data privacy, and your existing cloud setup."
  },
  {
    question: "How do you keep generative AI grounded and reliable?",
    answer:
      "We use retrieval-augmented generation over trusted content, structured prompts and outputs, evaluation datasets, access controls, and human review where high accuracy is required."
  },
  {
    question: "How do you handle data privacy and security?",
    answer:
      "We define data handling requirements up front, apply least-privilege access, avoid unnecessary sensitive data exposure to external models, and align with your privacy and compliance needs."
  },
  {
    question: "How do you measure whether an AI project is successful?",
    answer:
      "We set clear success criteria before development—such as accuracy, time saved, conversion lift, or cost reduction—and evaluate the solution against those metrics during prototyping and after deployment."
  }
];

const AIMachineLearning = () => {
  const [openFaq, setOpenFaq] = useState(0);

  const toggleFaq = (index) => {
    setOpenFaq((current) => (current === index ? -1 : index));
  };

  return (
    <>
      {/* HERO */}
      <section className="aiml-hero">
        <Container>
          <div className="aiml-hero-grid">
            <div className="aiml-hero-content">
              <span className="aiml-tag">AI &amp; MACHINE LEARNING</span>

              <h1>
                Intelligent Solutions
                <br />
                <span className="gradient-text">For Smarter Decisions</span>
              </h1>

              <p>
                Sernite builds practical AI and machine learning solutions that
                automate work, uncover insights from data, and help businesses
                move with greater confidence.
              </p>

              <div className="aiml-hero-actions">
                <Button to="/request-quote">
                  Explore an AI Use Case
                  <FiArrowUpRight />
                </Button>

                <Link to="/contact" className="aiml-secondary-link">
                  Talk to Our Team
                </Link>
              </div>
            </div>

            <div className="aiml-hero-panel">
              <div className="aiml-hero-panel-inner">
                <p className="aiml-panel-label">What we build</p>
                <h3>AI that works in the real world</h3>
                <ul className="aiml-panel-list">
                  <li>
                    <FiCheckCircle />
                    <span>Custom ML models and predictive analytics</span>
                  </li>
                  <li>
                    <FiCheckCircle />
                    <span>Generative AI, RAG, and LLM integrations</span>
                  </li>
                  <li>
                    <FiCheckCircle />
                    <span>AI assistants, vision, and NLP solutions</span>
                  </li>
                  <li>
                    <FiCheckCircle />
                    <span>Model training, deployment, and monitoring</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* INTRODUCTION */}
      <section className="section aiml-intro">
        <Container>
          <div className="aiml-intro-grid">
            <div className="aiml-intro-content">
              <SectionHeading
                subtitle="AI & Machine Learning Services"
                title="Turning Data Into Practical Intelligence"
                description="We help businesses apply AI responsibly to automate routine work, reveal patterns, and make faster, better-informed decisions."
                centered={false}
              />

              <p className="aiml-intro-text">
                AI delivers the most value when it is tied to a clear business
                problem and supported by clean data. At Sernite, we start with
                your goals, validate the use case with a prototype, and build
                solutions that are transparent, measurable, and safe to use.
              </p>

              <p className="aiml-intro-text">
                From integrating large language models into your product to
                training custom predictive models and deploying them reliably,
                we turn experimentation into production-ready intelligence.
              </p>
            </div>

            <div className="aiml-intro-highlight">
              <div className="aiml-highlight-icon">
                <FiCpu />
              </div>
              <h3>From prototype to production</h3>
              <p>
                We pair data engineering, model development, and secure
                deployment so your AI solution stays accurate, governed, and
                useful as your business changes.
              </p>
              <Link to="/services" className="aiml-inline-link">
                Explore All Services <FiArrowUpRight />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* SOLUTIONS OVERVIEW */}
      <section className="section section-light">
        <Container>
          <SectionHeading
            subtitle="Our Solutions"
            title="AI Solutions Built Around Real Needs"
            description="Practical applications of AI and machine learning that improve efficiency, insight, and customer experience."
          />

          <div className="aiml-solutions-grid">
            {solutions.map((solution) => (
              <div className="aiml-solution-card" key={solution.title}>
                <div className="aiml-solution-icon">{solution.icon}</div>
                <h3>{solution.title}</h3>
                <p>{solution.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* AI / ML EXPERTISE */}
      <section className="section">
        <Container>
          <SectionHeading
            subtitle="Our Expertise"
            title="AI & Machine Learning Capabilities"
            description="Full-spectrum AI services covering models, generative AI, conversational systems, analytics, and deployment."
          />

          <div className="aiml-expertise-grid">
            {expertise.map((item) => (
              <div className="aiml-expertise-card" key={item.title}>
                <div className="aiml-expertise-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <ul className="aiml-feature-list">
                  {item.features.map((feature) => (
                    <li key={feature}>
                      <FiCheckCircle />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* TECHNOLOGIES */}
      <section className="section section-light">
        <Container>
          <SectionHeading
            subtitle="Technologies We Use"
            title="Modern AI & Data Stack"
            description="We use proven frameworks, model APIs, and MLOps tooling to build reliable and maintainable AI solutions."
          />

          <div className="aiml-tech-grid">
            {technologies.map((tech) => (
              <div className="aiml-tech-card" key={tech.name}>
                <div className="aiml-tech-icon">{tech.icon}</div>
                <h3>{tech.name}</h3>
                <span>{tech.category}</span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* PROCESS */}
      <section className="section">
        <Container>
          <SectionHeading
            subtitle="Our Process"
            title="Our AI Development Process"
            description="A measured process that validates value early and brings AI safely into production."
          />

          <div className="aiml-process-grid">
            {processSteps.map((step) => (
              <div className="aiml-process-card" key={step.title}>
                <div className="aiml-process-top">
                  <div className="aiml-process-icon">{step.icon}</div>
                  <span className="aiml-process-number">{step.number}</span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* WHY CHOOSE */}
      <section className="section section-light">
        <Container>
          <SectionHeading
            subtitle="Why Choose SERNITE"
            title="Why Choose SERNITE for AI & Machine Learning"
            description="We combine technical depth with pragmatic delivery so AI creates measurable value for your business."
          />

          <div className="aiml-reasons-grid">
            {reasons.map((reason) => (
              <div className="aiml-reason-card" key={reason.title}>
                <div className="aiml-reason-icon">{reason.icon}</div>
                <h3>{reason.title}</h3>
                <p>{reason.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="section">
        <Container>
          <SectionHeading
            subtitle="FAQs"
            title="AI & Machine Learning FAQs"
            description="Common questions about AI strategy, generative AI, data privacy, and deployment."
          />

          <div className="aiml-faq-list">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;

              return (
                <div className={`aiml-faq-item ${isOpen ? "open" : ""}`} key={faq.question}>
                  <button
                    type="button"
                    className="aiml-faq-question"
                    onClick={() => toggleFaq(index)}
                    aria-expanded={isOpen}
                    aria-controls={`aiml-faq-answer-${index}`}
                    id={`aiml-faq-question-${index}`}
                  >
                    <span>{faq.question}</span>
                    {isOpen ? <FiMinus /> : <FiPlus />}
                  </button>

                  <div
                    id={`aiml-faq-answer-${index}`}
                    className="aiml-faq-answer"
                    role="region"
                    aria-labelledby={`aiml-faq-question-${index}`}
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
      <section className="section aiml-cta">
        <Container>
          <div className="aiml-cta-card">
            <div className="aiml-cta-content">
              <span className="aiml-cta-tag">LET&apos;S BUILD WITH AI</span>
              <h2>Ready to turn your data into intelligent action?</h2>
              <p>
                Tell us about your goals and we&apos;ll help you identify and
                build an AI solution that delivers real business value.
              </p>
            </div>

            <div className="aiml-cta-actions">
              <Button to="/request-quote">
                Get a Free Quote
                <FiArrowUpRight />
              </Button>
              <Link to="/contact" className="aiml-cta-secondary">
                Contact Us
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
};

export default AIMachineLearning;
