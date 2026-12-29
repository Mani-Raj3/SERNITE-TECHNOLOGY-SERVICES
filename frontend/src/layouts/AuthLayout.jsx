import { Link, Outlet } from "react-router-dom";
import { FiArrowLeft, FiShield, FiLayers, FiZap } from "react-icons/fi";

import Logo from "../components/common/Logo";
import "./AuthLayout.css";

const highlights = [
  {
    icon: FiLayers,
    title: "Built for Real Products",
    description:
      "MERN engineering, cloud modernization, and practical AI for growing teams."
  },
  {
    icon: FiShield,
    title: "Secure by Design",
    description:
      "Session authentication uses HttpOnly cookies with server-side token revocation."
  },
  {
    icon: FiZap,
    title: "One Team, End to End",
    description:
      "Strategy, design, delivery, and long-term support under one roof."
  }
];

const AuthLayout = () => {
  return (
    <main className="auth-page">
      <div className="auth-shell">
        <aside className="auth-brand">
          <Link to="/" className="auth-brand-logo" aria-label="SERNITE home">
            <Logo />
          </Link>

          <div className="auth-brand-copy">
            <span className="auth-eyebrow">SERNITE ACCOUNT</span>
            <h1>Build something remarkable with us.</h1>
            <p>
              Sign in to access your SERNITE account, or create a new account to
              get started.
            </p>
          </div>

          <ul className="auth-highlights">
            {highlights.map(({ icon: Icon, title, description }) => (
              <li key={title}>
                <span className="auth-highlight-icon" aria-hidden="true">
                  <Icon />
                </span>
                <div>
                  <strong>{title}</strong>
                  <span>{description}</span>
                </div>
              </li>
            ))}
          </ul>
        </aside>

        <section className="auth-content">
          <Link to="/" className="auth-back-link">
            <FiArrowLeft aria-hidden="true" />
            Back to Home
          </Link>

          <div className="auth-form-card">
            <Outlet />
          </div>
        </section>
      </div>
    </main>
  );
};

export default AuthLayout;
