import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiLayers,
  FiServer,
  FiDatabase,
  FiCloud,
  FiCode,
  FiMonitor,
  FiCheckCircle,
  FiSearch,
  FiPenTool,
  FiTool
} from "react-icons/fi";

import Button from "../../../components/common/Button";
import Container from "../../../components/common/Container";
import SectionHeading from "../../../components/common/SectionHeading";

import { technologies, homeTechnologyLinks } from "./technologyData";
import "./Technologies.css";

const stackCategories = [
  {
    icon: FiMonitor,
    title: "Frontend",
    description:
      "Responsive, accessible interfaces that feel fast and stay consistent with your brand.",
    items: ["React.js", "JavaScript", "HTML5", "CSS3"]
  },
  {
    icon: FiServer,
    title: "Backend & APIs",
    description:
      "Secure services, business logic, and integrations that power web and mobile products.",
    items: ["Node.js", "Express.js", "Python", "Java"]
  },
  {
    icon: FiDatabase,
    title: "Data & Storage",
    description:
      "Flexible document and relational data foundations modeled for real queries and growth.",
    items: ["MongoDB", "PostgreSQL", "Redis", "Cloud Storage"]
  },
  {
    icon: FiCloud,
    title: "Cloud & Tooling",
    description:
      "Reliable deployment, automation, version control, and monitoring for production systems.",
    items: ["AWS", "Docker", "Git", "GitHub"]
  }
];

const approachSteps = [
  {
    number: "01",
    icon: FiSearch,
    title: "Understand the Goal",
    description:
      "We review your product requirements, users, integrations, and existing systems before recommending a stack."
  },
  {
    number: "02",
    icon: FiLayers,
    title: "Choose the Right Fit",
    description:
      "We balance performance, scalability, team familiarity, and long-term maintenance when selecting technologies."
  },
  {
    number: "03",
    icon: FiPenTool,
    title: "Design & Build",
    description:
      "We implement clean architecture, reusable components, secure APIs, and well-modeled data."
  },
  {
    number: "04",
    icon: FiTool,
    title: "Deploy & Evolve",
    description:
      "We automate releases, monitor performance, and help your stack grow alongside your business."
  }
];

const TechnologyOverview = () => {
  const categoryNames = Object.keys(homeTechnologyLinks);

  return (
    <>
      {/* HERO */}
      <section className="techpage-hero">
        <Container>
          <div className="techpage-hero-grid">
            <div className="techpage-hero-content">
              <span className="techpage-tag">TECHNOLOGIES</span>

              <h1>
                Modern Tools.
                <br />
                <span className="gradient-text">Reliable Engineering.</span>
              </h1>

              <p>
                Sernite works with proven frontend, backend, database, and cloud
                technologies to build digital products that are secure,
                scalable, and straightforward to maintain.
              </p>

              <div className="techpage-hero-actions">
                <Button to="/request-quote">
                  Discuss Your Tech Stack
                  <FiArrowUpRight />
                </Button>

                <Link to="/services" className="techpage-secondary-link">
                  Explore Our Services
                </Link>
              </div>
            </div>

            <div className="techpage-hero-panel">
              <div className="techpage-hero-panel-inner">
                <p className="techpage-panel-label">Our core stack</p>
                <h3>Chosen for real-world products</h3>
                <ul className="techpage-panel-list">
                  <li>
                    <FiCheckCircle />
                    <span>MERN Stack and modern React interfaces</span>
                  </li>
                  <li>
                    <FiCheckCircle />
                    <span>Node.js, Python, and Java backend services</span>
                  </li>
                  <li>
                    <FiCheckCircle />
                    <span>MongoDB and cloud-ready data architecture</span>
                  </li>
                  <li>
                    <FiCheckCircle />
                    <span>AWS, Docker, CI/CD, and DevOps automation</span>
                  </li>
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
                subtitle="Technology Expertise"
                title="The Right Stack for Every Business Goal"
                description="We do not push one technology for every problem. We pick proven tools that match your product, your team, and your plans for growth."
                centered={false}
              />

              <p className="techpage-intro-text">
                Every strong digital product rests on thoughtful technology
                choices. From component-based frontends and well-structured APIs
                to flexible databases and automated cloud delivery, each layer
                has to work together cleanly.
              </p>

              <p className="techpage-intro-text">
                Explore how we use each core technology below, or talk with our
                team about the best architecture for your next project.
              </p>
            </div>

            <div className="techpage-intro-highlight">
              <div className="techpage-highlight-icon">
                <FiLayers />
              </div>
              <h3>Built to last and evolve</h3>
              <p>
                We favor readable code, documented patterns, and dependable
                tooling so your product stays easy to update long after launch.
              </p>
              <Link to="/services" className="techpage-inline-link">
                Explore All Services <FiArrowUpRight />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* TECHNOLOGY DETAIL LINKS */}
      <section className="section section-light">
        <Container>
          <SectionHeading
            subtitle="Explore Our Stack"
            title="Core Technologies We Work With"
            description="Take a closer look at how Sernite applies each technology to build reliable products."
          />

          <div className="techpage-stack-grid">
            {technologies.map((technology) => {
              const Icon = technology.capabilities[0].icon;

              return (
                <Link
                  to={`/technologies/${technology.slug}`}
                  className="techpage-stack-card"
                  key={technology.slug}
                >
                  <div className="techpage-stack-icon">
                    <Icon />
                  </div>
                  <h3>{technology.name}</h3>
                  <p>{technology.summary}</p>
                  <span className="techpage-stack-link">
                    Explore {technology.name} <FiArrowUpRight />
                  </span>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      {/* FULL STACK COVERAGE */}
      <section className="section">
        <Container>
          <SectionHeading
            subtitle="Full-Stack Coverage"
            title="Every Layer of Your Product, Covered"
            description="From the browser to the database and cloud infrastructure, we work across the complete technology stack."
          />

          <div className="techpage-solutions-grid">
            {stackCategories.map((category) => {
              const Icon = category.icon;

              return (
                <div className="techpage-solution-card" key={category.title}>
                  <div className="techpage-solution-icon">
                    <Icon />
                  </div>
                  <h3>{category.title}</h3>
                  <p>{category.description}</p>
                  <div className="techpage-category-list">
                    {category.items
                      .filter((item) => categoryNames.includes(item))
                      .map((item) => (
                        <span key={item}>
                          <FiCode />
                          <Link to={homeTechnologyLinks[item]}>{item}</Link>
                        </span>
                      ))}
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* APPROACH */}
      <section className="section section-light">
        <Container>
          <SectionHeading
            subtitle="Our Approach"
            title="How We Choose & Implement Your Stack"
            description="Practical technology decisions grounded in your product requirements, budget, and long-term goals."
          />

          <div className="techpage-process-grid">
            {approachSteps.map((step) => (
              <div className="techpage-process-card" key={step.title}>
                <div className="techpage-process-top">
                  <div className="techpage-process-icon">{step.icon}</div>
                  <span className="techpage-process-number">{step.number}</span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="section techpage-cta">
        <Container>
          <div className="techpage-cta-card">
            <div className="techpage-cta-content">
              <span className="techpage-cta-tag">LET&apos;S BUILD WITH THE RIGHT STACK</span>
              <h2>Not sure which technology fits your project?</h2>
              <p>
                Share your goals with us and we&apos;ll recommend a practical,
                scalable technology plan for your business.
              </p>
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

export default TechnologyOverview;
