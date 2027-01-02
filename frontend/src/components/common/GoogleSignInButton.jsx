import { useEffect, useRef, useState } from "react";

import {
  getGoogleClientId,
  isGoogleSignInConfigured,
  loadGoogleIdentityServices
} from "../../utils/googleAuth";

import "./GoogleSignInButton.css";

const GoogleIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
    <path fill="#4285F4" d="M23.5 12.27c0-.82-.07-1.6-.21-2.36H12v4.47h6.44a5.5 5.5 0 0 1-2.39 3.62v3h3.86c2.26-2.08 3.59-5.15 3.59-8.73Z" />
    <path fill="#34A853" d="M12 24c3.24 0 5.96-1.07 7.95-2.9l-3.86-3c-1.07.72-2.44 1.15-4.09 1.15-3.14 0-5.8-2.12-6.75-4.98H1.28v3.1A12 12 0 0 0 12 24Z" />
    <path fill="#FBBC05" d="M5.25 14.27a7.2 7.2 0 0 1 0-4.54V6.63H1.28a12 12 0 0 0 0 10.74l3.97-3.1Z" />
    <path fill="#EA4335" d="M12 4.75c1.76 0 3.34.61 4.58 1.8l3.44-3.44A11.96 11.96 0 0 0 12 0 12 12 0 0 0 1.28 6.63l3.97 3.1C6.2 6.87 8.86 4.75 12 4.75Z" />
  </svg>
);

const GoogleSignInButton = ({ onCredential, onError, disabled = false, text = "continue_with" }) => {
  const containerRef = useRef(null);
  const [status, setStatus] = useState("idle");

  const configured = isGoogleSignInConfigured();

  useEffect(() => {
    const container = containerRef.current;
    if (!configured || !container) return undefined;

    let cancelled = false;
    setStatus("loading");

    loadGoogleIdentityServices()
      .then((gsi) => {
        if (cancelled || !container.isConnected) return;
        gsi.initialize({
          client_id: getGoogleClientId(),
          auto_select: false,
          context: "signin",
          callback: (response) => {
            if (response?.credential) {
              onCredential?.(response.credential);
            } else {
              onError?.("Google sign-in was cancelled or did not return a credential.");
            }
          }
        });
        // React never owns children of this node; Google Identity Services does.
        container.replaceChildren();
        gsi.renderButton(container, {
          theme: "outline",
          size: "large",
          text,
          shape: "rectangular",
          width: Math.max(container.clientWidth || 320, 260)
        });
        setStatus("ready");
      })
      .catch(() => {
        if (cancelled) return;
        setStatus("error");
        onError?.("Google Sign-In is currently unavailable. Please try again later.");
      });

    return () => {
      cancelled = true;
      container.replaceChildren();
    };
  }, [configured, text, onCredential, onError]);

  if (!configured) {
    return (
      <div className="google-auth">
        <div className="auth-divider"><span>or</span></div>
        <button
          type="button"
          className="google-fallback-btn"
          disabled
          title="Set VITE_GOOGLE_CLIENT_ID and GOOGLE_CLIENT_ID to enable Google Sign-In"
        >
          <GoogleIcon />
          Continue with Google
        </button>
        <p className="google-auth-note">Google Sign-In is not configured yet.</p>
      </div>
    );
  }

  return (
    <div className="google-auth">
      <div className="auth-divider"><span>or</span></div>
      {status === "error" ? (
        <button type="button" className="google-fallback-btn" disabled>
          <GoogleIcon />
          Google Sign-In unavailable
        </button>
      ) : (
        <div className={`google-button-wrap${disabled ? " is-disabled" : ""}`}>
          <div className="google-button-slot" ref={containerRef} />
          {status !== "ready" && (
            <button type="button" className="google-fallback-btn google-loading-overlay" disabled>
              <GoogleIcon />
              Loading Google Sign-In...
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default GoogleSignInButton;
