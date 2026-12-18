import { NextRequest, NextResponse } from "next/server";
import { courier, getSessionUserId } from "@/lib/server";

type Action = { content?: unknown; href?: unknown };
const isText = (v: unknown, max: number): v is string => typeof v === "string" && v.length > 0 && v.length <= max;

// Sends a test message to the signed-in user's own inbox, never to a user named by the request.
export async function POST(req: NextRequest) {
  const userId = await getSessionUserId();
  const { title, body, actions } = await req.json().catch(() => ({}));

  if (!isText(title, 200) || !isText(body, 2000)) {
    return NextResponse.json({ error: "A title and body are required" }, { status: 400 });
  }
  const elements = (Array.isArray(actions) ? (actions as Action[]) : [])
    .slice(0, 5)
    .filter((a) => isText(a.content, 100) && isText(a.href, 2000) && /^https?:\/\//.test(a.href as string))
    .map((a) => ({ type: "action" as const, content: a.content as string, href: a.href as string }));

  const res = await courier().send.message({
    message: {
      to: { user_id: userId },
      content: { version: "2022-01-01", elements: [
        { type: "meta", title },
        { type: "text", content: body },
        ...elements,
      ] },
      routing: { method: "single", channels: ["inbox"] },
    },
  });
  return NextResponse.json(res);
}
