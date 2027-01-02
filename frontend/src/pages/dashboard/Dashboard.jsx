import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FiAlertCircle,
  FiBriefcase,
  FiFileText,
  FiLogOut,
  FiMail,
  FiMessageSquare,
  FiRefreshCw,
  FiUser
} from "react-icons/fi";

import Container from "../../components/common/Container";
import { useAuth } from "../../context/AuthContext";
import apiClient from "../../utils/apiClient";
import "./Dashboard.css";

const EMPTY_DATA = { enquiries: [], quotes: [], careerApplications: [], counts: { enquiries: 0, quotes: 0, careerApplications: 0 } };

const formatDate = (value) => {
  if (!value) return "Date unavailable";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Date unavailable";
  return new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", year: "numeric" }).format(date);
};

const statusLabel = (status) => {
  if (typeof status !== "string" || !status.trim()) return "Submitted";
  return status
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
};

const statusTone = (status) => {
  const value = String(status || "").toLowerCase();
  if (["resolved", "accepted", "hired", "closed", "completed"].includes(value)) return "success";
  if (["in-progress", "reviewing", "shortlisted", "contacted"].includes(value)) return "progress";
  if (["rejected", "archived", "cancelled"].includes(value)) return "muted";
  return "new";
};

const StatCard = ({ icon: Icon, label, value, hint }) => (
  <article className="dashboard-stat-card">
    <div className="dashboard-stat-icon" aria-hidden="true">
      <Icon />
    </div>
    <div className="dashboard-stat-body">
      <p className="dashboard-stat-label">{label}</p>
      <p className="dashboard-stat-value">{value}</p>
      <p className="dashboard-stat-hint">{hint}</p>
    </div>
  </article>
);

const EmptyState = ({ title, message, action }) => (
  <div className="dashboard-empty">
    <p className="dashboard-empty-title">{title}</p>
    <p className="dashboard-empty-message">{message}</p>
    {action}
  </div>
);

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [dashboard, setDashboard] = useState(EMPTY_DATA);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;

    const loadDashboard = async () => {
      try {
        const { data } = await apiClient.get("/dashboard/overview");
        const payload = data?.data && typeof data.data === "object" ? data.data : {};
        if (!active) return;
        setDashboard({
          user: payload.user && typeof payload.user === "object" ? payload.user : null,
          enquiries: Array.isArray(payload.enquiries) ? payload.enquiries : [],
          quotes: Array.isArray(payload.quotes) ? payload.quotes : [],
          careerApplications: Array.isArray(payload.careerApplications) ? payload.careerApplications : [],
          counts: {
            enquiries: Number(payload.counts?.enquiries ?? (Array.isArray(payload.enquiries) ? payload.enquiries.length : 0)),
            quotes: Number(payload.counts?.quotes ?? (Array.isArray(payload.quotes) ? payload.quotes.length : 0)),
            careerApplications: Number(
              payload.counts?.careerApplications ?? (Array.isArray(payload.careerApplications) ? payload.careerApplications.length : 0)
            )
          }
        });
        setError("");
      } catch (err) {
        if (!active) return;
        if (err?.status === 401) {
          setError("Your session has expired. Please sign in again to view your dashboard.");
        } else {
          setError(err?.message || "Unable to load your dashboard right now.");
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    loadDashboard();
    return () => {
      active = false;
    };
  }, [reloadKey]);

  const handleRetry = () => {
    setError("");
    setLoading(true);
    setReloadKey((value) => value + 1);
  };

  const handleLogout = async () => {
    await logout();
    navigate("/login", { replace: true });
  };

  const profile = dashboard.user && typeof dashboard.user === "object" ? dashboard.user : user;
  const enquiries = dashboard.enquiries;
  const quotes = dashboard.quotes;
  const careerApplications = dashboard.careerApplications;

  return (
    <main className="dashboard-page">
      <section className="dashboard-hero">
        <Container>
          <div className="dashboard-hero-inner">
            <div>
              <span className="dashboard-eyebrow">User Dashboard</span>
              <h1>Welcome back{profile?.name ? `, ${profile.name}` : ""}</h1>
              <p className="dashboard-hero-text">
                Manage your account details and track enquiries, quote requests, and career applications in one place.
              </p>
            </div>
            <div className="dashboard-hero-actions">
              <button type="button" className="dashboard-secondary-btn" onClick={handleRetry} disabled={loading}>
                <FiRefreshCw aria-hidden="true" />
                {loading ? "Refreshing..." : "Refresh"}
              </button>
              <button type="button" className="dashboard-logout-btn" onClick={handleLogout}>
                <FiLogOut aria-hidden="true" />
                Logout
              </button>
            </div>
          </div>
        </Container>
      </section>

      <section className="dashboard-content section">
        <Container>
          {error && (
            <div className="dashboard-alert dashboard-alert-error" role="alert">
              <div className="dashboard-alert-message">
                <FiAlertCircle aria-hidden="true" />
                <span>{error}</span>
              </div>
              <button type="button" className="dashboard-inline-btn" onClick={handleRetry}>
                Try again
              </button>
            </div>
          )}

          <div className="dashboard-grid dashboard-grid-profile">
            <article className="dashboard-card dashboard-profile-card">
              <div className="dashboard-card-header">
                <div>
                  <p className="dashboard-card-kicker">Account</p>
                  <h2>Profile information</h2>
                </div>
                <span className="dashboard-card-icon" aria-hidden="true"><FiUser /></span>
              </div>

              <div className="dashboard-profile-list">
                <div className="dashboard-profile-row">
                  <span className="dashboard-profile-label">Full name</span>
                  <span className="dashboard-profile-value">{profile?.name || "Not available"}</span>
                </div>
                <div className="dashboard-profile-row">
                  <span className="dashboard-profile-label">Email address</span>
                  <span className="dashboard-profile-value">{profile?.email || "Not available"}</span>
                </div>
                <div className="dashboard-profile-row">
                  <span className="dashboard-profile-label">Account role</span>
                  <span className="dashboard-profile-value dashboard-role">{statusLabel(profile?.role || "user")}</span>
                </div>
              </div>
            </article>

            <article className="dashboard-card dashboard-account-card">
              <div className="dashboard-card-header">
                <div>
                  <p className="dashboard-card-kicker">Account</p>
                  <h2>Account overview</h2>
                </div>
              </div>
              <p className="dashboard-account-text">
                Your dashboard shows submissions linked to your account. New submissions made while signed in are associated automatically.
              </p>
              <div className="dashboard-account-meta">
                <div className="dashboard-account-meta-item">
                  <span className="dashboard-profile-label">Signed in as</span>
                  <span className="dashboard-profile-value">{profile?.email || "—"}</span>
                </div>
                <div className="dashboard-account-meta-item">
                  <span className="dashboard-profile-label">Session</span>
                  <span className="dashboard-profile-value">Secure cookie session</span>
                </div>
              </div>
            </article>
          </div>

          <div className="dashboard-stats-grid" aria-label="Dashboard statistics">
            <StatCard icon={FiMessageSquare} label="Contact enquiries" value={loading ? "—" : dashboard.counts.enquiries} hint="Messages sent to our team" />
            <StatCard icon={FiFileText} label="Quote requests" value={loading ? "—" : dashboard.counts.quotes} hint="Project and service requests" />
            <StatCard icon={FiBriefcase} label="Career applications" value={loading ? "—" : dashboard.counts.careerApplications} hint="Roles you have applied for" />
          </div>

          <div className="dashboard-sections">
            <article className="dashboard-card">
              <div className="dashboard-card-header">
                <div>
                  <p className="dashboard-card-kicker">Submissions</p>
                  <h2>My enquiries</h2>
                </div>
                <span className="dashboard-count-pill">{enquiries.length}</span>
              </div>

              {loading ? (
                <div className="dashboard-loading-list" aria-hidden="true">
                  <div className="dashboard-skeleton" />
                  <div className="dashboard-skeleton" />
                </div>
              ) : enquiries.length === 0 ? (
                <EmptyState
                  title="No enquiries yet"
                  message="When you send a contact enquiry, it will appear here."
                  action={<Link to="/contact" className="dashboard-inline-link">Contact us</Link>}
                />
              ) : (
                <div className="dashboard-list">
                  {enquiries.map((item) => (
                    <div className="dashboard-list-item" key={item.id || `${item.email}-${item.createdAt}`}>
                      <div className="dashboard-list-main">
                        <div className="dashboard-list-top">
                          <h3>{item.enquiryType || "General enquiry"}</h3>
                          <span className={`dashboard-status dashboard-status-${statusTone(item.status)}`}>{statusLabel(item.status)}</span>
                        </div>
                        <p className="dashboard-list-message">{item.message || "No message preview available."}</p>
                        <div className="dashboard-list-meta">
                          <span>{formatDate(item.createdAt)}</span>
                          {item.company ? <span>{item.company}</span> : null}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </article>

            <article className="dashboard-card">
              <div className="dashboard-card-header">
                <div>
                  <p className="dashboard-card-kicker">Submissions</p>
                  <h2>My quote requests</h2>
                </div>
                <span className="dashboard-count-pill">{quotes.length}</span>
              </div>

              {loading ? (
                <div className="dashboard-loading-list" aria-hidden="true">
                  <div className="dashboard-skeleton" />
                  <div className="dashboard-skeleton" />
                </div>
              ) : quotes.length === 0 ? (
                <EmptyState
                  title="No quote requests yet"
                  message="Request a quote and we’ll track it here for your account."
                  action={<Link to="/request-quote" className="dashboard-inline-link">Request a quote</Link>}
                />
              ) : (
                <div className="dashboard-list">
                  {quotes.map((item) => (
                    <div className="dashboard-list-item" key={item.id || `${item.email}-${item.createdAt}`}>
                      <div className="dashboard-list-main">
                        <div className="dashboard-list-top">
                          <h3>{item.projectType || "Quote request"}</h3>
                          <span className={`dashboard-status dashboard-status-${statusTone(item.status)}`}>{statusLabel(item.status)}</span>
                        </div>
                        <p className="dashboard-list-message">
                          {Array.isArray(item.services) && item.services.length > 0
                            ? `Services: ${item.services.join(", ")}`
                            : "Service details unavailable."}
                        </p>
                        <div className="dashboard-list-meta">
                          <span>{formatDate(item.createdAt)}</span>
                          {item.budget ? <span>Budget: {item.budget}</span> : null}
                          {item.timeline ? <span>Timeline: {item.timeline}</span> : null}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </article>

            <article className="dashboard-card">
              <div className="dashboard-card-header">
                <div>
                  <p className="dashboard-card-kicker">Submissions</p>
                  <h2>My career applications</h2>
                </div>
                <span className="dashboard-count-pill">{careerApplications.length}</span>
              </div>

              {loading ? (
                <div className="dashboard-loading-list" aria-hidden="true">
                  <div className="dashboard-skeleton" />
                  <div className="dashboard-skeleton" />
                </div>
              ) : careerApplications.length === 0 ? (
                <EmptyState
                  title="No applications yet"
                  message="Applications you submit will be listed here."
                  action={<Link to="/careers" className="dashboard-inline-link">View careers</Link>}
                />
              ) : (
                <div className="dashboard-list">
                  {careerApplications.map((item) => (
                    <div className="dashboard-list-item" key={item.id || `${item.email}-${item.createdAt}`}>
                      <div className="dashboard-list-main">
                        <div className="dashboard-list-top">
                          <h3>{item.role || "Career application"}</h3>
                          <span className={`dashboard-status dashboard-status-${statusTone(item.status)}`}>{statusLabel(item.status)}</span>
                        </div>
                        <p className="dashboard-list-message">{item.message || "No application message preview available."}</p>
                        <div className="dashboard-list-meta">
                          <span>{formatDate(item.createdAt)}</span>
                          <span className="dashboard-meta-with-icon">
                            <FiMail aria-hidden="true" />
                            {item.resume?.originalName ? `Resume: ${item.resume.originalName}` : "No resume file"}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </article>
          </div>
        </Container>
      </section>
    </main>
  );
};

export default Dashboard;
