import "server-only";

import { timingSafeEqual } from "node:crypto";
import { retryDueNotifications } from "@/features/inquiries/persistence";

function hasValidAuthorization(request: Request) {
  const expected = process.env.INQUIRY_CRON_SECRET;
  const authorization = request.headers.get("authorization");
  const match = authorization?.match(/^Bearer ([^\s]+)$/i);
  const supplied = match?.[1];
  if (!expected || expected.length < 32 || !supplied) return false;
  const expectedBytes = Buffer.from(expected);
  const suppliedBytes = Buffer.from(supplied);
  return expectedBytes.length === suppliedBytes.length && timingSafeEqual(expectedBytes, suppliedBytes);
}

export async function POST(request: Request) {
  if (!hasValidAuthorization(request)) return Response.json({ ok: false, error: "Unauthorized." }, { status: 401 });
  try {
    const processed = await retryDueNotifications();
    return Response.json({ ok: true, processed }, { headers: { "cache-control": "no-store" } });
  } catch {
    return Response.json({ ok: false, error: "Notification retry is temporarily unavailable." }, { status: 503 });
  }
}
