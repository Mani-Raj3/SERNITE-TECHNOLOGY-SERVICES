import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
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
import apiClient from "../../../utils/apiClient";

import ComingSoon from "../ComingSoon";
import { blogPosts as staticBlogPosts, getBlogPost, normalizeBlogPost } from "./blogData";
import "./Blog.css";

const BlogDetail = ({ slug: slugProp }) => {
  const params = useParams();
  const slug = slugProp || params.slug || "";
  const fallbackPost = useMemo(() => {
    const found = getBlogPost(slug);
    return found ? normalizeBlogPost(found) : null;
  }, [slug]);

  const [post, setPost] = useState(fallbackPost);
  const [allPosts, setAllPosts] = useState(() =>
    staticBlogPosts.map((item) => normalizeBlogPost(item)).filter(Boolean)
  );
  const [loading, setLoading] = useState(!fallbackPost);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      setLoading(true);
      setNotFound(false);

      try {
        const [detailRes, listRes] = await Promise.allSettled([
          apiClient.get(`/blogs/${encodeURIComponent(slug)}`),
          apiClient.get("/blogs")
        ]);

        if (cancelled) return;

        if (listRes.status === "fulfilled") {
          const list = Array.isArray(listRes.value?.data?.data) ? listRes.value.data.data : [];
          if (list.length > 0) {
            setAllPosts(list.map((item) => normalizeBlogPost(item)).filter(Boolean));
          }
        }

        if (detailRes.status === "fulfilled") {
          const apiPost = detailRes.value?.data?.data;
          if (apiPost) {
            setPost(normalizeBlogPost(apiPost));
            setLoading(false);
            return;
          }
        }

        // Fallback to static content when API has no published post or is unavailable.
        if (fallbackPost) {
          setPost(fallbackPost);
          setNotFound(false);
        } else {
          setPost(null);
          setNotFound(true);
        }
      } catch (_error) {
        if (cancelled) return;
        if (fallbackPost) {
          setPost(fallbackPost);
          setNotFound(false);
        } else {
          setPost(null);
          setNotFound(true);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    if (slug) {
      load();
    } else {
      setPost(null);
      setNotFound(true);
      setLoading(false);
    }

    return () => {
      cancelled = true;
    };
  }, [slug, fallbackPost]);

  if (loading && !post) {
    return (
      <section className="section">
        <Container>
          <p className="blog-newsletter-note" role="status">Loading article...</p>
        </Container>
      </section>
    );
  }

  if ((notFound && !post) || !post) {
    return <ComingSoon />;
  }

  const currentIndex = allPosts.findIndex((item) => item.slug === slug);
  const previousPost = currentIndex > 0 ? allPosts[currentIndex - 1] : null;
  const nextPost =
    currentIndex >= 0 && currentIndex < allPosts.length - 1 ? allPosts[currentIndex + 1] : null;

  const relatedPosts = (post.relatedSlugs || [])
    .map((relatedSlug) => allPosts.find((item) => item.slug === relatedSlug) || getBlogPost(relatedSlug))
    .filter(Boolean)
    .map((item) => normalizeBlogPost(item))
    .slice(0, 3);

  const fallbackRelated = allPosts
    .filter(
      (item) =>
        item.slug !== slug &&
        item.category === post.category &&
        !relatedPosts.some((related) => related.slug === item.slug)
    )
    .slice(0, 3 - relatedPosts.length);

  const displayRelated = [...relatedPosts, ...fallbackRelated];
  const HeroIcon = post.icon || FiLayers;

  return (
    <>
      {/* HERO */}
      <section className="blog-study-hero">
        <Container>
          <div className="blog-hero-grid">
            <div className="blog-hero-content">
              <span className="blog-tag">{String(post.category || "Blog").toUpperCase()}</span>

              <h1>{post.title}</h1>

              <p>{post.excerpt}</p>

              <div className="blog-article-meta">
                <span>{post.authorName || "SERNITE Team"}</span>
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
                  className={`blog-card-preview blog-accent-${post.accent || "blue"}`}
                  style={{ minHeight: 120, marginBottom: 20, borderRadius: 14 }}
                >
                  <div className="blog-preview-top">
                    <div className="blog-preview-icon">
                      <HeroIcon />
                    </div>
                    <span className="blog-preview-tag">{post.category}</span>
                  </div>
                </div>
                <h3>{(post.sections || []).length} practical sections</h3>
                <ul className="blog-panel-list">
                  {(post.sections || []).map((section) => (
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
            <p className="blog-article-lead">{post.intro || post.excerpt}</p>

            {(post.sections || []).map((section) => (
              <div className="blog-article-section" key={section.heading}>
                <h2>{section.heading}</h2>
                {(section.paragraphs || []).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {Array.isArray(section.bullets) && section.bullets.length > 0 && (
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

            {Array.isArray(post.takeaways) && post.takeaways.length > 0 && (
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
            )}

            {Array.isArray(post.tags) && post.tags.length > 0 && (
              <div className="blog-tag-list" aria-label="Article topics">
                {post.tags.map((tag) => (
                  <span key={tag}>
                    <FiTag /> {tag}
                  </span>
                ))}
              </div>
            )}

            <div className="blog-author-card">
              <div className="blog-author-avatar" aria-hidden="true">
                {(post.authorName || "S").trim().charAt(0).toUpperCase()}
              </div>
              <div>
                <h3>{post.authorName || "SERNITE Team"}</h3>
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
              const Icon = related.icon || FiLayers;

              return (
                <Link to={`/blog/${related.slug}`} className="blog-card" key={related.slug}>
                  <div className={`blog-card-preview blog-accent-${related.accent || "blue"}`}>
                    <div className="blog-preview-top">
                      <div className="blog-preview-icon">
                        <Icon />
                      </div>
                      <span className="blog-preview-tag">{related.category}</span>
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
              <h2>{post.ctaHeading || "Need help with your project?"}</h2>
              <p>
                {post.ctaText ||
                  "Share your goals with SERNITE and we will recommend a practical next step."}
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

export default BlogDetail;
