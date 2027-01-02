import { useCallback, useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { FiAlertCircle, FiEye, FiEyeOff } from "react-icons/fi";

import Button from "../../components/common/Button";
import GoogleSignInButton from "../../components/common/GoogleSignInButton";
import { useAuth } from "../../context/AuthContext";

import "./AuthForm.css";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const getSafeDestination = (locationState) => {
  const pathname = locationState?.from?.pathname;
  if (
    typeof pathname === "string" &&
    pathname.startsWith("/") &&
    !pathname.startsWith("//") &&
    !pathname.startsWith("/login") &&
    !pathname.startsWith("/register")
  ) {
    return pathname;
  }
  return "/dashboard";
};

const Login = () => {
  const { login, googleLogin, isAuthenticated, loading } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: location.state?.email || "",
    password: ""
  });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const destination = getSafeDestination(location.state);

  const handleGoogleCredential = useCallback(
    async (idToken) => {
      setSubmitting(true);
      setFormError("");
      try {
        await googleLogin(idToken);
        navigate(destination, { replace: true });
      } catch (error) {
        setFormError(error.message || "Google sign-in failed. Please try again.");
      } finally {
        setSubmitting(false);
      }
    },
    [googleLogin, navigate, destination]
  );

  const handleGoogleError = useCallback((message) => {
    setFormError(message || "Google sign-in failed. Please try again.");
  }, []);

  if (loading) {
    return (
      <div className="page-loader" role="status" aria-live="polite">
        <span className="page-loader-spinner" aria-hidden="true" />
        Checking your session...
      </div>
    );
  }

  if (isAuthenticated) {
    return <Navigate to={destination} replace />;
  }

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    if (errors[name]) setErrors((current) => ({ ...current, [name]: "" }));
    if (formError) setFormError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const nextErrors = {};
    const email = form.email.trim();
    if (!email) {
      nextErrors.email = "Please enter your email address.";
    } else if (!emailPattern.test(email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.password) {
      nextErrors.password = "Please enter your password.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    setFormError("");
    try {
      await login({ email, password: form.password });
      navigate(destination, { replace: true });
    } catch (error) {
      setFormError(error.message || "Unable to sign in. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <div className="auth-heading">
        <h2>Welcome back</h2>
        <p>Sign in with your SERNITE account to continue.</p>
      </div>

      {formError && (
        <div className="auth-alert auth-alert-error" role="alert" style={{ marginBottom: 20 }}>
          <FiAlertCircle aria-hidden="true" />
          <span>{formError}</span>
        </div>
      )}

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <div className="auth-field">
          <label htmlFor="login-email">Email address</label>
          <input
            id="login-email"
            name="email"
            type="email"
            className="auth-input"
            value={form.email}
            onChange={handleChange}
            placeholder="you@company.com"
            autoComplete="email"
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "login-email-error" : undefined}
          />
          {errors.email && (
            <span id="login-email-error" className="auth-field-error" role="alert">
              <FiAlertCircle aria-hidden="true" />
              {errors.email}
            </span>
          )}
        </div>

        <div className="auth-field">
          <label htmlFor="login-password">Password</label>
          <div className="auth-input-wrap">
            <input
              id="login-password"
              name="password"
              type={showPassword ? "text" : "password"}
              className="auth-input has-toggle"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter your password"
              autoComplete="current-password"
              required
              aria-invalid={Boolean(errors.password)}
              aria-describedby={errors.password ? "login-password-error" : undefined}
            />
            <button
              type="button"
              className="auth-password-toggle"
              onClick={() => setShowPassword((current) => !current)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
            >
              {showPassword ? <FiEyeOff /> : <FiEye />}
            </button>
          </div>
          {errors.password && (
            <span id="login-password-error" className="auth-field-error" role="alert">
              <FiAlertCircle aria-hidden="true" />
              {errors.password}
            </span>
          )}
        </div>

        <Button type="submit" className="auth-submit" disabled={submitting}>
          {submitting ? "Signing in..." : "Sign In"}
        </Button>
      </form>

      <GoogleSignInButton
        onCredential={handleGoogleCredential}
        onError={handleGoogleError}
        disabled={submitting}
      />

      <div className="auth-alt">
        New to SERNITE? <Link to="/register">Create an account</Link>
      </div>
    </>
  );
};

export default Login;
