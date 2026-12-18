import { NextResponse } from "next/server";
import { courier, getSessionUserId } from "@/lib/server";

// Same-origin only: no CORS headers, so other sites cannot fetch a token for
// your user. The token is scoped to that one user's inbox.
export async function GET() {
  const userId = await getSessionUserId();
  const { token } = await courier().auth.issueToken({
    scope: `user_id:${userId} inbox:read:messages inbox:write:events realtime:connect`,
    expires_in: "24 hours",
  });
  return NextResponse.json({ userId, token });
}
