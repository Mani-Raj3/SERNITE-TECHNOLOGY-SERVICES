import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiShoppingCart,
  FiCode,
  FiMonitor,
  FiCreditCard,
  FiPackage,
  FiPenTool,
  FiLayers,
  FiUsers,
  FiTrendingUp,
  FiServer,
  FiDatabase,
  FiCloud,
  FiCheckCircle,
  FiSearch,
  FiTool,
  FiShield,
  FiHeadphones,
  FiPlus,
  FiMinus
} from "react-icons/fi";

import Button from "../../../components/common/Button";
import Container from "../../../components/common/Container";
import SectionHeading from "../../../components/common/SectionHeading";

import "./Ecommerce.css";

const solutions = [
  {
    icon: <FiShoppingCart />,
    title: "Direct-to-Consumer Stores",
    description:
      "Customer-focused online stores that make browsing, buying, and repeat orders effortless."
  },
  {
    icon: <FiLayers />,
    title: "Multi-Vendor Marketplaces",
    description:
      "Platforms where multiple sellers manage products and orders under one trusted brand."
  },
  {
    icon: <FiMonitor />,
    title: "B2B & Wholesale Portals",
    description:
      "Catalog-driven portals with account pricing, bulk ordering, and quote-friendly workflows."
  },
  {
    icon: <FiTool />,
    title: "Store Upgrades",
    description:
      "Performance improvements, checkout optimization, and feature additions for existing stores."
  }
];

const expertise = [
  {
    icon: <FiCode />,
    title: "Custom E-commerce Website Development",
    description:
      "We build tailored e-commerce platforms around your catalog, pricing rules, and customer journey when off-the-shelf themes are not enough.",
    features: [
      "Custom storefront architecture and workflows",
      "Flexible catalog, pricing, and promotion rules",
      "Integrations with ERP, CRM, and fulfillment tools",
      "Scalable foundations for growing product lines"
    ]
  },
  {
    icon: <FiMonitor />,
    title: "Online Store Development",
    description:
      "We launch polished online stores that present products clearly, build buyer confidence, and convert visitors into customers on every device.",
    features: [
      "Responsive product, category, and collection pages",
      "Product variants, options, and rich media",
      "Reviews, wishlists, and related-product suggestions",
      "Brand-aligned storefront design and content structure"
    ]
  },
  {
    icon: <FiShoppingCart />,
    title: "Shopping Cart and Checkout Integration",
    description:
      "We streamline the path from cart to order with clear totals, flexible shipping and tax rules, coupons, and fewer steps to complete purchase.",
    features: [
      "Persistent carts and guest or account checkout",
      "Shipping zones, rates, and tax calculation",
      "Discount codes, gifts, and order notes",
      "Abandoned-cart recovery and checkout analytics"
    ]
  },
  {
    icon: <FiCreditCard />,
    title: "Payment Gateway Integration",
    description:
      "We connect secure payment providers and local payment methods so customers can pay comfortably and transactions are recorded reliably.",
    features: [
      "Card, wallet, and region-specific payment methods",
      "Secure tokenization and webhook verification",
      "Refunds, partial refunds, and payment status handling",
      "Fraud checks and reconciliation-ready records"
    ]
  },
  {
    icon: <FiPackage />,
    title: "Product and Inventory Management",
    description:
      "We organize products, variants, stock levels, and suppliers so your catalog stays accurate across every sales channel.",
    features: [
      "SKU, variant, and barcode management",
      "Real-time stock tracking and low-stock alerts",
      "Bulk import/export and supplier synchronization",
      "Multi-warehouse and channel inventory alignment"
    ]
  },
  {
    icon: <FiPenTool />,
    title: "E-commerce UI/UX Design",
    description:
      "We design shopping experiences that make product discovery simple, build trust at checkout, and reduce friction on mobile and desktop.",
    features: [
      "Conversion-focused product and category layouts",
      "Clear filtering, search, and comparison flows",
      "Mobile-first checkout and account interfaces",
      "Accessible design aligned with your brand"
    ]
  },
  {
    icon: <FiLayers />,
    title: "Multi-Vendor Marketplace Development",
    description:
      "We build marketplace platforms with seller onboarding, storefronts, commission rules, and separated vendor dashboards.",
    features: [
      "Vendor registration, approval, and profiles",
      "Vendor product and order management panels",
      "Commission, payout, and settlement tracking",
      "Admin moderation and dispute-ready order records"
    ]
  },
  {
    icon: <FiUsers />,
    title: "Order and Customer Management",
    description:
      "We give your team clear tools to manage the full order lifecycle and support customers from purchase through delivery and returns.",
    features: [
      "Order status workflow and fulfillment tracking",
      "Customer accounts, addresses, and order history",
      "Returns, exchanges, and refund workflows",
      "Notifications, invoicing, and support integrations"
    ]
  },
  {
    icon: <FiTrendingUp />,
    title: "E-commerce SEO and Performance Optimization",
    description:
      "We improve discoverability and speed so more shoppers find your store and enjoy a fast, dependable buying experience.",
    features: [
      "SEO-friendly URLs, schema, and product metadata",
      "Fast loading with caching, image optimization, and CDN",
      "Core Web Vitals and mobile performance tuning",
      "Analytics, conversion tracking, and reporting"
    ]
  }
];

const technologies = [
  { name: "Shopify", category: "Hosted Storefront", icon: <FiShoppingCart /> },
  { name: "WooCommerce", category: "WordPress E-commerce", icon: <FiLayers /> },
  { name: "Adobe Commerce", category: "Enterprise Platform", icon: <FiMonitor /> },
  { name: "React / Next.js", category: "Custom Storefront", icon: <FiCode /> },
  { name: "Node.js & Express", category: "Backend Services", icon: <FiServer /> },
  { name: "Stripe / PayPal", category: "Payments", icon: <FiCreditCard /> },
  { name: "PostgreSQL / MongoDB", category: "Catalog & Orders", icon: <FiDatabase /> },
  { name: "Cloud & CDN", category: "Hosting & Speed", icon: <FiCloud /> },
  { name: "SEO & Analytics", category: "Growth & Insights", icon: <FiTrendingUp /> }
];

const processSteps = [
  {
    number: "01",
    icon: <FiSearch />,
    title: "Discover & Plan",
    description:
      "We map your catalog, customer journey, integrations, and fulfillment needs to choose the right store architecture."
  },
  {
    number: "02",
    icon: <FiPenTool />,
    title: "Design & Prototype",
    description:
      "We design product, cart, and checkout flows that make browsing and buying intuitive on every screen."
  },
  {
    number: "03",
    icon: <FiCode />,
    title: "Build & Integrate",
    description:
      "We develop the store, connect payments, inventory, shipping, and business systems, and test end-to-end orders."
  },
  {
    number: "04",
    icon: <FiTool />,
    title: "Launch & Grow",
    description:
      "We launch with SEO and performance checks, then support promotions, analytics, and continuous improvements."
  }
];

const reasons = [
  {
    icon: <FiShield />,
    title: "Secure Transactions",
    description:
      "We follow secure checkout practices, trusted gateways, and careful handling of customer and order data."
  },
  {
    icon: <FiTrendingUp />,
    title: "Built to Convert",
    description:
      "We focus on clear product discovery, fast checkout, and performance that turns visits into sales."
  },
  {
    icon: <FiLayers />,
    title: "Flexible Integrations",
    description:
      "We connect payments, shipping, inventory, CRM, and ERP tools so operations stay synchronized."
  },
  {
    icon: <FiHeadphones />,
    title: "Support Beyond Launch",
    description:
      "We help with campaigns, new features, store updates, and optimization as your business scales."
  }
];

const faqs = [
  {
    question: "Do you build custom stores or work with platforms like Shopify?",
    answer:
      "Both. We recommend the right approach based on your catalog, workflows, integrations, and budget—whether that is a customized Shopify or WooCommerce store or a fully tailored e-commerce platform."
  },
  {
    question: "Can you integrate payment gateways and shipping providers?",
    answer:
      "Yes. We integrate common payment gateways, wallet options, shipping rate providers, tax tools, and order fulfillment services with secure webhook handling."
  },
  {
    question: "Do you develop multi-vendor marketplaces?",
    answer:
      "Yes. We build marketplace platforms with vendor onboarding, individual seller dashboards, product approval, commission rules, and admin oversight."
  },
  {
    question: "How do you help with inventory and order management?",
    answer:
      "We implement SKU and variant tracking, stock synchronization, order status workflows, returns handling, and integrations with internal systems or warehouses."
  },
  {
    question: "Will the store be mobile-friendly and optimized for SEO?",
    answer:
      "Yes. Every store is built responsive with SEO-friendly product structure, clean metadata, fast loading, and analytics-ready tracking."
  }
];

const Ecommerce = () => {
  const [openFaq, setOpenFaq] = useState(0);

  const toggleFaq = (index) => {
    setOpenFaq((current) => (current === index ? -1 : index));
  };

  return (
    <>
      {/* HERO */}
      <section className="ecom-hero">
        <Container>
          <div className="ecom-hero-grid">
            <div className="ecom-hero-content">
              <span className="ecom-tag">E-COMMERCE DEVELOPMENT</span>

              <h1>
                Online Stores That
                <br />
                <span className="gradient-text">Turn Browsers Into Buyers</span>
              </h1>

              <p>
                Sernite builds secure, fast, and easy-to-manage e-commerce
                platforms that deliver great shopping experiences and help your
                business sell more effectively online.
              </p>

              <div className="ecom-hero-actions">
                <Button to="/request-quote">
                  Start Your Online Store
                  <FiArrowUpRight />
                </Button>

                <Link to="/contact" className="ecom-secondary-link">
                  Talk to Our Team
                </Link>
              </div>
            </div>

            <div className="ecom-hero-panel">
              <div className="ecom-hero-panel-inner">
                <p className="ecom-panel-label">What we build</p>
                <h3>Complete commerce, end to end</h3>
                <ul className="ecom-panel-list">
                  <li>
                    <FiCheckCircle />
                    <span>Custom stores and multi-vendor marketplaces</span>
                  </li>
                  <li>
                    <FiCheckCircle />
                    <span>Secure checkout and payment integrations</span>
                  </li>
                  <li>
                    <FiCheckCircle />
                    <span>Inventory, order, and customer management</span>
                  </li>
                  <li>
                    <FiCheckCircle />
                    <span>SEO, speed, and analytics optimization</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* INTRODUCTION */}
      <section className="section ecom-intro">
        <Container>
          <div className="ecom-intro-grid">
            <div className="ecom-intro-content">
              <SectionHeading
                subtitle="E-commerce Development Services"
                title="A Smooth Shopping Experience From First Click to Delivery"
                description="We build online stores that make selling simpler for your team and buying easier for your customers."
                centered={false}
              />

              <p className="ecom-intro-text">
                A successful online store depends on more than attractive product
                pages. It needs reliable checkout, accurate inventory, clear
                order tracking, fast performance, and integrations that keep
                your operations running smoothly.
              </p>

              <p className="ecom-intro-text">
                At Sernite, we design and develop commerce solutions around the
                way you actually sell—whether you need a focused brand store, a
                B2B catalog, or a full multi-vendor marketplace.
              </p>
            </div>

            <div className="ecom-intro-highlight">
              <div className="ecom-highlight-icon">
                <FiShoppingCart />
              </div>
              <h3>Commerce built for growth</h3>
              <p>
                From product discovery and payments to fulfillment and repeat
                purchases, we connect every part of the buying journey with
                practical, dependable technology.
              </p>
              <Link to="/services" className="ecom-inline-link">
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
            title="E-commerce Solutions We Deliver"
            description="Flexible commerce platforms designed for different business models and stages of growth."
          />

          <div className="ecom-solutions-grid">
            {solutions.map((solution) => (
              <div className="ecom-solution-card" key={solution.title}>
                <div className="ecom-solution-icon">{solution.icon}</div>
                <h3>{solution.title}</h3>
                <p>{solution.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* E-COMMERCE EXPERTISE */}
      <section className="section">
        <Container>
          <SectionHeading
            subtitle="Our Expertise"
            title="E-commerce Development Capabilities"
            description="Practical functionality and integrations covering storefronts, checkout, catalogs, marketplaces, and growth."
          />

          <div className="ecom-expertise-grid">
            {expertise.map((item) => (
              <div className="ecom-expertise-card" key={item.title}>
                <div className="ecom-expertise-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <ul className="ecom-feature-list">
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

      {/* TECHNOLOGIES & PLATFORMS */}
      <section className="section section-light">
        <Container>
          <SectionHeading
            subtitle="Technologies & Platforms"
            title="Platforms and Tools We Work With"
            description="We select the storefront platform, payment stack, and infrastructure that best match your business needs."
          />

          <div className="ecom-tech-grid">
            {technologies.map((tech) => (
              <div className="ecom-tech-card" key={tech.name}>
                <div className="ecom-tech-icon">{tech.icon}</div>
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
            title="Our E-commerce Development Process"
            description="A clear process that takes your store from product planning to a fast, reliable launch."
          />

          <div className="ecom-process-grid">
            {processSteps.map((step) => (
              <div className="ecom-process-card" key={step.title}>
                <div className="ecom-process-top">
                  <div className="ecom-process-icon">{step.icon}</div>
                  <span className="ecom-process-number">{step.number}</span>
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
            title="Why Choose SERNITE for E-commerce Development"
            description="We combine commerce know-how, clean engineering, and ongoing partnership to help your store grow."
          />

          <div className="ecom-reasons-grid">
            {reasons.map((reason) => (
              <div className="ecom-reason-card" key={reason.title}>
                <div className="ecom-reason-icon">{reason.icon}</div>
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
            title="E-commerce Development FAQs"
            description="Common questions about platforms, payments, inventory, marketplaces, and optimization."
          />

          <div className="ecom-faq-list">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;

              return (
                <div className={`ecom-faq-item ${isOpen ? "open" : ""}`} key={faq.question}>
                  <button
                    type="button"
                    className="ecom-faq-question"
                    onClick={() => toggleFaq(index)}
                    aria-expanded={isOpen}
                    aria-controls={`ecom-faq-answer-${index}`}
                    id={`ecom-faq-question-${index}`}
                  >
                    <span>{faq.question}</span>
                    {isOpen ? <FiMinus /> : <FiPlus />}
                  </button>

                  <div
                    id={`ecom-faq-answer-${index}`}
                    className="ecom-faq-answer"
                    role="region"
                    aria-labelledby={`ecom-faq-question-${index}`}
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
      <section className="section ecom-cta">
        <Container>
          <div className="ecom-cta-card">
            <div className="ecom-cta-content">
              <span className="ecom-cta-tag">LET&apos;S GROW YOUR ONLINE SALES</span>
              <h2>Ready to launch or upgrade your online store?</h2>
              <p>
                Tell us about your products and goals, and we&apos;ll help you
                build an e-commerce experience built to sell and scale.
              </p>
            </div>

            <div className="ecom-cta-actions">
              <Button to="/request-quote">
                Get a Free Quote
                <FiArrowUpRight />
              </Button>
              <Link to="/contact" className="ecom-cta-secondary">
                Contact Us
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
};

export default Ecommerce;
