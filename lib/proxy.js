/**
 * Helpers for protected API routes.
 * Use withSession to wrap API route handlers that require auth.
 */
import { getToken } from "next-auth/jwt";

/**
 * Get the current session token in an API route. Returns null if not authenticated.
 * @param {Request} req - Next.js request
 * @returns {Promise<{ id: string, email: string, role: string } | null>}
 */
export async function getApiSession(req) {
  const token = await getToken({
    req,
    secret: process.env.NEXTAUTH_SECRET,
  });
  if (!token?.id) return null;
  return {
    id: token.id,
    email: token.email,
    role: token.role || "donor",
  };
}

/**
 * Require auth for API handler. Returns 401 if not authenticated.
 * @param {Request} req
 * @returns {Promise<{ id: string, email: string, role: string }>}
 */
export async function requireSession(req) {
  const session = await getApiSession(req);
  if (!session) {
    throw new Response(JSON.stringify({ error: "Unauthorized" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }
  return session;
}

/**
 * Require admin role. Returns 403 if not admin.
 * @param {Request} req
 * @returns {Promise<{ id: string, email: string, role: string }>}
 */
export async function requireAdmin(req) {
  const session = await requireSession(req);
  if (session.role !== "admin") {
    throw new Response(JSON.stringify({ error: "Forbidden" }), {
      status: 403,
      headers: { "Content-Type": "application/json" },
    });
  }
  return session;
}
