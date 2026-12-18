import { NextResponse } from "next/server";
import { courier, getSessionUserId } from "@/lib/server";

// Returns the signed-in user's own Courier profile. Profiles hold emails and
// phone numbers, so this never takes a user id from the request.
export async function GET() {
  const userId = await getSessionUserId();
  try {
    const { profile } = await courier().profiles.retrieve(userId);
    return NextResponse.json({ userId, profile });
  } catch (err) {
    console.error("Failed to fetch profile:", err);
    return NextResponse.json({ error: "Profile not found" }, { status: 404 });
  }
}
