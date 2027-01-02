import { useCallback, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { FiAlertCircle, FiCheckCircle, FiEye, FiEyeOff } from "react-icons/fi";

import Button from "../../components/common/Button";
import GoogleSignInButton from "../../components/common/GoogleSignInButton";
import { useAuth } from "../../context/AuthContext";

import "./AuthForm.css";

const initialForm = {
  name: "",
  email: "",
  password: "",
  confirmPassword: ""
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 8;
const MAX_PASSWORD_LENGTH = 72;

const validateForm = (values) => {
  const nextErrors = {};
  const name = values.name.trim();

  if (name.length < 2 || name.length > 100) {
    nextErrors.name = "Please enter your full name (2-100 characters).";
  }

  if (!emailPattern.test(values.email.trim())) {
    nextErrors.email = "Please enter a valid email address.";
  }

  const password = values.password;
  if (
    password.length < MIN_PASSWORD_LENGTH ||
    password.length > MAX_PASSWORD_LENGTH ||
    new TextEncoder().encode(password).length > MAX_PASSWORD_LENGTH
  ) {
    nextErrors.password = `Password must be ${MIN_PASSWORD_LENGTH}-${MAX_PASSWORD_LENGTH} characters.`;
  } else if (!/[A-Za-z]/.test(password) || !/\d/.test(password)) {
    nextErrors.password = "Password must include at least one letter and one number.";
  }

  if (!values.confirmPassword) {
    nextErrors.confirmPassword = "Please confirm your password.";
  } else if (values.confirmPassword !== password) {
    nextErrors.confirmPassword = "Passwords do not match.";
  }

  return nextErrors;
};

const Register = () => {
  const { register, googleLogin } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [registeredEmail, setRegisteredEmail] = useState("");

  const handleGoogleCredential = useCallback(
    async (idToken) => {
      setSubmitting(true);
      setFormError("");
      try {
        // Google sign-in issues an authenticated HttpOnly cookie immediately.
        await googleLogin(idToken);
        navigate("/dashboard", { replace: true });
      } catch (error) {
        setFormError(error.message || "Google sign-in failed. Please try again.");
      } finally {
        setSubmitting(false);
      }
    },
    [googleLogin, navigate]
  );

  const handleGoogleError = useCallback((message) => {
    setFormError(message || "Google sign-in failed. Please try again.");
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    if (errors[name]) setErrors((current) => ({ ...current, [name]: "" }));
    if (formError) setFormError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const nextErrors = validateForm(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    setFormError("");
    try {
      // Never send confirmPassword or a role to the backend.
      const data = await register({
        name: form.name,
        email: form.email,
        password: form.password
      });
      setRegisteredEmail(data?.user?.email || form.email.trim().toLowerCase());
      setForm(initialForm);
    } catch (error) {
      setFormError(error.message || "Unable to create your account. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (registeredEmail) {
    return (
      <div className="auth-success-card" role="status" aria-live="polite">
        <span className="auth-success-icon" aria-hidden="true">
          <FiCheckCircle />
        </span>
        <h2>Account created</h2>
        <p>
          Your account for <strong>{registeredEmail}</strong> is ready. You can now
          sign in with your email and password.
        </p>
        <Link to="/login" state={{ email: registeredEmail }} className="btn btn-primary">
          Continue to Sign In
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="auth-heading">
        <h2>Create your account</h2>
        <p>Register for a SERNITE account to get started.</p>
      </div>

      {formError && (
        <div className="auth-alert auth-alert-error" role="alert" style={{ marginBottom: 20 }}>
          <FiAlertCircle aria-hidden="true" />
          <span>{formError}</span>
        </div>
      )}

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <div className="auth-field">
          <label htmlFor="register-name">Full name</label>
          <input
            id="register-name"
            name="name"
            type="text"
            className="auth-input"
            value={form.name}
            onChange={handleChange}
            placeholder="Your full name"
            autoComplete="name"
            required
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "register-name-error" : undefined}
          />
          {errors.name && (
            <span id="register-name-error" className="auth-field-error" role="alert">
              <FiAlertCircle aria-hidden="true" />
              {errors.name}
            </span>
          )}
        </div>

        <div className="auth-field">
          <label htmlFor="register-email">Email address</label>
          <input
            id="register-email"
            name="email"
            type="email"
            className="auth-input"
            value={form.email}
            onChange={handleChange}
            placeholder="you@company.com"
            autoComplete="email"
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "register-email-error" : undefined}
          />
          {errors.email && (
            <span id="register-email-error" className="auth-field-error" role="alert">
              <FiAlertCircle aria-hidden="true" />
              {errors.email}
            </span>
          )}
        </div>

        <div className="auth-field">
          <label htmlFor="register-password">Password</label>
          <div className="auth-input-wrap">
            <input
              id="register-password"
              name="password"
              type={showPassword ? "text" : "password"}
              className="auth-input has-toggle"
              value={form.password}
              onChange={handleChange}
              placeholder="8-72 chars, letter and number"
              autoComplete="new-password"
              required
              aria-invalid={Boolean(errors.password)}
              aria-describedby={errors.password ? "register-password-error" : undefined}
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
            <span id="register-password-error" className="auth-field-error" role="alert">
              <FiAlertCircle aria-hidden="true" />
              {errors.password}
            </span>
          )}
        </div>

        <div className="auth-field">
          <label htmlFor="register-confirm">Confirm password</label>
          <div className="auth-input-wrap">
            <input
              id="register-confirm"
              name="confirmPassword"
              type={showConfirm ? "text" : "password"}
              className="auth-input has-toggle"
              value={form.confirmPassword}
              onChange={handleChange}
              placeholder="Re-enter your password"
              autoComplete="new-password"
              required
              aria-invalid={Boolean(errors.confirmPassword)}
              aria-describedby={errors.confirmPassword ? "register-confirm-error" : undefined}
            />
            <button
              type="button"
              className="auth-password-toggle"
              onClick={() => setShowConfirm((current) => !current)}
              aria-label={showConfirm ? "Hide confirmation password" : "Show confirmation password"}
              aria-pressed={showConfirm}
            >
              {showConfirm ? <FiEyeOff /> : <FiEye />}
            </button>
          </div>
          {errors.confirmPassword && (
            <span id="register-confirm-error" className="auth-field-error" role="alert">
              <FiAlertCircle aria-hidden="true" />
              {errors.confirmPassword}
            </span>
          )}
        </div>

        <Button type="submit" className="auth-submit" disabled={submitting}>
          {submitting ? "Creating account..." : "Create Account"}
        </Button>
      </form>

      <GoogleSignInButton
        onCredential={handleGoogleCredential}
        onError={handleGoogleError}
        disabled={submitting}
        text="signup_with"
      />

      <div className="auth-alt">
        Already have an account? <Link to="/login">Sign in</Link>
      </div>
    </>
  );
};

export default Register;
