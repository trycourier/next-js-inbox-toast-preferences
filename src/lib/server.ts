import "server-only";
import Courier from "@trycourier/courier";

/**
 * The user this request acts for.
 *
 * This sample has no login, so it acts for one configured demo user. In your app,
 * replace this with your session lookup (NextAuth, Clerk, your own cookie...).
 * Never take the user id from the request: a caller who can name any user can
 * read that user's profile and inbox, or message them.
 */
export async function getSessionUserId(): Promise<string> {
  const userId = process.env.COURIER_USER_ID ?? process.env.NEXT_PUBLIC_COURIER_USER_ID;
  if (!userId) throw new Error("Set COURIER_USER_ID in .env.local.");
  return userId;
}

let client: Courier | undefined;

/** Created on first use so `next build` works without secrets. */
export function courier(): Courier {
  client ??= new Courier({ apiKey: process.env.COURIER_API_KEY ?? process.env.COURIER_AUTH_TOKEN });
  return client;
}
