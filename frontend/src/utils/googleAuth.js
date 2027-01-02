const GIS_SCRIPT_ID = "google-identity-services";
const GIS_SCRIPT_SRC = "https://accounts.google.com/gsi/client";
const placeholderPattern = /(your_|replace_with|change_me|changeme|paste_)/i;

let loadPromise = null;

export const getGoogleClientId = () => {
  const id = import.meta.env.VITE_GOOGLE_CLIENT_ID?.trim() || "";
  return placeholderPattern.test(id) ? "" : id;
};

export const isGoogleSignInConfigured = () => Boolean(getGoogleClientId());

/**
 * Loads Google Identity Services once per page session.
 * The ID token is verified on the backend; this client never decodes or trusts it locally.
 */
export const loadGoogleIdentityServices = () => {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("Google Sign-In is unavailable."));
  }

  if (window.google?.accounts?.id) {
    return Promise.resolve(window.google.accounts.id);
  }

  if (!loadPromise) {
    loadPromise = new Promise((resolve, reject) => {
      let script = document.getElementById(GIS_SCRIPT_ID);
      const onLoad = () => {
        if (window.google?.accounts?.id) {
          resolve(window.google.accounts.id);
        } else {
          loadPromise = null;
          reject(new Error("Google Sign-In could not be initialized."));
        }
      };
      const onError = () => {
        loadPromise = null;
        reject(new Error("Google Sign-In could not be loaded."));
      };

      if (!script) {
        script = document.createElement("script");
        script.id = GIS_SCRIPT_ID;
        script.src = GIS_SCRIPT_SRC;
        script.async = true;
        script.defer = true;
        script.addEventListener("load", onLoad);
        script.addEventListener("error", onError);
        document.head.appendChild(script);
      } else {
        script.addEventListener("load", onLoad, { once: true });
        script.addEventListener("error", onError, { once: true });
      }
    });
  }

  return loadPromise;
};
