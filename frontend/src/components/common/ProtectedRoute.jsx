import { Link, Navigate, useLocation } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

/**
 * Reusable authentication/role guard for present and future protected routes.
 * Does not render any dashboard itself; only guards its children.
 */
const ProtectedRoute = ({
  children,
  allowedRoles,
  unauthorizedFallback = null
}) => {
  const { isAuthenticated, loading, hasRole } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="page-loader" role="status" aria-live="polite">
        <span className="page-loader-spinner" aria-hidden="true" />
        Checking your session...
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (allowedRoles && !hasRole(allowedRoles)) {
    if (unauthorizedFallback) return unauthorizedFallback;

    return (
      <main className="section container" role="alert">
        <div className="auth-alert auth-alert-error" style={{ maxWidth: 560, margin: "60px auto" }}>
          <span>
            You do not have permission to access this page.{" "}
            <Link to="/" className="text-primary" style={{ fontWeight: 700 }}>
              Return to Home
            </Link>
          </span>
        </div>
      </main>
    );
  }

  return children;
};

export default ProtectedRoute;
