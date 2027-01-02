import "dotenv/config";

const placeholderPattern = /(your_|replace_with|change_me|changeme|paste_|example\.com)/i;

const rawClientId = process.env.GOOGLE_CLIENT_ID?.trim() || "";
export const googleClientId = placeholderPattern.test(rawClientId) ? "" : rawClientId;

export const isGoogleAuthConfigured = () => Boolean(googleClientId);

// When true, a Google sign-in whose verified email matches an existing active
// 'user' account links that account. Privileged roles (editor/admin) and
// inactive accounts are never auto-linked.
export const autoLinkExistingGoogleAccount =
  process.env.GOOGLE_AUTO_LINK_EXISTING?.trim().toLowerCase() !== "false";

export const GOOGLE_AUDIENCE_DESCRIPTION =
  "Set GOOGLE_CLIENT_ID in backend/.env to the OAuth 2.0 Web Client ID.";
