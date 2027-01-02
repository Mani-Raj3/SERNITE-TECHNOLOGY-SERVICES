import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiCheckCircle,
  FiSearch,
  FiPenTool,
  FiCode,
  FiTool,
  FiLayers
} from "react-icons/fi";

import Button from "../../../components/common/Button";
import Container from "../../../components/common/Container";
import SectionHeading from "../../../components/common/SectionHeading";
import apiClient from "../../../utils/apiClient";

import { blogCategories, blogPosts as staticBlogPosts, normalizeBlogPost } from "./blogData";
import "./Blog.css";

const approachSteps = [
  {
    number: "01",
    icon: FiSearch,
    title: "Practical Questions",
    description:
      "We write about decisions and challenges teams actually face when planning, building, and scaling software."
  },
  {
    number: "02",
    icon: FiPenTool,
    title: "Experience-Led",
    description:
      "Articles reflect the engineering, design, and delivery practices we use in real projects."
  },
  {
    number: "03",
    icon: FiCode,
    title: "Actionable Detail",
    description:
      "Each post includes checklists and takeaways readers can apply immediately to their own products."
  },
  {
    number: "04",
    icon: FiTool,
    title: "Continuously Useful",
    description:
      "We focus on durable fundamentals rather than short-lived trends that date quickly."
  }
];

const Blog = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [posts, setPosts] = useState(() => staticBlogPosts.map((post) => normalizeBlogPost(post)).filter(Boolean));
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    const loadPosts = async () => {
      setLoading(true);
      setError("");
      try {
        const response = await apiClient.get("/blogs");
        const apiPosts = Array.isArray(response?.data?.data) ? response.data.data : [];
        if (cancelled) return;

        if (apiPosts.length > 0) {
          setPosts(apiPosts.map((post) => normalizeBlogPost(post)).filter(Boolean));
        } else {
          // Keep existing static content when no published posts exist yet.
          setPosts(staticBlogPosts.map((post) => normalizeBlogPost(post)).filter(Boolean));
        }
      } catch (err) {
        if (cancelled) return;
        // Fallback to static content so the page remains useful if API is unavailable.
        setPosts(staticBlogPosts.map((post) => normalizeBlogPost(post)).filter(Boolean));
        setError(err?.message || "Unable to load latest blog posts right now.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    loadPosts();
    return () => {
      cancelled = true;
    };
  }, []);

  const featuredPost = useMemo(() => posts.find((post) => post.featured) || posts[0] || null, [posts]);

  const filteredPosts = useMemo(() => {
    const visible = posts.filter((post) => post?.slug && post.slug !== featuredPost?.slug);
    if (activeCategory === "All") return visible;
    return visible.filter((post) => post.category === activeCategory);
  }, [posts, activeCategory, featuredPost]);

  const FeaturedIcon = featuredPost?.icon || FiLayers;

  return (
    <>
      {/* HERO */}
      <section className="blog-hero">
        <Container>
          <div className="blog-hero-grid">
            <div className="blog-hero-content">
              <span className="blog-tag">SERNITE INSIGHTS</span>

              <h1>
                Ideas for Building
                <br />
                <span className="gradient-text">Better Digital Products</span>
              </h1>

              <p>
                Practical articles on web engineering, architecture, cloud
                delivery, and product strategy—written by the SERNITE team for
                businesses and builders.
              </p>

              <div className="blog-hero-actions">
                <Button to="/request-quote">
                  Discuss Your Project
                  <FiArrowUpRight />
                </Button>

                <Link to="/services" className="blog-secondary-link">
                  Explore Our Services
                </Link>
              </div>
            </div>

            <div className="blog-hero-panel">
              <div className="blog-hero-panel-inner">
                <p className="blog-panel-label">What you will find</p>
                <h3>Clear thinking, practical guidance</h3>
                <ul className="blog-panel-list">
                  <li>
                    <FiCheckCircle />
                    <span>Architecture and technology selection guides</span>
                  </li>
                  <li>
                    <FiCheckCircle />
                    <span>Security, performance, and accessibility practices</span>
                  </li>
                  <li>
                    <FiCheckCircle />
                    <span>Cloud delivery and applied AI insights</span>
                  </li>
                  <li>
                    <FiCheckCircle />
                    <span>Filterable articles across four topics</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* INTRODUCTION */}
      <section className="section blog-intro">
        <Container>
          <div className="blog-intro-grid">
            <div className="blog-intro-content">
              <SectionHeading
                subtitle="The SERNITE Blog"
                title="Notes From Real Engineering Work"
                description="We share what we learn while designing and delivering web, mobile, cloud, and AI solutions—without unnecessary jargon."
                centered={false}
              />

              <p className="blog-intro-text">
                Good software decisions come from understanding trade-offs, not
                chasing trends. These articles break down the choices behind
                maintainable architectures, dependable APIs, thoughtful
                interfaces, and practical automation.
              </p>

              <p className="blog-intro-text">
                Browse by topic below and open any article for a full read, key
                takeaways, and related posts.
              </p>
            </div>

            <div className="blog-intro-highlight">
              <div className="blog-highlight-icon">
                <FiLayers />
              </div>
              <h3>Written for builders</h3>
              <p>
                Whether you are planning a new product or improving an existing
                one, our goal is to give you clear, usable guidance you can
                bring to your next decision.
              </p>
              <Link to="/technologies" className="blog-inline-link">
                Explore Our Technologies <FiArrowUpRight />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* FEATURED POST */}
      {activeCategory === "All" && featuredPost && (
        <section className="section section-light">
          <Container>
            <SectionHeading
              subtitle="Featured Article"
              title="Start With This Read"
              description="A practical framework for choosing a technology stack that fits your product and team."
            />

            <Link to={`/blog/${featuredPost.slug}`} className="blog-featured-card">
              <div className={`blog-featured-preview blog-accent-${featuredPost.accent || "blue"}`}>
                <div className="blog-preview-top">
                  <div className="blog-preview-icon">
                    <FeaturedIcon />
                  </div>
                  <span className="blog-preview-tag">{featuredPost.category}</span>
                </div>
                <div className="blog-preview-lines" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
              </div>

              <div className="blog-featured-body">
                <span className="blog-featured-badge">Featured</span>
                <h3>{featuredPost.title}</h3>
                <p>{featuredPost.excerpt}</p>
                <div className="blog-featured-meta">
                  <span>{featuredPost.authorName || "SERNITE Team"}</span>
                  <span>•</span>
                  <span>{featuredPost.date}</span>
                  <span>•</span>
                  <span>{featuredPost.readTime}</span>
                </div>
                <span className="blog-featured-link">
                  Read Article <FiArrowUpRight />
                </span>
              </div>
            </Link>
          </Container>
        </section>
      )}

      {/* ARTICLES & CATEGORY FILTER */}
      <section className="section">
        <Container>
          <SectionHeading
            subtitle="Latest Articles"
            title="Explore Our Blog by Category"
            description="Filter the articles below or open any post to read the full guide."
          />

          <div className="blog-filter-bar" role="group" aria-label="Filter articles by category">
            {blogCategories.map((category) => (
              <button
                type="button"
                className={`blog-filter-btn ${activeCategory === category ? "active" : ""}`}
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
                key={category}
              >
                {category}
              </button>
            ))}
          </div>

          {loading && <p className="blog-newsletter-note" role="status">Loading articles...</p>}
          {!loading && error && <p className="blog-newsletter-note" role="status">{error} Showing available articles.</p>}

          <div className="blog-grid">
            {filteredPosts.map((post) => {
              const Icon = post.icon || FiLayers;

              return (
                <Link to={`/blog/${post.slug}`} className="blog-card" key={post.slug || post.id || post.title}>
                  <div className={`blog-card-preview blog-accent-${post.accent || "blue"}`}>
                    <div className="blog-preview-top">
                      <div className="blog-preview-icon">
                        <Icon />
                      </div>
                      <span className="blog-preview-tag">{post.category}</span>
                    </div>
                    <div className="blog-preview-lines" aria-hidden="true">
                      <span />
                      <span />
                      <span />
                    </div>
                  </div>

                  <div className="blog-card-body">
                    <div className="blog-card-meta">
                      <span>{post.date}</span>
                      <span>•</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h3>{post.title}</h3>
                    <p>{post.excerpt}</p>
                    <span className="blog-card-link">
                      Read Article <FiArrowUpRight />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          {!loading && filteredPosts.length === 0 && (
            <p className="blog-newsletter-note" role="status">No articles found for this category yet.</p>
          )}

          <p className="blog-newsletter-note">
            {filteredPosts.length} article{filteredPosts.length === 1 ? "" : "s"}
            {activeCategory === "All" ? " shown alongside the featured article above" : ` in ${activeCategory}`}.
          </p>
        </Container>
      </section>

      {/* HOW WE SHARE KNOWLEDGE */}
      <section className="section section-light">
        <Container>
          <SectionHeading
            subtitle="Our Editorial Approach"
            title="Useful Content, Not Filler"
            description="Every article is written to help readers make clearer technical and product decisions."
          />

          <div className="blog-process-grid">
            {approachSteps.map((step) => {
              const Icon = step.icon;
              return (
                <div className="blog-process-card" key={step.title}>
                  <div className="blog-process-top">
                    <div className="blog-process-icon">
                      <Icon />
                    </div>
                    <span className="blog-process-number">{step.number}</span>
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
      <section className="section blog-cta">
        <Container>
          <div className="blog-cta-card">
            <div className="blog-cta-content">
              <span className="blog-cta-tag">LET&apos;S PUT IDEAS INTO PRACTICE</span>
              <h2>Have a project these ideas can help with?</h2>
              <p>
                Tell us what you are building and SERNITE will help you turn the
                right architecture and practices into a working product.
              </p>
            </div>

            <div className="blog-cta-actions">
              <Button to="/request-quote">
                Get a Free Quote
                <FiArrowUpRight />
              </Button>
              <Link to="/contact" className="blog-cta-secondary">
                Contact Us
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
};

export default Blog;
