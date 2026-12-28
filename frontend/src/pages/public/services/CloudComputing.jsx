import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiCloud,
  FiServer,
  FiUploadCloud,
  FiShield,
  FiDatabase,
  FiGitBranch,
  FiTool,
  FiSearch,
  FiLock,
  FiLayers,
  FiActivity,
  FiCheckCircle,
  FiTrendingUp,
  FiHeadphones,
  FiPlus,
  FiMinus
} from "react-icons/fi";

import Button from "../../../components/common/Button";
import Container from "../../../components/common/Container";
import SectionHeading from "../../../components/common/SectionHeading";

import "./CloudComputing.css";

const solutions = [
  {
    icon: <FiServer />,
    title: "Cloud-Native Infrastructure",
    description:
      "Flexible, scalable environments designed to support modern applications and growing workloads."
  },
  {
    icon: <FiUploadCloud />,
    title: "Seamless Migrations",
    description:
      "Move applications, databases, and data to the cloud with careful planning and minimal disruption."
  },
  {
    icon: <FiShield />,
    title: "Security & Resilience",
    description:
      "Protect workloads with access controls, encryption, monitoring, and reliable recovery plans."
  },
  {
    icon: <FiTool />,
    title: "Automation & DevOps",
    description:
      "Streamline deployments and infrastructure management with repeatable, automated workflows."
  }
];

const expertise = [
  {
    icon: <FiServer />,
    title: "Cloud Infrastructure Solutions",
    description:
      "We design right-sized cloud environments—networks, compute, databases, and access policies—that support your applications today and scale with tomorrow's demands.",
    features: [
      "Architecture planning for scalable workloads",
      "Virtual networks, load balancing, and availability zones",
      "Managed databases and container-ready foundations",
      "Cost-conscious resource sizing"
    ]
  },
  {
    icon: <FiUploadCloud />,
    title: "Cloud Migration Services",
    description:
      "We move existing systems from on-premise or legacy hosting into the cloud using a staged approach that protects data and keeps your business running.",
    features: [
      "Readiness assessment and migration roadmap",
      "Phased application and database migration",
      "Data validation and rollback planning",
      "Post-migration optimization and support"
    ]
  },
  {
    icon: <FiCloud />,
    title: "Cloud Hosting and Deployment",
    description:
      "We deploy and host applications on reliable cloud platforms with automated releases, health checks, and environments built for continuous delivery.",
    features: [
      "Production, staging, and development environments",
      "Automated build and deployment pipelines",
      "Scaling policies and uptime monitoring",
      "Zero-downtime release strategies"
    ]
  },
  {
    icon: <FiShield />,
    title: "Cloud Security and Data Protection",
    description:
      "We embed security into your cloud setup with least-privilege access, encryption, secrets management, and continuous visibility into your environment.",
    features: [
      "Identity and access management (IAM) policies",
      "Encryption in transit and at rest",
      "Secrets management and vulnerability reviews",
      "Audit logging, alerts, and compliance-aware practices"
    ]
  },
  {
    icon: <FiDatabase />,
    title: "Cloud Storage and Backup",
    description:
      "We configure durable object storage, database backups, and disaster recovery plans so your critical information stays safe and recoverable.",
    features: [
      "Scalable object and file storage solutions",
      "Automated scheduled backups and retention policies",
      "Disaster recovery and restore testing",
      "Lifecycle rules to control storage costs"
    ]
  },
  {
    icon: <FiGitBranch />,
    title: "DevOps and Cloud Automation",
    description:
      "We reduce manual work and release friction with infrastructure as code, CI/CD pipelines, and automated monitoring that keeps teams productive.",
    features: [
      "Infrastructure as code with Terraform or similar tools",
      "CI/CD pipelines for consistent deployments",
      "Containerization with Docker and orchestration",
      "Logging, metrics, and proactive alerting"
    ]
  }
];

const providers = [
  {
    icon: <FiCloud />,
    title: "Amazon Web Services (AWS)",
    description:
      "Flexible compute, storage, and managed services for startups and enterprise workloads alike.",
    features: [
      "EC2, S3, RDS, and Lambda",
      "IAM, VPC, and CloudWatch setup",
      "Auto scaling and cost optimization"
    ]
  },
  {
    icon: <FiLayers />,
    title: "Microsoft Azure",
    description:
      "Integrated cloud services well suited to Microsoft-based applications, identity, and enterprise systems.",
    features: [
      "App Service, Azure SQL, and AKS",
      "Microsoft Entra ID integration",
      "Backup, monitoring, and governance"
    ]
  },
  {
    icon: <FiActivity />,
    title: "Google Cloud Platform (GCP)",
    description:
      "Modern infrastructure, data services, and Kubernetes-native tooling for data-driven products.",
    features: [
      "Compute Engine, GKE, and Cloud Storage",
      "BigQuery and data pipeline support",
      "Cloud monitoring and IAM policies"
    ]
  }
];

const technologies = [
  { name: "Docker", category: "Containers", icon: <FiLayers /> },
  { name: "Kubernetes", category: "Orchestration", icon: <FiServer /> },
  { name: "Terraform", category: "Infrastructure as Code", icon: <FiTool /> },
  { name: "CI/CD Pipelines", category: "Automation", icon: <FiGitBranch /> },
  { name: "Linux", category: "Systems", icon: <FiServer /> },
  { name: "Nginx", category: "Web & Proxy", icon: <FiCloud /> },
  { name: "Redis", category: "Caching", icon: <FiDatabase /> },
  { name: "CloudWatch / Monitoring", category: "Observability", icon: <FiActivity /> },
  { name: "IAM & Secrets", category: "Security", icon: <FiLock /> }
];

const processSteps = [
  {
    number: "01",
    icon: <FiSearch />,
    title: "Assess & Plan",
    description:
      "We review your current infrastructure, workloads, security needs, and budget to define a clear cloud strategy."
  },
  {
    number: "02",
    icon: <FiLayers />,
    title: "Architect & Provision",
    description:
      "We design and set up the cloud environment, including networks, compute, storage, access controls, and monitoring."
  },
  {
    number: "03",
    icon: <FiUploadCloud />,
    title: "Migrate & Deploy",
    description:
      "We move or deploy applications with automated pipelines, validate performance, and ensure smooth cutover."
  },
  {
    number: "04",
    icon: <FiTool />,
    title: "Optimize & Support",
    description:
      "We monitor health and costs, apply security improvements, and provide ongoing cloud operations support."
  }
];

const reasons = [
  {
    icon: <FiTrendingUp />,
    title: "Scalable by Design",
    description:
      "We build cloud environments that handle traffic growth and new features without unnecessary re-architecture."
  },
  {
    icon: <FiShield />,
    title: "Security-Minded Setup",
    description:
      "Access control, encryption, and monitoring are built in from day one—not added as an afterthought."
  },
  {
    icon: <FiTool />,
    title: "Automation & Efficiency",
    description:
      "Repeatable infrastructure and deployment workflows reduce manual errors and lower operational effort."
  },
  {
    icon: <FiHeadphones />,
    title: "Ongoing Cloud Partnership",
    description:
      "We stay involved after launch with performance tuning, cost reviews, backups, and technical support."
  }
];

const faqs = [
  {
    question: "Which cloud providers do you work with?",
    answer:
      "We work with Amazon Web Services (AWS), Microsoft Azure, and Google Cloud Platform (GCP), recommending the platform that best fits your applications, team, compliance needs, and budget."
  },
  {
    question: "Can you migrate our existing servers or applications to the cloud?",
    answer:
      "Yes. We assess your current setup, create a phased migration plan, move applications and data carefully, validate everything, and minimize downtime during cutover."
  },
  {
    question: "How do you keep cloud environments secure?",
    answer:
      "We apply least-privilege IAM policies, encryption for data in transit and at rest, secrets management, logging, monitoring, and regular review of security configurations."
  },
  {
    question: "Do you set up CI/CD and automated deployments?",
    answer:
      "Yes. We build automated build and deployment pipelines along with infrastructure as code so releases are consistent, repeatable, and easier to roll back."
  },
  {
    question: "How do you help control cloud costs?",
    answer:
      "We right-size resources, use auto-scaling and storage lifecycle policies, monitor usage, and recommend managed services where they reduce operational overhead."
  }
];

const CloudComputing = () => {
  const [openFaq, setOpenFaq] = useState(0);

  const toggleFaq = (index) => {
    setOpenFaq((current) => (current === index ? -1 : index));
  };

  return (
    <>
      {/* HERO */}
      <section className="clouddev-hero">
        <Container>
          <div className="clouddev-hero-grid">
            <div className="clouddev-hero-content">
              <span className="clouddev-tag">CLOUD COMPUTING</span>

              <h1>
                Cloud Solutions Built
                <br />
                <span className="gradient-text">For Scale &amp; Resilience</span>
              </h1>

              <p>
                Sernite designs, migrates, secures, and manages cloud
                environments that give your business the flexibility to innovate
                and the reliability to grow.
              </p>

              <div className="clouddev-hero-actions">
                <Button to="/request-quote">
                  Plan Your Cloud Move
                  <FiArrowUpRight />
                </Button>

                <Link to="/contact" className="clouddev-secondary-link">
                  Talk to Our Team
                </Link>
              </div>
            </div>

            <div className="clouddev-hero-panel">
              <div className="clouddev-hero-panel-inner">
                <p className="clouddev-panel-label">What we deliver</p>
                <h3>Cloud foundations you can rely on</h3>
                <ul className="clouddev-panel-list">
                  <li>
                    <FiCheckCircle />
                    <span>Scalable cloud infrastructure and hosting</span>
                  </li>
                  <li>
                    <FiCheckCircle />
                    <span>Planned migrations with minimal disruption</span>
                  </li>
                  <li>
                    <FiCheckCircle />
                    <span>Security, backups, and disaster recovery</span>
                  </li>
                  <li>
                    <FiCheckCircle />
                    <span>DevOps automation on AWS, Azure &amp; GCP</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* INTRODUCTION */}
      <section className="section clouddev-intro">
        <Container>
          <div className="clouddev-intro-grid">
            <div className="clouddev-intro-content">
              <SectionHeading
                subtitle="Cloud Computing Services"
                title="Infrastructure That Moves at the Speed of Your Business"
                description="We help businesses adopt the cloud with confidence—building secure, automated, and cost-conscious environments for modern applications."
                centered={false}
              />

              <p className="clouddev-intro-text">
                Moving to the cloud is about more than hosting servers
                elsewhere. Done well, it gives your teams faster delivery,
               elastic capacity, stronger resilience, and better visibility into
                the systems your business depends on.
              </p>

              <p className="clouddev-intro-text">
                From designing a first cloud architecture to migrating legacy
                workloads and automating operations, Sernite acts as a practical
                partner at every stage of your cloud journey.
              </p>
            </div>

            <div className="clouddev-intro-highlight">
              <div className="clouddev-highlight-icon">
                <FiCloud />
              </div>
              <h3>Secure, scalable, cost-aware</h3>
              <p>
                We combine platform expertise with automation and solid
                governance so your cloud stays dependable, protected, and
                efficient as demand changes.
              </p>
              <Link to="/services" className="clouddev-inline-link">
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
            title="Cloud Solutions We Deliver"
            description="Practical cloud services that improve flexibility, strengthen security, and simplify operations."
          />

          <div className="clouddev-solutions-grid">
            {solutions.map((solution) => (
              <div className="clouddev-solution-card" key={solution.title}>
                <div className="clouddev-solution-icon">{solution.icon}</div>
                <h3>{solution.title}</h3>
                <p>{solution.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CLOUD EXPERTISE */}
      <section className="section">
        <Container>
          <SectionHeading
            subtitle="Our Expertise"
            title="Cloud Infrastructure, Migration & Operations"
            description="End-to-end cloud capabilities covering architecture, migration, security, storage, and automation."
          />

          <div className="clouddev-expertise-grid">
            {expertise.map((item) => (
              <div className="clouddev-expertise-card" key={item.title}>
                <div className="clouddev-expertise-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <ul className="clouddev-feature-list">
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

      {/* CLOUD PROVIDERS */}
      <section className="section section-light">
        <Container>
          <SectionHeading
            subtitle="Cloud Platforms"
            title="AWS, Microsoft Azure & Google Cloud Solutions"
            description="We help you choose, configure, and manage the platform that best fits your business and technical goals."
          />

          <div className="clouddev-expertise-grid">
            {providers.map((provider) => (
              <div className="clouddev-expertise-card" key={provider.title}>
                <div className="clouddev-expertise-icon">{provider.icon}</div>
                <h3>{provider.title}</h3>
                <p>{provider.description}</p>
                <ul className="clouddev-feature-list">
                  {provider.features.map((feature) => (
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
      <section className="section">
        <Container>
          <SectionHeading
            subtitle="Technologies We Use"
            title="Modern Cloud & DevOps Tooling"
            description="We use established container, automation, and observability tools to keep cloud environments efficient and maintainable."
          />

          <div className="clouddev-tech-grid">
            {technologies.map((tech) => (
              <div className="clouddev-tech-card" key={tech.name}>
                <div className="clouddev-tech-icon">{tech.icon}</div>
                <h3>{tech.name}</h3>
                <span>{tech.category}</span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* PROCESS */}
      <section className="section section-light">
        <Container>
          <SectionHeading
            subtitle="Our Process"
            title="Our Cloud Implementation Process"
            description="A structured approach that reduces risk and keeps your systems available throughout the journey."
          />

          <div className="clouddev-process-grid">
            {processSteps.map((step) => (
              <div className="clouddev-process-card" key={step.title}>
                <div className="clouddev-process-top">
                  <div className="clouddev-process-icon">{step.icon}</div>
                  <span className="clouddev-process-number">{step.number}</span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* WHY CHOOSE */}
      <section className="section">
        <Container>
          <SectionHeading
            subtitle="Why Choose SERNITE"
            title="Why Choose SERNITE for Cloud Computing"
            description="We bring practical cloud engineering, strong security habits, and ongoing support to every engagement."
          />

          <div className="clouddev-reasons-grid">
            {reasons.map((reason) => (
              <div className="clouddev-reason-card" key={reason.title}>
                <div className="clouddev-reason-icon">{reason.icon}</div>
                <h3>{reason.title}</h3>
                <p>{reason.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="section section-light">
        <Container>
          <SectionHeading
            subtitle="FAQs"
            title="Cloud Computing FAQs"
            description="Common questions about cloud strategy, migration, security, automation, and costs."
          />

          <div className="clouddev-faq-list">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;

              return (
                <div className={`clouddev-faq-item ${isOpen ? "open" : ""}`} key={faq.question}>
                  <button
                    type="button"
                    className="clouddev-faq-question"
                    onClick={() => toggleFaq(index)}
                    aria-expanded={isOpen}
                    aria-controls={`clouddev-faq-answer-${index}`}
                    id={`clouddev-faq-question-${index}`}
                  >
                    <span>{faq.question}</span>
                    {isOpen ? <FiMinus /> : <FiPlus />}
                  </button>

                  <div
                    id={`clouddev-faq-answer-${index}`}
                    className="clouddev-faq-answer"
                    role="region"
                    aria-labelledby={`clouddev-faq-question-${index}`}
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
      <section className="section clouddev-cta">
        <Container>
          <div className="clouddev-cta-card">
            <div className="clouddev-cta-content">
              <span className="clouddev-cta-tag">LET&apos;S BUILD YOUR CLOUD</span>
              <h2>Ready to move your business to the cloud?</h2>
              <p>
                Let&apos;s design a secure, scalable cloud environment that
                supports your applications and your next stage of growth.
              </p>
            </div>

            <div className="clouddev-cta-actions">
              <Button to="/request-quote">
                Get a Free Quote
                <FiArrowUpRight />
              </Button>
              <Link to="/contact" className="clouddev-cta-secondary">
                Contact Us
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
};

export default CloudComputing;
