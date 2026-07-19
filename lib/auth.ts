import bcrypt from "bcryptjs";

/**
 * Password hashing only — this module pulls in bcryptjs, which relies on
 * Node.js APIs and must NEVER be imported by middleware.ts (Edge runtime).
 * For signing/verifying session tokens (safe in both runtimes), use lib/session.ts.
 */
export async function hashPassword(password: string) {
  return bcrypt.hash(password, 10);
}

export async function verifyPassword(password: string, hash: string) {
  return bcrypt.compare(password, hash);
}
