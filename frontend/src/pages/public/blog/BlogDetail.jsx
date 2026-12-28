import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiCheckCircle,
  FiClock,
  FiCalendar,
  FiTag,
  FiLayers
} from "react-icons/fi";

import Button from "../../../components/common/Button";
import Container from "../../../components/common/Container";
import SectionHeading from "../../../components/common/SectionHeading";

import ComingSoon from "../ComingSoon";
import { blogPosts, getBlogPost } from "./blogData";
import "./Blog.css";

const BlogDetail = ({ slug }) => {
  const post = getBlogPost(slug);

  if (!post) {
    return <ComingSoon />;
  }

  const currentIndex = blogPosts.findIndex((item) => item.slug === slug);
  const previousPost = currentIndex > 0 ? blogPosts[currentIndex - 1] : null;
  const nextPost =
    currentIndex < blogPosts.length - 1 ? blogPosts[currentIndex + 1] : null;
  const relatedPosts = post.relatedSlugs
    .map((relatedSlug) => getBlogPost(relatedSlug))
    .filter(Boolean)
    .slice(0, 3);
  const fallbackRelated = blogPosts
    .filter(
      (item) =>
        item.slug !== slug &&
        item.category === post.category &&
        !relatedPosts.some((related) => related.slug === item.slug)
    )
    .slice(0, 3 - relatedPosts.length);
  const displayRelated = [...relatedPosts, ...fallbackRelated];
  const HeroIcon = post.icon;

  return (
    <>
      {/* HERO */}
      <section className="blog-study-hero">
        <Container>
          <div className="blog-hero-grid">
            <div className="blog-hero-content">
              <span className="blog-tag">{post.category.toUpperCase()}</span>

              <h1>{post.title}</h1>

              <p>{post.excerpt}</p>

              <div className="blog-article-meta">
                <span>SERNITE Team</span>
                <span>•</span>
                <span>
                  <FiCalendar /> {post.date}
                </span>
                <span>•</span>
                <span>
                  <FiClock /> {post.readTime}
                </span>
              </div>

              <div className="blog-hero-actions">
                <Button to="/request-quote">
                  Discuss Your Project
                  <FiArrowUpRight />
                </Button>

                <Link to="/blog" className="blog-secondary-link">
                  Back to Blog
                </Link>
              </div>
            </div>

            <div className="blog-hero-panel">
              <div className="blog-hero-panel-inner">
                <p className="blog-panel-label">In this article</p>
                <div
                  className={`blog-card-preview blog-accent-${post.accent}`}
                  style={{ minHeight: 120, marginBottom: 20, borderRadius: 14 }}
                >
                  <div className="blog-preview-top">
                    <div className="blog-preview-icon">
                      <HeroIcon />
                    </div>
                    <span className="blog-preview-tag">{post.category}</span>
                  </div>
                </div>
                <h3>{post.sections.length} practical sections</h3>
                <ul className="blog-panel-list">
                  {post.sections.map((section) => (
                    <li key={section.heading}>
                      <FiCheckCircle />
                      <span>{section.heading}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ARTICLE CONTENT */}
      <section className="section">
        <Container>
          <div className="blog-article-content">
            <p className="blog-article-lead">{post.intro}</p>

            {post.sections.map((section) => (
              <div className="blog-article-section" key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {section.bullets && (
                  <ul className="blog-article-list">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>
                        <FiCheckCircle />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}

            <div className="blog-takeaways">
              <h2>Key Takeaways</h2>
              <ul>
                {post.takeaways.map((takeaway) => (
                  <li key={takeaway}>
                    <FiCheckCircle />
                    <span>{takeaway}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="blog-tag-list" aria-label="Article topics">
              {post.tags.map((tag) => (
                <span key={tag}>
                  <FiTag /> {tag}
                </span>
              ))}
            </div>

            <div className="blog-author-card">
              <div className="blog-author-avatar" aria-hidden="true">
                S
              </div>
              <div>
                <h3>SERNITE Engineering Team</h3>
                <p>
                  We design and build web, mobile, cloud, and AI solutions for
                  growing businesses, sharing practical lessons from real
                  delivery work.
                </p>
              </div>
            </div>

            <div className="blog-study-nav">
              {previousPost ? (
                <Link to={`/blog/${previousPost.slug}`}>
                  <FiArrowUpRight /> Previous: {previousPost.title}
                </Link>
              ) : (
                <Link to="/blog">All Articles</Link>
              )}
              {nextPost ? (
                <Link to={`/blog/${nextPost.slug}`}>
                  Next: {nextPost.title} <FiArrowUpRight />
                </Link>
              ) : (
                <Link to="/blog">All Articles</Link>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* RELATED POSTS */}
      <section className="section section-light">
        <Container>
          <SectionHeading
            subtitle="Keep Reading"
            title="Related Articles"
            description="More practical guides from the SERNITE blog."
          />

          <div className="blog-related-grid">
            {displayRelated.map((related) => {
              const Icon = related.icon;

              return (
                <Link
                  to={`/blog/${related.slug}`}
                  className="blog-card"
                  key={related.slug}
                >
                  <div
                    className={`blog-card-preview blog-accent-${related.accent}`}
                  >
                    <div className="blog-preview-top">
                      <div className="blog-preview-icon">
                        <Icon />
                      </div>
                      <span className="blog-preview-tag">
                        {related.category}
                      </span>
                    </div>
                  </div>
                  <div className="blog-card-body">
                    <div className="blog-card-meta">
                      <span>{related.date}</span>
                      <span>•</span>
                      <span>{related.readTime}</span>
                    </div>
                    <h3>{related.title}</h3>
                    <p>{related.excerpt}</p>
                    <span className="blog-card-link">
                      Read Article <FiArrowUpRight />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="blog-newsletter-note">
            <Link to="/blog" className="blog-card-link">
              <FiLayers /> Browse All Articles <FiArrowUpRight />
            </Link>
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="section blog-cta">
        <Container>
          <div className="blog-cta-card">
            <div className="blog-cta-content">
              <span className="blog-cta-tag">LET&apos;S BUILD TOGETHER</span>
              <h2>{post.ctaHeading}</h2>
              <p>{post.ctaText}</p>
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

export default BlogDetail;
