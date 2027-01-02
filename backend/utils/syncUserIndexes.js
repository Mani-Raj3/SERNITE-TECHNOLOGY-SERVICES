import User from "../models/User.js";

// Only real Google "sub" strings are indexed. Null/absent googleId values are
// excluded, so multiple password-only users can coexist without E11000 errors.
export const GOOGLE_ID_PARTIAL_FILTER = { googleId: { $type: "string" } };

const sameValue = (a, b) => JSON.stringify(a ?? null) === JSON.stringify(b ?? null);

/**
 * Idempotently brings the users collection indexes in line with the current
 * schema, replacing the legacy sparse unique googleId_1 index without altering
 * any user documents.
 */
export async function syncUserIndexes() {
  const collection = User.collection;
  const existing = await collection.indexes();

  const emailIndex = existing.find((index) => index.name === "email_1");
  const emailValid =
    emailIndex?.unique === true &&
    sameValue(emailIndex.key, { email: 1 }) &&
    sameValue(emailIndex.partialFilterExpression, null);

  if (!emailValid) {
    if (emailIndex) await collection.dropIndex("email_1");
    await collection.createIndex({ email: 1 }, { unique: true, name: "email_1" });
  }

  const googleIndex = existing.find((index) => index.name === "googleId_1");
  const googleValid =
    googleIndex?.unique === true &&
    sameValue(googleIndex.partialFilterExpression, GOOGLE_ID_PARTIAL_FILTER);

  if (!googleValid) {
    if (googleIndex) await collection.dropIndex("googleId_1");
    await collection.createIndex(
      { googleId: 1 },
      {
        unique: true,
        partialFilterExpression: GOOGLE_ID_PARTIAL_FILTER,
        name: "googleId_1"
      }
    );
  }

  if (!existing.some((index) => index.name === "role_1_isActive_1")) {
    await collection.createIndex({ role: 1, isActive: 1 }, { name: "role_1_isActive_1" });
  }
}

export default syncUserIndexes;
